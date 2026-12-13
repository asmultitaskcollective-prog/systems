// ASMC estimator engine: the same maths for every trade. A trade profile only supplies the lines,
// options and extras; this file turns quantities and the user's own prices into an estimate.
// All money is handled in minor units (pence/cents) as integers, so totals never drift.

export const UNITS = {
  m: { metric: 'm', imperial: 'ft', kind: 'length' },
  m2: { metric: 'm²', imperial: 'sq ft', kind: 'area' },
  m3: { metric: 'm³', imperial: 'cu yd', kind: 'volume' },
  each: { metric: 'each', imperial: 'each', kind: 'count' },
  hour: { metric: 'hour', imperial: 'hour', kind: 'time' },
  day: { metric: 'day', imperial: 'day', kind: 'time' },
  visit: { metric: 'visit', imperial: 'visit', kind: 'count' },
  room: { metric: 'room', imperial: 'room', kind: 'count' },
  load: { metric: 'load', imperial: 'load', kind: 'count' },
  tonne: { metric: 'tonne', imperial: 'ton', kind: 'weight' },
};

/** metric -> imperial factor for one unit of quantity (1 m = 3.28084 ft). Prices convert the other way. */
const TO_IMPERIAL = { length: 3.28084, area: 10.7639, volume: 1.30795, weight: 1.10231 };

export const CURRENCIES = {
  GBP: { symbol: '£', code: 'GBP', locale: 'en-GB' },
  USD: { symbol: '$', code: 'USD', locale: 'en-US' },
  AUD: { symbol: 'A$', code: 'AUD', locale: 'en-AU' },
  CAD: { symbol: 'C$', code: 'CAD', locale: 'en-CA' },
  EUR: { symbol: '€', code: 'EUR', locale: 'en-IE' },
  NZD: { symbol: 'NZ$', code: 'NZD', locale: 'en-NZ' },
};

export const unitLabel = (unit, system = 'metric') => (UNITS[unit] ? UNITS[unit][system] : unit);

/** Round half away from zero, after removing binary noise (2.675 * 100 = 267.4999… -> 268). */
export function roundMinor(x) {
  const clean = Number(Number(x).toFixed(6));
  return Math.sign(clean) * Math.round(Math.abs(clean));
}

/** Major units (12.5) -> minor units (1250). */
export const toMinor = (major) => roundMinor(Number(major || 0) * 100);

export const round2 = (x) => Math.round(Number((x * 100).toFixed(6))) / 100;
export const round3 = (x) => Math.round(Number((x * 1000).toFixed(6))) / 1000;

/** Convert a quantity and its price between metric and imperial, so the line costs about the same. */
export function convertLine(unit, qty, rate, from, to) {
  const f = TO_IMPERIAL[UNITS[unit]?.kind];
  if (!f || from === to) return { qty, rate };
  const k = to === 'imperial' ? f : 1 / f;
  // Keep 6 decimals (the page shows 2), so switching back and forth never moves a price by a penny.
  const keep = (x) => { const v = Number(x.toFixed(6)), r = round2(v); return Math.abs(v - r) < 1e-5 ? r : v; };
  const q = num(qty), r = num(rate);
  if (!Number.isFinite(q) || !Number.isFinite(r)) return { qty, rate }; // leave unreadable input for the user to fix
  return { qty: keep(q * k), rate: keep(r / k) };
}

/** Read a typed number. "1,200" and "1,234.50" use thousands commas; "2,5" and "12,50" use a decimal comma.
 *  Any other comma is ambiguous and reads as not-a-number, so the page asks the user to fix it. */
