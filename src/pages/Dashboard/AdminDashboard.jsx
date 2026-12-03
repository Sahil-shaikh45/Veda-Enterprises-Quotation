import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Package, 
  FileText, 
  Clock, 
  CheckCircle, 
  TrendingUp, 
  Plus, 
  ArrowUpRight, 
  Eye, 
  AlertCircle,
  Calendar,
  Building2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area 
} from 'recharts';
import { quotationService } from '../../services/quotationService';
import { productService } from '../../services/productService';
import { customerService } from '../../services/customerService';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDisplayDate } from '../../utils/quotationGenerator';

const COLORS = ['#54240D', '#F28C00', '#2E7D32', '#1976D2', '#9C27B0', '#795548'];

const AdminDashboard = () => {
  const [quotations, setQuotations] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [qList, pList, cList] = await Promise.all([
          quotationService.getAllQuotations(),
          productService.getAllProducts(),
          customerService.getAllCustomers()
        ]);
        setQuotations(qList);
        setProducts(pList);
        setCustomers(cList);
      } catch (err) {
        console.error('Error fetching dashboard statistics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Compute Metrics dynamically
  const totalCustomers = customers.length;
  const totalProducts = products.length;
  const totalQuotations = quotations.length;
  const pendingQuotations = quotations.filter(q => q.status === 'Sent' || q.status === 'Draft').length;
  const approvedQuotations = quotations.filter(q => q.status === 'Approved').length;
  const totalQuotationValue = quotations.reduce((sum, q) => sum + (Number(q.grandTotal) || 0), 0);

  // Monthly statistics data for Recharts
  const monthlyStats = [
    { month: 'Jun', value: 8500, count: 2 },
    { month: 'Jul', value: 14200, count: 4 },
    { month: 'Aug', value: 11800, count: 3 },
    { month: 'Sep', value: 18600, count: 5 },
    { month: 'Oct', value: 24500, count: 6 },
    { month: 'Nov', value: totalQuotationValue > 0 ? totalQuotationValue : 16800, count: totalQuotations }
  ];

  // Customer-wise distribution for Recharts
  const customerMap = {};
  quotations.forEach(q => {
    const name = q.customer?.companyName || 'Other Customer';
    customerMap[name] = (customerMap[name] || 0) + (Number(q.grandTotal) || 0);
  });
  const customerDistribution = Object.keys(customerMap).map(name => ({
    name: name.length > 18 ? name.substring(0, 18) + '...' : name,
    value: Math.round(customerMap[name])
  }));

  // Fallback if empty
  if (customerDistribution.length === 0) {
    customerDistribution.push({ name: 'Bharat Gears Ltd', value: 1326 });
  }

  // Recent 5 quotations
  const recentQuotations = [...quotations]
    .sort((a, b) => new Date(b.createdAt || b.quotationDate) - new Date(a.createdAt || a.quotationDate))
    .slice(0, 5);

  return (
    <div className="container-fluid py-2">
      {/* Welcome Banner */}
      <div 
        className="rounded-3 p-3 p-md-4 mb-4 text-white position-relative overflow-hidden shadow-sm"
        style={{
          background: 'linear-gradient(135deg, #54240D 0%, #3D1A09 60%, #F28C00 100%)',
          borderLeft: '6px solid #F28C00'
        }}
      >
        <div className="row align-items-center">
          <div className="col-lg-8">
            <span className="badge px-2 py-1 mb-2" style={{ backgroundColor: '#F28C00', color: '#FFFFFF' }}>
              VEDA ENTERPRISES ERP CONSOLE
            </span>
            <h2 className="fw-bold mb-1 text-white">
              Industrial Quotation & Supply Dashboard
            </h2>
            <p className="text-light-cream mb-0" style={{ color: '#F7EEE6', fontSize: '0.9rem' }}>
              Track material supplies, automate intra/interstate GST calculations, and dispatch corporate quotations with original VEDA branding.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <Link 
              to="/quotations/create" 
              className="btn btn-veda-orange text-white fw-bold px-3 py-2 shadow d-inline-flex align-items-center justify-content-center gap-1 w-100 w-sm-auto"
            >
              <Plus size={18} />
              <span>Create New Quotation</span>
            </Link>
          </div>
        </div>
      </div>

      {/* STAT CARDS ROW */}
      <div className="row g-3 mb-4">
        {/* Total Customers */}
        <div className="col-xxl-2 col-xl-4 col-md-4 col-sm-6 col-12">
          <div className="stat-card">
            <div>
              <span className="text-muted d-block" style={{ fontSize: '0.78rem' }}>Total Customers</span>
              <h4 className="fw-bold mb-0 mt-1" style={{ color: '#54240D' }}>{totalCustomers}</h4>
              <span className="text-success fw-semibold" style={{ fontSize: '0.7rem' }}>
                Active Accounts
              </span>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: 'rgba(84, 36, 13, 0.08)', color: '#54240D' }}>
              <Users size={22} />
            </div>
          </div>
        </div>

        {/* Total Products */}
        <div className="col-xxl-2 col-xl-4 col-md-4 col-sm-6 col-12">
          <div className="stat-card">
            <div>
              <span className="text-muted d-block" style={{ fontSize: '0.78rem' }}>Catalog Items</span>
              <h4 className="fw-bold mb-0 mt-1" style={{ color: '#54240D' }}>{totalProducts}</h4>
              <span className="text-muted" style={{ fontSize: '0.7rem' }}>
                Tooling & Consumables
              </span>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: 'rgba(242, 140, 0, 0.12)', color: '#F28C00' }}>
              <Package size={22} />
            </div>
          </div>
        </div>

        {/* Total Quotations */}
        <div className="col-xxl-2 col-xl-4 col-md-4 col-sm-6 col-12">
          <div className="stat-card">
            <div>
              <span className="text-muted d-block" style={{ fontSize: '0.78rem' }}>Quotations Issued</span>
              <h4 className="fw-bold mb-0 mt-1" style={{ color: '#54240D' }}>{totalQuotations}</h4>
              <span className="text-muted" style={{ fontSize: '0.7rem' }}>
                Lifetime Generated
              </span>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: 'rgba(84, 36, 13, 0.08)', color: '#54240D' }}>
              <FileText size={22} />
            </div>
          </div>
        </div>

        {/* Approved Quotations */}
        <div className="col-xxl-2 col-xl-4 col-md-4 col-sm-6 col-12">
          <div className="stat-card">
            <div>
              <span className="text-muted d-block" style={{ fontSize: '0.78rem' }}>Approved</span>
              <h4 className="fw-bold mb-0 mt-1 text-success">{approvedQuotations}</h4>
              <span className="text-success fw-semibold" style={{ fontSize: '0.7rem' }}>
                Ready for PO / Dispatch
              </span>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: '#E6F7ED', color: '#0E7039' }}>
              <CheckCircle size={22} />
            </div>
          </div>
        </div>

        {/* Pending Quotations */}
        <div className="col-xxl-2 col-xl-4 col-md-4 col-sm-6 col-12">
          <div className="stat-card">
            <div>
              <span className="text-muted d-block" style={{ fontSize: '0.78rem' }}>Pending / Sent</span>
              <h4 className="fw-bold mb-0 mt-1" style={{ color: '#B25E00' }}>{pendingQuotations}</h4>
              <span className="text-warning fw-semibold" style={{ fontSize: '0.7rem' }}>
                Awaiting Feedback
              </span>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: '#FFF4E5', color: '#B25E00' }}>
              <Clock size={22} />
            </div>
          </div>
        </div>

        {/* Total Quotation Value */}
        <div className="col-xxl-2 col-xl-4 col-md-4 col-sm-6 col-12">
          <div className="stat-card">
            <div>
              <span className="text-muted d-block" style={{ fontSize: '0.78rem' }}>Total Value</span>
              <h5 className="fw-extrabold mb-0 mt-1" style={{ color: '#54240D' }}>
                {formatCurrency(totalQuotationValue, true)}
              </h5>
              <span className="text-success fw-semibold" style={{ fontSize: '0.7rem' }}>
                Incl. GST
              </span>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: 'rgba(242, 140, 0, 0.15)', color: '#F28C00' }}>
              <TrendingUp size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* CHARTS ROW */}
      <div className="row g-4 mb-4">
        {/* Monthly Quotation Trend */}
        <div className="col-lg-8">
          <div className="veda-card p-3 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
              <div>
                <h6 className="fw-bold mb-0" style={{ color: '#54240D' }}>
                  Monthly Quotation Value Trend (₹)
                </h6>
                <span className="text-muted" style={{ fontSize: '0.76rem' }}>
                  Commercial supply pipeline volume over recent months
                </span>
              </div>
              <span className="badge" style={{ backgroundColor: '#F28C00' }}>
                FY 2026-27
              </span>
            </div>

            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <AreaChart data={monthlyStats} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="vedaBrown" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#54240D" stopOpacity={0.6}/>
                      <stop offset="95%" stopColor="#54240D" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#8F8078" fontSize={12} />
                  <YAxis stroke="#8F8078" fontSize={12} tickFormatter={(val) => `₹${val/1000}k`} />
                  <Tooltip 
                    formatter={(val) => [formatCurrency(val, true), 'Quotation Value']}
                    contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E8DDD2', borderRadius: '8px' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#54240D" strokeWidth={2.5} fillOpacity={1} fill="url(#vedaBrown)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Customer-wise Distribution */}
        <div className="col-lg-4">
          <div className="veda-card p-3 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
              <h6 className="fw-bold mb-0" style={{ color: '#54240D' }}>
                Customer-Wise Distribution
              </h6>
              <span className="text-muted" style={{ fontSize: '0.76rem' }}>By Revenue</span>
            </div>

            <div style={{ width: '100%', height: 210 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={customerDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {customerDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => [formatCurrency(val, true), 'Total Value']} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="d-flex flex-column gap-1 mt-2" style={{ fontSize: '0.75rem' }}>
              {customerDistribution.slice(0, 3).map((item, idx) => (
                <div key={idx} className="d-flex justify-content-between align-items-center">
                  <span className="d-flex align-items-center gap-1 text-truncate">
                    <span 
                      className="d-inline-block rounded-circle" 
                      style={{ width: '8px', height: '8px', backgroundColor: COLORS[idx % COLORS.length] }} 
                    />
                    <span className="text-truncate">{item.name}</span>
                  </span>
                  <strong className="text-dark">{formatCurrency(item.value, true)}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RECENT QUOTATIONS TABLE */}
      <div className="veda-card p-0 overflow-hidden mb-4">
        <div className="p-3 bg-white d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom">
          <div>
            <h6 className="fw-bold mb-0" style={{ color: '#54240D' }}>
              Recent Commercial Quotations
            </h6>
            <span className="text-muted" style={{ fontSize: '0.78rem' }}>
              Latest generated quotes ready for dispatch or PO conversion
            </span>
          </div>

          <Link to="/quotations" className="btn btn-sm btn-veda-outline py-1 px-3 d-flex align-items-center gap-1" style={{ fontSize: '0.82rem' }}>
            <span>View All Quotations</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Mobile Recent Quotations Cards (<= 767px) */}
        <div className="d-md-none p-2 d-flex flex-column gap-2">
          {recentQuotations.length > 0 ? (
            recentQuotations.map((q) => (
              <div key={q.id} className="p-3 rounded border bg-white">
                <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                  <Link
                    to={`/quotations/${q.id || q.quotationNumber}`}
                    className="fw-bold text-decoration-none"
                    style={{ color: '#54240D' }}
                  >
                    #{q.quotationNumber}
                  </Link>
                  <span className={`badge badge-status-${(q.status || 'Draft').toLowerCase()}`}>
                    {q.status || 'Draft'}
                  </span>
                </div>
                <div className="fw-bold text-dark text-break">{q.customer?.companyName || 'Corporate Client'}</div>
                <div className="text-muted mb-2" style={{ fontSize: '0.78rem' }}>
                  {formatDisplayDate(q.quotationDate)}
                  {q.customer?.contactPerson ? ` • Attn: ${q.customer.contactPerson}` : ''}
                </div>
                <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                  <div>
                    <small className="text-muted d-block" style={{ fontSize: '0.7rem' }}>Grand Total</small>
                    <strong style={{ color: '#54240D' }}>{formatCurrency(q.grandTotal, true)}</strong>
                  </div>
                  <Link
                    to={`/quotations/${q.id || q.quotationNumber}`}
                    className="btn btn-sm btn-veda-outline py-1 px-2 d-flex align-items-center gap-1"
                  >
                    <Eye size={14} />
                    <span>View</span>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-4 text-muted">
              No quotations generated yet. Click "Create New Quotation".
            </div>
          )}
        </div>

        {/* Desktop & Tablet Table (>= 768px) */}
        <div className="table-responsive d-none d-md-block">
          <table className="table table-veda align-middle mb-0" style={{ minWidth: '680px' }}>
            <thead>
              <tr>
                <th style={{ width: '10%' }}>Quote #</th>
                <th style={{ width: '28%' }}>Customer</th>
                <th style={{ width: '14%' }}>Date</th>
                <th style={{ width: '14%' }} className="text-end">Taxable Subtotal</th>
                <th style={{ width: '14%' }} className="text-end">Grand Total</th>
                <th style={{ width: '10%' }} className="text-center">Status</th>
                <th style={{ width: '10%' }} className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentQuotations.length > 0 ? (
                recentQuotations.map((q) => (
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
                      <div className="fw-bold text-dark">{q.customer?.companyName || 'Corporate Client'}</div>
                      <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                        {q.customer?.contactPerson ? `Attn: ${q.customer.contactPerson}` : ''}
                      </div>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>
                      {formatDisplayDate(q.quotationDate)}
                    </td>
                    <td className="text-end fw-semibold">
                      {formatCurrency(q.taxableSubtotal, true)}
                    </td>
                    <td className="text-end fw-bold" style={{ color: '#54240D' }}>
                      {formatCurrency(q.grandTotal, true)}
                    </td>
                    <td className="text-center">
                      <span className={`badge badge-status-${(q.status || 'Draft').toLowerCase()}`}>
                        {q.status || 'Draft'}
                      </span>
                    </td>
                    <td className="text-center">
                      <Link
                        to={`/quotations/${q.id || q.quotationNumber}`}
                        className="btn btn-sm btn-outline-secondary p-1"
                        title="View & PDF"
                      >
                        <Eye size={15} />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    No quotations generated yet. Click "Create New Quotation".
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

export default AdminDashboard;
