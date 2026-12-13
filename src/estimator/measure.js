// Diagram shapes -> measurements -> line quantities. Pure functions (no three.js) so they can be tested.
// Shapes are always stored in metres; the page converts for display when the user picks feet.

export const DOOR = { area: 1.9, width: 0.85 };
export const WINDOW = { area: 1.5 };
export const STOREY_M = 2.5;
export const ROOF_SLOPE = 1.2; // roof surface per m² of footprint, for a typical 35° pitch

/** Field types: len (metres, shown in m or ft), count (whole number), roof (gable|hip). */
export const KINDS = {
  area: { name: 'Area', fields: [['w', 'Width', 'len'], ['l', 'Length', 'len']], make: () => ({ w: 4, l: 3 }) },
  slab: { name: 'Slab', fields: [['w', 'Width', 'len'], ['l', 'Length', 'len'], ['d', 'Depth', 'len']], make: () => ({ w: 3, l: 3, d: 0.1 }) },
  run: { name: 'Run', fields: [['len', 'Length', 'len'], ['h', 'Height', 'len']], make: () => ({ len: 6, h: 1.8 }) },
  wall: { name: 'Wall', fields: [['w', 'Width', 'len'], ['h', 'Height', 'len'], ['openings', 'Windows and doors', 'count']], make: () => ({ w: 4, h: 2.4, openings: 0 }) },
  room: { name: 'Room', fields: [['w', 'Width', 'len'], ['l', 'Length', 'len'], ['h', 'Ceiling height', 'len'], ['doors', 'Doors', 'count'], ['windows', 'Windows', 'count']], make: () => ({ w: 4, l: 3.5, h: 2.4, doors: 1, windows: 1 }) },
  house: { name: 'Building', fields: [['w', 'Front width', 'len'], ['l', 'Depth', 'len'], ['storeys', 'Storeys', 'count'], ['windows', 'Windows', 'count'], ['roof', 'Roof', 'roof']], make: () => ({ w: 7, l: 8, storeys: 2, windows: 6, roof: 'gable' }) },
};

/** Measurement names, how to show them, and their unit type. */
export const METRICS = {
  area: ['Area', 'area'], perimeter: ['Perimeter', 'len'], volume: ['Volume', 'vol'],
  length: ['Length', 'len'], runs: ['Separate runs', 'count'], face: ['Face area', 'area'],
  wallArea: ['Wall area (less openings)', 'area'], openings: ['Openings', 'count'],
  floor: ['Floor area', 'area'], ceiling: ['Ceiling area', 'area'], walls: ['Wall area (less doors and windows)', 'area'],
  skirting: ['Skirting length (less doorways)', 'len'], doors: ['Doors', 'count'], windows: ['Windows', 'count'],
  eaves: ['Eaves length', 'len'], downpipes: ['Downpipes (per gutter run)', 'count'], roof: ['Roof slope area', 'area'], ridge: ['Ridge length', 'len'], footprint: ['Footprint', 'area'],
};

const n = (v) => Math.max(0, Number(v) || 0);
const whole = (v) => Math.max(0, Math.round(Number(v) || 0));

export function shapeMetrics(s) {
  switch (s.kind) {
    case 'area': return { area: n(s.w) * n(s.l), perimeter: 2 * (n(s.w) + n(s.l)) };
    case 'slab': return { area: n(s.w) * n(s.l), perimeter: 2 * (n(s.w) + n(s.l)), volume: n(s.w) * n(s.l) * n(s.d) };
    case 'run': return { length: n(s.len), runs: n(s.len) > 0 ? 1 : 0, face: n(s.len) * n(s.h) };
    case 'wall': return { wallArea: Math.max(0, n(s.w) * n(s.h) - whole(s.openings) * WINDOW.area), length: n(s.w), openings: whole(s.openings) };
    case 'room': {
      const per = 2 * (n(s.w) + n(s.l));
      return {
        floor: n(s.w) * n(s.l), ceiling: n(s.w) * n(s.l), perimeter: per,
        walls: Math.max(0, per * n(s.h) - whole(s.doors) * DOOR.area - whole(s.windows) * WINDOW.area),
        skirting: Math.max(0, per - whole(s.doors) * DOOR.width), doors: whole(s.doors), windows: whole(s.windows),
      };
    }
    case 'house': {
      const w = n(s.w), l = n(s.l), hip = s.roof === 'hip', per = 2 * (w + l);
      const height = Math.max(1, whole(s.storeys)) * STOREY_M;
      return {
        eaves: hip ? per : 2 * w, perimeter: per, footprint: w * l, roof: w * l * ROOF_SLOPE,
        // Gable: two separate gutter runs (front, back), each needs its own downpipe(s), about one per 10 m.
        // Hipped: one continuous run all round, at least two downpipes.
        downpipes: w > 0 ? (hip ? Math.max(2, Math.ceil(per / 10 - 1e-9)) : 2 * Math.max(1, Math.ceil(w / 10 - 1e-9))) : 0,
        // Hipped ridge runs along the longer side; a square hipped roof has no ridge (hip lines are not counted).
        ridge: hip ? Math.abs(w - l) : w, windows: whole(s.windows), doors: 1,
        walls: Math.max(0, per * height - whole(s.windows) * WINDOW.area - DOOR.area),
      };
    }
    default: return {};
  }
}

export function totals(shapes = []) {
  const t = {};
  for (const s of shapes) for (const [k, v] of Object.entries(shapeMetrics(s))) t[k] = (t[k] ?? 0) + v;
  return t;
}

/**
 * A feed turns measurements into a line quantity (metric).
 * 'area' | ['walls','ceiling'] | { m, per, ceil, plus, min }
 */
export function feedQty(spec, t) {
  const s = typeof spec === 'string' || Array.isArray(spec) ? { m: spec } : spec;
  const names = Array.isArray(s.m) ? s.m : [s.m];
  let q = names.reduce((a, k) => a + (t[k] ?? 0), 0);
  if (s.per) q /= s.per;
  if (s.ceil) q = Math.ceil(q - 1e-9);
  if (s.plus) q += typeof s.plus === 'number' ? s.plus : (t[s.plus] ?? 0);
  if (s.min && q > 0) q = Math.max(q, s.min);
  return Math.round(q * 100) / 100;
}

/** The measurement names a feed reads. */
export const feedMetrics = (spec) => {
  const s = typeof spec === 'string' || Array.isArray(spec) ? { m: spec } : spec;
  return [...(Array.isArray(s.m) ? s.m : [s.m]), ...(typeof s.plus === 'string' ? [s.plus] : [])];
};

/** A line's quantity from the whole sketch: worked out shape by shape, then added up, so whole items
 *  (panels, posts, downpipes) are rounded up for each run or building, as they are fitted. */
export function feedTotal(spec, shapes = []) {
  const q = shapes.reduce((a, s) => a + feedQty(spec, shapeMetrics(s)), 0);
  return Math.round(q * 100) / 100;
}
