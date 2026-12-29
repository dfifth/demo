// src/pdf.js
// Placeholder for PDF invoice generation
// This module will create a PDF invoice with the company logo and support
// Spanish, English, and French languages. The implementation is not provided
// in this repository, but the export is defined for future integration.

export function invoicePdf(cart, language = "en") {
  // minimal placeholder that respects the language argument
  const lang = language.toLowerCase();
  const titles = { en: 'Invoice', es: 'Factura', fr: 'Facture' };
  const title = titles[lang] || titles.en;
  const content = `${title} for ${cart.lines?.map(l => l.name).join(', ') || 'unknown'}`;
  return Buffer.from(content, 'utf8');
}
