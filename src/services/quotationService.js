import api from './api';
import { calculateQuotationTotals, isIntraStateTransaction } from '../utils/gstCalculator';
import { VEDA_COMPANY_INFO, DEFAULT_TERMS_AND_CONDITIONS } from '../utils/quotationGenerator';

const STORAGE_KEY = 'veda_quotations_data';

export const INITIAL_QUOTATIONS = [
  {
    id: 'quot-001',
    quotationNumber: '001',
    quotationDate: '2026-11-04',
    validUntil: '2026-12-04',
    status: 'Approved',
    customer: {
      id: 'cust-001',
      companyName: 'BHARAT GEARS LIMITED',
      contactPerson: 'Manish Kumar',
      department: 'Quality',
      gstNumber: '27AAACB2428Q1Z1',
      email: 'Manishkumar@bharatgears.com',
      phone: '+91 8800402248',
      directPhone: '(02169) 227770',
      billingAddress: 'Gat. No. 232/2, 3, 12, 13 & 236/2, Belacha Mala Road, Village Lonand, Taluka Khandala, District Satara, Maharashtra - 415521',
      state: 'Maharashtra',
      stateCode: '27'
    },
    company: VEDA_COMPANY_INFO,
    items: [
      {
        id: 'item-1',
        productCode: 'IC-SF-01',
        description: 'Stretch Film 23 Micron Manual Grade Pallet Wrap',
        quantity: 2,
        rate: 280,
        gstRate: 18,
        taxableAmount: 560,
        gstAmount: 100.80,
        cgstAmount: 50.40,
        sgstAmount: 50.40,
        igstAmount: 0,
        totalAmount: 660.80
      },
      {
        id: 'item-2',
        productCode: 'IC-TP-03',
        description: 'BOPP Packaging Tape 2 Inch Brown (65m)',
        quantity: 3,
        rate: 48,
        gstRate: 18,
        taxableAmount: 144,
        gstAmount: 25.92,
        cgstAmount: 12.96,
        sgstAmount: 12.96,
        igstAmount: 0,
        totalAmount: 169.92
      },
      {
        id: 'item-3',
        productCode: 'SE-VT-03',
        description: 'High Visibility Reflective Safety Jacket (EN471)',
        quantity: 3,
        rate: 140,
        gstRate: 18,
        taxableAmount: 420,
        gstAmount: 75.60,
        cgstAmount: 37.80,
        sgstAmount: 37.80,
        igstAmount: 0,
        totalAmount: 495.60
      }
    ],
    taxableSubtotal: 1124.00,
    totalGst: 202.32,
    totalCgst: 101.16,
    totalSgst: 101.16,
    totalIgst: 0,
    grandTotal: 1326.32,
    termsAndConditions: DEFAULT_TERMS_AND_CONDITIONS,
    notes: 'Quotation prepared for Bharat Gears Ltd Quality Department.',
    createdAt: '2026-11-04T10:00:00.000Z'
  },
  {
    id: 'quot-002',
    quotationNumber: '002',
    quotationDate: '2026-11-02',
    validUntil: '2026-12-02',
    status: 'Sent',
    customer: {
      id: 'cust-002',
      companyName: 'COOPER CORPORATION PVT. LTD.',
      contactPerson: 'Sachin Patil',
      department: 'Procurement & Stores',
      gstNumber: '27AAACC4321A1Z5',
      email: 'purchase@coopercorp.in',
      phone: '+91 9822334455',
      billingAddress: 'Plant 1, M-60/1, Additional MIDC, Post Kodoli, Satara, Maharashtra - 415004',
      state: 'Maharashtra',
      stateCode: '27'
    },
    company: VEDA_COMPANY_INFO,
    items: [
      {
        id: 'item-1',
        productCode: 'IT-VC-01',
        description: 'Digital Vernier Caliper 150mm (0-6")',
        quantity: 4,
        rate: 950,
        gstRate: 18,
        taxableAmount: 3800,
        gstAmount: 684,
        cgstAmount: 342,
        sgstAmount: 342,
        igstAmount: 0,
        totalAmount: 4484
      },
      {
        id: 'item-2',
        productCode: 'IC-SP-04',
        description: 'Industrial Maintenance Lubricant Spray 500ml',
        quantity: 12,
        rate: 390,
        gstRate: 18,
        taxableAmount: 4680,
        gstAmount: 842.40,
        cgstAmount: 421.20,
        sgstAmount: 421.20,
        igstAmount: 0,
        totalAmount: 5522.40
      }
    ],
    taxableSubtotal: 8480.00,
    totalGst: 1526.40,
    totalCgst: 763.20,
    totalSgst: 763.20,
    totalIgst: 0,
    grandTotal: 10006.40,
    termsAndConditions: DEFAULT_TERMS_AND_CONDITIONS,
    notes: 'Urgent delivery requested for Satara plant.',
    createdAt: '2026-11-02T14:30:00.000Z'
  },
  {
    id: 'quot-003',
    quotationNumber: '003',
    quotationDate: '2026-10-28',
    validUntil: '2026-11-28',
    status: 'Approved',
    customer: {
      id: 'cust-003',
      companyName: 'MAHINDRA HEAVY ENGINES LTD.',
      contactPerson: 'Vikas Shinde',
      department: 'Maintenance & Tooling',
      gstNumber: '27AAACM1234F1Z8',
      email: 'shinde.vikas@mahindra.com',
      phone: '+91 9765432100',
      billingAddress: 'Chakan Industrial Area, Phase II, Village Sawardari, Khed, Pune, Maharashtra - 410501',
      state: 'Maharashtra',
      stateCode: '27'
    },
    company: VEDA_COMPANY_INFO,
    items: [
      {
        id: 'item-1',
        productCode: 'IC-VCI-02',
        description: 'VCI Anti-Rust Poly Bags (100 Pcs)',
        quantity: 10,
        rate: 450,
        gstRate: 18,
        taxableAmount: 4500,
        gstAmount: 810,
        cgstAmount: 405,
        sgstAmount: 405,
        igstAmount: 0,
        totalAmount: 5310
      },
      {
        id: 'item-2',
        productCode: 'SE-GL-02',
        description: 'Nitrile Heavy Duty Cut-Resistant Gloves',
        quantity: 50,
        rate: 85,
        gstRate: 18,
        taxableAmount: 4250,
        gstAmount: 765,
        cgstAmount: 382.50,
        sgstAmount: 382.50,
        igstAmount: 0,
        totalAmount: 5015
      }
    ],
    taxableSubtotal: 8750.00,
    totalGst: 1575.00,
    totalCgst: 787.50,
    totalSgst: 787.50,
    totalIgst: 0,
    grandTotal: 10325.00,
    termsAndConditions: DEFAULT_TERMS_AND_CONDITIONS,
    notes: 'Annual supply rate contract order.',
    createdAt: '2026-10-28T11:15:00.000Z'
  }
];

