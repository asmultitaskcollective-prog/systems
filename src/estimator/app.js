// ASMC Trade Estimator: page logic for /estimator/ and /estimator/<trade>/.
// Prices, sketches and customer details stay in this browser (localStorage). The only thing that leaves it is the
// email from the download form, and only when PUBLIC_ESTIMATOR_LEAD_URL is set at build time (see docs/ESTIMATOR.md).
import { calculate, formatMoney, formatQty, unitLabel, convertLine, round2, round3, CURRENCIES } from './engine.js';
import { PROFILES, INDUSTRIES, profileById } from './profiles.js';
import { KINDS, METRICS, totals, feedTotal, feedMetrics } from './measure.js';
import { buildQuotePdf } from './quote-pdf.js';

const KEY = 'asmc-est:v1';
const FT = 3.28084;
const $ = (s, r = document) => r.querySelector(s);
const disp = (v) => (typeof v === 'number' ? String(round2(v)) : String(v ?? ''));
const dispRate = (v) => (typeof v === 'number' ? String(Number(v.toFixed(4))) : String(v ?? ''));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } },
};

export const REGIONS = {
  UK: { label: 'United Kingdom', currency: 'GBP', units: 'metric', taxName: 'VAT', taxPct: 20, paper: 'A4' },
  IE: { label: 'Ireland', currency: 'EUR', units: 'metric', taxName: 'VAT', taxPct: 13.5, paper: 'A4' },
  US: { label: 'United States', currency: 'USD', units: 'imperial', taxName: 'Sales tax', taxPct: 0, paper: 'Letter' },
  CA: { label: 'Canada', currency: 'CAD', units: 'metric', taxName: 'GST/HST', taxPct: 5, paper: 'Letter' },
  AU: { label: 'Australia', currency: 'AUD', units: 'metric', taxName: 'GST', taxPct: 10, paper: 'A4' },
  NZ: { label: 'New Zealand', currency: 'NZD', units: 'metric', taxName: 'GST', taxPct: 15, paper: 'A4' },
};
const DEFAULT_TERMS = 'This is an estimate based on the information provided. The final price is confirmed after a site visit or once measurements are checked. Any extra work will be agreed with you before it starts.';

function defaults(region = 'UK') {
  return { region, ...REGIONS[region], depositPct: 25, discountPct: 0, materialsMarkupPct: 0, validDays: 30, terms: DEFAULT_TERMS,
    business: { name: '', phone: '', email: '', address: '' } };
}
let S = (() => {
  let saved = store.get(`${KEY}:settings`, null);
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) saved = null;
  const d = defaults(REGIONS[saved?.region] ? saved.region : 'UK');
  if (!saved) return d;
  const s = { ...d, ...saved, region: d.region, business: { ...d.business, ...(saved.business && typeof saved.business === 'object' ? saved.business : {}) } };
  // Anything unknown from an old or damaged save falls back to the region's defaults.
  if (!CURRENCIES[s.currency]) s.currency = d.currency;
  if (s.units !== 'metric' && s.units !== 'imperial') s.units = d.units;
  if (s.paper !== 'A4' && s.paper !== 'Letter') s.paper = d.paper;
  for (const k of ['taxName', 'terms']) if (typeof s[k] !== 'string') s[k] = d[k];
  return s;
})();
const saveSettings = () => store.set(`${KEY}:settings`, S);

// ---------- Units ----------
const isLenUnit = (sys) => (sys === 'imperial' ? 'ft' : 'm');
const showLen = (m) => (S.units === 'imperial' ? round2(m * FT) : round2(m));
const readLen = (v) => (S.units === 'imperial' ? Number(v) / FT : Number(v));
const fmtLen = (m) => `${formatQty(showLen(Number(m) || 0))} ${isLenUnit(S.units)}`;
function fmtMetric(name, v) {
  const type = METRICS[name]?.[1];
  const imp = S.units === 'imperial';
  if (type === 'len') return `${round2(imp ? v * FT : v)} ${imp ? 'ft' : 'm'}`;
  if (type === 'area') return `${round2(imp ? v * 10.7639 : v)} ${imp ? 'sq ft' : 'm²'}`;
  if (type === 'vol') return `${round2(imp ? v * 1.30795 : v)} ${imp ? 'cu yd' : 'm³'}`;
  return formatQty(v);
}

