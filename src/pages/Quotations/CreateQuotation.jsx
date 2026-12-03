import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Trash2, 
  FileCheck, 
  Search, 
  Eye, 
  Save, 
  Building2, 
  UserPlus, 
  ArrowLeft,
  Info,
  Calendar,
  Hash
} from 'lucide-react';
import { toast } from 'react-toastify';
import { productService } from '../../services/productService';
import { customerService } from '../../services/customerService';
import { quotationService } from '../../services/quotationService';
import { 
  calculateQuotationTotals, 
  isIntraStateTransaction 
} from '../../utils/gstCalculator';
import { 
  VEDA_COMPANY_INFO, 
  DEFAULT_TERMS_AND_CONDITIONS,
  getTodayDateInput,
  getFutureDateInput,
  getNextQuotationNumber
} from '../../utils/quotationGenerator';
import { formatCurrency } from '../../utils/formatCurrency';
import QuotationDocument from '../../components/quotation/QuotationDocument';

const CreateQuotation = () => {
  const navigate = useNavigate();

  // Master Data
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [allQuotations, setAllQuotations] = useState([]);

  // Form State
  const [quotationNumber, setQuotationNumber] = useState('');
  const [quotationDate, setQuotationDate] = useState(getTodayDateInput());
  const [validUntil, setValidUntil] = useState(getFutureDateInput(30));
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('Sent');

  // Quotation Items State
  const [items, setItems] = useState([]);

  // Product Search / Selector State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');

  // Quick Add Customer Modal
  const [showQuickCustomerModal, setShowQuickCustomerModal] = useState(false);
  const [newCustomerForm, setNewCustomerForm] = useState({
    companyName: '',
    contactPerson: '',
    department: '',
    gstNumber: '',
    email: '',
    phone: '',
    billingAddress: '',
    state: 'Maharashtra'
  });

  // Preview Toggle Mode
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Optional PDF section toggles
  const [showTermsInPdf, setShowTermsInPdf] = useState(true);
  const [showTaxSummaryInPdf, setShowTaxSummaryInPdf] = useState(true);

  // Load Initial Data
  useEffect(() => {
    const loadData = async () => {
      try {
        const [prods, custs, quots] = await Promise.all([
          productService.getAllProducts(),
          customerService.getAllCustomers(),
          quotationService.getAllQuotations()
        ]);
        setProducts(prods);
        setCustomers(custs);
        setAllQuotations(quots);

        // Auto-generate next quotation number
        const nextNum = getNextQuotationNumber(quots);
        setQuotationNumber(nextNum);

        // Preselect Bharat Gears Limited if available
        const bharatGears = custs.find(c => c.companyName.toUpperCase().includes('BHARAT GEARS'));
        if (bharatGears) {
          setSelectedCustomerId(bharatGears.id);
        } else if (custs.length > 0) {
          setSelectedCustomerId(custs[0].id);
        }

        // Add 2 initial default items from products
        if (prods.length >= 2) {
          setItems([
            {
              id: `item-${Date.now()}-1`,
              productId: prods[0].id,
              productCode: prods[0].productCode,
              description: prods[0].productName,
              unit: prods[0].unit,
              quantity: 2,
              rate: prods[0].rate,
              gstRate: prods[0].gstPercentage
            },
            {
              id: `item-${Date.now()}-2`,
              productId: prods[1].id,
              productCode: prods[1].productCode,
              description: prods[1].productName,
              unit: prods[1].unit,
              quantity: 3,
              rate: prods[1].rate,
              gstRate: prods[1].gstPercentage
            }
          ]);
        }
      } catch (err) {
        console.error('Failed loading quotation setup data', err);
        toast.error('Failed loading products and customer database');
      }
    };

    loadData();
  }, []);

  // Current selected customer
  const selectedCustomer = customers.find(c => c.id === selectedCustomerId) || {};

  // Check intra-state vs interstate
  const isIntraState = isIntraStateTransaction(selectedCustomer.gstNumber, selectedCustomer.state);

  // Live Totals
  const totals = calculateQuotationTotals(items, isIntraState);

  // Add Item to Quotation
  const handleAddItem = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Check if already in items
    const existingIndex = items.findIndex(it => it.productId === product.id);
    if (existingIndex !== -1) {
      // Increase quantity
      const updated = [...items];
      updated[existingIndex].quantity += 1;
      setItems(updated);
      toast.info(`Increased quantity for ${product.productName}`);
      return;
    }

    const newItem = {
      id: `item-${Date.now()}`,
      productId: product.id,
      productCode: product.productCode,
      description: product.productName,
      unit: product.unit || 'Pcs',
      quantity: 1,
      rate: product.rate || 0,
      gstRate: product.gstPercentage || 18
    };

    setItems([...items, newItem]);
    setSelectedProductId('');
    setSearchTerm('');
    toast.success(`Added ${product.productName} to quotation`);
  };

  // Add custom manual item (blank fields with placeholders)
  const handleAddManualItem = () => {
    const newItem = {
      id: `item-${Date.now()}`,
      productId: null,
      productCode: '',
      description: '',
      unit: '',
      quantity: '',
      rate: '',
      gstRate: 18
    };
    setItems([...items, newItem]);
  };

  // Update item field
  const handleUpdateItem = (index, field, value) => {
    const updated = [...items];
    const isTextField = field === 'description' || field === 'productCode' || field === 'unit';
    const val = isTextField ? value : (value === '' ? '' : Number(value));
    
    updated[index] = {
      ...updated[index],
      [field]: val
    };
    setItems(updated);
  };

  // Remove item
  const handleRemoveItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  // Handle Quick Add Customer
  const handleQuickAddCustomer = async (e) => {
    e.preventDefault();
    if (!newCustomerForm.companyName.trim()) {
      toast.error('Customer Company Name is required');
      return;
    }

    try {
      const added = await customerService.addCustomer(newCustomerForm);
      setCustomers([added, ...customers]);
      setSelectedCustomerId(added.id);
      setShowQuickCustomerModal(false);
      setNewCustomerForm({
        companyName: '',
        contactPerson: '',
        department: '',
        gstNumber: '',
        email: '',
        phone: '',
        billingAddress: '',
        state: 'Maharashtra'
      });
      toast.success('Customer added and selected!');
    } catch {
      toast.error('Failed to create customer');
    }
  };

  // Save Quotation (Submit)
  const handleSubmitQuotation = async (e) => {
    e?.preventDefault();

    if (!quotationNumber.trim()) {
      toast.error('Please enter a quotation number');
      return;
    }

    if (!selectedCustomerId) {
      toast.error('Please select or add a customer');
      return;
    }

    if (items.length === 0) {
      toast.error('Please add at least one item to the quotation');
      return;
    }

    const hasEmptyDescription = items.some(it => !String(it.description || '').trim());
    if (hasEmptyDescription) {
      toast.error('Please enter an item description for all items');
      return;
    }

    const normalizedItems = items.map(it => ({
      ...it,
      unit: String(it.unit || '').trim() || 'Pcs',
      quantity: Number(it.quantity) || 0,
      rate: Number(it.rate) || 0,
      gstRate: Number(it.gstRate) || 0
    }));

    try {
      const quotationPayload = {
        quotationNumber: quotationNumber.trim(),
        quotationDate,
        validUntil,
        status,
        customer: selectedCustomer,
        company: VEDA_COMPANY_INFO,
        items: normalizedItems,
        notes,
        termsAndConditions: DEFAULT_TERMS_AND_CONDITIONS,
        showTermsInPdf,
        showTaxSummaryInPdf
      };

      const created = await quotationService.createQuotation(quotationPayload);
      toast.success(`Quotation #${created.quotationNumber} generated successfully!`);
      navigate(`/quotations/${created.id || created.quotationNumber}`);
    } catch (err) {
      console.error('Failed to save quotation', err);
      toast.error('Failed to save quotation. Please try again.');
    }
  };

  // Full quotation object for live preview
  const liveQuotationData = {
    quotationNumber,
    quotationDate,
    validUntil,
    status,
    customer: selectedCustomer,
    company: VEDA_COMPANY_INFO,
    items: totals.items,
    taxableSubtotal: totals.taxableSubtotal,
    totalGst: totals.totalGst,
    totalCgst: totals.totalCgst,
    totalSgst: totals.totalSgst,
    totalIgst: totals.totalIgst,
    grandTotal: totals.grandTotal,
    termsAndConditions: DEFAULT_TERMS_AND_CONDITIONS,
    notes,
    showTermsInPdf,
    showTaxSummaryInPdf
  };

  // Filtered products for quick add
  const filteredProducts = products.filter(p => 
    p.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.productCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid py-2">
      {/* Page Header */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-2 border-bottom">
        <div className="d-flex align-items-center gap-2 gap-sm-3 min-w-0">
          <button 
            type="button" 
            className="btn btn-sm btn-outline-secondary flex-shrink-0"
            onClick={() => navigate('/quotations')}
          >
            <ArrowLeft size={16} />
          </button>
          <div className="min-w-0">
            <h3 className="fw-bold mb-0" style={{ color: '#54240D' }}>
              Create New Quotation
            </h3>
            <span className="text-muted" style={{ fontSize: '0.85rem' }}>
              Generate commercial industrial quotation with dynamic item-wise GST
            </span>
          </div>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2 w-100 w-lg-auto">
          <button
            type="button"
            className={`btn btn-sm ${isPreviewMode ? 'btn-veda-primary' : 'btn-outline-secondary'} d-flex align-items-center justify-content-center gap-1 flex-grow-1 flex-sm-grow-0`}
            onClick={() => setIsPreviewMode(!isPreviewMode)}
          >
            <Eye size={16} />
            <span>{isPreviewMode ? 'Back to Editor' : 'Live Document Preview'}</span>
          </button>

          <button
            type="button"
            onClick={handleSubmitQuotation}
            className="btn btn-veda-orange btn-sm text-white d-flex align-items-center justify-content-center gap-1 shadow-sm px-3 flex-grow-1 flex-sm-grow-0"
          >
            <FileCheck size={16} />
            <span>Generate & Save Quotation</span>
          </button>
        </div>
      </div>

      {/* Main View: Form or Document Preview */}
      {isPreviewMode ? (
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <div className="alert alert-info py-2 d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <span className="d-flex align-items-center gap-2" style={{ fontSize: '0.9rem' }}>
                <Info size={18} className="flex-shrink-0" />
                <span>Live A4 Preview of Quotation #{quotationNumber}. Click &apos;Back to Editor&apos; to adjust items or pricing.</span>
              </span>
              <button
                type="button"
                className="btn btn-sm btn-primary w-100 w-sm-auto"
                onClick={handleSubmitQuotation}
              >
                Save & Proceed to PDF Download
              </button>
            </div>
            <QuotationDocument quotation={liveQuotationData} />
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmitQuotation}>
          {/* SECTION 1: HEADER & CUSTOMER DETAILS */}
          <div className="row g-4 mb-4">
            {/* Quotation Header Metadata */}
            <div className="col-lg-4">
              <div className="veda-card p-3 h-100">
                <h6 className="fw-bold pb-2 mb-3 border-bottom d-flex align-items-center gap-2" style={{ color: '#54240D' }}>
                  <Hash size={18} color="#F28C00" />
                  Quotation Metadata
                </h6>

                <div className="mb-3">
                  <label className="form-label">
                    Quotation Number <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm fw-bold"
                    value={quotationNumber}
                    onChange={(e) => setQuotationNumber(e.target.value)}
                    placeholder="e.g. 001"
                    required
                  />
                  <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                    Auto-generated. You can manually edit if required.
                  </small>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-12 col-sm-6">
                    <label className="form-label">Quotation Date</label>
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      value={quotationDate}
                      onChange={(e) => setQuotationDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <label className="form-label">Valid Until</label>
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      value={validUntil}
                      onChange={(e) => setValidUntil(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Initial Status</label>
                  <select
                    className="form-select form-select-sm"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="Draft">Draft</option>
                    <option value="Sent">Sent</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Customer Selection & Details */}
            <div className="col-lg-8">
              <div className="veda-card p-3 h-100">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-2 mb-3 border-bottom">
                  <h6 className="fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: '#54240D' }}>
                    <Building2 size={18} color="#F28C00" />
                    <span>Customer Selection & Details</span>
                  </h6>
                  <button
                    type="button"
                    className="btn btn-veda-subtle btn-sm d-flex align-items-center gap-1"
                    onClick={() => setShowQuickCustomerModal(true)}
                  >
                    <UserPlus size={15} />
                    <span>Quick Add Customer</span>
                  </button>
                </div>

                <div className="row g-3">
                  <div className="col-md-7">
                    <label className="form-label">Select Customer <span className="text-danger">*</span></label>
                    <select
                      className="form-select form-select-sm fw-semibold"
                      value={selectedCustomerId}
                      onChange={(e) => setSelectedCustomerId(e.target.value)}
                      required
                    >
                      <option value="">-- Choose Existing Customer --</option>
                      {customers.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.companyName} {c.contactPerson ? `(${c.contactPerson})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-5">
                    <label className="form-label">GSTIN / Tax ID</label>
                    <input
                      type="text"
                      className="form-control form-control-sm bg-light"
                      value={selectedCustomer.gstNumber || ''}
                      readOnly
                      placeholder="Customer GSTIN"
                    />
                  </div>

                  {selectedCustomer.companyName && (
                    <div className="col-12">
                      <div className="p-2 rounded bg-light border" style={{ fontSize: '0.84rem' }}>
                        <div className="d-flex flex-wrap justify-content-between mb-1">
                          <span>
                            <strong>Contact:</strong> {selectedCustomer.contactPerson || 'N/A'}{' '}
                            {selectedCustomer.department ? `| Dept: ${selectedCustomer.department}` : ''}
                          </span>
                          <span>
                            <strong>Email:</strong> {selectedCustomer.email || 'N/A'} |{' '}
                            <strong>Phone:</strong> {selectedCustomer.phone || selectedCustomer.directPhone || 'N/A'}
                          </span>
                        </div>
                        <div>
                          <strong>Address:</strong> {selectedCustomer.billingAddress || 'N/A'}
                        </div>
                        <div className="mt-1">
                          <span className={`badge ${isIntraState ? 'bg-success' : 'bg-warning text-dark'}`}>
                            {isIntraState ? 'Intra-State Transaction (CGST + SGST Applies)' : 'Interstate Transaction (IGST Applies)'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: PRODUCT SEARCH & ADDITION */}
          <div className="veda-card p-3 mb-4">
            <h6 className="fw-bold pb-2 mb-3 border-bottom d-flex align-items-center gap-2" style={{ color: '#54240D' }}>
              <Plus size={18} color="#F28C00" />
              Add Items from Product Catalog
            </h6>

            <div className="row g-2 align-items-end mb-3">
              <div className="col-md-6 col-lg-5">
                <label className="form-label">Search & Select Product</label>
                <div className="input-group input-group-sm">
                  <span className="input-group-text bg-white">
                    <Search size={15} color="#8F8078" />
                  </span>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Search by product name or item code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-md-4 col-lg-5">
                <label className="form-label">Available Matching Items</label>
                <select
                  className="form-select form-select-sm"
                  value={selectedProductId}
                  onChange={(e) => {
                    setSelectedProductId(e.target.value);
                    if (e.target.value) handleAddItem(e.target.value);
                  }}
                >
                  <option value="">-- Click to select and add item --</option>
                  {filteredProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      [{p.productCode}] {p.productName} - Rate: ₹{p.rate} (GST: {p.gstPercentage}%)
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-2 col-lg-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm w-100"
                  onClick={handleAddManualItem}
                >
                  + Custom Item
                </button>
              </div>
            </div>

            {/* MOBILE & TABLET LINE ITEMS EDITOR (<= 991px) */}
            <div className="d-lg-none d-flex flex-column gap-3 mb-2">
              {totals.items.length > 0 ? (
                totals.items.map((item, index) => {
                  const rawItem = items[index] || {};
                  return (
                  <div key={item.id || index} className="p-3 rounded border bg-light bg-opacity-50">
                    <div className="d-flex justify-content-between align-items-center mb-2 pb-1 border-bottom">
                      <span className="fw-bold" style={{ color: '#54240D', fontSize: '0.88rem' }}>
                        Item #{index + 1}
                      </span>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm py-0 px-2 border-0 d-flex align-items-center gap-1"
                        onClick={() => handleRemoveItem(index)}
                        title="Remove Item"
                      >
                        <Trash2 size={15} />
                        <span style={{ fontSize: '0.78rem' }}>Remove</span>
                      </button>
                    </div>

                    <div className="row g-2">
                      <div className="col-12 col-sm-4">
                        <label className="form-label mb-1" style={{ fontSize: '0.78rem' }}>Item Code</label>
                        <input
                          type="text"
                          className="form-control form-control-sm fw-semibold"
                          placeholder="e.g. CUSTOM"
                          value={rawItem.productCode ?? ''}
                          onChange={(e) => handleUpdateItem(index, 'productCode', e.target.value)}
                        />
                      </div>
                      <div className="col-12 col-sm-8">
                        <label className="form-label mb-1" style={{ fontSize: '0.78rem' }}>Description</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          placeholder="Enter item name or specification..."
                          value={rawItem.description ?? ''}
                          onChange={(e) => handleUpdateItem(index, 'description', e.target.value)}
                        />
                      </div>
                      <div className="col-6 col-sm-3">
                        <label className="form-label mb-1" style={{ fontSize: '0.78rem' }}>Qty</label>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          className="form-control form-control-sm fw-bold"
                          placeholder="1"
                          value={rawItem.quantity ?? ''}
                          onChange={(e) => handleUpdateItem(index, 'quantity', e.target.value)}
                        />
                      </div>
                      <div className="col-6 col-sm-3">
                        <label className="form-label mb-1" style={{ fontSize: '0.78rem' }}>Unit</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          placeholder="Pcs"
                          value={rawItem.unit ?? ''}
                          onChange={(e) => handleUpdateItem(index, 'unit', e.target.value)}
                        />
                      </div>
                      <div className="col-6 col-sm-3">
                        <label className="form-label mb-1" style={{ fontSize: '0.78rem' }}>Rate (₹)</label>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          className="form-control form-control-sm fw-semibold"
                          placeholder="0.00"
                          value={rawItem.rate ?? ''}
                          onChange={(e) => handleUpdateItem(index, 'rate', e.target.value)}
                        />
                      </div>
                      <div className="col-6 col-sm-3">
                        <label className="form-label mb-1" style={{ fontSize: '0.78rem' }}>GST %</label>
                        <select
                          className="form-select form-select-sm"
                          value={rawItem.gstRate ?? 18}
                          onChange={(e) => handleUpdateItem(index, 'gstRate', e.target.value)}
                        >
                          <option value="0">0%</option>
                          <option value="5">5%</option>
                          <option value="12">12%</option>
                          <option value="18">18%</option>
                          <option value="28">28%</option>
                        </select>
                      </div>
                    </div>

                    <div className="d-flex flex-wrap justify-content-between align-items-center mt-2 pt-2 border-top" style={{ fontSize: '0.82rem' }}>
                      <span className="text-muted">
                        GST Amt: <strong>₹{formatCurrency(item.gstAmount, false)}</strong>
                      </span>
                      <span className="fw-bold" style={{ color: '#54240D' }}>
                        Total: ₹{formatCurrency(item.totalAmount, false)}
                      </span>
                    </div>
                  </div>
                  );
                })
              ) : (
                <div className="text-center py-4 text-muted border rounded">
                  No items added yet. Search above or click &apos;+ Custom Item&apos;.
                </div>
              )}
            </div>

            {/* DESKTOP PRODUCT TABLE EDITOR (>= 992px) */}
            <div className="table-responsive d-none d-lg-block">
              <table className="table table-bordered table-sm align-middle mb-0" style={{ fontSize: '0.86rem', minWidth: '880px' }}>
                <thead style={{ backgroundColor: '#54240D', color: '#FFFFFF' }}>
                  <tr>
                    <th style={{ width: '4%' }} className="text-center">#</th>
                    <th style={{ width: '12%' }}>Item Code</th>
                    <th style={{ width: '28%' }}>Item Description</th>
                    <th style={{ width: '8%' }} className="text-center">Qty</th>
                    <th style={{ width: '8%' }} className="text-center">Unit</th>
                    <th style={{ width: '11%' }} className="text-end">Rate (₹)</th>
                    <th style={{ width: '8%' }} className="text-center">GST %</th>
                    <th style={{ width: '10%' }} className="text-end">GST Amt (₹)</th>
                    <th style={{ width: '11%' }} className="text-end">Total Amount (₹)</th>
                    <th style={{ width: '4%' }} className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {totals.items.length > 0 ? (
                    totals.items.map((item, index) => {
                      const rawItem = items[index] || {};
                      return (
                      <tr key={item.id || index}>
                        <td className="text-center fw-semibold text-muted">{index + 1}</td>
                        <td>
                          <input
                            type="text"
                            className="form-control form-control-sm py-1 px-2 fw-semibold"
                            placeholder="Code"
                            value={rawItem.productCode ?? ''}
                            onChange={(e) => handleUpdateItem(index, 'productCode', e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control form-control-sm py-1 px-2"
                            placeholder="Enter item description..."
                            value={rawItem.description ?? ''}
                            onChange={(e) => handleUpdateItem(index, 'description', e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            min="1"
                            step="1"
                            className="form-control form-control-sm text-center py-1 px-1 fw-bold"
                            placeholder="Qty"
                            value={rawItem.quantity ?? ''}
                            onChange={(e) => handleUpdateItem(index, 'quantity', e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control form-control-sm text-center py-1 px-1"
                            placeholder="Pcs"
                            value={rawItem.unit ?? ''}
                            onChange={(e) => handleUpdateItem(index, 'unit', e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            className="form-control form-control-sm text-end py-1 px-2 fw-semibold"
                            placeholder="0.00"
                            value={rawItem.rate ?? ''}
                            onChange={(e) => handleUpdateItem(index, 'rate', e.target.value)}
                          />
                        </td>
                        <td>
                          <select
                            className="form-select form-select-sm text-center py-1 px-1"
                            value={rawItem.gstRate ?? 18}
                            onChange={(e) => handleUpdateItem(index, 'gstRate', e.target.value)}
                          >
                            <option value="0">0%</option>
                            <option value="5">5%</option>
                            <option value="12">12%</option>
                            <option value="18">18%</option>
                            <option value="28">28%</option>
                          </select>
                        </td>
                        <td className="text-end fw-semibold text-dark">
                          {formatCurrency(item.gstAmount, false)}
                        </td>
                        <td className="text-end fw-bold" style={{ color: '#54240D' }}>
                          {formatCurrency(item.totalAmount, false)}
                        </td>
                        <td className="text-center">
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-sm p-1 border-0"
                            onClick={() => handleRemoveItem(index)}
                            title="Remove Item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="10" className="text-center py-4 text-muted">
                        No items added yet. Search above or click '+ Custom Item'.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 3: CALCULATION SUMMARY & NOTES */}
          <div className="row g-4 mb-4">
            <div className="col-lg-6">
              <div className="veda-card p-3 h-100">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-2 mb-2 border-bottom">
                  <h6 className="fw-bold mb-0" style={{ color: '#54240D' }}>
                    Terms, Conditions & Remarks
                  </h6>
                  <div className="form-check form-switch mb-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="includeTermsInPdf"
                      checked={showTermsInPdf}
                      onChange={(e) => setShowTermsInPdf(e.target.checked)}
                    />
                    <label
                      className="form-check-label fw-semibold"
                      htmlFor="includeTermsInPdf"
                      style={{ fontSize: '0.8rem', color: showTermsInPdf ? '#0E7039' : '#6B5E57', cursor: 'pointer' }}
                    >
                      Show in PDF
                    </label>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label">Special Notes / PO Reference</label>
                  <textarea
                    className="form-control form-control-sm"
                    rows="3"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Enter any reference number, delivery location notes, or special dispatch instructions..."
                  />
                </div>
                <div className="p-2 rounded bg-light" style={{ fontSize: '0.8rem', color: '#6B5E57' }}>
                  <strong>Standard Terms:</strong> 30 days validity, 3-7 days dispatch, standard industrial warranty.{' '}
                  <span className="fw-semibold" style={{ color: showTermsInPdf ? '#0E7039' : '#9B1C1C' }}>
                    ({showTermsInPdf ? 'Will appear in formal PDF' : 'Hidden from PDF'})
                  </span>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="veda-card p-3 h-100" style={{ border: '1.5px solid #54240D' }}>
                <div className="pb-2 mb-3 border-bottom d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <h6 className="fw-bold mb-0" style={{ color: '#54240D' }}>
                    Tax & Price Calculation Summary
                  </h6>
                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <span className="badge" style={{ backgroundColor: '#F28C00' }}>
                      {isIntraState ? 'Maharashtra (CGST + SGST)' : 'Interstate (IGST)'}
                    </span>
                    <div className="form-check form-switch mb-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="includeTaxSummaryInPdf"
                        checked={showTaxSummaryInPdf}
                        onChange={(e) => setShowTaxSummaryInPdf(e.target.checked)}
                      />
                      <label
                        className="form-check-label fw-semibold"
                        htmlFor="includeTaxSummaryInPdf"
                        style={{ fontSize: '0.8rem', color: showTaxSummaryInPdf ? '#0E7039' : '#6B5E57', cursor: 'pointer' }}
                      >
                        Show in PDF
                      </label>
                    </div>
                  </div>
                </div>

                <table className="table table-sm table-borderless mb-2" style={{ fontSize: '0.92rem' }}>
                  <tbody>
                    <tr>
                      <td className="text-muted">Taxable Subtotal:</td>
                      <td className="text-end fw-bold">{formatCurrency(totals.taxableSubtotal, true)}</td>
                    </tr>
                    {isIntraState ? (
                      <>
                        <tr>
                          <td className="text-muted">CGST (Central GST):</td>
                          <td className="text-end fw-semibold">{formatCurrency(totals.totalCgst, true)}</td>
                        </tr>
                        <tr>
                          <td className="text-muted">SGST (State GST):</td>
                          <td className="text-end fw-semibold">{formatCurrency(totals.totalSgst, true)}</td>
                        </tr>
                      </>
                    ) : (
                      <tr>
                        <td className="text-muted">IGST (Integrated GST):</td>
                        <td className="text-end fw-semibold">{formatCurrency(totals.totalIgst, true)}</td>
                      </tr>
                    )}
                    <tr className="border-top border-dark">
                      <td className="pt-2 fw-bold" style={{ fontSize: '1.15rem', color: '#54240D' }}>
                        Grand Total:
                      </td>
                      <td className="pt-2 text-end fw-extrabold" style={{ fontSize: '1.35rem', color: '#54240D' }}>
                        {formatCurrency(totals.grandTotal, true)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="d-flex flex-column-reverse flex-sm-row justify-content-end gap-2 pb-5">
            <button
              type="button"
              className="btn btn-outline-secondary px-4"
              onClick={() => navigate('/quotations')}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-outline-primary px-4 d-flex align-items-center justify-content-center gap-1"
              onClick={() => setIsPreviewMode(true)}
            >
              <Eye size={16} />
              <span>Preview Quotation PDF</span>
            </button>
            <button
              type="submit"
              className="btn btn-veda-orange text-white px-4 fw-bold d-flex align-items-center justify-content-center gap-1 shadow"
            >
              <FileCheck size={18} />
              <span>Save & Generate Quotation</span>
            </button>
          </div>
        </form>
      )}

      {/* QUICK ADD CUSTOMER MODAL */}
      {showQuickCustomerModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header" style={{ backgroundColor: '#54240D', color: '#FFFFFF' }}>
                <h5 className="modal-title fw-bold" style={{ fontSize: '1rem' }}>Quick Add New Customer</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowQuickCustomerModal(false)}
                />
              </div>
              <form onSubmit={handleQuickAddCustomer} className="d-flex flex-column overflow-hidden">
                <div className="modal-body overflow-auto">
                  <div className="mb-2">
                    <label className="form-label">Customer Company Name <span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="e.g. BHARAT GEARS LIMITED"
                      value={newCustomerForm.companyName}
                      onChange={(e) => setNewCustomerForm({ ...newCustomerForm, companyName: e.target.value })}
                      required
                    />
                  </div>

                  <div className="row g-2 mb-2">
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Contact Person</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="e.g. Manish Kumar"
                        value={newCustomerForm.contactPerson}
                        onChange={(e) => setNewCustomerForm({ ...newCustomerForm, contactPerson: e.target.value })}
                      />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Department</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="e.g. Quality / Stores"
                        value={newCustomerForm.department}
                        onChange={(e) => setNewCustomerForm({ ...newCustomerForm, department: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="row g-2 mb-2">
                    <div className="col-12 col-sm-6">
                      <label className="form-label">GST Number</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="e.g. 27AAACB2428Q1Z1"
                        value={newCustomerForm.gstNumber}
                        onChange={(e) => setNewCustomerForm({ ...newCustomerForm, gstNumber: e.target.value })}
                      />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">State</label>
                      <select
                        className="form-select form-select-sm"
                        value={newCustomerForm.state}
                        onChange={(e) => setNewCustomerForm({ ...newCustomerForm, state: e.target.value })}
                      >
                        <option value="Maharashtra">Maharashtra (27)</option>
                        <option value="Gujarat">Gujarat (24)</option>
                        <option value="Karnataka">Karnataka (29)</option>
                        <option value="Other">Other State</option>
                      </select>
                    </div>
                  </div>

                  <div className="row g-2 mb-2">
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control form-control-sm"
                        placeholder="corporate@company.com"
                        value={newCustomerForm.email}
                        onChange={(e) => setNewCustomerForm({ ...newCustomerForm, email: e.target.value })}
                      />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Phone / Mobile</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="+91 XXXXXXXXXX"
                        value={newCustomerForm.phone}
                        onChange={(e) => setNewCustomerForm({ ...newCustomerForm, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="mb-2">
                    <label className="form-label">Billing Address</label>
                    <textarea
                      className="form-control form-control-sm"
                      rows="2"
                      placeholder="Factory / Office full address..."
                      value={newCustomerForm.billingAddress}
                      onChange={(e) => setNewCustomerForm({ ...newCustomerForm, billingAddress: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modal-footer py-2">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setShowQuickCustomerModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-veda-orange btn-sm text-white fw-bold"
                  >
                    Save & Select Customer
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateQuotation;
