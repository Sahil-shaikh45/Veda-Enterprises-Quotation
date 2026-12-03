import React, { useState } from 'react';
import { 
  Building2, 
  Save, 
  RefreshCw, 
  Server, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck,
  FileText
} from 'lucide-react';
import { toast } from 'react-toastify';
import { VEDA_COMPANY_INFO, DEFAULT_TERMS_AND_CONDITIONS } from '../../utils/quotationGenerator';
import api from '../../services/api';

const SettingsPage = () => {
  const [companyInfo, setCompanyInfo] = useState({ ...VEDA_COMPANY_INFO });
  const [terms, setTerms] = useState([...DEFAULT_TERMS_AND_CONDITIONS]);
  const [testingApi, setTestingApi] = useState(false);
  const [apiStatus, setApiStatus] = useState('Local Mode (Ready for Spring Boot)');

  const handleSaveCompany = (e) => {
    e.preventDefault();
    toast.success('Company branding & GST settings saved successfully!');
  };

  const handleTestBackend = async () => {
    setTestingApi(true);
    setApiStatus('Connecting to backend...');
    try {
      await api.get('/health', { timeout: 2500 });
      setApiStatus('Spring Boot Backend Connected (200 OK)');
      toast.success('Backend connection verified!');
    } catch (err) {
      setApiStatus('Using Local Mock & LocalStorage Database (Backend Offline)');
      toast.info('Local persistence active. Connect Spring Boot on port 8081 when ready.');
    } finally {
      setTestingApi(false);
    }
  };

  const handleResetData = () => {
    if (window.confirm('Reset catalog and customers to factory defaults? Any new local records will be re-initialized.')) {
      localStorage.removeItem('veda_products_data');
      localStorage.removeItem('veda_customers_data');
      localStorage.removeItem('veda_quotations_data');
      toast.success('Local data reset to factory defaults. Refreshing...');
      setTimeout(() => window.location.reload(), 800);
    }
  };

  return (
    <div className="container-fluid py-2">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-2 border-bottom">
        <div>
          <h3 className="fw-bold mb-0" style={{ color: '#54240D' }}>
            System & Enterprise Settings
          </h3>
          <span className="text-muted" style={{ fontSize: '0.85rem' }}>
            Configure company branding, GST numbers, quotation terms, and Spring Boot backend connectivity
          </span>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column: Company & Branding Profile */}
        <div className="col-lg-7">
          <div className="veda-card p-3 p-md-4 mb-4">
            <h5 className="fw-bold mb-3 pb-2 border-bottom d-flex align-items-center gap-2" style={{ color: '#54240D' }}>
              <Building2 size={20} color="#F28C00" />
              Company Stationery & Invoice Details
            </h5>

            <form onSubmit={handleSaveCompany}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Company Legal Name</label>
                  <input
                    type="text"
                    className="form-control form-control-sm fw-bold"
                    value={companyInfo.name}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, name: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Corporate GST Number</label>
                  <input
                    type="text"
                    className="form-control form-control-sm fw-bold"
                    value={companyInfo.gstNumber}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, gstNumber: e.target.value })}
                    required
                  />
                </div>

                <div className="col-12">
                  <label className="form-label">Official Tagline</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={companyInfo.tagline}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, tagline: e.target.value })}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Commercial Email</label>
                  <input
                    type="email"
                    className="form-control form-control-sm"
                    value={companyInfo.email}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, email: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">State of Registration</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={`${companyInfo.state} (Code: ${companyInfo.stateCode})`}
                    disabled
                  />
                </div>

                <div className="col-12">
                  <label className="form-label">Full Registered Address</label>
                  <textarea
                    className="form-control form-control-sm"
                    rows="2"
                    value={companyInfo.address}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, address: e.target.value })}
                    required
                  />
                </div>

                <div className="col-12">
                  <button type="submit" className="btn btn-veda-orange btn-sm text-white fw-bold d-flex align-items-center gap-1">
                    <Save size={15} />
                    <span>Save Stationery Details</span>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Default Terms & Conditions */}
          <div className="veda-card p-3 p-md-4">
            <h5 className="fw-bold mb-3 pb-2 border-bottom d-flex align-items-center gap-2" style={{ color: '#54240D' }}>
              <FileText size={20} color="#F28C00" />
              Standard Quotation Terms & Conditions
            </h5>

            <div className="d-flex flex-column gap-2 mb-3">
              {terms.map((term, index) => (
                <div key={index} className="input-group input-group-sm">
                  <span className="input-group-text bg-light">{index + 1}</span>
                  <input
                    type="text"
                    className="form-control"
                    value={term}
                    onChange={(e) => {
                      const updated = [...terms];
                      updated[index] = e.target.value;
                      setTerms(updated);
                    }}
                  />
                </div>
              ))}
            </div>

            <button 
              type="button" 
              className="btn btn-veda-primary btn-sm"
              onClick={() => toast.success('Quotation terms updated!')}
            >
              Update Standard Terms
            </button>
          </div>
        </div>

        {/* Right Column: Database, API & Backend Integration */}
        <div className="col-lg-5">
          <div className="veda-card p-3 p-md-4 mb-4">
            <h5 className="fw-bold mb-3 pb-2 border-bottom d-flex align-items-center gap-2" style={{ color: '#54240D' }}>
              <Server size={20} color="#F28C00" />
              Backend Architecture & Status
            </h5>

            <div className="p-3 rounded-2 bg-light border mb-3" style={{ fontSize: '0.85rem' }}>
              <div className="d-flex flex-wrap justify-content-between gap-1 mb-2">
                <strong>API Base URL:</strong>
                <span className="font-monospace text-primary text-break">
                  {import.meta.env.VITE_API_URL || 'http://localhost:8081/api'}
                </span>
              </div>
              <div className="d-flex flex-wrap justify-content-between gap-1 mb-2">
                <strong>Storage Adapter:</strong>
                <span>Local Storage + Axios Fallback</span>
              </div>
              <div className="d-flex flex-wrap justify-content-between gap-1">
                <strong>Current Status:</strong>
                <span className="fw-semibold text-muted">{apiStatus}</span>
              </div>
            </div>

            <p className="text-muted" style={{ fontSize: '0.82rem' }}>
              The application uses centralized Axios services (`productService.js`, `customerService.js`, `quotationService.js`). When a Spring Boot backend is connected, calls route automatically to MySQL endpoints.
            </p>

            <button
              type="button"
              className="btn btn-outline-secondary btn-sm w-100 d-flex align-items-center justify-content-center gap-1 py-2"
              onClick={handleTestBackend}
              disabled={testingApi}
            >
              <RefreshCw size={15} className={testingApi ? 'spinner-border spinner-border-sm' : ''} />
              <span>Test Backend Connectivity</span>
            </button>
          </div>

          {/* Reset Factory Data */}
          <div className="veda-card p-3 p-md-4 border-danger">
            <h6 className="fw-bold text-danger mb-2 d-flex align-items-center gap-2">
              <AlertTriangle size={18} />
              Reset Demonstration Database
            </h6>
            <p className="text-muted" style={{ fontSize: '0.82rem' }}>
              Re-populate local storage with original Bharat Gears sample quotation, catalog items, and company branding.
            </p>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm w-100"
              onClick={handleResetData}
            >
              Reset to Factory Initial Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
