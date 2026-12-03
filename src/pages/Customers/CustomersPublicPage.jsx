import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Award, ShieldCheck, MapPin, Phone, Mail, CheckCircle2, Star } from 'lucide-react';
import { INITIAL_CUSTOMERS } from '../../services/customerService';

const CustomersPublicPage = () => {
  return (
    <div className="customers-public-page">
      {/* Header Banner */}
      <section className="py-5 text-white" style={{ backgroundColor: '#54240D', borderBottom: '4px solid #F28C00' }}>
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#F28C00', color: '#FFFFFF' }}>
                CLIENT RELATIONSHIPS
              </span>
              <h1 className="display-5 fw-bold mb-2">Our Corporate Customers</h1>
              <p className="lead text-light-cream mb-0" style={{ color: '#F7EEE6' }}>
                Supplying premier automotive, transmission, and heavy engineering facilities with zero defect tolerance.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <Link to="/contact" className="btn btn-veda-orange text-white fw-bold px-4 py-2 shadow">
                Become a Corporate Client
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Clients Showcase */}
      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="row g-4">
            {INITIAL_CUSTOMERS.map((cust) => (
              <div key={cust.id} className="col-lg-4 col-md-6">
                <div className="veda-card p-4 h-100 veda-card-hover d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div 
                        className="rounded-3 p-3 text-white d-flex align-items-center justify-content-center shadow-sm flex-shrink-0"
                        style={{ backgroundColor: '#54240D', width: '56px', height: '56px' }}
                      >
                        <Building2 size={30} color="#F28C00" />
                      </div>
                      <div className="min-w-0">
                        <h5 className="fw-bold mb-1 text-break" style={{ color: '#54240D' }}>
                          {cust.companyName}
                        </h5>
                        <span className="badge bg-light text-muted border text-break" style={{ fontSize: '0.72rem' }}>
                          GSTIN: {cust.gstNumber}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-2 mb-3" style={{ backgroundColor: '#FFF8F0', borderLeft: '3px solid #F28C00', fontSize: '0.84rem' }}>
                      <div className="mb-1">
                        <strong>Key Department:</strong> {cust.department || 'Quality & Procurement'}
                      </div>
                      <div className="mb-1">
                        <strong>Primary Contact:</strong> {cust.contactPerson || 'Procurement Officer'}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                        <MapPin size={13} className="d-inline me-1" color="#F28C00" />
                        {cust.billingAddress}
                      </div>
                    </div>

                    <ul className="list-unstyled d-flex flex-column gap-1 mb-3" style={{ fontSize: '0.82rem' }}>
                      <li className="d-flex align-items-center gap-2 text-dark">
                        <CheckCircle2 size={14} color="#0E7039" />
                        <span>Scheduled industrial consumable deliveries</span>
                      </li>
                      <li className="d-flex align-items-center gap-2 text-dark">
                        <CheckCircle2 size={14} color="#0E7039" />
                        <span>Full GST credit & HSN verified billing</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-2 border-top">
                    <Link 
                      to={`/quotations/create`}
                      className="btn btn-sm btn-veda-outline w-100 fw-semibold"
                    >
                      Prepare New Quotation for Account
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Testimonials / Trust Badges */}
      <section className="py-5" style={{ backgroundColor: '#F7EEE6' }}>
        <div className="container py-4">
          <div className="text-center mb-5" style={{ maxWidth: '650px', margin: '0 auto' }}>
            <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#54240D', color: '#FFFFFF' }}>
              CUSTOMER SATISFACTION
            </span>
            <h2 className="fw-bold" style={{ color: '#54240D' }}>
              What Industrial Leaders Value in VEDA
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="veda-card p-4 h-100">
                <div className="d-flex gap-1 text-warning mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#F28C00" color="#F28C00" />)}
                </div>
                <p className="fst-italic text-secondary mb-3" style={{ fontSize: '0.92rem' }}>
                  "VEDA Enterprises has been instrumental in maintaining our packaging and inspection material supplies in Lonand. Their prompt response time and GST-compliant quotation transparency makes commercial sign-offs extremely smooth."
                </p>
                <div className="d-flex align-items-center gap-3">
                  <div className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: '42px', height: '42px', backgroundColor: '#54240D' }}>
                    MK
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0 text-dark">Quality Engineering Team</h6>
                    <small className="text-muted">Automotive Transmission Manufacturing Unit, Lonand</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="veda-card p-4 h-100">
                <div className="d-flex gap-1 text-warning mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#F28C00" color="#F28C00" />)}
                </div>
                <p className="fst-italic text-secondary mb-3" style={{ fontSize: '0.92rem' }}>
                  "Their anti-rust VCI poly bags and custom stretch wrap rolls meet our strict dispatch standards for finished engine components. Having a local supply partner in Khandala taluka saves us critical hours."
                </p>
                <div className="d-flex align-items-center gap-3">
                  <div className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: '42px', height: '42px', backgroundColor: '#F28C00' }}>
                    SP
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0 text-dark">Stores & Inventory Division</h6>
                    <small className="text-muted">Heavy Engineering & Machining Plant, Satara</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomersPublicPage;
