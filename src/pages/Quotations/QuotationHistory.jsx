import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Search, 
  Filter, 
  Eye, 
  Plus, 
  Download, 
  Trash2, 
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { toast } from 'react-toastify';
import { quotationService } from '../../services/quotationService';
import { customerService } from '../../services/customerService';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDisplayDate } from '../../utils/quotationGenerator';

const QuotationHistory = () => {
  const navigate = useNavigate();
  const [quotations, setQuotations] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [customerFilter, setCustomerFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Load data
  const loadData = async () => {
    setLoading(true);
    try {
      const [quots, custs] = await Promise.all([
        quotationService.getAllQuotations(),
        customerService.getAllCustomers()
      ]);
      setQuotations(quots);
      setCustomers(custs);
    } catch (err) {
      console.error('Failed loading quotation history', err);
      toast.error('Failed to load quotation history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Delete handler
  const handleDelete = async (id, quotationNumber) => {
    if (window.confirm(`Are you sure you want to delete Quotation #${quotationNumber}?`)) {
      try {
        await quotationService.deleteQuotation(id);
        setQuotations(quotations.filter(q => q.id !== id && q.quotationNumber !== id));
        toast.success(`Quotation #${quotationNumber} deleted`);
      } catch {
        toast.error('Failed to delete quotation');
      }
    }
  };

  // Filter logic
  const filteredQuotations = quotations.filter(q => {
    // Search
    const searchMatch = !searchTerm || 
      q.quotationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (q.customer?.companyName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (q.customer?.contactPerson || '').toLowerCase().includes(searchTerm.toLowerCase());

    // Customer
    const customerMatch = !customerFilter || 
      q.customer?.id === customerFilter ||
      q.customer?.companyName === customerFilter;

    // Status
    const statusMatch = !statusFilter || q.status === statusFilter;

    // Date range
    const qDate = new Date(q.quotationDate);
    const fromMatch = !dateFrom || qDate >= new Date(dateFrom);
    const toMatch = !dateTo || qDate <= new Date(dateTo);

    return searchMatch && customerMatch && statusMatch && fromMatch && toMatch;
  });

  // Calculate totals of filtered
  const totalValue = filteredQuotations.reduce((acc, q) => acc + (Number(q.grandTotal) || 0), 0);
  const totalGstValue = filteredQuotations.reduce((acc, q) => acc + (Number(q.totalGst) || 0), 0);

  return (
    <div className="container-fluid py-2">
      {/* Page Header */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-2 border-bottom">
        <div>
          <h3 className="fw-bold mb-0" style={{ color: '#54240D' }}>
            Quotation History & Archives
          </h3>
          <span className="text-muted" style={{ fontSize: '0.85rem' }}>
            Track, filter, view and generate PDF documents for all commercial quotations
          </span>
        </div>

        <Link 
          to="/quotations/create" 
          className="btn btn-veda-orange btn-sm text-white d-flex align-items-center justify-content-center gap-1 shadow-sm px-3 w-100 w-sm-auto"
        >
          <Plus size={16} />
          <span>Create New Quotation</span>
        </Link>
      </div>

      {/* Summary Chips */}
      <div className="row g-3 mb-4">
        <div className="col-xl-3 col-sm-6 col-12">
          <div className="stat-card">
            <div>
              <span className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Total Quotations</span>
              <h4 className="fw-bold mb-0 mt-1" style={{ color: '#54240D' }}>{quotations.length}</h4>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: 'rgba(84, 36, 13, 0.1)', color: '#54240D' }}>
              <FileText size={24} />
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-sm-6 col-12">
          <div className="stat-card">
            <div>
              <span className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Approved</span>
              <h4 className="fw-bold mb-0 mt-1 text-success">
                {quotations.filter(q => q.status === 'Approved').length}
              </h4>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: '#E6F7ED', color: '#0E7039' }}>
              <CheckCircle size={24} />
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-sm-6 col-12">
          <div className="stat-card">
            <div>
              <span className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Pending / Sent</span>
              <h4 className="fw-bold mb-0 mt-1" style={{ color: '#B25E00' }}>
                {quotations.filter(q => q.status === 'Sent' || q.status === 'Draft').length}
              </h4>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: '#FFF4E5', color: '#B25E00' }}>
              <Clock size={24} />
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-sm-6 col-12">
          <div className="stat-card">
            <div>
              <span className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Total Quotation Value</span>
              <h5 className="fw-bold mb-0 mt-1" style={{ color: '#54240D' }}>
                {formatCurrency(totalValue, true)}
              </h5>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: 'rgba(242, 140, 0, 0.12)', color: '#F28C00' }}>
              ₹
            </div>
          </div>
        </div>
      </div>

      {/* FILTER CONTROLS */}
      <div className="veda-card p-3 mb-4">
        <div className="row g-2 align-items-end">
          <div className="col-lg-3 col-md-6">
            <label className="form-label">Search Quotation</label>
            <div className="input-group input-group-sm">
              <span className="input-group-text bg-white">
                <Search size={14} color="#8F8078" />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Number, Customer, or Contact..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <label className="form-label">Filter by Customer</label>
            <select
              className="form-select form-select-sm"
              value={customerFilter}
              onChange={(e) => setCustomerFilter(e.target.value)}
            >
              <option value="">All Customers</option>
              {customers.map(c => (
                <option key={c.id} value={c.companyName}>
                  {c.companyName}
                </option>
              ))}
            </select>
          </div>

          <div className="col-lg-2 col-md-4">
            <label className="form-label">Status</label>
            <select
              className="form-select form-select-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="Approved">Approved</option>
              <option value="Sent">Sent</option>
              <option value="Draft">Draft</option>
              <option value="Rejected">Rejected</option>
              <option value="Expired">Expired</option>
            </select>
          </div>

          <div className="col-lg-2 col-md-4">
            <label className="form-label">From Date</label>
            <input
              type="date"
              className="form-control form-control-sm"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </div>

          <div className="col-lg-2 col-md-4">
            <label className="form-label">To Date</label>
            <input
              type="date"
              className="form-control form-control-sm"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>
        </div>

        {(searchTerm || customerFilter || statusFilter || dateFrom || dateTo) && (
          <div className="d-flex justify-content-end mt-2">
            <button
              type="button"
              className="btn btn-link btn-sm text-decoration-none text-danger p-0"
              onClick={() => {
                setSearchTerm('');
                setCustomerFilter('');
                setStatusFilter('');
                setDateFrom('');
                setDateTo('');
              }}
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Mobile Card List (<= 767px) */}
      <div className="d-md-none d-flex flex-column gap-3">
        {filteredQuotations.length > 0 ? (
          filteredQuotations.map((q) => (
            <div key={q.id} className="veda-card p-3">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                <Link
                  to={`/quotations/${q.id || q.quotationNumber}`}
                  className="fw-bold text-decoration-none"
                  style={{ color: '#54240D', fontSize: '1rem' }}
                >
                  #{q.quotationNumber}
                </Link>
                <span className={`badge badge-status-${(q.status || 'Draft').toLowerCase()}`}>
                  {q.status || 'Draft'}
                </span>
              </div>

              <div className="fw-bold text-dark text-break">{q.customer?.companyName || 'N/A'}</div>
              {q.customer?.contactPerson && (
                <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                  Attn: {q.customer.contactPerson}
                </div>
              )}

              <div className="d-flex flex-wrap justify-content-between gap-2 text-muted my-2 py-2 border-top border-bottom" style={{ fontSize: '0.78rem', borderColor: '#F0E6DC' }}>
                <span><strong>Date:</strong> {formatDisplayDate(q.quotationDate)}</span>
                <span><strong>Valid:</strong> {formatDisplayDate(q.validUntil)}</span>
              </div>

              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted" style={{ fontSize: '0.74rem' }}>
                    Taxable: {formatCurrency(q.taxableSubtotal, true)} • GST: {formatCurrency(q.totalGst, true)}
                  </div>
                  <div className="fw-extrabold" style={{ color: '#54240D', fontSize: '1.05rem' }}>
                    {formatCurrency(q.grandTotal, true)}
                  </div>
                </div>
                <div className="d-flex align-items-center gap-1">
                  <Link
                    to={`/quotations/${q.id || q.quotationNumber}`}
                    className="btn btn-outline-secondary btn-sm px-2 py-1 d-flex align-items-center gap-1"
                  >
                    <Eye size={14} />
                    <span>View</span>
                  </Link>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm p-1 border-0"
                    title="Delete Quotation"
                    onClick={() => handleDelete(q.id, q.quotationNumber)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="veda-card p-4 text-center text-muted">
            No quotations match the filter criteria.
          </div>
        )}
      </div>

      {/* Desktop & Tablet QUOTATION TABLE (>= 768px) */}
      <div className="veda-card p-0 overflow-hidden d-none d-md-block">
        <div className="table-responsive">
          <table className="table table-veda align-middle mb-0" style={{ minWidth: '820px' }}>
            <thead>
              <tr>
                <th style={{ width: '8%' }}>Quote No</th>
                <th style={{ width: '24%' }}>Customer Company</th>
                <th style={{ width: '12%' }}>Quote Date</th>
                <th style={{ width: '12%' }}>Valid Until</th>
                <th style={{ width: '12%' }} className="text-end">Taxable Amt</th>
                <th style={{ width: '10%' }} className="text-end">GST Amt</th>
                <th style={{ width: '12%' }} className="text-end">Grand Total</th>
                <th style={{ width: '10%' }} className="text-center">Status</th>
                <th style={{ width: '10%' }} className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuotations.length > 0 ? (
                filteredQuotations.map((q) => (
                  <tr key={q.id}>
                    <td>
                      <Link 
                        to={`/quotations/${q.id || q.quotationNumber}`} 
                        className="fw-bold" 
                        style={{ color: '#54240D' }}
                      >
                        #{q.quotationNumber}
                      </Link>
                    </td>
                    <td>
                      <div className="fw-bold text-dark">
                        {q.customer?.companyName || 'N/A'}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                        {q.customer?.contactPerson ? `Attn: ${q.customer.contactPerson}` : ''}
                      </div>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>
                      {formatDisplayDate(q.quotationDate)}
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>
                      {formatDisplayDate(q.validUntil)}
                    </td>
                    <td className="text-end fw-semibold">
                      {formatCurrency(q.taxableSubtotal, true)}
                    </td>
                    <td className="text-end text-muted" style={{ fontSize: '0.85rem' }}>
                      {formatCurrency(q.totalGst, true)}
                    </td>
                    <td className="text-end fw-extrabold" style={{ color: '#54240D' }}>
                      {formatCurrency(q.grandTotal, true)}
                    </td>
                    <td className="text-center">
                      <span className={`badge badge-status-${(q.status || 'Draft').toLowerCase()}`}>
                        {q.status || 'Draft'}
                      </span>
                    </td>
                    <td className="text-center">
                      <div className="d-flex align-items-center justify-content-center gap-1">
                        <Link
                          to={`/quotations/${q.id || q.quotationNumber}`}
                          className="btn btn-outline-secondary btn-sm p-1"
                          title="View & PDF Preview"
                        >
                          <Eye size={15} />
                        </Link>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm p-1 border-0"
                          title="Delete Quotation"
                          onClick={() => handleDelete(q.id, q.quotationNumber)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="text-center py-5 text-muted">
                    No quotations match the filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default QuotationHistory;
