// Lays out the estimate PDF. Receives figures already calculated by the engine; does no maths of its own
// beyond placing them, so the PDF always matches the screen.
import { Pdf } from './pdf.js';
import { formatMoney, formatQty } from './engine.js';

const INK = '#0f172a', MUTED = '#526173', LINE = '#d7dee8', ACCENT = '#0f766e', DARK = '#0b1220', TINT = '#f0fdfa';

/**
 * @param q {
 *   paper, currency, business:{name,phone,email,address}, customer:{name,address},
 *   ref, dateText, validText, tradeName, description, optionsText:[], measurementsText, wasteNote,
 *   rows:[{label, qty, unit, unitMinor, amount}], result (engine totals), taxName, taxPct, depositPct, discountPct,
 *   terms, image:{jpeg, pxW, pxH} | null
 * }
 */
export function buildQuotePdf(q) {
  const pdf = new Pdf(q.paper);
  const W = pdf.w, M = 44, R = W - M;
  const money = (v) => formatMoney(v, q.currency);
  let y = 0;
  const bottom = pdf.h - 70;
  const newPage = () => { pdf.addPage(); y = 60; };
  const room = (h) => { if (y + h > bottom) newPage(); };
  const capLines = (lines, n) => (lines.length <= n ? lines : [...lines.slice(0, n - 1), pdf.fit(`${lines[n - 1]} ${lines.slice(n).join(' ')}`, 260, 9.5)]);

  // Header band
  pdf.rect(0, 0, W, 78, DARK);
  pdf.text(M, 36, pdf.fit(q.business.name || 'Your business name', R - M - 150, 17, true), { size: 17, bold: true, color: '#ffffff' });
  const contact = [q.business.phone, q.business.email].filter(Boolean).join('   ·   ');
  if (contact) pdf.text(M, 56, pdf.fit(contact, R - M - 150, 9), { size: 9, color: '#a3b1c4' });
  pdf.text(R, 38, 'ESTIMATE', { size: 20, bold: true, color: '#2dd4bf', align: 'right' });
  pdf.text(R, 56, pdf.fit(q.ref, 140, 9), { size: 9, color: '#a3b1c4', align: 'right' });
  y = 104;

  // Customer (left) and reference block (right)
  const leftW = 260;
  pdf.text(M, y, 'PREPARED FOR', { size: 7.5, bold: true, color: MUTED });
  let ly = y + 15;
  pdf.text(M, ly, pdf.fit(q.customer.name || '—', leftW, 11, true), { size: 11, bold: true });
  for (const l of capLines(pdf.wrap(q.customer.address, leftW, 9.5), 6)) { ly += 13; pdf.text(M, ly, l, { size: 9.5, color: MUTED }); }
  if (q.business.address) {
    ly += 20;
    pdf.text(M, ly, 'FROM', { size: 7.5, bold: true, color: MUTED });
    for (const l of capLines(pdf.wrap(q.business.address, leftW, 9.5), 4)) { ly += 13; pdf.text(M, ly, l, { size: 9.5, color: MUTED }); }
  }
  const kv = [['Reference', q.ref], ['Date', q.dateText], ['Valid until', q.validText], ['Trade', q.tradeName]];
  let ry = y;
  for (const [k, v] of kv) { pdf.text(R - 170, ry, k, { size: 9, color: MUTED }); pdf.text(R, ry, pdf.fit(v, 112, 9, true), { size: 9, bold: true, align: 'right' }); ry += 15; }
  y = Math.max(ly, ry) + 18;

  // Job description and details
  const block = (title, text, size = 9.5, color = INK) => {
    if (!text) return;
    room(30);
    pdf.text(M, y, title, { size: 7.5, bold: true, color: MUTED });
    for (const l of pdf.wrap(text, R - M, size)) { y += 13; if (y > bottom) newPage(); pdf.text(M, y, l, { size, color }); }
    y += 16;
  };
  block('JOB', q.description);
  block('JOB DETAILS', q.optionsText.join('   ·   '), 9, MUTED);

  // Diagram snapshot
  if (q.image) {
    const maxW = R - M, maxH = 165;
    const scale = Math.min(maxW / q.image.pxW, maxH / q.image.pxH);
    const iw = q.image.pxW * scale, ih = q.image.pxH * scale;
    room(ih + 40);
    pdf.text(M, y, 'DIAGRAM', { size: 7.5, bold: true, color: MUTED });
    y += 6;
    pdf.rect(M, y, maxW, ih + 2, '#eef2f6');
    pdf.image(q.image.jpeg, q.image.pxW, q.image.pxH, M + (maxW - iw) / 2, y + 1, iw, ih);
    y += ih + 10;
    if (q.measurementsText) for (const l of pdf.wrap(q.measurementsText, R - M, 8.5)) { y += 11; pdf.text(M, y, l, { size: 8.5, color: MUTED }); }
    y += 18;
  }

  // Line table
  const col = { desc: M + 6, qty: M + 300, unit: M + 308, price: R - 86, amt: R - 6 };
  const tableHead = () => {
    pdf.rect(M, y - 13, R - M, 20, TINT);
    pdf.text(col.desc, y, 'Description', { size: 8.5, bold: true, color: ACCENT });
    pdf.text(col.qty, y, 'Qty', { size: 8.5, bold: true, color: ACCENT, align: 'right' });
    pdf.text(col.unit, y, 'Unit', { size: 8.5, bold: true, color: ACCENT });
    pdf.text(col.price, y, 'Unit price', { size: 8.5, bold: true, color: ACCENT, align: 'right' });
    pdf.text(col.amt, y, 'Amount', { size: 8.5, bold: true, color: ACCENT, align: 'right' });
    y += 20;
  };
  room(60);
  tableHead();
  for (const r of q.rows) {
    const lines = pdf.wrap(r.label, 240, 9.5);
    const rowH = 14 + (lines.length - 1) * 12;
    if (y + rowH > bottom) { newPage(); tableHead(); }
    lines.forEach((l, i) => pdf.text(col.desc, y + i * 12, l, { size: 9.5 }));
    pdf.text(col.qty, y, r.qty, { size: 9.5, align: 'right' });
    pdf.text(col.unit, y, r.unit, { size: 9.5, color: MUTED });
    pdf.text(col.price, y, money(r.unitMinor), { size: 9.5, align: 'right' });
    pdf.text(col.amt, y, money(r.amount), { size: 9.5, align: 'right' });
    y += rowH - 6;
    pdf.line(M, y, R, y, LINE);
    y += 14;
  }
  if (q.wasteNote) { pdf.text(M, y, q.wasteNote, { size: 8, color: MUTED }); y += 12; }

  // Totals
  const r = q.result;
  const rows = [['Subtotal', money(r.subtotal)]];
  if (r.discount) rows.push([`Discount (${q.discountPct}%)`, `-${money(r.discount)}`]);
  if (r.minimumTopUp) rows.push(['Minimum job charge adjustment', money(r.minimumTopUp)]);
  if (r.tax) rows.push([`${q.taxName} (${q.taxPct}%)`, money(r.tax)]);
  const need = rows.length * 16 + 70;
  if (y + need > bottom) newPage();
  y += 8;
  const tx = R - 230;
  for (const [k, v] of rows) { pdf.text(tx, y, k, { size: 9.5, color: MUTED }); pdf.text(R - 6, y, v, { size: 9.5, align: 'right' }); y += 16; }
  pdf.rect(tx - 8, y - 6, R - tx + 8, 26, DARK);
  pdf.text(tx, y + 11, r.tax ? 'Total' : 'Total (no tax added)', { size: 11, bold: true, color: '#ffffff' });
  pdf.text(R - 6, y + 11, money(r.total), { size: 12, bold: true, color: '#2dd4bf', align: 'right' });
  y += 38;
  if (r.deposit) {
    pdf.text(tx, y, `Deposit (${q.depositPct}%) on acceptance`, { size: 9.5, color: MUTED }); pdf.text(R - 6, y, money(r.deposit), { size: 9.5, bold: true, align: 'right' }); y += 16;
    pdf.text(tx, y, 'Balance on completion', { size: 9.5, color: MUTED }); pdf.text(R - 6, y, money(r.balance), { size: 9.5, align: 'right' }); y += 16;
  }

  // Terms
  if (q.terms) {
    y += 14;
    const lines = pdf.wrap(q.terms, R - M, 8.5);
    const end = pdf.h - 50;
    if (y + Math.min(lines.length, 6) * 11 + 14 > end) newPage();
    pdf.text(M, y, 'NOTES AND TERMS', { size: 7.5, bold: true, color: MUTED });
    for (const l of lines) { y += 11; if (y > end) newPage(); pdf.text(M, y, l, { size: 8.5, color: MUTED }); }
  }

  // Footer on every page
  const total = pdf.pages.length;
  pdf.pages.forEach((ops, i) => {
    pdf.ops = ops;
    pdf.line(M, pdf.h - 40, R, pdf.h - 40, LINE);
    pdf.text(M, pdf.h - 26, 'Made with the free ASMC Trade Estimator', { size: 7.5, color: MUTED });
    pdf.text(R, pdf.h - 26, `Page ${i + 1} of ${total}`, { size: 7.5, color: MUTED, align: 'right' });
  });
  return pdf.output(`Estimate ${q.ref}`);
}

export { formatQty };
