import api from './api';

const STORAGE_KEY = 'veda_products_data';

export const PRODUCT_CATEGORIES = [
  'Industrial Consumables',
  'Stationery Materials',
  'Safety Equipment',
  'Office Supplies',
  'Industrial Tools',
  'General Supplies'
];

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-001',
    productCode: 'IC-SF-01',
    productName: 'Stretch Film 23 Micron Manual Grade',
    description: 'High-clarity cast stretch film for industrial packaging, pallet wrapping and dust protection.',
    category: 'Industrial Consumables',
    unit: 'Roll',
    rate: 280,
    gstPercentage: 18,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-002',
    productCode: 'IC-VCI-02',
    productName: 'VCI Anti-Rust Poly Bags (100 Pcs)',
    description: 'Vapor Corrosion Inhibitor blue poly bags engineered to prevent oxidation on metal parts.',
    category: 'Industrial Consumables',
    unit: 'Pack',
    rate: 450,
    gstPercentage: 18,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-003',
    productCode: 'SE-HL-01',
    productName: 'Industrial Safety Helmet with Chin Strap',
    description: 'IS:2925 certified HDPE safety helmet with ratchet suspension and sweatband.',
    category: 'Safety Equipment',
    unit: 'Pcs',
    rate: 160,
    gstPercentage: 18,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-004',
    productCode: 'SE-GL-02',
    productName: 'Nitrile Heavy Duty Cut-Resistant Gloves',
    description: 'Level 5 cut resistant safety gloves with micro-foam nitrile palm coating for tooling handling.',
    category: 'Safety Equipment',
    unit: 'Pair',
    rate: 85,
    gstPercentage: 18,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-005',
    productCode: 'SE-VT-03',
    productName: 'High Visibility Reflective Safety Jacket',
    description: 'Fluorescent orange/yellow EN471 compliant safety jacket with 2-inch reflective tape.',
    category: 'Safety Equipment',
    unit: 'Pcs',
    rate: 120,
    gstPercentage: 12,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-006',
    productCode: 'IT-VC-01',
    productName: 'Digital Vernier Caliper 150mm (0-6")',
    description: 'Hardened stainless steel electronic digital caliper with LCD screen, 0.01mm resolution.',
    category: 'Industrial Tools',
    unit: 'Pcs',
    rate: 950,
    gstPercentage: 18,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-007',
    productCode: 'IC-TP-03',
    productName: 'BOPP Packaging Tape 2 Inch Brown (65m)',
    description: 'Premium acrylic adhesive brown carton sealing tape with high tensile strength.',
    category: 'Industrial Consumables',
    unit: 'Roll',
    rate: 48,
    gstPercentage: 18,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-008',
    productCode: 'SM-PP-01',
    productName: 'A4 Copier Paper 75 GSM (500 Sheets)',
    description: 'Bright white multi-purpose copier paper for laser and inkjet office printing.',
    category: 'Stationery Materials',
    unit: 'Ream',
    rate: 290,
    gstPercentage: 12,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-009',
    productCode: 'SM-MK-02',
    productName: 'Permanent Industrial Marker - Chisel Tip',
    description: 'Fast-drying water resistant marker for writing on metal, plastic, wood and cartons.',
    category: 'Stationery Materials',
    unit: 'Box',
    rate: 180,
    gstPercentage: 18,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-010',
    productCode: 'GS-TR-01',
    productName: 'Heavy Duty Waterproof Tarpaulin (15 x 12 ft)',
    description: 'Multi-layer cross laminated waterproof UV-treated tarpaulin sheet with brass eyelets.',
    category: 'General Supplies',
    unit: 'Pcs',
    rate: 820,
    gstPercentage: 18,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-011',
    productCode: 'IC-SP-04',
    productName: 'Industrial Maintenance Lubricant Spray 500ml',
    description: 'Penetrating oil, rust remover and multi-surface corrosion protection spray.',
    category: 'Industrial Consumables',
    unit: 'Can',
    rate: 390,
    gstPercentage: 18,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'prod-012',
    productCode: 'OS-FD-01',
    productName: 'Executive Lever Arch Document File Folder (Pack of 5)',
    description: 'Heavy duty laminated board file folders with metal edge protector for QA documentation.',
    category: 'Office Supplies',
    unit: 'Pack',
    rate: 340,
    gstPercentage: 12,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop&q=60'
  }
];

const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed reading products from localStorage', err);
    return INITIAL_PRODUCTS;
  }
};

const saveToStorage = (products) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (err) {
    console.error('Failed saving products to localStorage', err);
  }
};

export const productService = {
  async getAllProducts() {
    try {
      const res = await api.get('/products');
      return res.data;
    } catch {
      return loadFromStorage();
    }
  },

  async getProductById(id) {
    try {
      const res = await api.get(`/products/${id}`);
      return res.data;
    } catch {
      const products = loadFromStorage();
      return products.find(p => p.id === id) || null;
    }
  },

  async addProduct(product) {
    const newProduct = {
      ...product,
      id: product.id || `prod-${Date.now()}`,
      status: product.status || 'Active'
    };

    try {
      const res = await api.post('/products', newProduct);
      return res.data;
    } catch {
      const products = loadFromStorage();
      const updated = [newProduct, ...products];
      saveToStorage(updated);
      return newProduct;
    }
  },

  async updateProduct(id, updatedData) {
    try {
      const res = await api.put(`/products/${id}`, updatedData);
      return res.data;
    } catch {
      const products = loadFromStorage();
      const index = products.findIndex(p => p.id === id);
      if (index !== -1) {
        products[index] = { ...products[index], ...updatedData };
        saveToStorage(products);
        return products[index];
      }
      throw new Error('Product not found');
    }
  },

  async deleteProduct(id) {
    try {
      await api.delete(`/products/${id}`);
      return true;
    } catch {
      const products = loadFromStorage();
      const filtered = products.filter(p => p.id !== id);
      saveToStorage(filtered);
      return true;
    }
  },

  getCategories() {
    return PRODUCT_CATEGORIES;
  }
};
