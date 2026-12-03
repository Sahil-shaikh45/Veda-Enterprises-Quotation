import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  FileText, 
  LayoutDashboard, 
  Phone, 
  Layers, 
  Users, 
  Menu, 
  X, 
  Mail, 
  MapPin, 
  ArrowRight,
  LogIn
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky-top bg-white shadow-sm border-bottom">
      {/* Top micro-bar with contact info */}
      <div className="bg-dark-brown text-white py-1 px-3 d-none d-md-block" style={{ backgroundColor: '#54240D' }}>
        <div className="container-fluid d-flex flex-wrap justify-content-between align-items-center gap-2 text-xs" style={{ fontSize: '0.8rem' }}>
          <div className="d-flex flex-wrap align-items-center gap-3 gap-lg-4">
            <span className="d-flex align-items-center gap-1 text-light-cream">
              <MapPin size={13} className="text-secondary-orange flex-shrink-0" style={{ color: '#F28C00' }} />
              Lonand, Tal. Khandala, Dist. Satara, Maharashtra
            </span>
            <span className="d-flex align-items-center gap-1 text-light-cream">
              <Mail size={13} className="text-secondary-orange flex-shrink-0" style={{ color: '#F28C00' }} />
              vedaenterprises05@gmail.com
            </span>
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="badge px-2 py-1" style={{ backgroundColor: 'rgba(242, 140, 0, 0.2)', color: '#F28C00', border: '1px solid rgba(242, 140, 0, 0.4)' }}>
              GSTIN: 27CMBPN7763A1Z2
            </span>
            <span className="text-light-cream fw-semibold d-none d-lg-inline">
              Industrial Supply & Tooling Partner
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="navbar navbar-expand-lg navbar-light py-2 px-2 px-sm-3">
        <div className="container-fluid">
          {/* Company Brand Logo */}
          <Link to="/" className="navbar-brand d-flex align-items-center gap-2 py-0 me-2" onClick={closeMenu}>
            <img 
              src="/veda_logo.png" 
              alt="VEDA ENTERPRISES Logo" 
              className="d-inline-block navbar-brand-logo"
            />
          </Link>

          {/* Mobile hamburger */}
          <button 
            className="navbar-toggler border-0 p-1" 
            type="button" 
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            {isOpen ? <X size={26} color="#54240D" /> : <Menu size={26} color="#54240D" />}
          </button>

          {/* Nav links */}
          <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="mainNav">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-semibold">
              <li className="nav-item">
                <NavLink 
                  to="/" 
                  className={({ isActive }) => `nav-link px-3 ${isActive ? 'text-secondary-orange fw-bold active' : 'text-dark-brown'}`}
                  style={({ isActive }) => ({ color: isActive ? '#F28C00' : '#54240D' })}
                  onClick={closeMenu}
                  end
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/about" 
                  className={({ isActive }) => `nav-link px-3 ${isActive ? 'text-secondary-orange fw-bold active' : 'text-dark-brown'}`}
                  style={({ isActive }) => ({ color: isActive ? '#F28C00' : '#54240D' })}
                  onClick={closeMenu}
                >
                  About Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/products" 
                  className={({ isActive }) => `nav-link px-3 ${isActive ? 'text-secondary-orange fw-bold active' : 'text-dark-brown'}`}
                  style={({ isActive }) => ({ color: isActive ? '#F28C00' : '#54240D' })}
                  onClick={closeMenu}
                >
                  Products
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/services" 
                  className={({ isActive }) => `nav-link px-3 ${isActive ? 'text-secondary-orange fw-bold active' : 'text-dark-brown'}`}
                  style={({ isActive }) => ({ color: isActive ? '#F28C00' : '#54240D' })}
                  onClick={closeMenu}
                >
                  Services
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/customers" 
                  className={({ isActive }) => `nav-link px-3 ${isActive ? 'text-secondary-orange fw-bold active' : 'text-dark-brown'}`}
                  style={({ isActive }) => ({ color: isActive ? '#F28C00' : '#54240D' })}
                  onClick={closeMenu}
                >
                  Customers
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/contact" 
                  className={({ isActive }) => `nav-link px-3 ${isActive ? 'text-secondary-orange fw-bold active' : 'text-dark-brown'}`}
                  style={({ isActive }) => ({ color: isActive ? '#F28C00' : '#54240D' })}
                  onClick={closeMenu}
                >
                  Contact
                </NavLink>
              </li>
            </ul>

            {/* Action buttons */}
            <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-2 mt-3 mt-lg-0 pb-2 pb-lg-0">
              <Link 
                to="/quotations/create" 
                className="btn btn-veda-orange btn-sm text-white px-3 py-2 d-flex align-items-center justify-content-center gap-1 shadow-sm"
                onClick={closeMenu}
              >
                <FileText size={16} />
                <span>Create Quotation</span>
              </Link>

              {isAuthenticated ? (
                <Link 
                  to="/admin" 
                  className="btn btn-veda-primary btn-sm px-3 py-2 d-flex align-items-center justify-content-center gap-1 shadow-sm"
                  onClick={closeMenu}
                >
                  <LayoutDashboard size={16} />
                  <span>Admin Dashboard</span>
                </Link>
              ) : (
                <Link 
                  to="/login" 
                  className="btn btn-veda-outline btn-sm px-3 py-2 d-flex align-items-center justify-content-center gap-1"
                  onClick={closeMenu}
                >
                  <LogIn size={16} />
                  <span>Admin Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
