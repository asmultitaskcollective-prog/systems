// The PDF is structurally valid (cross-reference offsets point at their objects) and carries the figures.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync, mkdirSync } from 'node:fs';
import { buildQuotePdf } from '../quote-pdf.js';
import { encodeText, textWidth, Pdf } from '../pdf.js';

const result = { subtotal: 40375, discount: 0, minimumTopUp: 0, net: 40375, tax: 8075, total: 48450, deposit: 14535, balance: 33915 };
const base = {
  paper: 'A4', currency: 'GBP', business: { name: 'Smith Gutters', phone: '07700 900123', email: 'jo@example.com', address: '1 High St, Leeds' },
  customer: { name: 'Mrs A Okafor', address: '12 Park Road\nLeeds LS1 2AB' }, ref: 'EST-20261214-042', dateText: '14 December 2026',
  validText: '13 January 2027', tradeName: 'Gutters and downpipes', description: 'Replace the front and back gutters (two storeys).',
  optionsText: ['Height and access: Two storeys', 'Gutter type: uPVC'], measurementsText: 'Eaves length 14 m', wasteNote: '',
  rows: [{ label: 'Guttering', qty: '14', unit: 'm', unitMinor: 900, amount: 12600 }, { label: 'Downpipes', qty: '2', unit: 'each', unitMinor: 3200, amount: 6400 }],
  result, taxName: 'VAT', taxPct: 20, depositPct: 30, discountPct: 0, terms: 'Estimate only. Final price after a site visit.', image: null,
};
const str = (bytes) => Array.from(bytes, (b) => String.fromCharCode(b)).join('');

function checkXref(s) {
  const at = Number(s.match(/startxref\n(\d+)\n%%EOF/)[1]);
  assert.equal(s.slice(at, at + 4), 'xref');
  const entries = s.slice(at).split('\n').slice(3).filter((l) => / 00000 n $/.test(l));
  entries.forEach((e, i) => {
    const off = Number(e.slice(0, 10));
    assert.equal(s.slice(off, off + `${i + 1} 0 obj`.length), `${i + 1} 0 obj`, `object ${i + 1} offset`);
  });
  return entries.length;
}

test('estimate PDF is well formed and shows the totals', () => {
  const s = str(buildQuotePdf(base));
  assert.ok(s.startsWith('%PDF-1.4'));
  assert.ok(checkXref(s) >= 6);
  for (const t of ['\xa3484.50', '\xa3145.35', '\xa3339.15', 'VAT \\(20%\\)', 'Smith Gutters', 'EST-20261214-042']) assert.ok(s.includes(t), t);
  mkdirSync(new URL('./out/', import.meta.url), { recursive: true });
  writeFileSync(new URL('./out/sample-estimate.pdf', import.meta.url), buildQuotePdf(base));
});

test('long jobs flow onto more pages, each with a footer', () => {
  const rows = Array.from({ length: 60 }, (_, i) => ({ label: `Line ${i + 1} with a longer description that wraps onto a second line in the table`, qty: '1', unit: 'each', unitMinor: 100, amount: 100 }));
  const s = str(buildQuotePdf({ ...base, rows }));
  const pages = Number(s.match(/\/Count (\d+)/)[1]);
  assert.ok(pages >= 3, `${pages} pages`);
  assert.ok(s.includes(`Page ${pages} of ${pages}`));
  checkXref(s);
});

test('text the standard fonts cannot show becomes ?, and brackets are escaped', () => {
  assert.equal(encodeText('£5 – €6'), '\xa35 \x96 \x806');
  assert.equal(encodeText('Zoë 😀'), 'Zo\xeb ?');
  const p = new Pdf(); p.text(10, 10, 'a (b) \\ c');
  assert.ok(p.ops[0].includes('(a \\(b\\) \\\\ c)'));
  assert.ok(textWidth('WWW', 10, true) > textWidth('iii', 10));
});

test('an embedded image keeps offsets valid', () => {
  const jpeg = '\xff\xd8\xff\xe0' + 'x'.repeat(500) + '\xff\xd9';
  const s = str(buildQuotePdf({ ...base, image: { jpeg, pxW: 800, pxH: 450 } }));
  assert.ok(s.includes('/Subtype /Image /Width 800 /Height 450'));
  checkXref(s);
});

test('a normal estimate with a diagram fits on one page (terms do not spill onto a blank page)', () => {
  const jpeg = '\xff\xd8\xff\xe0' + 'x'.repeat(500) + '\xff\xd9';
  const rows = base.rows.concat([{ label: 'Corners, outlets and end caps', qty: '6', unit: 'each', unitMinor: 700, amount: 4200 }, { label: 'Fitting labour', qty: '14', unit: 'm', unitMinor: 1680, amount: 23520 }, { label: 'Remove and dispose of old gutters', qty: '1', unit: '', unitMinor: 6000, amount: 6000 }]);
  const s = str(buildQuotePdf({ ...base, rows, wasteNote: 'Material quantities include a 5% waste allowance.', image: { jpeg, pxW: 774, pxH: 438 } }));
  assert.equal(Number(s.match(/\/Count (\d+)/)[1]), 1);
});
