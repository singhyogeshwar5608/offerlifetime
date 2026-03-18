import QRCode from 'qrcode';
import { jsPDF } from 'jspdf';

export const generateVIPToken = async (userData, tokenNumber) => {
  const tokenData = {
    tokenNumber: tokenNumber,
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
    issuedDate: new Date().toLocaleDateString('en-IN'),
    validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN')
  };

  return tokenData;
};

export const generateQRCode = async (tokenNumber) => {
  try {
    const qrData = `https://offerlifetime.com/token/${tokenNumber}`;
    const qrCodeDataURL = await QRCode.toDataURL(qrData, {
      width: 200,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });
    return qrCodeDataURL;
  } catch (error) {
    console.error('Error generating QR code:', error);
    return null;
  }
};

export const generateTokenPDF = async (tokenData, qrCodeDataURL) => {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  pdf.setFillColor(102, 126, 234);
  pdf.rect(0, 0, pageWidth, 40, 'F');

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(28);
  pdf.setFont('helvetica', 'bold');
  pdf.text('OFFER LIFETIME#', pageWidth / 2, 20, { align: 'center' });
  
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'normal');
  pdf.text('VIP Token Certificate', pageWidth / 2, 30, { align: 'center' });

  pdf.setFillColor(245, 245, 245);
  pdf.rect(15, 50, pageWidth - 30, 80, 'F');

  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Token Information', 20, 60);

  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`VIP Token Number: ${tokenData.tokenNumber}`, 20, 75);
  pdf.text(`Name: ${tokenData.name}`, 20, 85);
  pdf.text(`Email: ${tokenData.email}`, 20, 95);
  pdf.text(`Phone: ${tokenData.phone}`, 20, 105);
  pdf.text(`Issued Date: ${tokenData.issuedDate}`, 20, 115);
  pdf.text(`Valid Until: ${tokenData.validUntil}`, 20, 125);

  if (qrCodeDataURL) {
    pdf.addImage(qrCodeDataURL, 'PNG', pageWidth - 60, 55, 40, 40);
  }

  pdf.setFontSize(10);
  pdf.setTextColor(100, 100, 100);
  pdf.text('This is an official VIP Token issued by Offer Lifetime#', pageWidth / 2, 145, { align: 'center' });
  pdf.text('Keep this token safe for prize draw verification', pageWidth / 2, 152, { align: 'center' });

  pdf.setDrawColor(102, 126, 234);
  pdf.setLineWidth(0.5);
  pdf.rect(15, 160, pageWidth - 30, 60);

  pdf.setFontSize(14);
  pdf.setTextColor(0, 0, 0);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Terms & Conditions', 20, 170);

  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  const terms = [
    '1. This VIP Token is non-transferable and valid for one year from the issue date.',
    '2. Token holder must be 18 years or older to participate in prize draws.',
    '3. Winners will be selected randomly and notified via registered email/phone.',
    '4. Prize distribution is subject to verification and compliance with terms.',
    '5. Offer Lifetime# reserves the right to modify terms at any time.'
  ];

  let yPos = 180;
  terms.forEach(term => {
    const lines = pdf.splitTextToSize(term, pageWidth - 40);
    pdf.text(lines, 20, yPos);
    yPos += lines.length * 5;
  });

  pdf.setFillColor(102, 126, 234);
  pdf.rect(0, pageHeight - 20, pageWidth, 20, 'F');

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(10);
  pdf.text('© 2024 Offer Lifetime# - All Rights Reserved', pageWidth / 2, pageHeight - 12, { align: 'center' });
  pdf.text('Contact: +91 8818001860 | support@offerlifetime.com', pageWidth / 2, pageHeight - 6, { align: 'center' });

  return pdf;
};

export const downloadTokenPDF = async (tokenData) => {
  try {
    const qrCodeDataURL = await generateQRCode(tokenData.tokenNumber);
    const pdf = await generateTokenPDF(tokenData, qrCodeDataURL);
    pdf.save(`VIP-Token-${tokenData.tokenNumber}.pdf`);
    return { success: true };
  } catch (error) {
    console.error('Error downloading token PDF:', error);
    return { success: false, error: error.message };
  }
};

export const generateTokenImage = async (tokenData, qrCodeDataURL) => {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 500;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'white';
  ctx.font = 'bold 48px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('OFFER LIFETIME#', canvas.width / 2, 80);

  ctx.font = '24px Arial';
  ctx.fillText('VIP Token Certificate', canvas.width / 2, 120);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.fillRect(50, 150, canvas.width - 100, 280);

  ctx.fillStyle = '#333';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'left';
  ctx.fillText('Token Information', 80, 190);

  ctx.font = '16px Arial';
  ctx.fillText(`VIP Token Number: ${tokenData.tokenNumber}`, 80, 230);
  ctx.fillText(`Name: ${tokenData.name}`, 80, 260);
  ctx.fillText(`Email: ${tokenData.email}`, 80, 290);
  ctx.fillText(`Phone: ${tokenData.phone}`, 80, 320);
  ctx.fillText(`Issued: ${tokenData.issuedDate}`, 80, 350);
  ctx.fillText(`Valid Until: ${tokenData.validUntil}`, 80, 380);

  if (qrCodeDataURL) {
    const qrImage = new Image();
    qrImage.src = qrCodeDataURL;
    await new Promise((resolve) => {
      qrImage.onload = () => {
        ctx.drawImage(qrImage, canvas.width - 200, 180, 120, 120);
        resolve();
      };
    });
  }

  return canvas.toDataURL('image/png');
};
