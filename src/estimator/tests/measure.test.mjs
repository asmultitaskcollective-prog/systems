// Diagram measurements and the quantities they feed. node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROFILES, profileById } from '../profiles.js';
import { KINDS, totals, feedQty, feedTotal, feedMetrics, shapeMetrics } from '../measure.js';

const fed = (id) => { const p = profileById(id); return Object.fromEntries(Object.entries(p.measure.feeds).map(([k, s]) => [k, feedTotal(s, p.measure.shapes)])); };

test('gutters: 7 m gable front = 14 m of eaves, 2 downpipes', () => {
  const q = fed('gutters');
  assert.equal(q.gutter, 14); assert.equal(q.fit, 14); assert.equal(q.downpipe, 2);
});
test('fencing: 18.3 m run = 10 panels, 11 posts', () => {
  const q = fed('fencing');
  assert.equal(q.panels, 10); assert.equal(q.posts, 11); assert.equal(q.postmix, 11);
});
test('driveway 8 x 5 = 40 m², 26 m of edging, 8 tonnes of sub-base', () => {
  const q = fed('driveways');
  assert.equal(q.paving, 40); assert.equal(q.edging, 26); assert.equal(q.subbase, 8);
});
test('concrete 4 x 3 x 0.1 = 1.2 m³', () => assert.equal(fed('concrete').concrete, 1.2));
test('room: 5 x 4 x 2.4, 1 door, 1 window = 43.2 - 1.9 - 1.5 = 39.8 m² of wall', () => {
  const m = shapeMetrics({ kind: 'room', w: 5, l: 4, h: 2.4, doors: 1, windows: 1 });
  assert.equal(Math.round(m.walls * 100) / 100, 39.8);
  assert.equal(m.floor, 20); assert.equal(Math.round(m.skirting * 100) / 100, 17.15);
});
test('hip roof eaves run all the way round; gable only front and back', () => {
  assert.equal(shapeMetrics({ kind: 'house', w: 8, l: 7, storeys: 2, roof: 'hip' }).eaves, 30);
  assert.equal(shapeMetrics({ kind: 'house', w: 8, l: 7, storeys: 2, roof: 'gable' }).eaves, 16);
});
test('bad or negative sizes count as zero, not negative money', () => {
  const m = shapeMetrics({ kind: 'area', w: -3, l: 'abc' });
  assert.equal(m.area, 0);
  assert.equal(feedQty({ m: 'length', per: 1.83, ceil: true, plus: 'runs' }, totals([])), 0);
});

test('every diagram is consistent: shapes, feeds and measurement names line up', () => {
  for (const p of PROFILES.filter((x) => x.measure)) {
    const m = p.measure;
    const ids = new Set(p.items.map((i) => i.id));
    for (const s of m.shapes) assert.ok(m.kinds.includes(s.kind) && KINDS[s.kind], `${p.id}: shape ${s.kind}`);
    const produced = new Set(m.kinds.flatMap((k) => Object.keys(shapeMetrics({ kind: k, ...KINDS[k].make() }))));
    for (const [item, spec] of Object.entries(m.feeds)) {
      assert.ok(ids.has(item), `${p.id}: feeds unknown line ${item}`);
      for (const name of feedMetrics(spec)) assert.ok(produced.has(name), `${p.id}.${item}: no shape gives ${name}`);
    }
    const t = totals(m.shapes);
    assert.ok(Object.entries(m.feeds).some(([, s]) => feedQty(s, t) > 0), `${p.id}: starting sketch feeds nothing`);
  }
  assert.ok(PROFILES.filter((x) => x.measure).length >= 20, 'diagrams for 20+ trades');
});

test('whole items are counted per run or per building, not from the combined length', async () => {
  const { feedTotal } = await import('../measure.js');
  const runs = [{ kind: 'run', len: 2.5, h: 1.8 }, { kind: 'run', len: 2.5, h: 1.8 }];
  const p = profileById('fencing');
  assert.equal(feedTotal(p.measure.feeds.panels, runs), 4);   // 2 + 2, not ceil(5 / 1.83) = 3
  assert.equal(feedTotal(p.measure.feeds.posts, runs), 6);    // 3 + 3
  const houses = [{ kind: 'house', w: 6, l: 7, storeys: 2, roof: 'gable' }, { kind: 'house', w: 6, l: 7, storeys: 2, roof: 'gable' }];
  assert.equal(feedTotal(profileById('gutters').measure.feeds.downpipe, houses), 4); // 2 per building, not ceil(24/10) = 3
  assert.equal(feedTotal(profileById('gutters').measure.feeds.gutter, houses), 24);
});
