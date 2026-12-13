// Findings from the independent review (Mon 14 Dec 2026). Each was seen failing before its fix.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculate, convertLine, parseNumber } from '../engine.js';
import { PROFILES, profileById } from '../profiles.js';
import { shapeMetrics, feedTotal } from '../measure.js';
import { buildQuotePdf } from '../quote-pdf.js';
import { encodeText } from '../pdf.js';

const example = (p, units = 'metric') => {
  const qty = {}, rate = {};
  for (const it of p.items) { const c = convertLine(it.unit, it.qty, it.rate, 'metric', units); qty[it.id] = c.qty; rate[it.id] = c.rate; }
  return { qty, rate, extra: Object.fromEntries((p.extras ?? []).map((x) => [x.id, { on: x.on, amount: x.amount }])), settings: { taxPct: 20 } };
};

test('H1: switching an example job to imperial keeps its total within a few pence', () => {
  for (const p of PROFILES) {
    const m = calculate(p, example(p)).total, i = calculate(p, example(p, 'imperial')).total;
    assert.ok(Math.abs(m - i) <= Math.max(5, m * 0.0005), `${p.id}: metric ${m} vs imperial ${i}`);
  }
});

test('M2: commas are read sensibly and conversion never loses a typed number', () => {
  assert.equal(parseNumber('1,200'), 1200);
  assert.equal(parseNumber('1,234,567.5'), 1234567.5);
  assert.equal(parseNumber('2,5'), 2.5);
  assert.equal(parseNumber('1,5'), 1.5);
  assert.ok(Number.isNaN(parseNumber('abc')));
  assert.equal(convertLine('m', '1,200', '9', 'metric', 'imperial').qty, 3937.008);
});

test('M3: the minimum charge does not show a discount and then cancel it with a top-up', () => {
  const p = { items: [{ id: 'a', label: 'a', unit: 'each', kind: 'labour' }] };
  let r = calculate(p, { qty: { a: 1 }, rate: { a: 100 }, settings: { discountPct: 10, minimumCharge: 120 } });
  assert.deepEqual([r.discount, r.minimumTopUp, r.net], [0, 2000, 12000]);
  r = calculate(p, { qty: { a: 1 }, rate: { a: 130 }, settings: { discountPct: 10, minimumCharge: 120 } });
  assert.deepEqual([r.discount, r.minimumTopUp, r.net], [1000, 0, 12000]);
});

test('Low: an unreadable minimum charge is reported, not silently ignored', () => {
  const p = { items: [{ id: 'a', label: 'a', unit: 'each', kind: 'labour' }] };
  const r = calculate(p, { qty: { a: 1 }, rate: { a: 10 }, settings: { minimumCharge: 'abc' } });
  assert.equal(r.problems.length, 1);
});

test('M6: downpipes per gutter run; hip ridge on the long side; frames include the door', () => {
  const g = profileById('gutters').measure.feeds;
  assert.equal(feedTotal(g.downpipe, [{ kind: 'house', w: 4, l: 6, storeys: 2, roof: 'gable' }]), 2);
  assert.equal(shapeMetrics({ kind: 'house', w: 7, l: 8, storeys: 2, roof: 'hip' }).ridge, 1);
  const e = profileById('exterior-painting').measure.feeds;
  assert.equal(feedTotal(e.frames, profileById('exterior-painting').measure.shapes), 9);
});

test('M6: plastering prices walls and ceilings as separate lines', () => {
  const p = profileById('plastering');
  assert.ok(p.items.some((i) => i.id === 'ceiling'), 'ceiling line');
  assert.ok(!(p.options ?? []).some((o) => o.id === 'ceilings'), 'no walls-only option that the sketch ignores');
  const t = (id) => feedTotal(p.measure.feeds[id], p.measure.shapes);
  assert.ok(t('skim') > 0 && t('ceiling') > 0 && t('skim') < t('skim') + t('ceiling'));
});

const str = (b) => Array.from(b, (c) => String.fromCharCode(c)).join('');
const baseQ = { paper: 'A4', currency: 'GBP', business: { name: 'B' }, customer: { name: 'C', address: '' }, ref: 'R', dateText: 'd', validText: 'v', tradeName: 't',
  optionsText: [], measurementsText: '', wasteNote: '', rows: [{ label: 'x', qty: '1', unit: 'each', unitMinor: 100, amount: 100 }],
  result: { subtotal: 100, discount: 0, minimumTopUp: 0, net: 100, tax: 0, total: 100, deposit: 0, balance: 100 }, taxName: 'VAT', taxPct: 0, depositPct: 0, discountPct: 0, terms: '', image: null };

test('M5: long descriptions and terms flow onto new pages instead of off the page', () => {
  const long = Array.from({ length: 90 }, (_, i) => `Line ${i + 1} of a very long job description`).join('\n');
  const s = str(buildQuotePdf({ ...baseQ, description: long, terms: long }));
  const ys = [...s.matchAll(/ Td \(/g)].map((m) => Number(s.slice(0, m.index).split(' ').at(-1)));
  assert.ok(ys.every((y) => y >= 20), `lowest text y ${Math.min(...ys)}`); // footer sits at 26 pt; before the fix text reached -526
  assert.ok(Number(s.match(/\/Count (\d+)/)[1]) >= 3);
});

test('Low: Š š Ž ž Œ œ Ÿ ‰ † print as themselves in the PDF', () => {
  assert.equal(encodeText('ŠšŽžŒœŸ‰†'), '\x8a\x9a\x8e\x9e\x8c\x9c\x9f\x89\x86');
});

test('Low: a very long business name is shortened to fit beside ESTIMATE', () => {
  const s = str(buildQuotePdf({ ...baseQ, business: { name: 'The Extremely Long Named Guttering, Roofing and General Building Services Company Limited' } }));
  assert.ok(s.includes('…') || s.includes('\x85'));
});
