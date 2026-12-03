import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Phone, 
  Mail, 
  MapPin, 
  FileText,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { toast } from 'react-toastify';
import { customerService } from '../../services/customerService';

const CustomerManagement = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);

  // Form State
  const initialForm = {
    companyName: '',
    contactPerson: '',
    department: '',
    gstNumber: '',
    email: '',
    phone: '',
    directPhone: '',
    billingAddress: '',
    shippingAddress: '',
    state: 'Maharashtra',
    stateCode: '27',
    status: 'Active'
  };
  const [formData, setFormData] = useState(initialForm);

  // Load customers
  const loadCustomers = async () => {
    setLoading(true);
    try {
      const data = await customerService.getAllCustomers();
      setCustomers(data);
    } catch {
      toast.error('Failed to load customers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  // Open modal for Add
  const handleAddNew = () => {
    setEditingCustomer(null);
    setFormData(initialForm);
    setShowModal(true);
  };

  // Open modal for Edit
  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      companyName: customer.companyName || '',
      contactPerson: customer.contactPerson || '',
      department: customer.department || '',
      gstNumber: customer.gstNumber || '',
      email: customer.email || '',
      phone: customer.phone || '',
      directPhone: customer.directPhone || '',
      billingAddress: customer.billingAddress || '',
      shippingAddress: customer.shippingAddress || customer.billingAddress || '',
      state: customer.state || 'Maharashtra',
      stateCode: customer.stateCode || '27',
      status: customer.status || 'Active'
    });
    setShowModal(true);
  };

  // Delete customer
  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete customer "${name}"?`)) {
      try {
        await customerService.deleteCustomer(id);
        setCustomers(customers.filter(c => c.id !== id));
        toast.success(`Customer "${name}" removed`);
      } catch {
        toast.error('Failed to delete customer');
      }
    }
  };

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.companyName.trim()) {
      toast.error('Company Name is required');
      return;
    }

    try {
      if (editingCustomer) {
        const updated = await customerService.updateCustomer(editingCustomer.id, formData);
        setCustomers(customers.map(c => c.id === editingCustomer.id ? updated : c));
        toast.success('Customer updated successfully!');
      } else {
        const created = await customerService.addCustomer(formData);
        setCustomers([created, ...customers]);
        toast.success('New customer registered successfully!');
      }
      setShowModal(false);
    } catch {
      toast.error('Failed to save customer');
    }
  };

  // Filtered
  const filteredCustomers = customers.filter(c => 
    c.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (c.contactPerson || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (c.gstNumber || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (c.email || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid py-2">
      {/* Page Header */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-2 border-bottom">
        <div className="min-w-0">
          <h3 className="fw-bold mb-0" style={{ color: '#54240D' }}>
            Customer Directory & Accounts
          </h3>
          <span className="text-muted" style={{ fontSize: '0.85rem' }}>
            Manage industrial clients, corporate contact persons, addresses and GST credentials
          </span>
        </div>

        <button
          type="button"
          onClick={handleAddNew}
          className="btn btn-veda-orange btn-sm text-white d-flex align-items-center justify-content-center gap-1 shadow-sm px-3 w-100 w-sm-auto"
        >
          <Plus size={16} />
          <span>Add New Customer</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="veda-card p-3 mb-4">
        <div className="row g-2 align-items-center">
          <div className="col-md-6">
            <div className="input-group input-group-sm">
              <span className="input-group-text bg-white">
                <Search size={14} color="#8F8078" />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search by company name, contact person, or GSTIN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-6 text-md-end text-muted" style={{ fontSize: '0.85rem' }}>
            Showing <strong>{filteredCustomers.length}</strong> of {customers.length} registered customers
          </div>
        </div>
      </div>

      {/* Customer Cards Grid */}
      <div className="row g-3">
        {filteredCustomers.length > 0 ? (
          filteredCustomers.map((cust) => (
            <div key={cust.id} className="col-12 col-md-6 col-xl-4">
              <div className="veda-card p-3 h-100 d-flex flex-column justify-content-between veda-card-hover">
                <div>
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div className="d-flex align-items-center gap-2 min-w-0 flex-grow-1">
                      <div 
                        className="rounded p-2 text-white d-flex align-items-center justify-content-center flex-shrink-0"
                        style={{ backgroundColor: '#54240D', width: '38px', height: '38px' }}
                      >
                        <Building2 size={20} color="#F28C00" />
                      </div>
                      <div className="min-w-0">
                        <h6 className="fw-bold mb-0 text-dark text-break" style={{ fontSize: '0.96rem' }}>
                          {cust.companyName}
                        </h6>
                        <span className="badge bg-light text-muted border text-break mt-1" style={{ fontSize: '0.72rem' }}>
                          GST: {cust.gstNumber || 'Unregistered'}
                        </span>
                      </div>
                    </div>

                    <span className="badge badge-status-approved flex-shrink-0" style={{ fontSize: '0.72rem' }}>
                      {cust.status || 'Active'}
                    </span>
                  </div>

                  <div className="py-2 border-top border-bottom my-2" style={{ fontSize: '0.82rem', borderColor: '#F0E6DC' }}>
                    <div className="d-flex align-items-start gap-1 mb-1 text-dark">
                      <UserCheck size={14} color="#54240D" className="mt-1 flex-shrink-0" />
                      <span className="text-break">
                        <strong>Contact:</strong> {cust.contactPerson || 'N/A'}{' '}
                        {cust.department ? `(${cust.department})` : ''}
                      </span>
                    </div>
                    {cust.phone && (
                      <div className="d-flex align-items-start gap-1 mb-1 text-muted">
                        <Phone size={14} color="#F28C00" className="mt-1 flex-shrink-0" />
                        <span className="text-break">{cust.phone} {cust.directPhone ? `| Direct: ${cust.directPhone}` : ''}</span>
                      </div>
                    )}
                    {cust.email && (
                      <div className="d-flex align-items-center gap-1 mb-1 text-muted min-w-0">
                        <Mail size={14} color="#F28C00" className="flex-shrink-0" />
                        <span className="text-truncate">{cust.email}</span>
                      </div>
                    )}
                    <div className="d-flex align-items-start gap-1 text-muted mt-1" style={{ fontSize: '0.78rem' }}>
                      <MapPin size={14} color="#8F8078" className="mt-1 flex-shrink-0" />
                      <span className="text-break">
                        {cust.billingAddress || 'Address on record'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="d-flex align-items-center justify-content-between pt-2">
                  <Link 
                    to={`/quotations/create`}
                    className="btn btn-veda-outline btn-sm py-1 px-2 d-flex align-items-center gap-1"
                    style={{ fontSize: '0.78rem' }}
                  >
                    <FileText size={14} />
                    <span>Create Quote</span>
                  </Link>

                  <div className="d-flex align-items-center gap-1">
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm p-1"
                      onClick={() => handleEdit(cust)}
                      title="Edit Customer"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm p-1 border-0"
                      onClick={() => handleDelete(cust.id, cust.companyName)}
                      title="Delete Customer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5 text-muted">
            No customers found matching "{searchTerm}".
          </div>
        )}
      </div>

      {/* ADD / EDIT CUSTOMER MODAL */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
            <div className="modal-content">
              <div className="modal-header" style={{ backgroundColor: '#54240D', color: '#FFFFFF' }}>
                <h5 className="modal-title fw-bold" style={{ fontSize: '1.05rem' }}>
                  {editingCustomer ? 'Edit Customer Profile' : 'Register New Corporate Customer'}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowModal(false)}
                />
              </div>

              <form onSubmit={handleSubmit} className="d-flex flex-column overflow-hidden">
                <div className="modal-body p-3 p-md-4 overflow-auto">
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label">Customer Company Name <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control form-control-sm fw-bold"
                        placeholder="e.g. BHARAT GEARS LIMITED"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-sm-6">
                      <label className="form-label">Contact Person</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="e.g. Manish Kumar"
                        value={formData.contactPerson}
                        onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      />
                    </div>

                    <div className="col-sm-6">
                      <label className="form-label">Department</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="e.g. Quality, Stores, Procurement"
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      />
                    </div>

                    <div className="col-sm-6">
                      <label className="form-label">GSTIN / GST Number</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="e.g. 27AAACB2428Q1Z1"
                        value={formData.gstNumber}
                        onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
                      />
                    </div>

                    <div className="col-sm-6">
                      <label className="form-label">State</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Corporate Email</label>
                      <input
                        type="email"
                        className="form-control form-control-sm"
                        placeholder="e.g. Manishkumar@bharatgears.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="col-sm-6 col-md-3">
                      <label className="form-label">Mobile Phone</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="+91 8800402248"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>

                    <div className="col-sm-6 col-md-3">
                      <label className="form-label">Direct Landline</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="(02169) 227770"
                        value={formData.directPhone}
                        onChange={(e) => setFormData({ ...formData, directPhone: e.target.value })}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label">Billing Address</label>
                      <textarea
                        className="form-control form-control-sm"
                        rows="2"
                        placeholder="Gat No., Road, Taluka, District, State, PIN code..."
                        value={formData.billingAddress}
                        onChange={(e) => setFormData({ ...formData, billingAddress: e.target.value })}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label">Shipping Address (Leave blank if same)</label>
                      <textarea
                        className="form-control form-control-sm"
                        rows="2"
                        placeholder="Delivery factory gate / store address..."
                        value={formData.shippingAddress}
                        onChange={(e) => setFormData({ ...formData, shippingAddress: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="modal-footer py-2">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-veda-orange btn-sm text-white fw-bold px-4"
                  >
                    {editingCustomer ? 'Update Customer' : 'Save Customer'}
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

export default CustomerManagement;
