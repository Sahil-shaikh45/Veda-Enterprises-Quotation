import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Clock, 
  Award, 
  Wrench, 
  Layers, 
  Package, 
  Truck, 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  Building2, 
  PhoneCall, 
  Mail, 
  MapPin, 
  ChevronRight,
  TrendingUp,
  Factory
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../../services/productService';

const HomePage = () => {
  const industries = [
    { title: 'Automotive & Transmission Gears', desc: 'Precision supply for tier-1 gear manufacturing plants & assembly lines.' },
    { title: 'Heavy Engineering & Foundries', desc: 'High-durability tooling, calipers, safety suits & anti-corrosion materials.' },
    { title: 'Tool Rooms & Precision Machining', desc: 'Micro-measuring gauges, cutting lubricants & specialized hardware.' },
    { title: 'Packaging & Warehouse Logistics', desc: 'Stretch films, VCI rust inhibitors, high-strength strapping & sealing tapes.' },
    { title: 'Industrial Plant Maintenance', desc: 'Fast turnaround consumables, PPE kits, IS-certified safety helmets & jackets.' }
  ];

  const advantages = [
    {
      icon: ShieldCheck,
      title: 'Certified Quality Standards',
      desc: 'All materials undergo stringent quality checks to meet automotive and manufacturing plant standards.'
    },
    {
      icon: Clock,
      title: 'Prompt Regional Delivery',
      desc: 'Immediate dispatch and scheduled local deliveries across Lonand, Khandala, Satara, and Pune MIDC hubs.'
    },
    {
      icon: Wrench,
      title: 'Custom Tooling & Consumables',
      desc: 'Tailored packaging sizes, VCI specifications, and specialized tooling based on client engineering drawings.'
    },
    {
      icon: Award,
      title: 'GST-Compliant Commercials',
      desc: '100% transparent invoicing, item-wise GST breakdowns, and competitive bulk industrial contract rates.'
    }
  ];

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section 
        className="position-relative text-white py-4 py-md-5 veda-hero-section"
        style={{
          background: 'linear-gradient(rgba(84, 36, 13, 0.90), rgba(44, 24, 16, 0.94)), url("https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600&auto=format&fit=crop&q=80") center/cover no-repeat'
        }}
      >
        <div className="container py-3 py-md-5">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-lg-8">
              {/* Original Logo Box in Hero */}
              <div 
                className="bg-white p-2 p-sm-3 rounded-3 d-inline-block shadow-lg mb-3 mb-md-4"
                style={{ maxWidth: '100%' }}
              >
                <img 
                  src="/veda_logo.png" 
                  alt="VEDA ENTERPRISES Logo" 
                  className="veda-hero-logo-img"
                />
              </div>

              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <span className="badge px-3 py-2 text-uppercase fw-bold" style={{ backgroundColor: '#F28C00', color: '#FFFFFF', letterSpacing: '0.05em' }}>
                  Industrial Supply • Tooling • Solutions
                </span>
                <span className="text-light-cream d-none d-sm-inline" style={{ fontSize: '0.88rem' }}>
                  Lonand, Satara, Maharashtra
                </span>
              </div>

              <h1 className="display-4 fw-extrabold text-white mb-3" style={{ lineHeight: 1.15, letterSpacing: '-0.02em' }}>
                Complete Industrial Supply, <br className="d-none d-md-block" />
                <span style={{ color: '#F28C00' }}>Tooling & Efficient Solutions</span>
              </h1>

              <p className="lead text-light-cream mb-4" style={{ maxWidth: '680px', color: '#F7EEE6', fontSize: '1.15rem' }}>
                Your trusted single-source procurement partner for automotive engineering, heavy manufacturing, plant safety equipment, and industrial packaging consumables.
              </p>

              {/* Hero Call to Action Buttons */}
              <div className="d-flex flex-column flex-sm-row flex-wrap align-items-stretch align-items-sm-center gap-3">
                <Link 
                  to="/quotations/create" 
                  className="btn btn-veda-orange btn-lg px-4 py-3 fw-bold text-white shadow d-flex align-items-center justify-content-center gap-2"
                >
                  <FileText size={20} />
                  <span>Get a Quotation</span>
                </Link>

                <Link 
                  to="/products" 
                  className="btn btn-outline-light btn-lg px-4 py-3 fw-semibold d-flex align-items-center justify-content-center gap-2"
                >
                  <Package size={20} />
                  <span>Explore Products</span>
                </Link>
              </div>

              {/* Fast verification pills */}
              <div className="d-flex flex-wrap gap-3 gap-md-4 mt-4 mt-md-5 pt-3 border-top border-secondary text-light-cream" style={{ fontSize: '0.85rem' }}>
                <div className="d-flex align-items-center gap-2">
                  <ShieldCheck size={18} color="#F28C00" className="flex-shrink-0" />
                  <span>Registered GSTIN: <strong>27CMBPN7763A1Z2</strong></span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <Building2 size={18} color="#F28C00" className="flex-shrink-0" />
                  <span>Serving Major Industrial Giants like <strong>Bharat Gears Ltd</strong></span>
                </div>
              </div>
            </div>

            {/* Hero Quick Highlight Card */}
            <div className="col-lg-4 d-none d-lg-block">
              <div 
                className="p-4 rounded-3 text-dark shadow-lg"
                style={{
                  backgroundColor: '#FFF8F0',
                  border: '2px solid #F28C00'
                }}
              >
                <div className="d-flex align-items-center gap-2 pb-3 mb-3 border-bottom border-warning">
                  <Factory size={24} color="#54240D" />
                  <h5 className="fw-bold mb-0" style={{ color: '#54240D' }}>Direct Plant Procurement</h5>
                </div>
                
                <p className="text-muted" style={{ fontSize: '0.88rem' }}>
                  VEDA ENTERPRISES manages recurring scheduled orders, rate contracts, and fast-track tooling consignments directly to your plant store.
                </p>

                <ul className="list-unstyled d-flex flex-column gap-2 mb-4" style={{ fontSize: '0.88rem' }}>
                  <li className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={16} color="#0E7039" />
                    <span>Intra-state & Interstate GST Compliant</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={16} color="#0E7039" />
                    <span>Instant Formal A4 Commercial Quotations</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={16} color="#0E7039" />
                    <span>Dedicated Technical Account Management</span>
                  </li>
                </ul>

                <Link 
                  to="/contact" 
                  className="btn btn-veda-primary w-100 fw-semibold d-flex justify-content-between align-items-center"
                >
                  <span>Connect with Sales</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION OVERVIEW */}
      <section className="py-5" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#F7EEE6', color: '#54240D', border: '1px solid #E8DDD2' }}>
                ABOUT VEDA ENTERPRISES
              </span>
              <h2 className="display-6 fw-bold mb-3" style={{ color: '#54240D' }}>
                Reliable Partner in Industrial Tooling, Packaging & Factory Supplies
              </h2>
              <p className="text-secondary mb-3">
                Based in Lonand, Taluka Khandala, District Satara (Maharashtra), <strong>VEDA ENTERPRISES</strong> was founded with a singular mission: to provide precision tooling, industrial consumables, and certified safety equipment to modern manufacturing plants with zero supply delays.
              </p>
              <p className="text-secondary mb-4">
                We bridge the gap between heavy industry requirements and dependable local distribution. Whether you require stretch film packaging, anti-corrosive VCI bags, digital calipers, or high-grade workshop tools, we provide vetted products that preserve machine uptime and packaging integrity.
              </p>

              <div className="row g-3 mb-4">
                <div className="col-sm-6">
                  <div className="p-3 rounded-2" style={{ backgroundColor: '#FFF8F0', borderLeft: '4px solid #F28C00' }}>
                    <h6 className="fw-bold mb-1" style={{ color: '#54240D' }}>100% Tax Compliant</h6>
                    <small className="text-muted">Item-wise GST calculations, transparent billing & formal PO records.</small>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="p-3 rounded-2" style={{ backgroundColor: '#FFF8F0', borderLeft: '4px solid #54240D' }}>
                    <h6 className="fw-bold mb-1" style={{ color: '#54240D' }}>Local Lonand Hub</h6>
                    <small className="text-muted">Proximity to Khandala & Satara MIDC industrial belts for rapid dispatch.</small>
                  </div>
                </div>
              </div>

              <Link to="/about" className="btn btn-veda-outline d-inline-flex align-items-center gap-2">
                <span>Read Full Company Profile</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="col-lg-6">
              <div className="position-relative">
                <img 
                  src="https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?w=800&auto=format&fit=crop&q=80" 
                  alt="Industrial Machinery & Tooling" 
                  className="img-fluid rounded-3 shadow-lg"
                  style={{ maxHeight: '440px', width: '100%', objectFit: 'cover' }}
                />
                <div 
                  className="position-absolute bottom-0 start-0 m-3 p-3 rounded-2 text-white shadow-lg d-none d-sm-block"
                  style={{ backgroundColor: '#54240D', borderLeft: '5px solid #F28C00', maxWidth: '300px' }}
                >
                  <div className="fw-bold" style={{ fontSize: '0.95rem' }}>Trusted by Leading Plants</div>
                  <div className="text-light-cream" style={{ fontSize: '0.78rem' }}>
                    Supplying Bharat Gears Limited and regional tier-1 automotive manufacturing units.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES SHOWCASE */}
      <section className="py-5" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="container py-4">
          <div className="text-center mb-5" style={{ maxWidth: '700px', margin: '0 auto' }}>
            <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#F28C00', color: '#FFFFFF' }}>
              OUR PRODUCT SPECTRUM
            </span>
            <h2 className="display-6 fw-bold" style={{ color: '#54240D' }}>
              Comprehensive Industrial Portfolio
            </h2>
            <p className="text-muted">
              From day-to-day plant consumables to precision inspection tooling, explore our curated categories tailored for heavy manufacturing.
            </p>
          </div>

          <div className="row g-4">
            {PRODUCT_CATEGORIES.map((category, idx) => {
              const images = [
                'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=500&auto=format&fit=crop&q=60',
                'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500&auto=format&fit=crop&q=60',
                'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?w=500&auto=format&fit=crop&q=60',
                'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop&q=60',
                'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=500&auto=format&fit=crop&q=60',
                'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=500&auto=format&fit=crop&q=60'
              ];

              return (
                <div key={category} className="col-lg-4 col-md-6">
                  <div className="veda-card h-100 overflow-hidden veda-card-hover d-flex flex-column justify-content-between">
                    <div>
                      <div style={{ height: '180px', overflow: 'hidden' }}>
                        <img 
                          src={images[idx % images.length]} 
                          alt={category} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <div className="p-3">
                        <h5 className="fw-bold mb-2" style={{ color: '#54240D' }}>
                          {category}
                        </h5>
                        <p className="text-muted" style={{ fontSize: '0.85rem' }}>
                          Premium quality materials supplied with batch certificates, technical datasheets, and customizable bulk order packaging.
                        </p>
                      </div>
                    </div>
                    <div className="p-3 pt-0">
                      <Link 
                        to={`/products?category=${encodeURIComponent(category)}`} 
                        className="btn btn-sm btn-veda-subtle w-100 d-flex justify-content-between align-items-center"
                      >
                        <span>View Catalog Items</span>
                        <ChevronRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-5">
            <Link to="/products" className="btn btn-veda-primary px-4 py-2">
              Browse All Products in Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION (Matching the brochure banner!) */}
      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="text-center mb-5" style={{ maxWidth: '700px', margin: '0 auto' }}>
            <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#54240D', color: '#FFFFFF' }}>
              WHY CHOOSE US?
            </span>
            <h2 className="display-6 fw-bold" style={{ color: '#54240D' }}>
              The VEDA Advantage for Industrial Plants
            </h2>
            <p className="text-muted">
              Looking for a dependable supply partner you can trust? Here is why leading manufacturing plants rely on VEDA ENTERPRISES.
            </p>
          </div>

          <div className="row g-4">
            {advantages.map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <div key={idx} className="col-lg-3 col-md-6">
                  <div className="p-4 rounded-3 h-100 veda-card-hover text-center" style={{ backgroundColor: '#FDFBFA', border: '1px solid #E8DDD2' }}>
                    <div 
                      className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 shadow-sm"
                      style={{ width: '64px', height: '64px', backgroundColor: '#54240D', color: '#F28C00' }}
                    >
                      <Icon size={30} />
                    </div>
                    <h5 className="fw-bold mb-2" style={{ color: '#54240D', fontSize: '1.05rem' }}>
                      {adv.title}
                    </h5>
                    <p className="text-muted mb-0" style={{ fontSize: '0.86rem' }}>
                      {adv.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES WE SERVE */}
      <section className="py-5 text-white" style={{ backgroundColor: '#54240D' }}>
        <div className="container py-4">
          <div className="row align-items-center g-4">
            <div className="col-lg-5">
              <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#F28C00', color: '#FFFFFF' }}>
                SECTOR EXPERTISE
              </span>
              <h2 className="display-6 fw-bold text-white mb-3">
                Industries We Proudly Serve
              </h2>
              <p className="text-light-cream mb-4" style={{ color: '#F7EEE6' }}>
                We understand the tight tolerances, continuous plant runtimes, and safety protocols of heavy manufacturing. Our logistics network ensures critical tooling and consumables arrive exactly when needed.
              </p>
              <Link to="/quotations/create" className="btn btn-veda-orange text-white fw-bold px-4 py-2">
                Generate Custom Plant Quotation
              </Link>
            </div>

            <div className="col-lg-7">
              <div className="d-flex flex-column gap-3">
                {industries.map((ind, i) => (
                  <div 
                    key={i} 
                    className="p-3 rounded-2 d-flex align-items-start gap-3"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', borderLeft: '4px solid #F28C00' }}
                  >
                    <CheckCircle2 size={22} color="#F28C00" className="mt-1 flex-shrink-0" />
                    <div>
                      <h6 className="fw-bold text-white mb-1">{ind.title}</h6>
                      <p className="mb-0 text-light-cream" style={{ color: '#F7EEE6', fontSize: '0.84rem' }}>
                        {ind.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CLIENT / BHARAT GEARS SPOTLIGHT */}
      <section className="py-5" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container py-4">
          <div className="p-4 p-md-5 rounded-3 shadow-sm border" style={{ backgroundColor: '#FFF8F0', borderColor: '#E8DDD2' }}>
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#54240D', color: '#FFFFFF' }}>
                  FEATURED CLIENT RELATIONSHIP
                </span>
                <h3 className="fw-bold mb-2" style={{ color: '#54240D' }}>
                  BHARAT GEARS LIMITED — Lonand Plant
                </h3>
                <p className="text-secondary mb-3">
                  Delivering regular quality consumables, packaging solutions, and safety gear to Bharat Gears Limited (Quality & Stores Department) located at Belacha Mala Road, Lonand, Satara.
                </p>
                <div className="d-flex flex-wrap gap-2 gap-md-4 text-muted" style={{ fontSize: '0.86rem' }}>
                  <span><strong>Department:</strong> Quality Inspection</span>
                  <span><strong>Plant Code:</strong> Lonand Gat No. 232/2</span>
                  <span><strong>Status:</strong> Active Supply Partner</span>
                </div>
              </div>

              <div className="col-lg-4 text-lg-end">
                <Link to="/customers" className="btn btn-veda-primary px-4 py-2 w-100 w-sm-auto">
                  View All Customers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CONTACT CALLOUT */}
      <section className="py-5" style={{ backgroundColor: '#F7EEE6' }}>
        <div className="container text-center py-4">
          <h2 className="fw-bold mb-3" style={{ color: '#54240D' }}>
            Ready to Streamline Your Plant Procurement?
          </h2>
          <p className="text-muted mb-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Get instant commercial quotations, compare rates, or speak with our sales engineers in Lonand today.
          </p>
          <div className="d-flex flex-column flex-sm-row flex-wrap justify-content-center gap-3">
            <Link to="/quotations/create" className="btn btn-veda-orange text-white px-4 py-2 fw-bold shadow">
              Create Quotation Online
            </Link>
            <Link to="/contact" className="btn btn-veda-outline px-4 py-2 fw-semibold">
              Contact Sales Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
