import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, FileCheck, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="pt-5 pb-3 text-white" style={{ backgroundColor: '#54240D', borderTop: '4px solid #F28C00' }}>
      <div className="container py-4">
        <div className="row g-4">
          {/* Brand info */}
          <div className="col-lg-4 col-md-6">
            <div className="bg-white p-2 rounded-2 d-inline-block mb-3" style={{ maxWidth: '240px' }}>
              <img 
                src="/veda_logo.png" 
                alt="VEDA Enterprises Logo" 
                className="img-fluid"
                style={{ maxHeight: '44px', width: 'auto', display: 'block' }}
              />
            </div>
            <p className="text-light-cream mb-3" style={{ color: '#F7EEE6', fontSize: '0.92rem' }}>
              <strong>VEDA ENTERPRISES</strong> is a trusted industrial procurement partner, specializing in tooling, industrial consumables, safety gear and customized corporate solutions.
            </p>
            <div className="d-flex flex-column gap-2" style={{ fontSize: '0.88rem' }}>
              <div className="d-flex align-items-start gap-2 text-light-cream" style={{ color: '#F7EEE6' }}>
                <MapPin size={18} className="text-secondary-orange mt-1 flex-shrink-0" style={{ color: '#F28C00' }} />
                <span>At. Tirupati Colony, Near Alka Hospital, Lonand, Tal. Khandala, Dist. Satara, Maharashtra, India - 415521</span>
              </div>
              <div className="d-flex align-items-center gap-2 text-light-cream min-w-0" style={{ color: '#F7EEE6' }}>
                <Mail size={18} className="text-secondary-orange flex-shrink-0" style={{ color: '#F28C00' }} />
                <a href="mailto:vedaenterprises05@gmail.com" className="text-white text-decoration-none text-break">
                  vedaenterprises05@gmail.com
                </a>
              </div>
              <div className="d-flex align-items-center gap-2 mt-2">
                <span className="badge px-3 py-2 fw-semibold" style={{ backgroundColor: '#F28C00', color: '#FFFFFF', fontSize: '0.82rem' }}>
                  GSTIN: 27CMBPN7763A1Z2
                </span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="col-lg-2 col-md-6 col-sm-6 col-12">
            <h6 className="text-uppercase fw-bold mb-3" style={{ color: '#F28C00', letterSpacing: '0.05em' }}>
              Navigation
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.9rem' }}>
              <li>
                <Link to="/" className="text-light text-decoration-none hover-orange">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-light text-decoration-none hover-orange">About Us</Link>
              </li>
              <li>
                <Link to="/products" className="text-light text-decoration-none hover-orange">Products</Link>
              </li>
              <li>
                <Link to="/services" className="text-light text-decoration-none hover-orange">Services</Link>
              </li>
              <li>
                <Link to="/customers" className="text-light text-decoration-none hover-orange">Our Customers</Link>
              </li>
              <li>
                <Link to="/contact" className="text-light text-decoration-none hover-orange">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="col-lg-3 col-md-6 col-sm-6 col-12">
            <h6 className="text-uppercase fw-bold mb-3" style={{ color: '#F28C00', letterSpacing: '0.05em' }}>
              Product Categories
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.9rem' }}>
              <li><Link to="/products?category=Industrial+Consumables" className="text-light text-decoration-none">Industrial Consumables</Link></li>
              <li><Link to="/products?category=Stationery+Materials" className="text-light text-decoration-none">Stationery Materials</Link></li>
              <li><Link to="/products?category=Safety+Equipment" className="text-light text-decoration-none">Safety Equipment (PPE)</Link></li>
              <li><Link to="/products?category=Office+Supplies" className="text-light text-decoration-none">Office Supplies</Link></li>
              <li><Link to="/products?category=Industrial+Tools" className="text-light text-decoration-none">Industrial Tools & Gauges</Link></li>
              <li><Link to="/products?category=General+Supplies" className="text-light text-decoration-none">General Packaging & Supplies</Link></li>
            </ul>
          </div>

          {/* Quotation Management & Portal */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-uppercase fw-bold mb-3" style={{ color: '#F28C00', letterSpacing: '0.05em' }}>
              Quotation Portal
            </h6>
            <p className="text-light-cream mb-3" style={{ color: '#F7EEE6', fontSize: '0.88rem' }}>
              Create instant GST-compliant corporate quotations, download formal A4 PDFs, and track quotation lifecycles.
            </p>
            <div className="d-flex flex-column gap-2">
              <Link to="/quotations/create" className="btn btn-veda-orange btn-sm text-white fw-bold py-2">
                Create New Quotation
              </Link>
              <Link to="/admin" className="btn btn-outline-light btn-sm fw-semibold py-2">
                Admin Dashboard
              </Link>
            </div>
            <div className="mt-3 pt-3 border-top border-secondary d-flex align-items-center gap-3 text-light-cream" style={{ fontSize: '0.75rem' }}>
              <span className="d-flex align-items-center gap-1">
                <ShieldCheck size={14} color="#F28C00" /> GST Verified
              </span>
              <span className="d-flex align-items-center gap-1">
                <Award size={14} color="#F28C00" /> Quality Assured
              </span>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-5 pt-3 border-top border-secondary text-center text-light-cream" style={{ fontSize: '0.82rem', color: '#F7EEE6' }}>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
            <div>
              &copy; {new Date().getFullYear()} <strong>VEDA ENTERPRISES</strong>. All Rights Reserved. Complete Industrial Supply, Tooling & Efficient Solutions.
            </div>
            <div>
              Designed & Built for High-Performance Industrial Operations
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
