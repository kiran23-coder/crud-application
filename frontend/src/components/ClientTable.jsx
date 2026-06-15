import { Edit2, Trash2, Search, Plus, UserPlus } from 'lucide-react';

const ClientTable = ({
  clients = [],
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  onAddClick,
  onEditClick,
  onDeleteClick,
}) => {
  // Format currency helper
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Status Badge Class Selector
  const getBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'lead':
        return 'badge-lead';
      case 'contacted':
        return 'badge-contacted';
      case 'proposal':
        return 'badge-proposal';
      case 'active':
        return 'badge-active';
      case 'lost':
        return 'badge-lost';
      default:
        return 'badge-lead';
    }
  };

  return (
    <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
      {/* Control Bar (Search, Filter, Add Client) */}
      <div className="control-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            className="form-control"
            placeholder="Search name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters">
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Lead">Lead</option>
            <option value="Contacted">Contacted</option>
            <option value="Proposal">Proposal</option>
            <option value="Active">Active</option>
            <option value="Lost">Lost</option>
          </select>

          <button className="btn btn-primary" onClick={onAddClick}>
            <Plus size={16} />
            <span>Add Client</span>
          </button>
        </div>
      </div>

      {/* Clients Table or Empty State */}
      {clients.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <UserPlus size={32} />
          </div>
          <h3>No records found</h3>
          <p>
            {searchTerm || statusFilter !== 'All'
              ? 'Try adjusting your search filters to find what you are looking for.'
              : 'Add your first client/lead profile to start tracking your pipeline.'}
          </p>
          {!searchTerm && statusFilter === 'All' && (
            <button className="btn btn-primary" onClick={onAddClick}>
              <Plus size={16} />
              <span>Create Client Profile</span>
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop/Tablet Table View */}
          <div className="desktop-table-view table-container">
            <table className="client-table">
              <thead>
                <tr>
                  <th>Client Name / Email</th>
                  <th>Phone Number</th>
                  <th>Status</th>
                  <th>Pipeline Value</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr key={client._id}>
                    <td>
                      <div className="client-info-cell">
                        <span className="client-name">{client.name}</span>
                        <span className="client-email">{client.email}</span>
                      </div>
                    </td>
                    <td>{client.phone}</td>
                    <td>
                      <span className={`badge ${getBadgeClass(client.status)}`}>
                        <span className="badge-dot"></span>
                        {client.status}
                      </span>
                    </td>
                    <td className="client-value-cell">
                      {formatCurrency(client.value)}
                    </td>
                    <td>
                      <div className="actions-cell">
                        <button
                          className="action-btn edit"
                          onClick={() => onEditClick(client)}
                          title="Edit Client"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          className="action-btn delete"
                          onClick={() => onDeleteClick(client)}
                          title="Delete Client"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards View */}
          <div className="mobile-cards-view">
            {clients.map((client) => (
              <div key={client._id} className="mobile-card glass-card">
                <div className="mobile-card-header">
                  <div className="mobile-card-title">
                    <span className="client-name">{client.name}</span>
                    <span className="client-email">{client.email}</span>
                  </div>
                  <span className={`badge ${getBadgeClass(client.status)}`}>
                    <span className="badge-dot"></span>
                    {client.status}
                  </span>
                </div>
                <div className="mobile-card-body">
                  <div className="mobile-card-row">
                    <span className="label">Phone:</span>
                    <span className="value">{client.phone}</span>
                  </div>
                  <div className="mobile-card-row">
                    <span className="label">Pipeline:</span>
                    <span className="value value-highlight">{formatCurrency(client.value)}</span>
                  </div>
                </div>
                <div className="mobile-card-actions">
                  <button
                    className="btn btn-secondary edit-btn"
                    onClick={() => onEditClick(client)}
                  >
                    <Edit2 size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    className="btn btn-danger delete-btn"
                    onClick={() => onDeleteClick(client)}
                  >
                    <Trash2 size={14} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ClientTable;
