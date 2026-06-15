/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ClientModal = ({ isOpen, onClose, client, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'Lead',
    value: 0,
    notes: '',
  });

  const [errors, setErrors] = useState({});

  // Populate form if editing
  useEffect(() => {
    if (client) {
      setFormData({
        name: client.name || '',
        email: client.email || '',
        phone: client.phone || '',
        status: client.status || 'Lead',
        value: client.value || 0,
        notes: client.notes || '',
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        status: 'Lead',
        value: 0,
        notes: '',
      });
    }
    setErrors({});
  }, [client, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'value' ? parseFloat(value) || 0 : value,
    }));

    // Clear specific error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Form Validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Client name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    
    if (formData.value < 0) newErrors.value = 'Pipeline value cannot be negative';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h3>{client ? 'Edit Client Profile' : 'Add New Client'}</h3>
          <button className="close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Name */}
            <div className="form-group">
              <label htmlFor="client-name">Full Name *</label>
              <input
                type="text"
                id="client-name"
                name="name"
                className={`form-control ${errors.name ? 'error' : ''}`}
                placeholder="E.g. Akira Toriyama"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="alert-error" style={{ fontSize: '0.75rem', display: 'block', marginTop: '0.25rem', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{errors.name}</span>}
            </div>

            {/* Email & Phone */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="client-email">Email Address *</label>
                <input
                  type="email"
                  id="client-email"
                  name="email"
                  className={`form-control ${errors.email ? 'error' : ''}`}
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="alert-error" style={{ fontSize: '0.75rem', display: 'block', marginTop: '0.25rem', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="client-phone">Phone Number *</label>
                <input
                  type="text"
                  id="client-phone"
                  name="phone"
                  className={`form-control ${errors.phone ? 'error' : ''}`}
                  placeholder="+1 (555) 019-2834"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && <span className="alert-error" style={{ fontSize: '0.75rem', display: 'block', marginTop: '0.25rem', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{errors.phone}</span>}
              </div>
            </div>

            {/* Status & Value */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="client-status">Status *</label>
                <select
                  id="client-status"
                  name="status"
                  className="form-control"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Lead">Lead</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Proposal">Proposal</option>
                  <option value="Active">Active</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="client-value">Pipeline Value ($) *</label>
                <input
                  type="number"
                  id="client-value"
                  name="value"
                  className="form-control"
                  min="0"
                  value={formData.value}
                  onChange={handleChange}
                />
                {errors.value && <span className="alert-error" style={{ fontSize: '0.75rem', display: 'block', marginTop: '0.25rem', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{errors.value}</span>}
              </div>
            </div>

            {/* Notes */}
            <div className="form-group">
              <label htmlFor="client-notes">Additional Notes</label>
              <textarea
                id="client-notes"
                name="notes"
                className="form-control"
                rows="3"
                placeholder="Key meeting takeaways or project scope details..."
                value={formData.notes}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {client ? 'Save Changes' : 'Create Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClientModal;
