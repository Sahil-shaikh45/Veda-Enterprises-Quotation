import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, Bell, Plus, FileText, User, ShieldCheck } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  // Determine title from route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/admin') return 'Dashboard Overview';
    if (path.includes('/admin/products')) return 'Product Catalog Management';
    if (path.includes('/admin/customers')) return 'Customer Database';
    if (path.includes('/quotations/create')) return 'Create Commercial Quotation';
    if (path.includes('/quotations')) return 'Quotation History & Archives';
    if (path.includes('/admin/reports')) return 'Business Analytics & Reports';
    if (path.includes('/admin/settings')) return 'System & Company Settings';
    return 'Admin Console';
  };

  return (
    <div className="admin-wrapper">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="admin-main">
        {/* Top bar */}
        <header className="admin-topbar">
          <div className="d-flex align-items-center gap-2 gap-sm-3 min-w-0 flex-grow-1">
            <button
              type="button"
              className="btn btn-sm btn-light d-lg-none p-1 border flex-shrink-0"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open Navigation"
            >
              <Menu size={20} color="#54240D" />
            </button>
            <div className="min-w-0">
              <h5 className="mb-0 fw-bold text-truncate admin-topbar-title" style={{ color: '#54240D', fontSize: '1.15rem' }}>
                {getPageTitle()}
              </h5>
              <span className="text-muted d-none d-sm-inline text-truncate" style={{ fontSize: '0.78rem' }}>
                VEDA ENTERPRISES ERP & Quotation System
              </span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2 gap-sm-3 flex-shrink-0">
            <Link 
              to="/quotations/create" 
              className="btn btn-veda-orange btn-sm text-white d-flex align-items-center gap-1 shadow-sm px-2 px-sm-3"
            >
              <Plus size={16} />
              <span className="d-none d-md-inline">New Quotation</span>
            </Link>

            <div className="vr d-none d-sm-block my-2 text-muted" />

            <div className="d-flex align-items-center gap-2 bg-light px-2 py-1 rounded border">
              <div 
                className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
                style={{ width: '32px', height: '32px', backgroundColor: '#54240D', fontSize: '0.85rem' }}
              >
                VE
              </div>
              <div className="d-none d-md-block text-start" style={{ lineHeight: 1.2 }}>
                <span className="d-block fw-bold" style={{ fontSize: '0.82rem', color: '#54240D' }}>
                  {user?.name || 'Administrator'}
                </span>
                <span className="text-success fw-semibold" style={{ fontSize: '0.7rem' }}>
                  ● Active Session
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic page content */}
        <main className="admin-body">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
