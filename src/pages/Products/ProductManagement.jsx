import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Filter, 
  X, 
  Check, 
  Percent, 
  Tag, 
  Layers,
  Image as ImageIcon
} from 'lucide-react';
import { toast } from 'react-toastify';
import { productService, PRODUCT_CATEGORIES } from '../../services/productService';
import { formatCurrency } from '../../utils/formatCurrency';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form State
  const initialForm = {
    productCode: '',
    productName: '',
    description: '',
    category: PRODUCT_CATEGORIES[0],
    unit: 'Pcs',
    rate: '',
    gstPercentage: 18,
    status: 'Active',
    image: ''
  };
  const [formData, setFormData] = useState(initialForm);

  // Load products
  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await productService.getAllProducts();
      setProducts(data);
    } catch {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Open modal for Add
  const handleAddNew = () => {
    setEditingProduct(null);
    setFormData(initialForm);
    setShowModal(true);
  };

  // Open modal for Edit
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      productCode: product.productCode || '',
      productName: product.productName || '',
      description: product.description || '',
      category: product.category || PRODUCT_CATEGORIES[0],
      unit: product.unit || 'Pcs',
      rate: product.rate || '',
      gstPercentage: product.gstPercentage || 18,
      status: product.status || 'Active',
      image: product.image || ''
    });
    setShowModal(true);
  };

  // Delete product
  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        await productService.deleteProduct(id);
        setProducts(products.filter(p => p.id !== id));
        toast.success(`Product "${name}" deleted`);
      } catch {
        toast.error('Failed to delete product');
      }
    }
  };

  // Submit product
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.productName.trim()) {
      toast.error('Product Name is required');
      return;
    }
    if (!formData.productCode.trim()) {
      toast.error('Product Code is required');
      return;
    }

    const payload = {
      ...formData,
      rate: Number(formData.rate) || 0,
      gstPercentage: Number(formData.gstPercentage) || 0
    };

    try {
      if (editingProduct) {
        const updated = await productService.updateProduct(editingProduct.id, payload);
        setProducts(products.map(p => p.id === editingProduct.id ? updated : p));
        toast.success('Product updated successfully!');
      } else {
        const created = await productService.addProduct(payload);
        setProducts([created, ...products]);
        toast.success('New product added successfully!');
      }
      setShowModal(false);
    } catch {
      toast.error('Failed to save product');
    }
  };

  // Filtered products
  const filteredProducts = products.filter(p => {
    const searchMatch = !searchTerm || 
      p.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.productCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    const catMatch = !categoryFilter || p.category === categoryFilter;
    const statMatch = !statusFilter || p.status === statusFilter;

    return searchMatch && catMatch && statMatch;
  });

  return (
    <div className="container-fluid py-2">
      {/* Page Header */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-2 border-bottom">
        <div className="min-w-0">
          <h3 className="fw-bold mb-0" style={{ color: '#54240D' }}>
            Product Catalog Management
          </h3>
          <span className="text-muted" style={{ fontSize: '0.85rem' }}>
            Manage industrial materials, consumable rates, units, and item-wise GST percentages
          </span>
        </div>

        <button
          type="button"
          onClick={handleAddNew}
          className="btn btn-veda-orange btn-sm text-white d-flex align-items-center justify-content-center gap-1 shadow-sm px-3 w-100 w-sm-auto"
        >
          <Plus size={16} />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="veda-card p-3 mb-4">
        <div className="row g-2 align-items-end">
          <div className="col-md-5">
            <label className="form-label">Search Catalog</label>
            <div className="input-group input-group-sm">
              <span className="input-group-text bg-white">
                <Search size={14} color="#8F8078" />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search by code, product name, or specification..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-4">
            <label className="form-label">Category</label>
            <select
              className="form-select form-select-sm"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories ({products.length})</option>
              {PRODUCT_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label">Status</label>
            <select
              className="form-select form-select-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mobile Card List (<= 767px) */}
      <div className="d-md-none d-flex flex-column gap-3 mb-3">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <div key={p.id} className="veda-card p-3">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <div className="d-flex align-items-center gap-2 min-w-0 flex-grow-1">
                  {p.image && (
                    <img
                      src={p.image}
                      alt={p.productName}
                      className="rounded border flex-shrink-0"
                      style={{ width: '42px', height: '42px', objectFit: 'cover' }}
                    />
                  )}
                  <div className="min-w-0">
                    <span className="fw-bold d-block" style={{ color: '#54240D', fontSize: '0.78rem' }}>
                      {p.productCode}
                    </span>
                    <div className="fw-bold text-dark text-break" style={{ fontSize: '0.95rem' }}>
                      {p.productName}
                    </div>
                  </div>
                </div>
                <span className={`badge flex-shrink-0 ${p.status === 'Active' ? 'badge-status-approved' : 'badge-status-draft'}`}>
                  {p.status}
                </span>
              </div>

              <div className="text-muted mb-2" style={{ fontSize: '0.8rem' }}>
                {p.description || 'Standard industrial supply item'}
              </div>

              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 py-2 border-top border-bottom my-2" style={{ borderColor: '#F0E6DC' }}>
                <span className="badge bg-light text-dark border">{p.category}</span>
                <div className="d-flex align-items-center gap-2">
                  <span className="badge px-2 py-1 fw-bold" style={{ backgroundColor: 'rgba(242, 140, 0, 0.15)', color: '#B25E00' }}>
                    GST {p.gstPercentage}%
                  </span>
                  <span className="fw-extrabold" style={{ color: '#54240D', fontSize: '1rem' }}>
                    {formatCurrency(p.rate, true)} <small className="text-muted fw-normal">/ {p.unit}</small>
                  </span>
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 pt-1">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm px-2 py-1 d-flex align-items-center gap-1"
                  onClick={() => handleEdit(p)}
                >
                  <Edit2 size={14} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm px-2 py-1 d-flex align-items-center gap-1"
                  onClick={() => handleDelete(p.id, p.productName)}
                >
                  <Trash2 size={14} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="veda-card p-4 text-center text-muted">
            No products found matching filters.
          </div>
        )}
      </div>

      {/* Desktop & Tablet Products Table (>= 768px) */}
      <div className="veda-card p-0 overflow-hidden d-none d-md-block">
        <div className="table-responsive">
          <table className="table table-veda align-middle mb-0" style={{ minWidth: '760px' }}>
            <thead>
              <tr>
                <th style={{ width: '12%' }}>Item Code</th>
                <th style={{ width: '28%' }}>Product Details</th>
                <th style={{ width: '18%' }}>Category</th>
                <th style={{ width: '8%' }} className="text-center">Unit</th>
                <th style={{ width: '12%' }} className="text-end">Base Rate</th>
                <th style={{ width: '8%' }} className="text-center">GST %</th>
                <th style={{ width: '8%' }} className="text-center">Status</th>
                <th style={{ width: '8%' }} className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <span className="fw-bold" style={{ color: '#54240D' }}>
                        {p.productCode}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        {p.image && (
                          <img 
                            src={p.image} 
                            alt={p.productName} 
                            className="rounded border" 
                            style={{ width: '38px', height: '38px', objectFit: 'cover' }}
                          />
                        )}
                        <div>
                          <div className="fw-bold text-dark">{p.productName}</div>
                          <div className="text-muted text-truncate" style={{ fontSize: '0.78rem', maxWidth: '320px' }}>
                            {p.description || 'Standard industrial supply item'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-light text-dark border px-2 py-1">
                        {p.category}
                      </span>
                    </td>
                    <td className="text-center fw-semibold text-muted">
                      {p.unit}
                    </td>
                    <td className="text-end fw-extrabold" style={{ color: '#54240D' }}>
                      {formatCurrency(p.rate, true)}
                    </td>
                    <td className="text-center">
                      <span className="badge px-2 py-1 fw-bold" style={{ backgroundColor: 'rgba(242, 140, 0, 0.15)', color: '#B25E00' }}>
                        {p.gstPercentage}%
                      </span>
                    </td>
                    <td className="text-center">
                      <span className={`badge ${p.status === 'Active' ? 'badge-status-approved' : 'badge-status-draft'}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="text-center">
                      <div className="d-flex align-items-center justify-content-center gap-1">
                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-sm p-1"
                          title="Edit Product"
                          onClick={() => handleEdit(p)}
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm p-1 border-0"
                          title="Delete Product"
                          onClick={() => handleDelete(p.id, p.productName)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-5 text-muted">
                    No products found matching filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
            <div className="modal-content">
              <div className="modal-header" style={{ backgroundColor: '#54240D', color: '#FFFFFF' }}>
                <h5 className="modal-title fw-bold" style={{ fontSize: '1.05rem' }}>
                  {editingProduct ? 'Edit Industrial Product' : 'Add New Product to Catalog'}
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
                    <div className="col-md-4">
                      <label className="form-label">Product Code <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control form-control-sm fw-bold"
                        placeholder="e.g. IC-SF-01"
                        value={formData.productCode}
                        onChange={(e) => setFormData({ ...formData, productCode: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-md-8">
                      <label className="form-label">Product Name <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="e.g. Stretch Film 23 Micron Manual Grade"
                        value={formData.productName}
                        onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Category</label>
                      <select
                        className="form-select form-select-sm"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      >
                        {PRODUCT_CATEGORIES.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-3">
                      <label className="form-label">Unit of Measure</label>
                      <select
                        className="form-select form-select-sm"
                        value={formData.unit}
                        onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      >
                        <option value="Roll">Roll</option>
                        <option value="Pack">Pack</option>
                        <option value="Pcs">Pcs</option>
                        <option value="Pair">Pair</option>
                        <option value="Ream">Ream</option>
                        <option value="Box">Box</option>
                        <option value="Can">Can</option>
                        <option value="Kg">Kg</option>
                        <option value="Set">Set</option>
                        <option value="Meter">Meter</option>
                      </select>
                    </div>

                    <div className="col-md-3">
                      <label className="form-label">Status</label>
                      <select
                        className="form-select form-select-sm"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Base Rate (₹) <span className="text-danger">*</span></label>
                      <div className="input-group input-group-sm">
                        <span className="input-group-text">₹</span>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          className="form-control fw-bold"
                          placeholder="0.00"
                          value={formData.rate}
                          onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                          required
                        />
                      </div>
                      <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                        Rate can be updated anytime and overridden during quotation.
                      </small>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">GST Percentage (%)</label>
                      <select
                        className="form-select form-select-sm fw-semibold"
                        value={formData.gstPercentage}
                        onChange={(e) => setFormData({ ...formData, gstPercentage: e.target.value })}
                      >
                        <option value="0">0% (Nil / Exempt)</option>
                        <option value="5">5% (Essential Goods)</option>
                        <option value="12">12% (Standard Industrial)</option>
                        <option value="18">18% (Standard Machinery/Consumables)</option>
                        <option value="28">28% (Luxury / High Tax Goods)</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label className="form-label">Description / Specifications</label>
                      <textarea
                        className="form-control form-control-sm"
                        rows="2"
                        placeholder="Technical specs, micron thickness, dimensions, grade..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label">Product Image URL (Optional)</label>
                      <input
                        type="url"
                        className="form-control form-control-sm"
                        placeholder="https://..."
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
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
                    {editingProduct ? 'Update Product' : 'Add to Catalog'}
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

export default ProductManagement;
