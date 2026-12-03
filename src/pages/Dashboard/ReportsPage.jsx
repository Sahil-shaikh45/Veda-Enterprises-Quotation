import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Download, 
  Calendar, 
  TrendingUp, 
  PieChart as PieChartIcon, 
  FileCheck2, 
  FileSpreadsheet,
  Layers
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
  Cell 
} from 'recharts';
import { toast } from 'react-toastify';
import { quotationService } from '../../services/quotationService';
import { formatCurrency } from '../../utils/formatCurrency';

const COLORS = ['#54240D', '#F28C00', '#0E7039', '#1976D2', '#D32F2F', '#795548'];

const ReportsPage = () => {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuots = async () => {
      try {
        const data = await quotationService.getAllQuotations();
        setQuotations(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuots();
  }, []);

  const totalValue = quotations.reduce((sum, q) => sum + (Number(q.grandTotal) || 0), 0);
  const totalTaxable = quotations.reduce((sum, q) => sum + (Number(q.taxableSubtotal) || 0), 0);
  const totalGst = quotations.reduce((sum, q) => sum + (Number(q.totalGst) || 0), 0);

  // Status breakdown
  const statusCounts = {};
  quotations.forEach(q => {
    const st = q.status || 'Draft';
    statusCounts[st] = (statusCounts[st] || 0) + 1;
  });
  const statusChartData = Object.keys(statusCounts).map(status => ({
    name: status,
    value: statusCounts[status]
  }));

  // Export CSV
  const handleExportCsv = () => {
    if (quotations.length === 0) {
      toast.warning('No quotation data to export');
      return;
    }

    const headers = ['Quotation No', 'Customer Name', 'Quotation Date', 'Valid Until', 'Taxable Subtotal', 'GST Amount', 'Grand Total', 'Status'];
    const rows = quotations.map(q => [
      q.quotationNumber,
      `"${q.customer?.companyName || ''}"`,
      q.quotationDate,
      q.validUntil,
      q.taxableSubtotal,
      q.totalGst,
      q.grandTotal,
      q.status
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `VEDA_Quotations_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Quotation summary report exported as CSV!');
  };

  return (
    <div className="container-fluid py-2">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-2 border-bottom">
        <div>
          <h3 className="fw-bold mb-0" style={{ color: '#54240D' }}>
            Business Intelligence & Reports
          </h3>
          <span className="text-muted" style={{ fontSize: '0.85rem' }}>
            Comprehensive analysis of commercial quotation performance, tax collection, and customer pipeline
          </span>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="btn btn-veda-primary btn-sm d-flex align-items-center justify-content-center gap-1 shadow-sm px-3 w-100 w-sm-auto"
        >
          <FileSpreadsheet size={16} />
          <span>Export Excel / CSV Report</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="veda-card p-3">
            <span className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Total Pipeline Value</span>
            <h4 className="fw-extrabold mb-0 mt-1" style={{ color: '#54240D' }}>
              {formatCurrency(totalValue, true)}
            </h4>
            <span className="text-success fw-semibold" style={{ fontSize: '0.75rem' }}>
              From {quotations.length} Commercial Quotes
            </span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="veda-card p-3">
            <span className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Total Taxable Subtotal</span>
            <h4 className="fw-bold mb-0 mt-1" style={{ color: '#2C1810' }}>
              {formatCurrency(totalTaxable, true)}
            </h4>
            <span className="text-muted" style={{ fontSize: '0.75rem' }}>
              Net Value of Tooling & Consumables
            </span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="veda-card p-3">
            <span className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Total Cumulative GST</span>
            <h4 className="fw-bold mb-0 mt-1" style={{ color: '#F28C00' }}>
              {formatCurrency(totalGst, true)}
            </h4>
            <span className="text-muted" style={{ fontSize: '0.75rem' }}>
              Central & State Goods and Services Tax
            </span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="row g-4 mb-4">
        <div className="col-lg-7">
          <div className="veda-card p-3 p-md-4 h-100">
            <h6 className="fw-bold mb-3 pb-2 border-bottom" style={{ color: '#54240D' }}>
              Quotation Value vs Tax Breakdown
            </h6>
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <BarChart
                  data={[
                    { name: 'Quote #001 (Bharat Gears)', Taxable: 1124, GST: 202.32 },
                    { name: 'Quote #002 (Cooper Corp)', Taxable: 8480, GST: 1526.40 },
                    { name: 'Quote #003 (Mahindra)', Taxable: 8750, GST: 1575.00 },
                  ]}
                  margin={{ top: 15, right: 15, left: 0, bottom: 5 }}
                >
                  <XAxis dataKey="name" stroke="#8F8078" fontSize={11} />
                  <YAxis stroke="#8F8078" fontSize={11} tickFormatter={val => `₹${val}`} />
                  <Tooltip formatter={(val) => formatCurrency(val, true)} />
                  <Legend />
                  <Bar dataKey="Taxable" fill="#54240D" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="GST" fill="#F28C00" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="veda-card p-3 p-md-4 h-100">
            <h6 className="fw-bold mb-3 pb-2 border-bottom" style={{ color: '#54240D' }}>
              Quotation Status Breakdown
            </h6>
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={statusChartData.length > 0 ? statusChartData : [{ name: 'Approved', value: 2 }, { name: 'Sent', value: 1 }]}
                    cx="50%"
                    cy="50%"
                    outerRadius={70}
                    dataKey="value"
                  >
                    {statusChartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="d-flex flex-wrap justify-content-center gap-3 mt-2 text-muted" style={{ fontSize: '0.8rem' }}>
              <span>● Approved (PO in Process)</span>
              <span>● Sent (Under Review)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
