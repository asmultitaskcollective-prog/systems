// Every trade profile is well formed and prices its own example job. node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROFILES, INDUSTRIES } from '../profiles.js';
import { calculate, UNITS } from '../engine.js';

const exampleInput = (p) => ({
  qty: Object.fromEntries(p.items.map((i) => [i.id, i.qty])),
  rate: Object.fromEntries(p.items.map((i) => [i.id, i.rate])),
  extra: Object.fromEntries((p.extras ?? []).map((x) => [x.id, { on: x.on, amount: x.amount }])),
  settings: { taxPct: 20, depositPct: 25 },
});

test('at least 20 trades, every one in a known industry, every industry used', () => {
  assert.ok(PROFILES.length >= 20, `${PROFILES.length} profiles`);
  const ids = new Set(INDUSTRIES.map((i) => i.id));
  for (const p of PROFILES) assert.ok(ids.has(p.industry), `${p.id}: industry ${p.industry}`);
  for (const i of INDUSTRIES) assert.ok(PROFILES.some((p) => p.industry === i.id), `industry ${i.id} has no trades`);
});

test('ids are unique, units and kinds are valid, numbers are sane', () => {
  const seen = new Set();
  for (const p of PROFILES) {
    assert.ok(!seen.has(p.id), `duplicate profile ${p.id}`); seen.add(p.id);
    assert.ok(p.name && p.example, `${p.id}: name and example`);
    const lineIds = new Set();
    for (const it of [...p.items, ...(p.extras ?? [])]) { assert.ok(!lineIds.has(it.id), `${p.id}: duplicate line ${it.id}`); lineIds.add(it.id); }
    for (const it of p.items) {
      assert.ok(UNITS[it.unit], `${p.id}.${it.id}: unit ${it.unit}`);
      assert.ok(['material', 'labour', 'other'].includes(it.kind), `${p.id}.${it.id}: kind ${it.kind}`);
      assert.ok(it.rate >= 0 && it.qty >= 0, `${p.id}.${it.id}: rate/qty`);
    }
    for (const o of p.options ?? []) {
      assert.ok(o.choices.length >= 2, `${p.id}.${o.id}: needs choices`);
      for (const c of o.choices) assert.ok(c.factor > 0 && c.factor < 5, `${p.id}.${o.id}: factor ${c.factor}`);
      assert.equal(o.choices[0].factor === 1 || o.choices.some((c) => c.factor === 1), true, `${p.id}.${o.id}: one choice should be the base (factor 1)`);
    }
    assert.ok(p.minimumCharge >= 0 && p.wastePct >= 0 && p.wastePct <= 25, `${p.id}: minimum/waste`);
  }
});

test('every trade prices its example job with no problems', () => {
  for (const p of PROFILES) {
    const r = calculate(p, exampleInput(p));
    assert.deepEqual(r.problems, [], p.id);
    assert.ok(r.total > 0, `${p.id}: total ${r.total}`);
    assert.ok(r.lines.length >= 1, p.id);
  }
});
