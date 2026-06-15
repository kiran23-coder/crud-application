import { useAuth } from '../context/AuthContext';
import { Users, LogOut, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <a href="/" className="nav-brand" onClick={(e) => e.preventDefault()}>
        <Users size={24} color="#8b5cf6" />
        <span className="brand-text">
          Apex CRM <span className="brand-text-extra">Customer Relationship Management (CRUD APPLICATION)</span>
        </span>
      </a>

      {user && (
        <div className="nav-actions">
          <div className="user-badge">
            <Shield size={14} color="#3b82f6" />
            <span>{user.name}</span>
          </div>
          <button onClick={logout} className="btn btn-secondary btn-sm" title="Log Out">
            <LogOut size={16} style={{ marginRight: '4px' }} />
            <span>Logout</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
