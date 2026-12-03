/**
 * Quotation Generation and Helper Utilities for VEDA ENTERPRISES
 */

export const VEDA_COMPANY_INFO = {
  name: 'VEDA ENTERPRISES',
  tagline: 'Complete Industrial Supply, Tooling & Efficient Solutions',
  address: 'At. Tirupati Colony, Near Alka Hospital, Lonand, Tal. Khandala, Dist. Satara, Maharashtra, India.',
  shortAddress: 'At. Tirupati Colony, Near Alka Hospital, Lonand, Tal. Khandala, Dist. Satara',
  gstNumber: '27CMBPN7763A1Z2',
  email: 'vedaenterprises05@gmail.com',
  phone: '+91 9822000000', // contact mobile
  state: 'Maharashtra',
  stateCode: '27'
};

export const DEFAULT_TERMS_AND_CONDITIONS = [
  'Prices quoted are valid for 30 days from the quotation date.',
  'Delivery within 3-7 working days upon receipt of formal Purchase Order.',
  'GST is charged as per current government norms item-wise.',
  'Payment terms: 30 days credit from invoice date or as mutually agreed.',
  'Freight charges: Included up to customer store/premises unless specified otherwise.',
  'Standard industrial warranty applies against any manufacturing defects.'
];

/**
 * Format date as DD-MMM-YYYY (e.g. 04-Nov-2026)
 * @param {string|Date} date
 * @returns {string}
 */
export const formatDisplayDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return date;
  
  const day = String(d.getDate()).padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
};

/**
 * Get current date in YYYY-MM-DD for date inputs
 */
export const getTodayDateInput = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Get date N days in future in YYYY-MM-DD
 */
export const getFutureDateInput = (days = 30) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Generate next quotation number format (001, 002, 003...)
 * @param {Array} existingQuotations
 * @returns {string}
 */
export const getNextQuotationNumber = (existingQuotations = []) => {
  if (!existingQuotations || existingQuotations.length === 0) {
    return '001';
  }

  // Find highest numeric quotation number
  let maxNum = 0;
  existingQuotations.forEach(q => {
    const qNum = String(q.quotationNumber || '').trim();
    // Match purely digits or extract last number
    const match = qNum.match(/\d+/);
    if (match) {
      const val = parseInt(match[0], 10);
      if (val > maxNum) maxNum = val;
    }
  });

  const nextNum = maxNum + 1;
  return String(nextNum).padStart(3, '0');
};
