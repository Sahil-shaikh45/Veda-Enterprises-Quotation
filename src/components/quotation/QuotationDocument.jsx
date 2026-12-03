import React from 'react';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDisplayDate } from '../../utils/quotationGenerator';

/**
 * Professional Quotation Document Component
 * Exact A4 Aspect Ratio & Brand Styling for VEDA ENTERPRISES
 * 
 * Column order strictly:
 * Sr. No. | Item Code | Item Description | Qty | GST | GST Amount | Rate | Total Amount
 */
const QuotationDocument = React.forwardRef(({ quotation }, ref) => {
  if (!quotation) return null;

  const {
    quotationNumber = '001',
    quotationDate = new Date(),
    validUntil,
    customer = {},
    company = {},
    items = [],
    taxableSubtotal = 0,
    totalCgst = 0,
    totalSgst = 0,
    totalIgst = 0,
    grandTotal = 0,
    termsAndConditions = [],
    notes = '',
    showTermsInPdf = true,
    showTaxSummaryInPdf = true
  } = quotation;

  const isIntraState = !totalIgst || totalIgst === 0;

  return (
    <div 
      ref={ref} 
      data-pdf-root="true"
      className="quotation-a4-page mx-auto bg-white"
    >
      {/* Decorative top border in VEDA brand colors */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: 'linear-gradient(90deg, #54240D 0%, #54240D 70%, #F28C00 70%, #F28C00 100%)',
          borderTopLeftRadius: '8px',
          borderTopRightRadius: '8px'
        }}
      />

      {/* HEADER SECTION */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 pb-3 border-bottom" style={{ borderColor: '#E8DDD2' }}>
        {/* Left: Original Company Logo */}
        <div style={{ maxWidth: '340px' }}>
          <img 
            src="/veda_logo.png" 
            alt="VEDA ENTERPRISES" 
            className="quotation-a4-logo"
          />
        </div>

        {/* Right: Quotation Title & Meta Box */}
        <div className="text-start text-sm-end w-100 w-sm-auto">
          <h2 className="mb-1 fw-extrabold text-uppercase quotation-a4-title">
            QUOTATION
          </h2>

          <table className="ms-sm-auto" style={{ fontSize: '0.86rem', marginTop: '6px' }}>
            <tbody>
              <tr>
                <td className="text-start text-sm-end fw-semibold pe-2" style={{ color: '#54240D' }}>Quotation No:</td>
                <td className="fw-bold text-start ps-1" style={{ color: '#54240D', minWidth: '95px' }}>{quotationNumber}</td>
              </tr>
              <tr>
                <td className="text-start text-sm-end fw-semibold pe-2" style={{ color: '#6B5E57' }}>Quotation Date:</td>
                <td className="text-start ps-1" style={{ color: '#2C1810' }}>{formatDisplayDate(quotationDate)}</td>
              </tr>
              {validUntil && (
                <tr>
                  <td className="text-start text-sm-end fw-semibold pe-2" style={{ color: '#6B5E57' }}>Valid Until:</td>
                  <td className="text-start ps-1" style={{ color: '#2C1810' }}>{formatDisplayDate(validUntil)}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* COMPANY INFO BAR / ADDRESS PILL */}
      <div className="my-3 py-2 px-3 rounded-3 d-flex flex-wrap justify-content-between align-items-center gap-2" style={{ backgroundColor: '#F7EEE6', border: '1px solid #E8DDD2' }}>
        <div className="d-flex flex-wrap align-items-center gap-1 gap-sm-2" style={{ fontSize: '0.82rem', color: '#54240D' }}>
          <span className="fw-bold text-uppercase" style={{ color: '#54240D' }}>Address:</span>
          <span>{company.shortAddress || 'At. Tirupati Colony, Near Alka Hospital, Lonand, Tal. Khandala, Dist. Satara'}</span>
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2 gap-sm-3" style={{ fontSize: '0.82rem' }}>
          <span style={{ color: '#54240D' }} className="text-break">
            <strong>Email:</strong> {company.email || 'vedaenterprises05@gmail.com'}
          </span>
          <span className="badge py-1 px-2 fw-semibold" style={{ backgroundColor: '#54240D', color: '#FFFFFF' }}>
            GST: {company.gstNumber || '27CMBPN7763A1Z2'}
          </span>
        </div>
      </div>

      {/* TWO-COLUMN DETAILS: QUOTATION FROM & QUOTATION TO */}
      <div className="row g-3 my-2">
        {/* Quotation To (Customer Details) */}
        <div className="col-12 col-md-7">
          <div 
            className="p-3 rounded-2 h-100" 
            style={{ 
              backgroundColor: '#FFFFFF', 
              border: '1.5px solid #E8DDD2',
              boxShadow: '0 1px 4px rgba(84,36,13,0.03)'
            }}
          >
            <div 
              className="text-uppercase fw-bold pb-1 mb-2 border-bottom" 
              style={{ color: '#F28C00', fontSize: '0.82rem', letterSpacing: '0.04em', borderColor: '#E8DDD2' }}
            >
              Quotation For / Customer Details
            </div>
            <h5 className="fw-bold mb-1" style={{ color: '#54240D', fontSize: '1.02rem' }}>
              {customer.companyName || 'Valued Corporate Customer'}
            </h5>
            <div style={{ fontSize: '0.85rem', lineHeight: '1.45', color: '#3E2A20' }}>
              {(customer.contactPerson || customer.department) && (
                <div className="mb-1">
                  <strong>Attn:</strong> {customer.contactPerson || ''} {customer.department ? `(${customer.department} Dept.)` : ''}
                </div>
              )}
              <div className="mb-1 text-muted" style={{ fontSize: '0.82rem' }}>
                {customer.billingAddress || customer.address || 'Lonand / Satara, Maharashtra'}
              </div>
              <div className="d-flex flex-wrap gap-3 mt-2 pt-1 border-top" style={{ borderColor: '#F0E6DC', fontSize: '0.8rem' }}>
                {customer.phone && (
                  <span><strong>Phone:</strong> {customer.phone}</span>
                )}
                {customer.email && (
                  <span><strong>Email:</strong> {customer.email}</span>
                )}
                {customer.gstNumber && (
                  <span><strong>GSTIN:</strong> {customer.gstNumber}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quotation From (VEDA Details Card) */}
        <div className="col-12 col-md-5">
          <div 
            className="p-3 rounded-2 h-100" 
            style={{ 
              backgroundColor: '#FFF8F0', 
              border: '1.5px solid #F28C00',
              position: 'relative'
            }}
          >
            <div 
              className="text-uppercase fw-bold pb-1 mb-2 border-bottom" 
              style={{ color: '#54240D', fontSize: '0.82rem', letterSpacing: '0.04em', borderColor: 'rgba(242, 140, 0, 0.3)' }}
            >
              Quotation From
            </div>
            <h6 className="fw-bold mb-1" style={{ color: '#54240D', fontSize: '0.98rem' }}>
              VEDA ENTERPRISES
            </h6>
            <div style={{ fontSize: '0.82rem', lineHeight: '1.4', color: '#4A3328' }}>
              <div>Industrial Supply & Tooling Solutions</div>
              <div className="text-muted mt-1">Lonand, Tal. Khandala, Dist. Satara, MH - 415521</div>
              <div className="mt-1"><strong>GSTIN:</strong> 27CMBPN7763A1Z2</div>
              <div className="mt-1"><strong>Email:</strong> vedaenterprises05@gmail.com</div>
            </div>
          </div>
        </div>
      </div>

      {/* PRODUCT TABLE - EXACT COLUMN ORDER */}
      {/* Sr. No. | Item Code | Item Description | Qty | GST | GST Amount | Rate | Total Amount */}
      <div className="my-3 table-responsive">
        <table 
          className="w-100" 
          style={{ 
            borderCollapse: 'collapse', 
            fontSize: '0.84rem',
            border: '1px solid #54240D',
            minWidth: '640px'
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#54240D', color: '#FFFFFF', textAlign: 'left' }}>
              <th style={{ padding: '9px 8px', textAlign: 'center', width: '6%', borderRight: '1px solid rgba(255,255,255,0.2)' }}>Sr. No.</th>
              <th style={{ padding: '9px 8px', width: '13%', borderRight: '1px solid rgba(255,255,255,0.2)' }}>Item Code</th>
              <th style={{ padding: '9px 10px', width: '33%', borderRight: '1px solid rgba(255,255,255,0.2)' }}>Item Description</th>
              <th style={{ padding: '9px 8px', textAlign: 'center', width: '8%', borderRight: '1px solid rgba(255,255,255,0.2)' }}>Qty</th>
              <th style={{ padding: '9px 8px', textAlign: 'center', width: '8%', borderRight: '1px solid rgba(255,255,255,0.2)' }}>GST</th>
              <th style={{ padding: '9px 8px', textAlign: 'right', width: '11%', borderRight: '1px solid rgba(255,255,255,0.2)' }}>GST Amount</th>
              <th style={{ padding: '9px 8px', textAlign: 'right', width: '10%', borderRight: '1px solid rgba(255,255,255,0.2)' }}>Rate</th>
              <th style={{ padding: '9px 10px', textAlign: 'right', width: '11%' }}>Total Amount</th>
            </tr>
          </thead>
          <tbody>
            {items && items.length > 0 ? (
              items.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <tr 
                    key={item.id || index} 
                    style={{ 
                      backgroundColor: isEven ? '#FFFFFF' : '#FDFBFA',
                      borderBottom: '1px solid #E8DDD2'
                    }}
                  >
                    <td style={{ padding: '9px 8px', textAlign: 'center', color: '#6B5E57', borderRight: '1px solid #E8DDD2' }}>
                      {index + 1}
                    </td>
                    <td style={{ padding: '9px 8px', fontWeight: '600', color: '#54240D', borderRight: '1px solid #E8DDD2' }}>
                      {item.productCode || `-`}
                    </td>
                    <td style={{ padding: '9px 10px', color: '#2C1810', borderRight: '1px solid #E8DDD2' }}>
                      <div className="fw-medium">{item.description || item.productName || item.name}</div>
                      {item.unit && (
                        <span className="text-muted" style={{ fontSize: '0.74rem' }}>Unit: {item.unit}</span>
                      )}
                    </td>
                    <td style={{ padding: '9px 8px', textAlign: 'center', fontWeight: '600', borderRight: '1px solid #E8DDD2' }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '9px 8px', textAlign: 'center', borderRight: '1px solid #E8DDD2' }}>
                      {item.gstRate || item.gstPercentage || 0}%
                    </td>
                    <td style={{ padding: '9px 8px', textAlign: 'right', color: '#54240D', borderRight: '1px solid #E8DDD2', whiteSpace: 'nowrap' }}>
                      {formatCurrency(item.gstAmount, false)}
                    </td>
                    <td style={{ padding: '9px 8px', textAlign: 'right', borderRight: '1px solid #E8DDD2', whiteSpace: 'nowrap' }}>
                      {formatCurrency(item.rate, false)}
                    </td>
                    <td style={{ padding: '9px 10px', textAlign: 'right', fontWeight: '700', color: '#54240D', whiteSpace: 'nowrap' }}>
                      {formatCurrency(item.totalAmount, false)}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-4 text-muted">
                  No items in quotation.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* BOTTOM SECTION: CALCULATION SUMMARY & TERMS */}
      {(showTermsInPdf || showTaxSummaryInPdf) && (
        <div className="row g-3 g-md-4 my-2">
          {/* Left Column: Terms & Conditions and Bank Details */}
          {showTermsInPdf && (
            <div className="col-12 col-md-7 order-2 order-md-1">
              <div className="p-3 rounded-2" style={{ backgroundColor: '#FAF6F2', border: '1px solid #E8DDD2', fontSize: '0.78rem' }}>
                <div className="fw-bold text-uppercase mb-2" style={{ color: '#54240D', letterSpacing: '0.04em' }}>
                  Terms & Conditions:
                </div>
                <ol className="ps-3 mb-0" style={{ color: '#4A3328', lineHeight: '1.5' }}>
                  {termsAndConditions && termsAndConditions.length > 0 ? (
                    termsAndConditions.map((term, i) => <li key={i} className="mb-1">{term}</li>)
                  ) : (
                    <>
                      <li className="mb-1">Prices are valid for 30 days from quotation date.</li>
                      <li className="mb-1">Delivery within 3-7 working days from confirmed PO.</li>
                      <li className="mb-1">Payment within 30 days of invoice receipt.</li>
                      <li className="mb-1">Goods once sold will be replaced only for manufacturing defects.</li>
                    </>
                  )}
                </ol>
                {notes && (
                  <div className="mt-2 pt-2 border-top" style={{ borderColor: '#E8DDD2' }}>
                    <strong>Special Remarks:</strong> {notes}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Right Column: Taxable Subtotal, CGST, SGST, IGST, Grand Total */}
          {showTaxSummaryInPdf && (
            <div className={`col-12 col-md-5 order-1 order-md-2 ${!showTermsInPdf ? 'ms-md-auto' : ''}`}>
              <div className="p-3 rounded-2" style={{ backgroundColor: '#FFFFFF', border: '1.5px solid #54240D' }}>
                <table className="w-100" style={{ fontSize: '0.88rem' }}>
                  <tbody>
                    <tr>
                      <td className="py-1" style={{ color: '#6B5E57' }}>Taxable Subtotal:</td>
                      <td className="py-1 text-end fw-semibold" style={{ color: '#2C1810' }}>
                        {formatCurrency(taxableSubtotal, true)}
                      </td>
                    </tr>

                    {isIntraState ? (
                      <>
                        <tr>
                          <td className="py-1" style={{ color: '#6B5E57' }}>CGST:</td>
                          <td className="py-1 text-end fw-semibold" style={{ color: '#2C1810' }}>
                            {formatCurrency(totalCgst, true)}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-1" style={{ color: '#6B5E57' }}>SGST:</td>
                          <td className="py-1 text-end fw-semibold" style={{ color: '#2C1810' }}>
                            {formatCurrency(totalSgst, true)}
                          </td>
                        </tr>
                      </>
                    ) : (
                      <tr>
                        <td className="py-1" style={{ color: '#6B5E57' }}>IGST:</td>
                        <td className="py-1 text-end fw-semibold" style={{ color: '#2C1810' }}>
                          {formatCurrency(totalIgst, true)}
                        </td>
                      </tr>
                    )}

                    {/* Grand Total Highlight */}
                    <tr style={{ borderTop: '2px solid #54240D' }}>
                      <td className="pt-2 pb-2 fw-bold" style={{ color: '#54240D', fontSize: '1.05rem' }}>
                        Grand Total:
                      </td>
                      <td className="pt-2 pb-2 text-end fw-extrabold" style={{ color: '#54240D', fontSize: '1.25rem' }}>
                        {formatCurrency(grandTotal, true)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SIGNATURE & CLOSING SECTION */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-end gap-3 mt-4 pt-3 border-top" style={{ borderColor: '#E8DDD2' }}>
        <div style={{ fontSize: '0.88rem', color: '#54240D', fontStyle: 'italic', fontWeight: '500' }}>
          Thank you for your business.
        </div>

        <div className="text-center align-self-end" style={{ minWidth: '200px' }}>
          <div className="fw-bold mb-4" style={{ color: '#54240D', fontSize: '0.86rem' }}>
            For VEDA ENTERPRISES
          </div>
          <div style={{ height: '32px' }} /> {/* Space for signature/stamp */}
          <div className="border-top pt-1" style={{ borderColor: '#54240D', fontSize: '0.82rem', fontWeight: '600', color: '#54240D' }}>
            Authorised Signatory
          </div>
        </div>
      </div>
    </div>
  );
});

QuotationDocument.displayName = 'QuotationDocument';

export default QuotationDocument;
