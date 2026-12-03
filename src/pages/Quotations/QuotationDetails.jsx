import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Printer, 
  Download, 
  Share2, 
  Edit, 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Send,
  Loader2,
  Trash2,
  FileCheck
} from 'lucide-react';
import { toast } from 'react-toastify';
import { quotationService } from '../../services/quotationService';
import { generatePdfFromElement, triggerPrint, shareQuotation } from '../../utils/pdfGenerator';
import QuotationDocument from '../../components/quotation/QuotationDocument';

const QuotationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const documentRef = useRef(null);

  const [quotation, setQuotation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('Sent');

  useEffect(() => {
    const fetchQuotation = async () => {
      setLoading(true);
      try {
        const data = await quotationService.getQuotationById(id);
        if (!data) {
          toast.error('Quotation not found');
          navigate('/quotations');
          return;
        }
        setQuotation(data);
        setSelectedStatus(data.status || 'Sent');
      } catch (err) {
        console.error('Error fetching quotation:', err);
        toast.error('Failed to load quotation');
      } finally {
        setLoading(false);
      }
    };

    fetchQuotation();
  }, [id, navigate]);

  // Handle PDF Download
  const handleDownloadPdf = async () => {
    if (!documentRef.current || !quotation) return;

    setDownloadingPdf(true);
    toast.info('Generating high-resolution quotation PDF...');

    try {
      const fileName = `VEDA_Quotation_${quotation.quotationNumber}_${(quotation.customer?.companyName || 'Corporate').replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
      await generatePdfFromElement(documentRef.current, fileName);
      toast.success('Quotation PDF downloaded successfully!');
    } catch (err) {
      console.error('PDF download error:', err);
      toast.error('Failed to download PDF. Please try Print instead.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  // Handle Print
  const handlePrint = () => {
    triggerPrint();
  };

  // Handle Share
  const handleShare = async () => {
    if (!quotation) return;
    const res = await shareQuotation(quotation);
    if (res.success) {
      if (res.method === 'clipboard') {
        toast.success('Quotation summary & link copied to clipboard!');
      } else {
        toast.success('Share prompt launched!');
      }
    } else {
      toast.error('Could not share quotation');
    }
  };

  // Handle Status Update
  const handleStatusChange = async (newStatus) => {
    try {
      await quotationService.updateQuotationStatus(quotation.id || quotation.quotationNumber, newStatus);
      setQuotation({ ...quotation, status: newStatus });
      setSelectedStatus(newStatus);
      setShowStatusModal(false);
      toast.success(`Quotation marked as ${newStatus}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  // Handle Delete
  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete Quotation #${quotation.quotationNumber}?`)) {
      try {
        await quotationService.deleteQuotation(quotation.id || quotation.quotationNumber);
        toast.success(`Quotation #${quotation.quotationNumber} deleted`);
        navigate('/quotations');
      } catch {
        toast.error('Failed to delete quotation');
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Loader2 className="spinner-border text-primary" />
        <p className="mt-2 text-muted">Loading quotation details...</p>
      </div>
    );
  }

  if (!quotation) return null;

  return (
    <div className="container-fluid py-3">
      {/* Top action bar (hidden during print) */}
      <div className="no-print d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-3 border-bottom">
        <div className="d-flex align-items-center gap-2 gap-sm-3 min-w-0">
          <button 
            type="button" 
            className="btn btn-sm btn-outline-secondary flex-shrink-0"
            onClick={() => navigate('/quotations')}
          >
            <ArrowLeft size={16} />
          </button>
          <div className="min-w-0">
            <div className="d-flex flex-wrap align-items-center gap-2">
              <h4 className="fw-bold mb-0" style={{ color: '#54240D' }}>
                Quotation #{quotation.quotationNumber}
              </h4>
              <span className={`badge badge-status-${(quotation.status || 'Draft').toLowerCase()}`}>
                {quotation.status || 'Draft'}
              </span>
            </div>
            <span className="text-muted d-block text-break" style={{ fontSize: '0.84rem' }}>
              Customer: <strong>{quotation.customer?.companyName || 'Valued Client'}</strong>
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-flex flex-wrap align-items-center gap-2 w-100 w-lg-auto">
          {/* Quick status dropdown */}
          <div className="dropdown">
            <button 
              className="btn btn-sm btn-outline-secondary dropdown-toggle d-flex align-items-center gap-1"
              type="button" 
              data-bs-toggle="dropdown"
              onClick={() => setShowStatusModal(!showStatusModal)}
            >
              <FileCheck size={16} />
              <span>Status: {quotation.status || 'Draft'}</span>
            </button>
            {showStatusModal && (
              <ul className="dropdown-menu show" style={{ position: 'absolute', left: 0 }}>
                {['Draft', 'Sent', 'Approved', 'Rejected', 'Expired'].map(st => (
                  <li key={st}>
                    <button 
                      className={`dropdown-item ${quotation.status === st ? 'fw-bold active' : ''}`}
                      onClick={() => handleStatusChange(st)}
                    >
                      {st}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="button"
            className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1"
            onClick={handleShare}
            title="Share quotation link and details"
          >
            <Share2 size={16} />
            <span className="d-none d-sm-inline">Share</span>
          </button>

          <button
            type="button"
            className="btn btn-sm btn-veda-outline d-flex align-items-center gap-1"
            onClick={handlePrint}
            title="Print Quotation"
          >
            <Printer size={16} />
            <span className="d-none d-sm-inline">Print Quotation</span>
            <span className="d-sm-none">Print</span>
          </button>

          <button
            type="button"
            className="btn btn-sm btn-veda-orange text-white d-flex align-items-center gap-1 shadow-sm"
            onClick={handleDownloadPdf}
            disabled={downloadingPdf}
            title="Download A4 PDF"
          >
            {downloadingPdf ? <Loader2 size={16} className="spinner-border spinner-border-sm" /> : <Download size={16} />}
            <span>Download PDF</span>
          </button>

          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={handleDelete}
            title="Delete quotation"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Quotation Document Render Area */}
      <div className="row justify-content-center">
        <div className="col-12 d-flex justify-content-center">
          <QuotationDocument ref={documentRef} quotation={quotation} />
        </div>
      </div>
    </div>
  );
};

export default QuotationDetails;
