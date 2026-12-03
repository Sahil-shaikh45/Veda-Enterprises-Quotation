import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Award, Compass, CheckCircle2, MapPin, Mail, Phone } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="about-page">
      {/* Header Banner */}
      <section className="py-4 py-md-5 text-white" style={{ backgroundColor: '#54240D', borderBottom: '4px solid #F28C00' }}>
        <div className="container py-2 py-md-4">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#F28C00', color: '#FFFFFF' }}>
                CORPORATE PROFILE
              </span>
              <h1 className="display-5 fw-bold mb-2">About VEDA ENTERPRISES</h1>
              <p className="lead text-light-cream mb-0" style={{ color: '#F7EEE6' }}>
                Complete Industrial Supply, Tooling & Efficient Solutions
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <div className="bg-white p-2 rounded-2 d-inline-block shadow-sm">
                <img 
                  src="/veda_logo.png" 
                  alt="VEDA ENTERPRISES Logo" 
                  className="img-fluid"
                  style={{ maxHeight: '48px', width: 'auto' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Story & Values */}
      <section className="py-4 py-md-5 bg-white">
        <div className="container py-2 py-md-4">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#F7EEE6', color: '#54240D' }}>
                OUR STORY
              </span>
              <h2 className="fw-bold mb-3" style={{ color: '#54240D' }}>
                Engineered for Factory Floor Precision & Supply Reliability
              </h2>
              <p className="text-secondary">
                Operating out of <strong>Lonand, Taluka Khandala, District Satara (Maharashtra)</strong>, VEDA ENTERPRISES was established to solve one of the most persistent bottlenecks in modern manufacturing: dependable, timely, and compliant supply of tooling, consumables, and safety equipment.
              </p>
              <p className="text-secondary">
                From precision gear manufacturers like Bharat Gears Limited to foundries, automotive machine shops, and stamping facilities, our clients rely on us for consistent quality, verified GST billing, and responsive technical service.
              </p>

              <div className="p-3 rounded-2 mb-3" style={{ backgroundColor: '#FFF8F0', borderLeft: '4px solid #F28C00' }}>
                <div className="fw-bold" style={{ color: '#54240D' }}>Official Company Registration & Tax Data</div>
                <div className="text-muted mt-1" style={{ fontSize: '0.85rem' }}>
                  <strong>Legal Entity:</strong> VEDA ENTERPRISES<br />
                  <strong>GSTIN:</strong> 27CMBPN7763A1Z2 (Maharashtra)<br />
                  <strong>Address:</strong> At. Tirupati Colony, Near Alka Hospital, Lonand, Tal. Khandala, Dist. Satara, Maharashtra - 415521
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="p-4 rounded-3 h-100 veda-card-hover" style={{ backgroundColor: '#FDFBFA', border: '1px solid #E8DDD2' }}>
                    <Target size={32} color="#F28C00" className="mb-2" />
                    <h5 className="fw-bold" style={{ color: '#54240D' }}>Our Mission</h5>
                    <p className="text-muted mb-0" style={{ fontSize: '0.86rem' }}>
                      To be the foremost dependable single-source industrial procurement partner across Western Maharashtra's manufacturing belt.
                    </p>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="p-4 rounded-3 h-100 veda-card-hover" style={{ backgroundColor: '#FDFBFA', border: '1px solid #E8DDD2' }}>
                    <Compass size={32} color="#54240D" className="mb-2" />
                    <h5 className="fw-bold" style={{ color: '#54240D' }}>Our Vision</h5>
                    <p className="text-muted mb-0" style={{ fontSize: '0.86rem' }}>
                      To pioneer digital quotation transparency, zero-defect material dispatch, and long-term customer partnerships with leading industrial brands.
                    </p>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="p-4 rounded-3 h-100 veda-card-hover" style={{ backgroundColor: '#FDFBFA', border: '1px solid #E8DDD2' }}>
                    <ShieldCheck size={32} color="#0E7039" className="mb-2" />
                    <h5 className="fw-bold" style={{ color: '#54240D' }}>Quality Commitment</h5>
                    <p className="text-muted mb-0" style={{ fontSize: '0.86rem' }}>
                      Rigorous quality checks for all industrial packaging, VCI protective bags, Vernier calipers, and PPE safety equipment.
                    </p>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="p-4 rounded-3 h-100 veda-card-hover" style={{ backgroundColor: '#FDFBFA', border: '1px solid #E8DDD2' }}>
                    <Award size={32} color="#F28C00" className="mb-2" />
                    <h5 className="fw-bold" style={{ color: '#54240D' }}>Local Advantage</h5>
                    <p className="text-muted mb-0" style={{ fontSize: '0.86rem' }}>
                      Physical warehouse and operational presence in Lonand ensures rapid same-day or next-day turnaround for local production lines.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="py-5" style={{ backgroundColor: '#F7EEE6' }}>
        <div className="container py-4">
          <div className="text-center mb-5" style={{ maxWidth: '650px', margin: '0 auto' }}>
            <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#54240D', color: '#FFFFFF' }}>
              OPERATIONAL EXCELLENCE
            </span>
            <h2 className="fw-bold" style={{ color: '#54240D' }}>
              How We Deliver Value to Plant Managers
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="veda-card p-4 h-100">
                <div className="fw-bold mb-2" style={{ color: '#F28C00', fontSize: '1.2rem' }}>01</div>
                <h5 className="fw-bold mb-2" style={{ color: '#54240D' }}>Tailored Stocking & Buffering</h5>
                <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>
                  We maintain buffer stock for critical client items like stretch wrap rolls, VCI corrosion bags, and specialty tapes, eliminating stockouts.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="veda-card p-4 h-100">
                <div className="fw-bold mb-2" style={{ color: '#F28C00', fontSize: '1.2rem' }}>02</div>
                <h5 className="fw-bold mb-2" style={{ color: '#54240D' }}>Compliance & Transparent Invoicing</h5>
                <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>
                  Every quotation and invoice includes precise HSN codes, itemized GST percentages, and formal corporate terms for hassle-free finance approval.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="veda-card p-4 h-100">
                <div className="fw-bold mb-2" style={{ color: '#F28C00', fontSize: '1.2rem' }}>03</div>
                <h5 className="fw-bold mb-2" style={{ color: '#54240D' }}>Technical Sourcing Expertise</h5>
                <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>
                  Our team assists QA, maintenance, and stores engineers in finding equivalent or superior tooling solutions that lower total operational cost.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-5">
            <Link to="/quotations/create" className="btn btn-veda-orange text-white px-4 py-2 fw-bold">
              Request a Corporate Quotation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