function num(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : NaN;
  let s = String(v ?? '').replace(/\s+/g, '');
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
  else if (/^-?\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.');
  else if (s.includes(',')) return NaN;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

/**
 * Calculate an estimate.
 * @param profile  trade profile: { items:[{id,label,unit,kind}], options:[{id,label,appliesTo,choices:[{label,factor}]}], extras:[{id,label}] , minimumCharge }
 * @param input    { qty:{id:n}, rate:{id:n}, option:{id:choiceIndex}, extra:{id:{on,amount}}, settings:{ taxPct, depositPct, discountPct, materialsMarkupPct, wastePct, minimumCharge } }
 * @returns        { lines, subtotal, discount, minimumTopUp, net, tax, total, deposit, balance, problems } (money in minor units)
 */
export function calculate(profile, input = {}) {
  const s = input.settings ?? {};
  const problems = [];
  const pct = (name, v, max = 100) => {
    const n = num(v ?? 0);
    if (!Number.isFinite(n) || n < 0 || n > max) { problems.push(`${name} must be between 0 and ${max}%`); return 0; }
    return n / 100;
  };
  const taxPct = pct('Tax', s.taxPct, 100);
  const depositPct = pct('Deposit', s.depositPct, 100);
  const discountPct = pct('Discount', s.discountPct, 100);
  const markupPct = pct('Materials markup', s.materialsMarkupPct, 500);
  const wastePct = pct('Waste allowance', s.wastePct ?? profile.wastePct ?? 0, 100);

  // Option multipliers, split by what they apply to.
  let labourFactor = 1, allFactor = 1;
  const chosen = [];
  for (const o of profile.options ?? []) {
    const idx = Number(input.option?.[o.id] ?? 0);
    const c = o.choices[idx] ?? o.choices[0];
    if (!Number.isFinite(c.factor) || c.factor <= 0) { problems.push(`${o.label}: bad factor`); continue; }
    if (o.appliesTo === 'labour') labourFactor *= c.factor; else allFactor *= c.factor;
    chosen.push({ id: o.id, label: o.label, choice: c.label, factor: c.factor, appliesTo: o.appliesTo === 'labour' ? 'labour' : 'all' });
  }

  const lines = [];
  for (const it of profile.items) {
    const qty = num(input.qty?.[it.id] ?? 0);
    const rate = num(input.rate?.[it.id] ?? 0);
    if (!Number.isFinite(qty) || qty < 0) { problems.push(`${it.label}: quantity must be a number, 0 or more`); continue; }
    if (!Number.isFinite(rate) || rate < 0) { problems.push(`${it.label}: price must be a number, 0 or more`); continue; }
    if (qty === 0) continue;
    const isMaterial = it.kind === 'material';
    // Quantity (3 decimals) and unit price (to 1/100 of a penny) are fixed first, so every line on the
    // estimate checks out as qty x unit price, and small per-foot prices are not rounded to whole pence.
    // Waste is for cut-to-size materials (length, area, volume, weight), not counted items.
    const wasteApplies = isMaterial && ['length', 'area', 'volume', 'weight'].includes(UNITS[it.unit]?.kind);
    const billedQty = round3(wasteApplies ? qty * (1 + wastePct) : qty);
    if (billedQty === 0) continue;
    const factor = allFactor * (it.kind === 'labour' ? labourFactor : 1);
    const unitMinor = Number((rate * 100 * (isMaterial ? 1 + markupPct : 1) * factor).toFixed(2));
    const amount = roundMinor(billedQty * unitMinor);
    lines.push({ id: it.id, label: it.label, unit: it.unit, kind: it.kind, qty, billedQty, unitMinor, factor, amount });
  }
  for (const x of profile.extras ?? []) {
    const e = input.extra?.[x.id];
    if (!e?.on) continue;
    const amt = num(e.amount ?? x.amount ?? 0);
    if (!Number.isFinite(amt) || amt < 0) { problems.push(`${x.label}: amount must be 0 or more`); continue; }
    lines.push({ id: x.id, label: x.label, unit: 'fixed', kind: 'extra', qty: 1, billedQty: 1, unitMinor: toMinor(amt), factor: 1, amount: toMinor(amt) });
  }

  const subtotal = lines.reduce((a, l) => a + l.amount, 0);
  const minRaw = num(s.minimumCharge ?? profile.minimumCharge ?? 0);
  if (!Number.isFinite(minRaw) || minRaw < 0) problems.push('Minimum job charge must be a number, 0 or more');
  const minimum = lines.length && Number.isFinite(minRaw) && minRaw > 0 ? toMinor(minRaw) : 0;
  // The minimum charge wins over a discount: never show a discount and then add it back as a top-up.
  let discount = roundMinor(subtotal * discountPct), minimumTopUp = 0;
  if (minimum && subtotal - discount < minimum) {
    if (subtotal >= minimum) discount = subtotal - minimum;
    else { discount = 0; minimumTopUp = minimum - subtotal; }
  }
  const net = subtotal - discount + minimumTopUp;
  const tax = roundMinor(net * taxPct);
  const total = net + tax;
  const deposit = roundMinor(total * depositPct);
  const pcts = { taxPct: taxPct * 100, depositPct: depositPct * 100, discountPct: discountPct * 100 };
  return { lines, options: chosen, subtotal, discount, minimumTopUp, net, tax, total, deposit, balance: total - deposit, problems, pcts };
}

/** 123456 -> "£1,234.56". A unit price in fractions of a penny (16.72) shows as "£0.1672". */
export function formatMoney(minor, currency = 'GBP') {
  const c = CURRENCIES[currency] ?? CURRENCIES.GBP;
  const neg = minor < 0;
  const fine = Math.round(Math.abs(minor) * 100); // 1/100 penny
  if (fine % 100 !== 0) {
    const whole = Math.floor(fine / 10000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return `${neg ? '-' : ''}${c.symbol}${whole}.${String(fine % 10000).padStart(4, '0').replace(/0+$/, '')}`;
  }
  const abs = fine / 100;
  const whole = Math.floor(abs / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${neg ? '-' : ''}${c.symbol}${whole}.${String(abs % 100).padStart(2, '0')}`;
}

/** Quantities for display: up to 3 decimals, no trailing zeros (matches what the engine bills). */
export const formatQty = (q) => String(round3(q));
export const parseNumber = num;
