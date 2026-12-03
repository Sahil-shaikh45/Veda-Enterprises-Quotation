import api from './api';

const STORAGE_KEY = 'veda_customers_data';

export const INITIAL_CUSTOMERS = [
  {
    id: 'cust-001',
    companyName: 'BHARAT GEARS LIMITED',
    contactPerson: 'Manish Kumar',
    department: 'Quality',
    gstNumber: '27AAACB2428Q1Z1',
    email: 'Manishkumar@bharatgears.com',
    phone: '+91 8800402248',
    directPhone: '(02169) 227770',
    billingAddress: 'Gat. No. 232/2, 3, 12, 13 & 236/2, Belacha Mala Road, Village Lonand, Taluka Khandala, District Satara, Maharashtra - 415521',
    shippingAddress: 'Gat. No. 232/2, 3, 12, 13 & 236/2, Belacha Mala Road, Village Lonand, Taluka Khandala, District Satara, Maharashtra - 415521',
    state: 'Maharashtra',
    stateCode: '27',
    status: 'Active'
  },
  {
    id: 'cust-002',
    companyName: 'COOPER CORPORATION PVT. LTD.',
    contactPerson: 'Sachin Patil',
    department: 'Procurement & Stores',
    gstNumber: '27AAACC4321A1Z5',
    email: 'purchase@coopercorp.in',
    phone: '+91 9822334455',
    directPhone: '(02162) 240400',
    billingAddress: 'Plant 1, M-60/1, Additional MIDC, Post Kodoli, Satara, Maharashtra - 415004',
    shippingAddress: 'Plant 1, M-60/1, Additional MIDC, Post Kodoli, Satara, Maharashtra - 415004',
    state: 'Maharashtra',
    stateCode: '27',
    status: 'Active'
  },
  {
    id: 'cust-003',
    companyName: 'MAHINDRA HEAVY ENGINES LTD.',
    contactPerson: 'Vikas Shinde',
    department: 'Maintenance & Tooling',
    gstNumber: '27AAACM1234F1Z8',
    email: 'shinde.vikas@mahindra.com',
    phone: '+91 9765432100',
    directPhone: '(02144) 272800',
    billingAddress: 'Chakan Industrial Area, Phase II, Village Sawardari, Khed, Pune, Maharashtra - 410501',
    shippingAddress: 'Chakan Industrial Area, Phase II, Village Sawardari, Khed, Pune, Maharashtra - 410501',
    state: 'Maharashtra',
    stateCode: '27',
    status: 'Active'
  }
];

const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CUSTOMERS));
      return INITIAL_CUSTOMERS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed reading customers from localStorage', err);
    return INITIAL_CUSTOMERS;
  }
};

const saveToStorage = (customers) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch (err) {
    console.error('Failed saving customers to localStorage', err);
  }
};

export const customerService = {
  async getAllCustomers() {
    try {
      const res = await api.get('/customers');
      return res.data;
    } catch {
      return loadFromStorage();
    }
  },

  async getCustomerById(id) {
    try {
      const res = await api.get(`/customers/${id}`);
      return res.data;
    } catch {
      const customers = loadFromStorage();
      return customers.find(c => c.id === id) || null;
    }
  },

  async addCustomer(customer) {
    const newCustomer = {
      ...customer,
      id: customer.id || `cust-${Date.now()}`,
      status: customer.status || 'Active'
    };

    try {
      const res = await api.post('/customers', newCustomer);
      return res.data;
    } catch {
      const customers = loadFromStorage();
      const updated = [newCustomer, ...customers];
      saveToStorage(updated);
      return newCustomer;
    }
  },

  async updateCustomer(id, updatedData) {
    try {
      const res = await api.put(`/customers/${id}`, updatedData);
      return res.data;
    } catch {
      const customers = loadFromStorage();
      const index = customers.findIndex(c => c.id === id);
      if (index !== -1) {
        customers[index] = { ...customers[index], ...updatedData };
        saveToStorage(customers);
        return customers[index];
      }
      throw new Error('Customer not found');
    }
  },

  async deleteCustomer(id) {
    try {
      await api.delete(`/customers/${id}`);
      return true;
    } catch {
      const customers = loadFromStorage();
      const filtered = customers.filter(c => c.id !== id);
      saveToStorage(filtered);
      return true;
    }
  }
};
