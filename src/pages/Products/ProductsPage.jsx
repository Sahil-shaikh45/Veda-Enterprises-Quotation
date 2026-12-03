import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { 
  Package, 
  Search, 
  Filter, 
  FileText, 
  ShieldCheck, 
  Check, 
  ChevronRight,
  PlusCircle,
  Tag
} from 'lucide-react';
import { productService, PRODUCT_CATEGORIES } from '../../services/productService';
import { formatCurrency } from '../../utils/formatCurrency';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  const activeCategory = searchParams.get('category') || 'All';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await productService.getAllProducts();
        setProducts(data);
      } catch (err) {
        console.error('Error fetching catalog', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleCategorySelect = (cat) => {
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  // Filter items
  const filteredProducts = products.filter(p => {
    const catMatch = activeCategory === 'All' || p.category === activeCategory;
    const searchMatch = !searchTerm || 
      p.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.productCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(searchTerm.toLowerCase());
    return catMatch && searchMatch;
  });

  return (
    <div className="products-page">
      {/* Header Banner */}
      <section className="py-4 py-md-5 text-white" style={{ backgroundColor: '#54240D', borderBottom: '4px solid #F28C00' }}>
        <div className="container py-2 py-md-4">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="badge px-3 py-1 mb-2" style={{ backgroundColor: '#F28C00', color: '#FFFFFF' }}>
                INDUSTRIAL SUPPLY CATALOG
              </span>
              <h1 className="display-5 fw-bold mb-2">Products & Tooling Portfolio</h1>
              <p className="lead text-light-cream mb-0" style={{ color: '#F7EEE6' }}>
                Standardized consumables, certified safety equipment, precision measuring instruments, and packaging solutions.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <Link 
                to="/quotations/create" 
                className="btn btn-veda-orange text-white fw-bold px-4 py-2 shadow w-100 w-sm-auto"
              >
                Create Quotation from Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-5" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="container py-3">
          {/* Search and Category Filter Bar */}
          <div className="veda-card p-3 mb-4">
            <div className="row g-3 align-items-center">
              <div className="col-md-5">
                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <Search size={16} color="#8F8078" />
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

              <div className="col-md-7">
                <div className="d-flex flex-wrap gap-1">
                  <button
                    type="button"
                    className={`btn btn-sm ${activeCategory === 'All' ? 'btn-veda-primary' : 'btn-outline-secondary'}`}
                    onClick={() => handleCategorySelect('All')}
                  >
                    All Items ({products.length})
                  </button>
                  {PRODUCT_CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      className={`btn btn-sm ${activeCategory === cat ? 'btn-veda-primary' : 'btn-outline-secondary'}`}
                      onClick={() => handleCategorySelect(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="row g-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <div key={p.id} className="col-lg-4 col-md-6">
                  <div className="veda-card h-100 overflow-hidden veda-card-hover d-flex flex-column justify-content-between">
                    <div>
                      {/* Product Image */}
                      <div className="position-relative" style={{ height: '200px', backgroundColor: '#FAF6F2', overflow: 'hidden' }}>
                        {p.image ? (
                          <img 
                            src={p.image} 
                            alt={p.productName} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <div className="d-flex align-items-center justify-content-center h-100 text-muted">
                            <Package size={48} color="#D4A373" />
                          </div>
                        )}
                        <span 
                          className="position-absolute top-0 end-0 m-2 badge px-2 py-1 fw-bold"
                          style={{ backgroundColor: '#54240D', color: '#FFFFFF', fontSize: '0.74rem' }}
                        >
                          {p.productCode}
                        </span>
                        <span 
                          className="position-absolute bottom-0 start-0 m-2 badge px-2 py-1 bg-white text-dark shadow-sm"
                          style={{ fontSize: '0.72rem', border: '1px solid #E8DDD2' }}
                        >
                          GST: {p.gstPercentage}%
                        </span>
                      </div>

                      {/* Details */}
                      <div className="p-3">
                        <span className="badge bg-light text-dark border mb-2" style={{ fontSize: '0.72rem' }}>
                          {p.category}
                        </span>
                        <h5 className="fw-bold mb-2 text-dark" style={{ fontSize: '1.05rem', lineHeight: '1.3' }}>
                          {p.productName}
                        </h5>
                        <p className="text-muted mb-3" style={{ fontSize: '0.84rem', lineHeight: '1.4' }}>
                          {p.description || 'Standard industrial specification suitable for factory assembly and maintenance.'}
                        </p>
                      </div>
                    </div>

                    {/* Pricing & Quotation Action */}
                    <div className="p-3 pt-0 border-top mt-2" style={{ borderColor: '#F0E6DC' }}>
                      <div className="d-flex justify-content-between align-items-baseline mb-2 pt-2">
                        <div>
                          <span className="text-muted d-block" style={{ fontSize: '0.74rem' }}>Indicative Rate</span>
                          <span className="fw-extrabold" style={{ color: '#54240D', fontSize: '1.25rem' }}>
                            {formatCurrency(p.rate, true)}
                          </span>
                          <span className="text-muted ms-1" style={{ fontSize: '0.78rem' }}>/ {p.unit}</span>
                        </div>
                        <span className="badge badge-status-approved" style={{ fontSize: '0.72rem' }}>
                          In Stock
                        </span>
                      </div>

                      <Link 
                        to={`/quotations/create`}
                        className="btn btn-veda-orange btn-sm w-100 text-white fw-bold d-flex align-items-center justify-content-center gap-1 py-2"
                      >
                        <PlusCircle size={15} />
                        <span>Add to Quotation</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <Package size={48} color="#8F8078" className="mb-2" />
                <h5 className="text-muted">No products found</h5>
                <p className="text-muted" style={{ fontSize: '0.88rem' }}>
                  Try selecting a different category or clearing search filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
