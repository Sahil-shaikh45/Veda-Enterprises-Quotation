import React from 'react';
import { useForm } from 'react-hook-form';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  Send, 
  ShieldCheck, 
  Building2, 
  FileCheck2,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'react-toastify';
import { VEDA_COMPANY_INFO } from '../../utils/quotationGenerator';

const ContactPage = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    // Simulate brief send
    await new Promise(r => setTimeout(r, 600));
    toast.success('Thank you! Your message has been sent to VEDA Enterprises sales team.');
    reset();
  };

  return (
    <div className="contact-page">
      {/* Header Banner */}
      <section className="py-4 py-md-5 text-white" style={{ backgroundColor: '#54240D', borderBottom: '4px solid #F28C00' }}>
        <div className="container py-2 py-md-4">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#F28C00', color: '#FFFFFF' }}>
                GET IN TOUCH
              </span>
              <h1 className="display-5 fw-bold mb-2">Contact VEDA ENTERPRISES</h1>
              <p className="lead text-light-cream mb-0" style={{ color: '#F7EEE6' }}>
                Have an urgent tooling requirement or need an annual consumable supply quote? Reach out to our Lonand office.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <span className="badge p-2 px-3 fw-semibold text-white border border-warning" style={{ backgroundColor: 'rgba(242, 140, 0, 0.2)' }}>
                GSTIN: 27CMBPN7763A1Z2
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-4 py-md-5 bg-white">
        <div className="container py-2 py-md-4">
          <div className="row g-4 g-lg-5">
            {/* Contact Details Column */}
            <div className="col-lg-5">
              <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#F7EEE6', color: '#54240D' }}>
                HEADQUARTERS
              </span>
              <h2 className="fw-bold mb-3" style={{ color: '#54240D' }}>
                Corporate & Warehouse Office
              </h2>
              <p className="text-secondary mb-4">
                We are strategically based in Lonand, Khandala taluka, providing quick road access to major industrial hubs across Satara, Pune, Baramati, and Shirwal MIDCs.
              </p>

              <div className="d-flex flex-column gap-3 mb-4">
                <div className="d-flex align-items-start gap-3 p-3 rounded-2" style={{ backgroundColor: '#FFF8F0', borderLeft: '4px solid #F28C00' }}>
                  <MapPin size={22} color="#F28C00" className="mt-1 flex-shrink-0" />
                  <div>
                    <h6 className="fw-bold mb-1" style={{ color: '#54240D' }}>Registered Office Address</h6>
                    <div className="text-muted" style={{ fontSize: '0.88rem', lineHeight: '1.4' }}>
                      At. Tirupati Colony, Near Alka Hospital,<br />
                      Lonand, Tal. Khandala, Dist. Satara,<br />
                      Maharashtra, India - 415521.
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 p-3 rounded-2" style={{ backgroundColor: '#FFF8F0', borderLeft: '4px solid #54240D' }}>
                  <Mail size={22} color="#54240D" className="mt-1 flex-shrink-0" />
                  <div className="min-w-0">
                    <h6 className="fw-bold mb-1" style={{ color: '#54240D' }}>Commercial Email</h6>
                    <div className="text-muted" style={{ fontSize: '0.88rem' }}>
                      <a href="mailto:vedaenterprises05@gmail.com" className="text-dark fw-semibold text-decoration-none text-break">
                        vedaenterprises05@gmail.com
                      </a>
                    </div>
                    <small className="text-muted">Direct inbox for Purchase Orders & RFQs</small>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 p-3 rounded-2" style={{ backgroundColor: '#FFF8F0', borderLeft: '4px solid #F28C00' }}>
                  <Clock size={22} color="#F28C00" className="mt-1 flex-shrink-0" />
                  <div>
                    <h6 className="fw-bold mb-1" style={{ color: '#54240D' }}>Business Hours</h6>
                    <div className="text-muted" style={{ fontSize: '0.88rem' }}>
                      Monday – Saturday: 9:00 AM – 7:30 PM<br />
                      Sunday: Plant Emergency Dispatches Only
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-2 border" style={{ backgroundColor: '#FDFBFA', borderColor: '#E8DDD2' }}>
                <div className="fw-bold d-flex align-items-center gap-2 mb-1" style={{ color: '#54240D', fontSize: '0.9rem' }}>
                  <ShieldCheck size={18} color="#0E7039" />
                  <span>GSTIN: 27CMBPN7763A1Z2</span>
                </div>
                <small className="text-muted">
                  State of Registration: Maharashtra (State Code 27). Formal Tax Invoices issued with each consignment.
                </small>
              </div>
            </div>

            {/* Interactive Form Column */}
            <div className="col-lg-7">
              <div className="veda-card p-3 p-sm-4 p-md-5 h-100 shadow-sm" style={{ border: '1.5px solid #E8DDD2' }}>
                <h4 className="fw-bold mb-1" style={{ color: '#54240D' }}>
                  Send an Industrial RFQ / Inquiry
                </h4>
                <p className="text-muted mb-4" style={{ fontSize: '0.88rem' }}>
                  Fill out the form below. Our sales engineer will respond with pricing, specifications, and availability.
                </p>

                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Your Name <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        placeholder="e.g. Manish Kumar"
                        {...register('name', { required: 'Name is required' })}
                      />
                      {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Company / Factory Name <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className={`form-control ${errors.company ? 'is-invalid' : ''}`}
                        placeholder="e.g. Bharat Gears Ltd"
                        {...register('company', { required: 'Company name is required' })}
                      />
                      {errors.company && <div className="invalid-feedback">{errors.company.message}</div>}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Corporate Email <span className="text-danger">*</span></label>
                      <input
                        type="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        placeholder="name@company.com"
                        {...register('email', { 
                          required: 'Email is required',
                          pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                        })}
                      />
                      {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Phone / Mobile Number <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                        placeholder="+91 9822XXXXXX"
                        {...register('phone', { required: 'Phone number is required' })}
                      />
                      {errors.phone && <div className="invalid-feedback">{errors.phone.message}</div>}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Product Category of Interest</label>
                      <select className="form-select" {...register('category')}>
                        <option value="Industrial Consumables">Industrial Consumables (Films, Tapes, VCI)</option>
                        <option value="Industrial Tools">Industrial Tools & Gauges</option>
                        <option value="Safety Equipment">Safety Equipment & PPE</option>
                        <option value="Stationery Materials">Stationery Materials</option>
                        <option value="Annual Rate Contract">Annual Supply Rate Contract</option>
                        <option value="Other">Other Custom Requirement</option>
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Delivery Plant Location</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. Lonand / Satara / Khandala"
                        {...register('location')}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label">Detailed Requirement / Part Specifications</label>
                      <textarea
                        className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                        rows="4"
                        placeholder="Provide details on required item quantities, dimensions, micron specs, or target delivery timeline..."
                        {...register('message', { required: 'Please enter your inquiry details' })}
                      />
                      {errors.message && <div className="invalid-feedback">{errors.message.message}</div>}
                    </div>

                    <div className="col-12 mt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn btn-veda-orange btn-lg w-100 text-white fw-bold shadow d-flex align-items-center justify-content-center gap-2"
                      >
                        <Send size={18} />
                        <span>{isSubmitting ? 'Sending Request...' : 'Submit Commercial Inquiry'}</span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
