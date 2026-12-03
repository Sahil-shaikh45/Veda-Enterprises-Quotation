import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  Wrench, 
  ShieldCheck, 
  Truck, 
  Layers, 
  CheckCircle2, 
  ArrowRight,
  Clock,
  Settings2,
  FileCheck
} from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: Package,
      title: 'Bulk Industrial Consumables Supply',
      desc: 'Annual rate contracts and reliable scheduled delivery for packaging films, poly bags, strapping materials, markers, and plant maintenance lubricants.',
      features: ['Scheduled monthly consignments', 'Price stability on long-term contracts', 'Custom reel sizes & micron thicknesses']
    },
    {
      icon: Wrench,
      title: 'Precision Tooling & Measuring Gauges',
      desc: 'Sourcing and supply of workshop instruments, hardened stainless steel digital calipers, feeler gauges, thread gauges, and machine shop cutters.',
      features: ['Manufacturer test certificates', '0.01mm resolution digital instruments', 'High wear resistance tooling']
    },
    {
      icon: Layers,
      title: 'Anti-Corrosion Packaging & VCI Systems',
      desc: 'Specialized corrosion protection poly bags, stretch wrap, and moisture barrier tarpaulins engineered specifically for metal automotive components.',
      features: ['Active vapor corrosion inhibitors (VCI)', 'Multi-metal protection', 'Long-term maritime shipping grade']
    },
    {
      icon: Settings2,
      title: 'Vendor Managed Inventory (VMI)',
      desc: 'We monitor your stock levels on-site or via scheduled reports, ensuring safety buffer quantities are perpetually maintained inside your plant store.',
      features: ['Zero production line downtime', 'Automated re-order triggers', 'Consignment stocking options']
    },
    {
      icon: ShieldCheck,
      title: 'Plant Safety Equipment & PPE Audits',
      desc: 'Certified personal protective equipment (PPE) including IS:2925 safety helmets, EN471 reflective jackets, cut-resistant nitrile gloves, and eye protection.',
      features: ['Mandatory compliance with factory safety acts', 'Ergonomic designs for operator comfort', 'Batch-tested impact resistance']
    },
    {
      icon: Truck,
      title: 'Express Regional Delivery Service',
      desc: 'Direct dispatch to factory gates across Lonand, Khandala, Satara MIDC, Shirwal, and Pune industrial corridors.',
      features: ['Same-day emergency dispatch capability', 'Safe material handling & vehicle tracking', 'Doorstep unloading at stores']
    }
  ];

  return (
    <div className="services-page">
      {/* Header Banner */}
      <section className="py-4 py-md-5 text-white" style={{ backgroundColor: '#54240D', borderBottom: '4px solid #F28C00' }}>
        <div className="container py-2 py-md-4">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#F28C00', color: '#FFFFFF' }}>
                INDUSTRIAL SERVICES & CAPABILITIES
              </span>
              <h1 className="display-5 fw-bold mb-2">Our Specialized Solutions</h1>
              <p className="lead text-light-cream mb-0" style={{ color: '#F7EEE6' }}>
                End-to-end procurement, inventory buffering, tooling supplies, and customized factory floor packaging.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <Link to="/quotations/create" className="btn btn-veda-orange text-white fw-bold px-4 py-2 shadow w-100 w-sm-auto">
                Request Service Quotation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="text-center mb-5" style={{ maxWidth: '650px', margin: '0 auto' }}>
            <h2 className="fw-bold" style={{ color: '#54240D' }}>
              Engineered Solutions for Modern Manufacturing
            </h2>
            <p className="text-muted">
              We provide more than just off-the-shelf items: we deliver structured supply agreements that cut operational friction and protect finished goods.
            </p>
          </div>

          <div className="row g-4">
            {services.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div key={idx} className="col-lg-4 col-md-6">
                  <div className="veda-card p-4 h-100 veda-card-hover d-flex flex-column justify-content-between">
                    <div>
                      <div 
                        className="rounded-3 d-inline-flex align-items-center justify-content-center p-3 mb-3"
                        style={{ backgroundColor: 'rgba(84, 36, 13, 0.08)', color: '#54240D' }}
                      >
                        <Icon size={28} />
                      </div>
                      <h5 className="fw-bold mb-2" style={{ color: '#54240D' }}>
                        {srv.title}
                      </h5>
                      <p className="text-muted mb-3" style={{ fontSize: '0.86rem', lineHeight: '1.5' }}>
                        {srv.desc}
                      </p>
                      <ul className="list-unstyled d-flex flex-column gap-2 mb-4" style={{ fontSize: '0.82rem' }}>
                        {srv.features.map((feat, fIdx) => (
                          <li key={fIdx} className="d-flex align-items-center gap-2 text-dark">
                            <CheckCircle2 size={14} color="#0E7039" className="flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link 
                      to="/quotations/create" 
                      className="btn btn-sm btn-veda-subtle w-100 d-flex justify-content-between align-items-center"
                    >
                      <span>Inquire for Rate Contract</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Workflow Section */}
      <section className="py-5" style={{ backgroundColor: '#FFF8F0', borderTop: '1px solid #E8DDD2' }}>
        <div className="container py-4">
          <div className="text-center mb-5" style={{ maxWidth: '650px', margin: '0 auto' }}>
            <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#54240D', color: '#FFFFFF' }}>
              HOW IT WORKS
            </span>
            <h2 className="fw-bold" style={{ color: '#54240D' }}>
              Our 4-Step Procurement Workflow
            </h2>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-3 col-sm-6">
              <div className="p-3">
                <div 
                  className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold text-white mb-3"
                  style={{ width: '56px', height: '56px', backgroundColor: '#54240D', fontSize: '1.2rem' }}
                >
                  1
                </div>
                <h6 className="fw-bold" style={{ color: '#54240D' }}>Requirement / PO</h6>
                <p className="text-muted" style={{ fontSize: '0.82rem' }}>
                  Share part numbers, specifications, monthly consumption, or engineering drawings.
                </p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="p-3">
                <div 
                  className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold text-white mb-3"
                  style={{ width: '56px', height: '56px', backgroundColor: '#F28C00', fontSize: '1.2rem' }}
                >
                  2
                </div>
                <h6 className="fw-bold" style={{ color: '#54240D' }}>Formal A4 Quotation</h6>
                <p className="text-muted" style={{ fontSize: '0.82rem' }}>
                  Instant digital quotation with itemized GST, lead time, and payment credit terms.
                </p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="p-3">
                <div 
                  className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold text-white mb-3"
                  style={{ width: '56px', height: '56px', backgroundColor: '#54240D', fontSize: '1.2rem' }}
                >
                  3
                </div>
                <h6 className="fw-bold" style={{ color: '#54240D' }}>Quality Inspection</h6>
                <p className="text-muted" style={{ fontSize: '0.82rem' }}>
                  Verification of dimensions, certificates, and protective packaging prior to dispatch.
                </p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="p-3">
                <div 
                  className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold text-white mb-3"
                  style={{ width: '56px', height: '56px', backgroundColor: '#F28C00', fontSize: '1.2rem' }}
                >
                  4
                </div>
                <h6 className="fw-bold" style={{ color: '#54240D' }}>Factory Gate Delivery</h6>
                <p className="text-muted" style={{ fontSize: '0.82rem' }}>
                  Timely delivery to plant stores with original delivery challan and tax invoice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
