import { AlertTriangle } from 'lucide-react';

const ConfirmModal = ({ isOpen, onClose, onConfirm, itemName }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="glass-card modal-content confirm-modal-content" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-body" style={{ paddingTop: '2rem' }}>
          <div className="confirm-warning-icon">
            <AlertTriangle size={24} />
          </div>
          
          <div className="confirm-text-wrapper">
            <h4>Delete Client Profile?</h4>
            <p>
              Are you sure you want to remove <strong>{itemName}</strong>? This action is permanent and cannot be undone.
            </p>
          </div>
        </div>

        <div className="modal-footer" style={{ borderTop: 'none', justifyContent: 'center', paddingBottom: '1.5rem' }}>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
