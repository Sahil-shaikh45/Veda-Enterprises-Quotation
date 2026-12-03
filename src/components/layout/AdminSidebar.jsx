import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  FilePlus, 
  FileText, 
  BarChart3, 
  Settings, 
  LogOut, 
  Globe, 
  X,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const AdminSidebar = ({ isOpen, onClose }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Customers', path: '/admin/customers', icon: Users },
    { name: 'Create Quotation', path: '/quotations/create', icon: FilePlus },
    { name: 'Quotation History', path: '/quotations', icon: FileText },
    { name: 'Reports', path: '/admin/reports', icon: BarChart3 },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <>
      <aside className={`admin-sidebar ${isOpen ? 'show' : ''}`}>
        {/* Header with original logo */}
        <div className="sidebar-header">
          <Link to="/" className="sidebar-brand-box text-decoration-none">
            <img 
              src="/veda_logo.png" 
              alt="VEDA Enterprises" 
              style={{ height: '36px', width: 'auto' }}
            />
          </Link>
          <button 
            type="button" 
            className="btn btn-sm text-white d-lg-none p-1"
            onClick={onClose}
            aria-label="Close Sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Company Subtitle */}
        <div className="px-3 py-2 text-xs" style={{ backgroundColor: 'rgba(0,0,0,0.2)', fontSize: '0.75rem', color: '#F28C00' }}>
          <strong>ADMIN CONSOLE</strong> | Lonand, Satara
        </div>

        {/* Navigation list */}
        <ul className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Sidebar Footer with user info & logout */}
        <div className="sidebar-footer">
          <Link 
            to="/" 
            className="d-flex align-items-center justify-content-between p-2 mb-2 text-white text-decoration-none rounded"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', fontSize: '0.82rem' }}
          >
            <span className="d-flex align-items-center gap-2">
              <Globe size={16} color="#F28C00" />
              <span>Back to Public Website</span>
            </span>
            <ChevronRight size={14} />
          </Link>

          <div className="d-flex align-items-center justify-content-between pt-2">
            <div className="d-flex flex-column text-truncate" style={{ maxWidth: '140px' }}>
              <span className="text-white fw-bold text-truncate" style={{ fontSize: '0.85rem' }}>
                {user?.name || 'VEDA Admin'}
              </span>
              <span className="text-light-cream text-truncate" style={{ fontSize: '0.72rem', color: '#F7EEE6' }}>
                vedaenterprises05
              </span>
            </div>
            <button 
              onClick={handleLogout}
              className="btn btn-outline-danger btn-sm p-1 text-white border-0"
              title="Logout"
              style={{ backgroundColor: 'rgba(220, 53, 69, 0.2)' }}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Backdrop for mobile */}
      {isOpen && <div className="admin-backdrop d-lg-none" onClick={onClose} />}
    </>
  );
};

export default AdminSidebar;
