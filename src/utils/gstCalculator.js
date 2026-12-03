/**
 * GST Calculation System for VEDA ENTERPRISES
 * Company Base Location: Maharashtra, India (State Code: 27)
 */

export const COMPANY_GST_STATE_CODE = '27'; // Maharashtra
export const DEFAULT_GST_RATES = [0, 5, 12, 18, 28];

/**
 * Check if the transaction is intra-state (within Maharashtra) or interstate
 * @param {string} customerGst
 * @param {string} customerState
 * @returns {boolean} true if intra-state (CGST + SGST), false if interstate (IGST)
 */
export const isIntraStateTransaction = (customerGst = '', customerState = '') => {
  if (customerGst && customerGst.length >= 2) {
    const stateCode = customerGst.substring(0, 2);
    return stateCode === COMPANY_GST_STATE_CODE;
  }
  if (customerState) {
    const normalized = customerState.toLowerCase().trim();
    return normalized.includes('maharashtra') || normalized === 'mh';
  }
  // Default to intra-state (same state) if not specified
  return true;
};

/**
 * Calculate line item values
 * @param {Object} item
 * @param {number} item.quantity
 * @param {number} item.rate
 * @param {number} item.gstRate (e.g. 18 for 18%)
 * @param {boolean} isIntraState
 * @returns {Object}
 */
export const calculateItemTotals = (item, isIntraState = true) => {
  const quantity = Math.max(0, Number(item.quantity) || 0);
  const rate = Math.max(0, Number(item.rate) || 0);
  const gstRate = Math.max(0, Number(item.gstRate) || 0);

  const taxableAmount = Math.round(quantity * rate * 100) / 100;
  const gstAmount = Math.round(taxableAmount * (gstRate / 100) * 100) / 100;
  const totalAmount = Math.round((taxableAmount + gstAmount) * 100) / 100;

  const cgstAmount = isIntraState ? Math.round((gstAmount / 2) * 100) / 100 : 0;
  const sgstAmount = isIntraState ? Math.round((gstAmount - cgstAmount) * 100) / 100 : 0;
  const igstAmount = isIntraState ? 0 : gstAmount;

  return {
    quantity,
    rate,
    gstRate,
    taxableAmount,
    gstAmount,
    cgstAmount,
    sgstAmount,
    igstAmount,
    totalAmount
  };
};

/**
 * Calculate quotation summary totals
 * @param {Array} items
 * @param {boolean} isIntraState
 * @returns {Object}
 */
export const calculateQuotationTotals = (items = [], isIntraState = true) => {
  let taxableSubtotal = 0;
  let totalGst = 0;
  let totalCgst = 0;
  let totalSgst = 0;
  let totalIgst = 0;
  let grandTotal = 0;

  const calculatedItems = items.map(item => {
    const itemCalc = calculateItemTotals(item, isIntraState);
    taxableSubtotal += itemCalc.taxableAmount;
    totalGst += itemCalc.gstAmount;
    totalCgst += itemCalc.cgstAmount;
    totalSgst += itemCalc.sgstAmount;
    totalIgst += itemCalc.igstAmount;
    grandTotal += itemCalc.totalAmount;
    return {
      ...item,
      ...itemCalc
    };
  });

  // Ensure precision
  taxableSubtotal = Math.round(taxableSubtotal * 100) / 100;
  totalGst = Math.round(totalGst * 100) / 100;
  totalCgst = Math.round(totalCgst * 100) / 100;
  totalSgst = Math.round(totalSgst * 100) / 100;
  totalIgst = Math.round(totalIgst * 100) / 100;
  grandTotal = Math.round(grandTotal * 100) / 100;

  return {
    items: calculatedItems,
    taxableSubtotal,
    totalGst,
    totalCgst,
    totalSgst,
    totalIgst,
    grandTotal,
    isIntraState
  };
};
