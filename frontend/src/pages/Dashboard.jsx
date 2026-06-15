import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import MetricsCards from '../components/MetricsCards';
import ClientTable from '../components/ClientTable';
import ClientModal from '../components/ClientModal';
import ConfirmModal from '../components/ConfirmModal';
import { AlertCircle, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { token, API_BASE } = useAuth();
  
  // State
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals state
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null); // holds client if editing, null if adding
  
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState(null);

  // Fetch Clients API Call
  const fetchClients = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // Build API query string
      let url = `${API_BASE}/clients`;
      const params = [];
      if (searchTerm) params.push(`search=${encodeURIComponent(searchTerm)}`);
      if (statusFilter !== 'All') params.push(`status=${encodeURIComponent(statusFilter)}`);
      
      if (params.length > 0) {
        url += `?${params.join('&')}`;
      }

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch clients list');
      }

      setClients(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token, searchTerm, statusFilter, API_BASE]);

  // Debounced/Triggered refetch on filters change
  useEffect(() => {
    // Simple fetch (with timeout if we want to debounce, but since it's local, immediate is extremely responsive)
    const delayDebounceFn = setTimeout(() => {
      fetchClients();
    }, 250);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, statusFilter, fetchClients]);

  // Success alert helper
  const triggerSuccess = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  // CREATE or UPDATE client
  const handleSaveClient = async (clientData) => {
    setError('');
    try {
      const url = selectedClient 
        ? `${API_BASE}/clients/${selectedClient._id}` 
        : `${API_BASE}/clients`;
      
      const method = selectedClient ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(clientData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || (data.errors && data.errors[0].msg) || 'Failed to save client details');
      }

      setIsClientModalOpen(false);
      setSelectedClient(null);
      triggerSuccess(selectedClient ? 'Client profile updated successfully!' : 'New client profile created successfully!');
      fetchClients();
    } catch (err) {
      setError(err.message);
    }
  };

  // DELETE client
  const handleConfirmDelete = async () => {
    if (!clientToDelete) return;
    setError('');
    try {
      const response = await fetch(`${API_BASE}/clients/${clientToDelete._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete client profile');
      }

      setIsConfirmModalOpen(false);
      setClientToDelete(null);
      triggerSuccess('Client profile deleted successfully.');
      fetchClients();
    } catch (err) {
      setError(err.message);
      setIsConfirmModalOpen(false);
    }
  };

  // Actions routing
  const openAddModal = () => {
    setSelectedClient(null);
    setIsClientModalOpen(true);
  };

  const openEditModal = (client) => {
    setSelectedClient(client);
    setIsClientModalOpen(true);
  };

  const openDeleteModal = (client) => {
    setClientToDelete(client);
    setIsConfirmModalOpen(true);
  };

  return (
    <div className="app-container">
      {/* Messages */}
      {error && (
        <div className="alert-box alert-error">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="alert-box alert-success">
          <CheckCircle size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Analytics Section */}
      <MetricsCards clients={clients} />

      {/* Table section */}
      {loading && clients.length === 0 ? (
        <div className="loading-wrapper">
          <div className="spinner" />
          <span>Loading client records...</span>
        </div>
      ) : (
        <ClientTable
          clients={clients}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onAddClick={openAddModal}
          onEditClick={openEditModal}
          onDeleteClick={openDeleteModal}
        />
      )}

      {/* Forms Modal */}
      <ClientModal
        isOpen={isClientModalOpen}
        onClose={() => {
          setIsClientModalOpen(false);
          setSelectedClient(null);
        }}
        client={selectedClient}
        onSave={handleSaveClient}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => {
          setIsConfirmModalOpen(false);
          setClientToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        itemName={clientToDelete ? clientToDelete.name : ''}
      />
    </div>
  );
};

export default Dashboard;
