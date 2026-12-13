// Engine maths, checked against figures worked out by hand. node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculate, formatMoney, roundMinor, toMinor, convertLine } from '../engine.js';

const gutter = {
  items: [
    { id: 'gutter', label: 'Gutter', unit: 'm', kind: 'material' },
    { id: 'fit', label: 'Fitting labour', unit: 'm', kind: 'labour' },
    { id: 'down', label: 'Downpipe', unit: 'each', kind: 'material' },
  ],
  options: [{ id: 'height', label: 'Height', appliesTo: 'labour', choices: [{ label: 'Single storey', factor: 1 }, { label: 'Two storey', factor: 1.25 }] }],
  extras: [{ id: 'disposal', label: 'Disposal of old gutters', amount: 40 }],
  minimumCharge: 150,
};

test('hand-worked example: 12.5 m gutter, 2 downpipes, two storey, disposal, 20% VAT, 30% deposit', () => {
  const r = calculate(gutter, {
    qty: { gutter: 12.5, fit: 12.5, down: 2 },
    rate: { gutter: 8.5, fit: 12, down: 35 },
    option: { height: 1 },
    extra: { disposal: { on: true } },
    settings: { taxPct: 20, depositPct: 30 },
  });
  // gutter 12.5 x 8.50 = 106.25 ; fit 12.5 x 12.00 x 1.25 = 187.50 ; downpipes 2 x 35 = 70.00 ; disposal 40.00
  assert.deepEqual(r.lines.map((l) => l.amount), [10625, 18750, 7000, 4000]);
  assert.equal(r.subtotal, 40375);
  assert.equal(r.net, 40375);
  assert.equal(r.tax, 8075);       // 403.75 x 20% = 80.75
  assert.equal(r.total, 48450);    // 484.50
  assert.equal(r.deposit, 14535);  // 30% = 145.35
  assert.equal(r.balance, 33915);
  assert.deepEqual(r.problems, []);
});

test('waste allowance and materials markup apply to materials only', () => {
  const r = calculate(gutter, {
    qty: { gutter: 10, fit: 10 }, rate: { gutter: 10, fit: 10 },
    settings: { wastePct: 10, materialsMarkupPct: 20 },
  });
  // gutter: 11 m billed x 12.00 = 132.00 ; labour 10 x 10 = 100.00
  assert.deepEqual(r.lines.map((l) => l.amount), [13200, 10000]);
});

test('the minimum charge tops up small jobs, and a discount is not shown then added back', () => {
  const r = calculate(gutter, { qty: { down: 1 }, rate: { down: 35 }, settings: { discountPct: 10, taxPct: 20 } });
  // 35.00 is below the 150 minimum -> no discount, top-up 115.00 -> net 150 -> tax 30
  assert.equal(r.discount, 0);
  assert.equal(r.minimumTopUp, 11500);
  assert.equal(r.net, 15000);
  assert.equal(r.total, 18000);
});

test('an empty job costs nothing (no minimum charge on nothing)', () => {
  const r = calculate(gutter, {});
  assert.equal(r.total, 0);
  assert.equal(r.lines.length, 0);
});

test('bad input is reported, not silently priced', () => {
  const r = calculate(gutter, { qty: { gutter: -2, fit: 'abc' }, rate: { gutter: 5, fit: 5 }, settings: { taxPct: 150 } });
  assert.equal(r.problems.length, 3);
  assert.equal(r.lines.length, 0);
});

test('money rounding is half-up with no binary drift', () => {
  assert.equal(roundMinor(267.4999), 267);           // genuinely below the half
  assert.equal(roundMinor(267.49999999999997), 268); // binary noise of 267.5 (2.675 x 100)
  assert.equal(toMinor(2.675), 268);
  assert.equal(toMinor(1.005), 101);
  assert.equal(roundMinor(-2.5), -3);
  // 3 x 0.10 must be exactly 30p
  const r = calculate({ items: [{ id: 'a', label: 'a', unit: 'each', kind: 'labour' }] }, { qty: { a: 3 }, rate: { a: 0.1 } });
  assert.equal(r.total, 30);
});

test('quantities written with commas are read', () => {
  const r = calculate(gutter, { qty: { fit: '1,200' }, rate: { fit: '1.5' } });
  assert.equal(r.total, 180000);
});

test('money formatting', () => {
  assert.equal(formatMoney(123456, 'GBP'), '£1,234.56');
  assert.equal(formatMoney(5, 'USD'), '$0.05');
  assert.equal(formatMoney(100000000, 'AUD'), 'A$1,000,000.00');
  assert.equal(formatMoney(-1999, 'EUR'), '-€19.99');
});

test('unit conversion keeps a line costing about the same, both ways', () => {
  const { qty, rate } = convertLine('m', 10, 12, 'metric', 'imperial');
  assert.ok(Math.abs(qty - 32.81) < 0.01, String(qty));
  assert.ok(Math.abs(qty * rate - 120) < 0.5, `${qty} x ${rate}`);
  const back = convertLine('m', qty, rate, 'imperial', 'metric');
  assert.ok(Math.abs(back.qty - 10) < 0.01 && Math.abs(back.rate - 12) < 0.05, JSON.stringify(back));
  assert.deepEqual(convertLine('each', 3, 35, 'metric', 'imperial'), { qty: 3, rate: 35 });
  assert.deepEqual(convertLine('m2', 5, 9, 'metric', 'metric'), { qty: 5, rate: 9 });
});

test('every line checks out as quantity x unit price (what the customer sees)', () => {
  const r = calculate(gutter, {
    qty: { gutter: 12.5, fit: 12.5, down: 3 }, rate: { gutter: 8.33, fit: 12.07, down: 35 },
    option: { height: 1 }, settings: { wastePct: 5, materialsMarkupPct: 17.5 },
  });
  for (const l of r.lines) assert.equal(l.amount, roundMinor(l.billedQty * l.unitMinor), l.id);
  assert.equal(r.lines[0].billedQty, 13.125); // 12.5 + 5%
});

test('waste allowance applies to measured materials only, never to counted items (no 2.1 downpipes)', () => {
  const r = calculate(gutter, { qty: { gutter: 14, down: 2 }, rate: { gutter: 9, down: 32 }, settings: { wastePct: 5 } });
  const by = Object.fromEntries(r.lines.map((l) => [l.id, l]));
  assert.equal(by.gutter.billedQty, 14.7);
  assert.equal(by.down.billedQty, 2);
  assert.equal(by.down.amount, 6400);
});

test('switching units back and forth never changes a price or quantity (no £9.00 -> £8.99 drift)', () => {
  let { qty, rate } = { qty: 40, rate: 9 };
  for (let i = 0; i < 5; i++) {
    ({ qty, rate } = convertLine('m', qty, rate, 'metric', 'imperial'));
    ({ qty, rate } = convertLine('m', qty, rate, 'imperial', 'metric'));
  }
  assert.equal(rate, 9);
  assert.equal(qty, 40);
});
