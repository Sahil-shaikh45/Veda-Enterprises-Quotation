import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * High-definition PDF generation using html2canvas and jsPDF.
 * Eliminates character encoding issues (such as missing ₹ symbol squares),
 * eliminates text overlap, and guarantees exact corporate brand styling.
 * 
 * @param {HTMLElement} element - The quotation document DOM element
 * @param {string} filename - Output file name
 * @returns {Promise<boolean>}
 */
export const generatePdfFromElement = async (element, filename = 'VEDA_Quotation.pdf') => {
  if (!element) {
    console.error('Target element for PDF generation not found');
    return false;
  }

  try {
    // Render at high resolution (scale: 2 for 300+ DPI crispness)
    // Force desktop A4 viewport width in cloned DOM so mobile/tablet downloads produce formal A4 layout
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#FFFFFF',
      windowWidth: 1280,
      onclone: (clonedDoc) => {
        const clonedEl = clonedDoc.querySelector('[data-pdf-root="true"]');
        if (clonedEl) {
          clonedEl.classList.add('pdf-export-mode');
          let parent = clonedEl.parentElement;
          while (parent && parent !== clonedDoc.body) {
            parent.style.maxWidth = 'none';
            parent.style.width = 'auto';
            parent.style.overflow = 'visible';
            parent = parent.parentElement;
          }
        }
      }
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.98);
    
    // A4 dimensions in mm: 210 x 297
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Canvas aspect ratio
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // First page
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, '', 'FAST');
    heightLeft -= pageHeight;

    // Handle multi-page only if content genuinely overflows A4
    while (heightLeft > 8) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, '', 'FAST');
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

/**
 * Trigger native print dialog for the quotation
 */
export const triggerPrint = () => {
  window.print();
};

/**
 * Share quotation details via Web Share API or clipboard
 */
export const shareQuotation = async (quotationData) => {
  const shareText = `Quotation #${quotationData.quotationNumber} from VEDA ENTERPRISES for ${quotationData.customer?.companyName || 'Valued Customer'}. Total: ₹ ${quotationData.grandTotal}`;
  
  if (navigator.share) {
    try {
      await navigator.share({
        title: `Quotation #${quotationData.quotationNumber} - VEDA ENTERPRISES`,
        text: shareText,
        url: window.location.href
      });
      return { success: true, method: 'share' };
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.warn('Web Share failed, copying to clipboard', err);
      }
    }
  }

  // Fallback to clipboard
  try {
    await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
    return { success: true, method: 'clipboard' };
  } catch (err) {
    return { success: false, error: err };
  }
};