// ---------- Job state (per trade) ----------
const newRef = () => {
  const d = new Date();
  return `EST-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
};
function freshJob(p) {
  const j = { units: 'metric', qty: {}, rate: {}, option: {}, extra: {}, linked: {}, wastePct: p.wastePct, minimumCharge: p.minimumCharge,
    shapes: p.measure ? structuredClone(p.measure.shapes) : [], customer: { name: '', address: '' }, description: '', ref: newRef() };
  for (const it of p.items) { j.qty[it.id] = it.qty; j.rate[it.id] = it.rate; }
  for (const x of p.extras ?? []) j.extra[x.id] = { on: x.on, amount: x.amount };
  if (p.measure) for (const id of Object.keys(p.measure.feeds)) j.linked[id] = true;
  return j;
}
function convertJob(p, j, to) {
  if (j.units === to) return;
  for (const it of p.items) {
    const c = convertLine(it.unit, j.qty[it.id], j.rate[it.id], j.units, to);
    j.qty[it.id] = c.qty; j.rate[it.id] = c.rate;
  }
  j.units = to;
}
function loadJob(p) {
  const fresh = freshJob(p);
  const saved = store.get(`${KEY}:job:${p.id}`, null);
  const j = saved ? { ...fresh, ...saved, qty: { ...fresh.qty, ...saved.qty }, rate: { ...fresh.rate, ...saved.rate }, extra: { ...fresh.extra, ...saved.extra }, linked: { ...fresh.linked, ...saved.linked }, customer: { ...fresh.customer, ...saved.customer } } : fresh;
  if (!Array.isArray(j.shapes)) j.shapes = fresh.shapes;
  // Drop damaged shapes (unknown kind) and fill missing sizes from that kind's defaults.
  j.shapes = j.shapes.filter((s) => s && KINDS[s.kind] && (!p.measure || p.measure.kinds.includes(s.kind)))
    .map((s) => ({ ...KINDS[s.kind].make(), x: 0, z: 0, rot: 0, ...s, name: String(s.name ?? KINDS[s.kind].name) }));
  if (j.units !== 'metric' && j.units !== 'imperial') j.units = 'metric';
  for (const o of ['option', 'extra', 'linked', 'qty', 'rate']) if (!j[o] || typeof j[o] !== 'object') j[o] = fresh[o];
  convertJob(p, j, S.units);
  return j;
}
const saveJob = () => trade && store.set(`${KEY}:job:${trade.p.id}`, trade.j);

/** Linked lines take their quantity from the diagram. */
function applyFeeds() {
  const { p, j } = trade;
  if (!p.measure) return;
  for (const [id, spec] of Object.entries(p.measure.feeds)) {
    if (!j.linked[id]) continue;
    const it = p.items.find((i) => i.id === id);
    let q = feedTotal(spec, j.shapes);
    if (S.units === 'imperial') q = convertLine(it.unit, q, 0, 'metric', 'imperial').qty;
    j.qty[id] = round2(q);
  }
}

function calc() {
  const { p, j } = trade;
  return calculate(p, { qty: j.qty, rate: j.rate, option: j.option, extra: j.extra,
    settings: { taxPct: S.taxPct, depositPct: S.depositPct, discountPct: S.discountPct, materialsMarkupPct: S.materialsMarkupPct, wastePct: j.wastePct, minimumCharge: j.minimumCharge } });
}

// ---------- Views ----------
let trade = null; // { p, j, sel, diagram }
const app = $('#est-app');
const LEAD_URL = import.meta.env.PUBLIC_ESTIMATOR_LEAD_URL || '';
const tradeUrl = (id) => `/estimator/${id}/`;

function route() {
  const p = app.dataset.trade && profileById(app.dataset.trade);
  if (p) renderTrade(p); else renderHome();
}

let filter = { industry: 'all', q: '' };
function renderHome() {
  app.innerHTML = `
  <div class="filters" role="search">
    <input type="search" placeholder="Search trades, e.g. gutters, fencing, tiling" value="${esc(filter.q)}" data-search aria-label="Search trades">
    <div class="chips">${[['all', 'All trades'], ...INDUSTRIES.map((i) => [i.id, i.name])].map(([id, n]) => `<button class="chip ${filter.industry === id ? 'on' : ''}" data-ind="${id}">${esc(n)}</button>`).join('')}</div>
  </div>
  <div id="grid"></div>`;
  renderGrid();
}
function renderGrid() {
  const q = filter.q.trim().toLowerCase();
  const html = INDUSTRIES.filter((i) => filter.industry === 'all' || filter.industry === i.id).map((ind) => {
    const list = PROFILES.filter((p) => p.industry === ind.id && (!q || `${p.name} ${p.example} ${ind.name}`.toLowerCase().includes(q)));
    if (!list.length) return '';
    return `<h2 class="ind">${esc(ind.name)}</h2><div class="cards">${list.map((p) => `
      <a class="card" href="${tradeUrl(p.id)}">
        <span class="card-name">${esc(p.name)}</span>
        <span class="card-ex">${esc(p.example)}</span>
        <span class="card-foot">${p.measure ? '<span class="tag">3D diagram</span>' : '<span class="tag tag-plain">Counts and hours</span>'}<span class="go">Open estimator →</span></span>
      </a>`).join('')}</div>`;
  }).join('');
  $('#grid').innerHTML = html || `<p class="empty">No trade matches “${esc(filter.q)}”. Try a shorter word, or use <a href="${tradeUrl('handyman')}">Handyman</a> for general jobs.</p>`;
}

function optionText(o, c) {
  if (c.factor === 1) return c.label;
  const pct = Math.round(Math.abs(c.factor - 1) * 100);
  return `${c.label} (${c.factor > 1 ? '+' : '−'}${pct}% ${o.appliesTo === 'labour' ? 'labour' : 'whole job'})`;
}

function renderTrade(p) {
  if (trade?.diagram) { trade.diagram.dispose(); trade.diagram = null; }
  const j = loadJob(p);
  trade = { p, j, sel: j.shapes.length ? 0 : -1, diagram: null };
  applyFeeds();
  const cur = CURRENCIES[S.currency];
  app.innerHTML = `
  <div class="trade-head">
    <a class="back" href="/estimator/">← All trades</a>
    <div class="quick">
      <label>Region <select data-region>${Object.entries(REGIONS).map(([k, r]) => `<option value="${esc(k)}" ${S.region === k ? 'selected' : ''}>${r.label}</option>`).join('')}</select></label>
      <label>Units <select data-units><option value="metric" ${S.units === 'metric' ? 'selected' : ''}>Metric (m)</option><option value="imperial" ${S.units === 'imperial' ? 'selected' : ''}>Imperial (ft)</option></select></label>
    </div>
  </div>
  <div class="layout">
    <div class="main">
      ${p.measure ? `
      <section class="panel" aria-labelledby="h-diagram">
        <div class="panel-head"><h2 id="h-diagram">1. Sketch the job</h2><p>Drag a shape to move it. Drag the background to turn the view; pinch or Ctrl + scroll to zoom. Sizes are set in the list. Lines marked <span class="linked-mark">from diagram</span> follow these measurements.</p></div>
        <div class="diagram-wrap">
          <div class="diagram" id="diagram"><p class="nogl" hidden>3D view isn't available in this browser. You can still set sizes in the list.</p></div>
          <div class="dtools">
            ${p.measure.kinds.map((k) => `<button class="btn btn-sm" data-act="add-shape" data-kind="${k}">+ Add ${KINDS[k].name.toLowerCase()}</button>`).join('')}
            <button class="btn btn-sm btn-ghost" data-act="fit">Fit view</button>
            <button class="btn btn-sm btn-ghost" data-act="top">Top view</button>
          </div>
        </div>
        <div id="shapes"></div>
        <div id="metrics" class="metrics"></div>
      </section>` : ''}
      <section class="panel" aria-labelledby="h-lines">
        <div class="panel-head"><h2 id="h-lines">${p.measure ? '2' : '1'}. Quantities and your prices</h2><p>Prices are examples in ${esc(cur.symbol)}. Replace them with your own; they're saved in this browser for next time.</p></div>
        <div class="table-wrap"><table class="lines">
          <thead><tr><th>Item</th><th class="num">Quantity</th><th class="num">Your price (${esc(cur.symbol)})</th><th class="num">Line total</th></tr></thead>
          <tbody>${p.items.map((it) => `
            <tr>
              <th scope="row">${esc(it.label)}${it.hint ? `<small>${esc(it.hint)}</small>` : ''}<small class="kind">${it.kind === 'material' ? 'Material' : it.kind === 'labour' ? 'Labour' : 'Other'}</small></th>
              <td class="num"><div class="in-unit"><input inputmode="decimal" data-qty="${it.id}" value="${esc(disp(j.qty[it.id]))}" aria-label="${esc(it.label)} quantity"><span>${esc(unitLabel(it.unit, S.units))}</span></div>
                <div class="link-state" data-link="${it.id}"></div></td>
              <td class="num"><div class="in-unit"><input inputmode="decimal" data-rate="${it.id}" value="${esc(dispRate(j.rate[it.id]))}" aria-label="${esc(it.label)} price per ${esc(unitLabel(it.unit, S.units))}"><span>per ${esc(unitLabel(it.unit, S.units))}</span></div></td>
              <td class="num" data-total="${it.id}"></td>
            </tr>`).join('')}</tbody>
        </table></div>
      </section>
      ${p.options?.length ? `
      <section class="panel"><div class="panel-head"><h2>Job conditions</h2><p>These adjust the price for harder work.</p></div>
        <div class="grid2">${p.options.map((o) => `<label>${esc(o.label)}<select data-opt="${o.id}">${o.choices.map((c, i) => `<option value="${esc(i)}" ${Number(j.option[o.id] ?? 0) === i ? 'selected' : ''}>${esc(optionText(o, c))}</option>`).join('')}</select></label>`).join('')}</div>
      </section>` : ''}
      ${p.extras?.length ? `
      <section class="panel"><div class="panel-head"><h2>Extras</h2><p>Tick what applies and set your price.</p></div>
        <div class="extras">${p.extras.map((x) => `<div class="extra"><label class="check"><input type="checkbox" data-extra-on="${x.id}" ${j.extra[x.id]?.on ? 'checked' : ''}> ${esc(x.label)}</label>
          <div class="in-unit"><span>${esc(cur.symbol)}</span><input inputmode="decimal" data-extra-amt="${x.id}" value="${esc(j.extra[x.id]?.amount ?? x.amount)}" aria-label="${esc(x.label)} price"></div></div>`).join('')}</div>
      </section>` : ''}
      <section class="panel"><div class="panel-head"><h2>Customer and job</h2></div>
        <div class="grid2">
          <label>Customer name<input data-cust="name" value="${esc(j.customer.name)}" autocomplete="off"></label>
          <label>Estimate reference<input data-job="ref" value="${esc(j.ref)}"></label>
          <label class="span2">Customer address<textarea rows="2" data-cust="address">${esc(j.customer.address)}</textarea></label>
          <label class="span2">Job description<textarea rows="2" data-job="description" placeholder="${esc(p.example)}">${esc(j.description)}</textarea></label>
        </div>
      </section>
      <details class="panel" ${S.business.name ? '' : 'open'}><summary><h2>Your business details</h2><span>Shown at the top of the PDF</span></summary>
        <div class="grid2">
          <label>Business name<input data-biz="name" value="${esc(S.business.name)}" placeholder="e.g. Smith Gutters"></label>
          <label>Phone<input data-biz="phone" value="${esc(S.business.phone)}" inputmode="tel"></label>
          <label>Email<input data-biz="email" value="${esc(S.business.email)}" inputmode="email"></label>
          <label>Address<input data-biz="address" value="${esc(S.business.address)}"></label>
        </div>
      </details>
      <details class="panel"><summary><h2>Pricing settings</h2><span>Tax, deposit, markup, waste, minimum charge</span></summary>
        <div class="grid3">
          <label>Tax name<input data-set="taxName" value="${esc(S.taxName)}"></label>
          <label>Tax %<input inputmode="decimal" data-set="taxPct" value="${esc(S.taxPct)}"></label>
          <label>Deposit %<input inputmode="decimal" data-set="depositPct" value="${esc(S.depositPct)}"></label>
          <label>Discount %<input inputmode="decimal" data-set="discountPct" value="${esc(S.discountPct)}"></label>
          <label>Markup on materials %<input inputmode="decimal" data-set="materialsMarkupPct" value="${esc(S.materialsMarkupPct)}"></label>
          <label>Waste allowance on materials %<input inputmode="decimal" data-job="wastePct" value="${esc(j.wastePct)}"></label>
          <label>Minimum job charge (${esc(cur.symbol)})<input inputmode="decimal" data-job="minimumCharge" value="${esc(j.minimumCharge)}"></label>
          <label>Currency<select data-set="currency">${Object.keys(CURRENCIES).map((c) => `<option ${S.currency === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
          <label>Estimate valid for (days)<input inputmode="numeric" data-set="validDays" value="${esc(S.validDays)}"></label>
          <label class="span3">Notes and terms on the PDF<textarea rows="3" data-set="terms">${esc(S.terms)}</textarea></label>
        </div>
      </details>
    </div>
    <aside class="summary" id="summary"></aside>
    <p class="sr-only" aria-live="polite" id="live-total"></p>
  </div>
  <div class="mobilebar"><div><small>Total</small><strong data-mtotal></strong></div><button class="btn" data-act="download">Download PDF</button></div>`;

  if (p.measure) mountDiagram();
  renderShapes();
  refresh();
}

async function mountDiagram() {
  const el = $('#diagram');
  try {
    const { createDiagram } = await import('./diagram.js');
    const d = createDiagram(el, {
      fmtLen,
      onSelect: (i) => { trade.sel = i; renderShapes(); },
      onChange: () => { saveJob(); },
    });
    if (!d) throw new Error('no WebGL');
    trade.diagram = d;
    d.update(trade.j.shapes, trade.sel, trade.p.measure.style);
    d.fit();
  } catch {
    $('.nogl', el).hidden = false;
  }
}

function renderShapes() {
  const box = $('#shapes');
  if (!box) return;
  const { j } = trade;
  if (!j.shapes.length) { box.innerHTML = '<p class="hint">No shapes yet. Use the add buttons above, or type quantities straight into the table.</p>'; return; }
  box.innerHTML = j.shapes.map((s, i) => `
    <div class="shape ${trade.sel === i ? 'sel' : ''}" data-shape-row="${i}">
      <div class="shape-top">
        <button class="shape-pick" data-act="select-shape" data-i="${i}" aria-pressed="${trade.sel === i}">${esc(KINDS[s.kind].name)}</button>
        <input class="shape-name" data-shape="${i}" data-field="name" value="${esc(s.name)}" aria-label="Shape name">
        <span class="shape-btns">
          <button class="btn btn-xs btn-ghost" data-act="rot-shape" data-i="${i}" title="Turn 90°">Turn</button>
          <button class="btn btn-xs btn-ghost" data-act="dup-shape" data-i="${i}">Copy</button>
          <button class="btn btn-xs btn-ghost danger" data-act="del-shape" data-i="${i}">Remove</button>
        </span>
      </div>
      <div class="shape-fields">${KINDS[s.kind].fields.map(([f, lab, type]) => type === 'roof'
        ? `<label>${lab}<select data-shape="${i}" data-field="${f}"><option value="gable" ${s[f] !== 'hip' ? 'selected' : ''}>Gable (gutters front and back)</option><option value="hip" ${s[f] === 'hip' ? 'selected' : ''}>Hipped (gutters all round)</option></select></label>`
        : `<label>${lab}${type === 'len' ? ` (${isLenUnit(S.units)})` : ''}<input inputmode="decimal" data-shape="${i}" data-field="${f}" data-type="${type}" value="${esc(type === 'len' ? showLen(s[f]) : s[f])}"></label>`).join('')}</div>
    </div>`).join('');
}

function renderMetrics() {
  const el = $('#metrics');
  if (!el) return;
  const { p, j } = trade;
  const t = totals(j.shapes);
  const names = [...new Set(Object.values(p.measure.feeds).flatMap(feedMetrics))].filter((n) => METRICS[n] && t[n] !== undefined);
  el.innerHTML = names.length ? `<strong>Measured:</strong> ${names.map((n) => `${esc(METRICS[n][0])} <b>${esc(fmtMetric(n, t[n]))}</b>`).join(' · ')}` : '';
}

function refresh() {
  const { p, j } = trade;
  applyFeeds();
  const r = calc();
  const money = (v) => formatMoney(v, S.currency);
  for (const it of p.items) {
    const line = r.lines.find((l) => l.id === it.id);
    const td = $(`[data-total="${it.id}"]`);
    if (td) td.innerHTML = line ? `${money(line.amount)}${line.kind === 'material' && line.billedQty !== round3(line.qty) ? `<small>${formatQty(line.billedQty)} incl. waste</small>` : ''}${line.factor !== 1 ? `<small>conditions ×${formatQty(line.factor)}</small>` : ''}` : '<span class="muted">—</span>';
    const inp = $(`[data-qty="${it.id}"]`);
    if (inp && document.activeElement !== inp && j.linked[it.id]) inp.value = disp(j.qty[it.id]);
    const ls = $(`[data-link="${it.id}"]`);
    if (ls) {
      const fed = p.measure?.feeds[it.id];
      ls.innerHTML = !fed ? '' : j.linked[it.id] ? '<span class="linked-mark">from diagram</span>' : '<button class="relink" data-act="relink" data-id="' + it.id + '">Use diagram</button>';
    }
    const bad = (v) => { const x = Number(String(v ?? '').replace(/,/g, '').trim()); return !Number.isFinite(x) || x < 0; };
    inp?.toggleAttribute('aria-invalid', bad(j.qty[it.id]));
    $(`[data-rate="${it.id}"]`)?.toggleAttribute('aria-invalid', bad(j.rate[it.id]));
  }
  if (p.measure) renderMetrics();
  const ready = !r.problems.length && r.total > 0;
  $('#summary').innerHTML = `
    <h2>Estimate</h2>
    <dl>
      <div><dt>Subtotal</dt><dd>${money(r.subtotal)}</dd></div>
      ${r.discount ? `<div><dt>Discount (${esc(formatQty(r.pcts.discountPct))}%)</dt><dd>−${money(r.discount)}</dd></div>` : ''}
      ${r.minimumTopUp ? `<div><dt>Minimum charge adjustment</dt><dd>${money(r.minimumTopUp)}</dd></div>` : ''}
      ${r.tax ? `<div><dt>${esc(S.taxName)} (${esc(formatQty(r.pcts.taxPct))}%)</dt><dd>${money(r.tax)}</dd></div>` : ''}
      <div class="total"><dt>Total</dt><dd>${money(r.total)}</dd></div>
      ${r.deposit ? `<div><dt>Deposit (${esc(formatQty(r.pcts.depositPct))}%)</dt><dd>${money(r.deposit)}</dd></div><div><dt>Balance on completion</dt><dd>${money(r.balance)}</dd></div>` : ''}
    </dl>
    ${r.problems.length ? `<ul class="problems" role="alert">${r.problems.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    ${!r.problems.length && !r.total ? '<p class="problems">Add at least one quantity and price.</p>' : ''}
    <button class="btn btn-block" data-act="download" ${ready ? '' : 'disabled'}>Download PDF estimate</button>
    <p class="fine">Free. We'll ask for your email the first time.</p>
    <div class="sum-actions">
      <button class="btn btn-sm btn-ghost" data-act="new-estimate">New estimate</button>
      <button class="btn btn-sm btn-ghost" data-act="reset">Reset to example prices</button>
    </div>
    <p class="fine">Your prices are saved in this browser only.</p>`;
  const live = $('#live-total');
  const said = `Estimate total ${money(r.total)}`;
  if (live && live.textContent !== said) { clearTimeout(refresh.t); refresh.t = setTimeout(() => { live.textContent = said; }, 700); }
  const mt = $('[data-mtotal]');
  if (mt) mt.textContent = money(r.total);
  $('.mobilebar .btn')?.toggleAttribute('disabled', !ready);
}

// ---------- Events ----------
app.addEventListener('input', onEdit);
app.addEventListener('change', onEdit);
function onEdit(e) {
  const t = e.target, d = t.dataset;
  if (d.search !== undefined) { filter.q = t.value; renderGrid(); return; }
  if (d.region !== undefined && e.type === 'change') { setRegion(t.value); return; }
  if (d.units !== undefined && e.type === 'change') { setUnits(t.value); return; }
  if (!trade) return;
  const { j } = trade;
  if (d.qty) { j.qty[d.qty] = t.value; if (trade.p.measure?.feeds[d.qty]) j.linked[d.qty] = false; }
  else if (d.rate) j.rate[d.rate] = t.value;
  else if (d.opt) j.option[d.opt] = Number(t.value);
  else if (d.extraOn) j.extra[d.extraOn] = { ...j.extra[d.extraOn], on: t.checked };
  else if (d.extraAmt) j.extra[d.extraAmt] = { ...j.extra[d.extraAmt], amount: t.value, on: true };
  else if (d.cust) j.customer[d.cust] = t.value;
  else if (d.job) j[d.job] = t.value;
  else if (d.biz) { S.business[d.biz] = t.value; saveSettings(); }
  else if (d.set) {
    if (d.set === 'currency' && e.type !== 'change') return;
    S[d.set] = ['taxPct', 'depositPct', 'discountPct', 'materialsMarkupPct', 'validDays'].includes(d.set) ? t.value : t.value;
    saveSettings();
    if (d.set === 'currency') { renderTrade(trade.p); return; }
  } else if (d.shape !== undefined) {
    const s = j.shapes[Number(d.shape)];
    if (!s) return;
    if (d.field === 'name' || d.field === 'roof') s[d.field] = t.value;
    else if (d.type === 'len') s[d.field] = readLen(t.value) || 0;
    else s[d.field] = Math.max(0, Math.round(Number(t.value) || 0));
    if (d.field === 'name' && e.type === 'input') { saveJob(); trade.diagram?.update(j.shapes, trade.sel); return; }
    trade.diagram?.update(j.shapes, trade.sel);
  } else return;
  if (d.extraAmt && e.type === 'input') { const cb = $(`[data-extra-on="${d.extraAmt}"]`); if (cb) cb.checked = true; }
  saveJob();
  refresh();
}

app.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act],[data-ind]');
  if (!b) return;
  if (b.dataset.ind) { filter.industry = b.dataset.ind; document.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c === b)); renderGrid(); return; }
  if (!trade) return;
  const { j, p } = trade;
  const i = Number(b.dataset.i);
  switch (b.dataset.act) {
    case 'download': return download();
    case 'relink': j.linked[b.dataset.id] = true; break;
    case 'add-shape': {
      const last = j.shapes[j.shapes.length - 1];
      j.shapes.push({ kind: b.dataset.kind, name: `${KINDS[b.dataset.kind].name} ${j.shapes.length + 1}`, x: last ? (Number(last.x) || 0) + 6 : 0, z: last ? Number(last.z) || 0 : 0, rot: 0, ...KINDS[b.dataset.kind].make() });
      trade.sel = j.shapes.length - 1;
      break;
    }
    case 'dup-shape': j.shapes.splice(i + 1, 0, { ...structuredClone(j.shapes[i]), name: `${j.shapes[i].name} copy`, x: (Number(j.shapes[i].x) || 0) + 2, z: (Number(j.shapes[i].z) || 0) + 2 }); trade.sel = i + 1; break;
    case 'del-shape': j.shapes.splice(i, 1); trade.sel = trade.sel > i ? trade.sel - 1 : Math.min(trade.sel, j.shapes.length - 1); break;
    case 'rot-shape': j.shapes[i].rot = ((Number(j.shapes[i].rot) || 0) + 90) % 360; break;
    case 'select-shape': trade.sel = i; break;
    case 'fit': trade.diagram?.fit(false); return;
    case 'top': trade.diagram?.fit(true); return;
    case 'new-estimate': {
      if (!confirm('Start a new estimate? Your prices stay; the customer, quantities and sketch go back to the example.')) return;
      const f = freshJob(p);
      trade.j = { ...f, rate: j.rate, units: j.units, extra: Object.fromEntries(Object.entries(f.extra).map(([k, v]) => [k, { ...v, amount: j.extra[k]?.amount ?? v.amount }])), wastePct: j.wastePct, minimumCharge: j.minimumCharge };
      trade.j.units = 'metric';
      const keepRates = { ...j.rate };
      convertJob(p, trade.j, S.units);
      trade.j.rate = keepRates;
      saveJob();
      renderTrade(p);
      return;
    }
    case 'reset': {
      if (!confirm('Put the example prices back? Your own prices for this trade will be replaced.')) return;
      const f = freshJob(p);
      convertJob(p, f, S.units);
      j.rate = f.rate; j.extra = Object.fromEntries(Object.entries(f.extra).map(([k, v]) => [k, { ...v, on: j.extra[k]?.on ?? v.on }]));
      j.wastePct = p.wastePct; j.minimumCharge = p.minimumCharge;
      saveJob();
      renderTrade(p);
      return;
    }
    default: return;
  }
  saveJob();
  if (['add-shape', 'dup-shape', 'del-shape', 'rot-shape', 'select-shape'].includes(b.dataset.act)) {
    renderShapes();
    trade.diagram?.update(j.shapes, trade.sel);
    if (b.dataset.act === 'add-shape') trade.diagram?.fit(false);
  }
  refresh();
});

function setRegion(region) {
  const r = REGIONS[region];
  if (!r) return;
  S = { ...S, region, currency: r.currency, taxName: r.taxName, taxPct: r.taxPct, paper: r.paper };
  saveSettings();
  setUnits(r.units);
}
function setUnits(units) {
  S.units = units;
  saveSettings();
  if (trade) { convertJob(trade.p, trade.j, units); saveJob(); renderTrade(trade.p); } else renderHome();
}

// ---------- PDF download (email first) ----------
const gate = $('#gate');
function download() {
  const r = calc();
  if (r.problems.length || !r.total) return;
  if (store.get(`${KEY}:lead`, null)) return makePdf();
  $('#gate-trade').value = trade.p.name;
  gate.showModal();
  $('#gate-email').focus();
}
$('#gate-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = $('#gate-email').value.trim();
  const err = $('#gate-err');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = 'Please enter a valid email address.'; $('#gate-email').focus(); return; }
  err.textContent = '';
  const lead = { email, name: $('#gate-name').value.trim(), trade: $('#gate-trade').value, marketingConsent: $('#gate-consent').checked === true, at: new Date().toISOString(), source: 'asmc-trade-estimator' };
  // Send the lead to ASMC's CRM when a destination is configured. Fire and forget: the download never waits on it.
  if (LEAD_URL) fetch(LEAD_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(lead), keepalive: true }).catch(() => {});
  // This browser only remembers that the form was filled in, not the email itself.
  store.set(`${KEY}:lead`, { given: true, at: lead.at });
  gate.close();
  makePdf();
});
$('#gate-cancel').addEventListener('click', () => gate.close());

function makePdf() {
  const { p, j } = trade;
  const r = calc();
  const locale = CURRENCIES[S.currency].locale;
  const now = new Date();
  const days = Math.min(365, Math.max(1, Math.round(Number(S.validDays)) || 30));
  const valid = new Date(now.getTime() + days * 86400000);
  const fmtDate = (d) => d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  const rows = r.lines.map((l) => ({ label: l.label, qty: formatQty(l.billedQty), unit: l.unit === 'fixed' ? '' : unitLabel(l.unit, S.units), unitMinor: l.unitMinor, amount: l.amount }));
  const waste = Number(j.wastePct) || 0;
  let image = null, measurementsText = '';
  if (trade.diagram && j.shapes.length) {
    try { image = trade.diagram.snapshot(); } catch { image = null; }
    const t = totals(j.shapes);
    const names = [...new Set(Object.values(p.measure.feeds).flatMap(feedMetrics))].filter((n) => METRICS[n] && t[n] !== undefined);
    measurementsText = `Measured from the diagram: ${names.map((n) => `${METRICS[n][0]} ${fmtMetric(n, t[n])}`).join('; ')}.`;
  }
  const bytes = buildQuotePdf({
    paper: S.paper, currency: S.currency, business: S.business, customer: j.customer, ref: j.ref || newRef(),
    dateText: fmtDate(now), validText: fmtDate(valid), tradeName: p.name, description: j.description || '',
    optionsText: r.options.map((o) => `${o.label}: ${o.choice}`), measurementsText,
    wasteNote: waste && r.lines.some((l) => l.kind === 'material' && l.billedQty !== round3(l.qty)) ? `Material quantities include a ${waste}% waste allowance.` : '',
    rows, result: r, taxName: S.taxName, taxPct: formatQty(r.pcts.taxPct), depositPct: formatQty(r.pcts.depositPct), discountPct: formatQty(r.pcts.discountPct), terms: S.terms, image,
  });
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url; a.download = `${(j.ref || 'estimate').replace(/[^\w-]+/g, '-')}.pdf`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  toast(`Downloaded ${a.download}`);
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => { t.hidden = true; }, 3500);
}

if (app) route();