const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_QUOTATIONS));
      return INITIAL_QUOTATIONS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed reading quotations from localStorage', err);
    return INITIAL_QUOTATIONS;
  }
};

const saveToStorage = (quotations) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quotations));
  } catch (err) {
    console.error('Failed saving quotations to localStorage', err);
  }
};

export const quotationService = {
  async getAllQuotations() {
    try {
      const res = await api.get('/quotations');
      return res.data;
    } catch {
      return loadFromStorage();
    }
  },

  async getQuotationById(id) {
    try {
      const res = await api.get(`/quotations/${id}`);
      return res.data;
    } catch {
      const quotations = loadFromStorage();
      return quotations.find(q => q.id === id || q.quotationNumber === id) || null;
    }
  },

  async createQuotation(quotationData) {
    const isIntra = isIntraStateTransaction(
      quotationData.customer?.gstNumber,
      quotationData.customer?.state
    );
    const calculated = calculateQuotationTotals(quotationData.items, isIntra);

    const newQuotation = {
      ...quotationData,
      id: quotationData.id || `quot-${Date.now()}`,
      quotationNumber: quotationData.quotationNumber || '001',
      status: quotationData.status || 'Draft',
      company: VEDA_COMPANY_INFO,
      items: calculated.items,
      taxableSubtotal: calculated.taxableSubtotal,
      totalGst: calculated.totalGst,
      totalCgst: calculated.totalCgst,
      totalSgst: calculated.totalSgst,
      totalIgst: calculated.totalIgst,
      grandTotal: calculated.grandTotal,
      termsAndConditions: quotationData.termsAndConditions || DEFAULT_TERMS_AND_CONDITIONS,
      createdAt: new Date().toISOString()
    };

    try {
      const res = await api.post('/quotations', newQuotation);
      return res.data;
    } catch {
      const quotations = loadFromStorage();
      const updated = [newQuotation, ...quotations];
      saveToStorage(updated);
      return newQuotation;
    }
  },

  async updateQuotation(id, updatedData) {
    const isIntra = isIntraStateTransaction(
      updatedData.customer?.gstNumber,
      updatedData.customer?.state
    );
    const calculated = calculateQuotationTotals(updatedData.items || [], isIntra);

    const merged = {
      ...updatedData,
      items: calculated.items,
      taxableSubtotal: calculated.taxableSubtotal,
      totalGst: calculated.totalGst,
      totalCgst: calculated.totalCgst,
      totalSgst: calculated.totalSgst,
      totalIgst: calculated.totalIgst,
      grandTotal: calculated.grandTotal,
      updatedAt: new Date().toISOString()
    };

    try {
      const res = await api.put(`/quotations/${id}`, merged);
      return res.data;
    } catch {
      const quotations = loadFromStorage();
      const index = quotations.findIndex(q => q.id === id || q.quotationNumber === id);
      if (index !== -1) {
        quotations[index] = { ...quotations[index], ...merged };
        saveToStorage(quotations);
        return quotations[index];
      }
      throw new Error('Quotation not found');
    }
  },

  async updateQuotationStatus(id, newStatus) {
    try {
      const res = await api.patch(`/quotations/${id}/status`, { status: newStatus });
      return res.data;
    } catch {
      const quotations = loadFromStorage();
      const index = quotations.findIndex(q => q.id === id || q.quotationNumber === id);
      if (index !== -1) {
        quotations[index].status = newStatus;
        saveToStorage(quotations);
        return quotations[index];
      }
      throw new Error('Quotation not found');
    }
  },

  async deleteQuotation(id) {
    try {
      await api.delete(`/quotations/${id}`);
      return true;
    } catch {
      const quotations = loadFromStorage();
      const filtered = quotations.filter(q => q.id !== id && q.quotationNumber !== id);
      saveToStorage(filtered);
      return true;
    }
  }
};
