// The three.js half of the hero and band scenes, loaded on demand by src/lib/hero-scene.ts.
// Three motifs, chosen per page in src/data/scenes.ts:
//   flow    – an enquiry travelling through stages to a paid job
//   network – the tools a business uses, connected through one hub
//   layers  – raw data rising through automation into a report
import * as T from "three";

import type { Variant } from "./hero-scene";

const TEAL = 0x2dd4bf;
const TEAL_LT = 0x5eead4;
const MINT = 0xccfbf1;

interface Scene {
  group: T.Group;
  update: (t: number, dt: number) => void;
  camera: [number, number, number];
  look?: [number, number, number];
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}

function glowSprite(tex: T.Texture, color: number, scale: number, opacity = 0.9) {
  const s = new T.Sprite(new T.SpriteMaterial({ map: tex, color, transparent: true, opacity, depthWrite: false, blending: T.AdditiveBlending }));
  s.scale.setScalar(scale);
  return s;
}

function points(tex: T.Texture, count: number, size: number, color: number, opacity: number) {
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(new Float32Array(count * 3), 3));
  const mat = new T.PointsMaterial({ map: tex, color, size, transparent: true, opacity, depthWrite: false, blending: T.AdditiveBlending, sizeAttenuation: true });
  return new T.Points(geo, mat);
}

// A slow field of faint dust, shared by all three motifs.
function dust(tex: T.Texture, rand: () => number) {
  const p = points(tex, 220, 0.05, TEAL_LT, 0.35);
  const pos = p.geometry.getAttribute("position") as T.BufferAttribute;
  for (let i = 0; i < pos.count; i++) pos.setXYZ(i, (rand() - 0.5) * 12, (rand() - 0.5) * 7, (rand() - 0.5) * 6 - 1);
  return p;
}

function flow(tex: T.Texture, rand: () => number): Scene {
  const group = new T.Group();
  const curve = new T.CatmullRomCurve3([
    new T.Vector3(-3.4, -0.9, 0.2),
    new T.Vector3(-1.7, 0.45, -0.5),
    new T.Vector3(0.1, -0.35, 0.35),
    new T.Vector3(1.8, 0.55, -0.35),
    new T.Vector3(3.4, -0.2, 0.25),
  ]);
  group.add(new T.Mesh(new T.TubeGeometry(curve, 200, 0.012, 8, false), new T.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.55 })));
  // A fainter echo of the path, offset in depth.
  const echo = new T.Mesh(new T.TubeGeometry(curve, 200, 0.006, 6, false), new T.MeshBasicMaterial({ color: TEAL_LT, transparent: true, opacity: 0.18 }));
  echo.position.set(0, -0.35, -0.8);
  group.add(echo);

  // Four stages: enquiry, follow-up, booked, paid.
  const stops = [0, 0.34, 0.67, 1];
  const rings: T.Mesh[] = [];
  const glows: T.Sprite[] = [];
  for (const t of stops) {
    const at = curve.getPointAt(t);
    const node = new T.Mesh(new T.SphereGeometry(t === 1 ? 0.13 : 0.085, 24, 16), new T.MeshBasicMaterial({ color: t === 1 ? MINT : TEAL_LT }));
    node.position.copy(at);
    const glow = glowSprite(tex, TEAL, t === 1 ? 1.4 : 0.9, 0.7);
    glow.position.copy(at);
    const ring = new T.Mesh(new T.RingGeometry(0.2, 0.215, 48), new T.MeshBasicMaterial({ color: TEAL_LT, transparent: true, opacity: 0.5, side: T.DoubleSide }));
    ring.position.copy(at);
    group.add(node, glow, ring);
    rings.push(ring);
    glows.push(glow);
  }

  const n = 34;
  const leads = points(tex, n, 0.16, MINT, 0.95);
  const offs = Array.from({ length: n }, (_, i) => i / n + rand() * 0.02);
  const speeds = Array.from({ length: n }, () => 0.035 + rand() * 0.02);
  group.add(leads, dust(tex, rand));
  const pos = leads.geometry.getAttribute("position") as T.BufferAttribute;
  const v = new T.Vector3();
  const pulse = [0, 0, 0, 0];

  return {
    group,
    camera: [0, 0.5, 7.4],
    update(t, dt) {
      for (let i = 0; i < n; i++) {
        const prev = offs[i];
        offs[i] = (offs[i] + speeds[i] * dt) % 1;
        curve.getPointAt(offs[i], v);
        pos.setXYZ(i, v.x, v.y + Math.sin(t * 2 + i) * 0.03, v.z);
        stops.forEach((s, k) => {
          if (s > 0 && prev < s && offs[i] >= s) pulse[k] = 1;
          if (s === 0 && offs[i] < prev) pulse[k] = 1;
        });
      }
      pos.needsUpdate = true;
      rings.forEach((r, k) => {
        pulse[k] = Math.max(0, pulse[k] - dt * 1.6);
        r.scale.setScalar(1 + pulse[k] * 0.9);
        (r.material as T.MeshBasicMaterial).opacity = 0.25 + pulse[k] * 0.6;
        r.lookAt(0, 0.5, 7.4);
        glows[k].material.opacity = 0.55 + pulse[k] * 0.45;
      });
      group.rotation.y = Math.sin(t * 0.12) * 0.22;
    },
  };
}

function network(tex: T.Texture, rand: () => number): Scene {
  const group = new T.Group();
  const hub = new T.Mesh(new T.IcosahedronGeometry(0.32, 1), new T.MeshBasicMaterial({ color: TEAL_LT, wireframe: true, transparent: true, opacity: 0.85 }));
  const core = new T.Mesh(new T.SphereGeometry(0.16, 24, 16), new T.MeshBasicMaterial({ color: MINT }));
  group.add(hub, core, glowSprite(tex, TEAL, 2.2, 0.8));

  // Satellites spread evenly on a sphere (Fibonacci lattice).
  const sats: T.Vector3[] = [];
  const count = 11;
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * Math.PI * (3 - Math.sqrt(5));
    sats.push(new T.Vector3(Math.cos(a) * r, y * 0.75, Math.sin(a) * r).multiplyScalar(2.4));
  }
  const spoke = new T.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.35 });
  const mesh = new T.LineBasicMaterial({ color: TEAL_LT, transparent: true, opacity: 0.12 });
  for (const s of sats) {
    const node = new T.Mesh(new T.SphereGeometry(0.075, 16, 12), new T.MeshBasicMaterial({ color: TEAL_LT }));
    node.position.copy(s);
    const g = glowSprite(tex, TEAL, 0.7, 0.6);
    g.position.copy(s);
    group.add(node, g, new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), s]), spoke));
  }
  // Each satellite also links to its two nearest neighbours.
  sats.forEach((s, i) => {
    sats
      .map((o, j) => ({ j, d: s.distanceTo(o) }))
      .filter((o) => o.j > i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach(({ j }) => group.add(new T.Line(new T.BufferGeometry().setFromPoints([s, sats[j]]), mesh)));
  });
  const orbit = new T.Mesh(new T.TorusGeometry(2.4, 0.004, 6, 160), new T.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.25 }));
  orbit.rotation.x = Math.PI / 2;
  group.add(orbit);

  // Packets travel along the spokes, in and out of the hub.
  const per = 2;
  const packets = points(tex, count * per, 0.15, MINT, 0.95);
  const phase = Array.from({ length: count * per }, () => rand());
  const speed = Array.from({ length: count * per }, () => 0.22 + rand() * 0.18);
  group.add(packets, dust(tex, rand));
  const pos = packets.geometry.getAttribute("position") as T.BufferAttribute;
  group.rotation.x = 0.32;

  return {
    group,
    camera: [0, 0.3, 7.2],
    update(t, dt) {
      for (let i = 0; i < count * per; i++) {
        phase[i] = (phase[i] + speed[i] * dt) % 1;
        const s = sats[Math.floor(i / per)];
        const k = i % 2 ? phase[i] : 1 - phase[i];
        pos.setXYZ(i, s.x * k, s.y * k, s.z * k);
      }
      pos.needsUpdate = true;
      hub.rotation.y = t * 0.3;
      hub.rotation.x = t * 0.17;
      group.rotation.y = t * 0.08;
    },
  };
}

function layers(tex: T.Texture, rand: () => number): Scene {
  const group = new T.Group();
  const W = 4.2;
  const D = 2.6;
  const levels = [-1.15, 0, 1.15];
  levels.forEach((y, k) => {
    const plane = new T.Mesh(new T.PlaneGeometry(W, D), new T.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.05 + k * 0.02, side: T.DoubleSide, depthWrite: false }));
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = y;
    const edge = new T.LineSegments(new T.EdgesGeometry(plane.geometry), new T.LineBasicMaterial({ color: TEAL_LT, transparent: true, opacity: 0.45 }));
    edge.rotation.x = -Math.PI / 2;
    edge.position.y = y;
    group.add(plane, edge);
  });

  // The top layer is a report: bars that settle and shift.
  const bars: T.Mesh[] = [];
  const barMat = new T.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.38 });
  const barEdge = new T.LineBasicMaterial({ color: MINT, transparent: true, opacity: 0.7 });
  for (let i = 0; i < 7; i++) {
    const geo = new T.BoxGeometry(0.32, 1, 0.32);
    geo.translate(0, 0.5, 0);
    const bar = new T.Mesh(geo, barMat);
    bar.add(new T.LineSegments(new T.EdgesGeometry(geo), barEdge));
    bar.position.set(-1.5 + i * 0.5, levels[2], 0.4);
    group.add(bar);
    bars.push(bar);
  }

  // Data rises from scattered points on the bottom layer to neat rows above.
  const n = 90;
  const dots = points(tex, n, 0.12, MINT, 0.9);
  const from = Array.from({ length: n }, () => [(rand() - 0.5) * (W - 0.4), (rand() - 0.5) * (D - 0.4)]);
  const to = Array.from({ length: n }, (_, i) => [-1.5 + (i % 7) * 0.5, 0.4 - Math.floor((i % 21) / 7) * 0.45 - 0.45]);
  const ph = Array.from({ length: n }, () => rand());
  group.add(dots, dust(tex, rand));
  const pos = dots.geometry.getAttribute("position") as T.BufferAttribute;
  const ease = (x: number) => x * x * (3 - 2 * x);
  group.rotation.y = -0.45;

  return {
    group,
    camera: [0, 3.3, 7.6],
    look: [0, 0.35, 0],
    update(t, dt) {
      for (let i = 0; i < n; i++) {
        ph[i] = (ph[i] + dt * 0.12) % 1;
        const p = ph[i];
        const k = ease(Math.min(1, p * 1.15));
        pos.setXYZ(i, from[i][0] + (to[i][0] - from[i][0]) * k, levels[0] + (levels[2] - levels[0]) * p * 0.98, from[i][1] + (to[i][1] - from[i][1]) * k);
      }
      pos.needsUpdate = true;
      bars.forEach((b, i) => (b.scale.y = 0.3 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.6 + i * 0.9)) + i * 0.05));
      group.rotation.y = -0.45 + Math.sin(t * 0.1) * 0.25;
    },
  };
}

const BUILD = { flow, network, layers };

// A small seeded random, so a page draws the same scene on every visit.
function seeded(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

export function mount(el: HTMLElement) {
  const variant = (el.dataset.scene as Variant) || "network";
  if (!BUILD[variant]) return;
  const canvas = el.querySelector("canvas")!;
  // Phones draw a big, mostly masked area: lower resolution, no antialiasing.
  const small = window.matchMedia("(max-width: 920px)").matches;
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: !small, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1 : 2));
  renderer.setClearColor(0x000000, 0);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(38, 1, 0.1, 100);
  const tex = glowTexture();
  const built = BUILD[variant](tex, seeded(variant.length * 7919));
  scene.add(built.group);
  camera.position.set(...built.camera);
  camera.lookAt(...(built.look ?? [0, 0, 0]));
  const base = camera.position.clone();
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const draw = () => renderer.render(scene, camera);

  let w = 0;
  let h = 0;
  const resize = () => {
    const { width, height } = el.getBoundingClientRect();
    if (!width || !height || (width === w && height === h)) return;
    w = width;
    h = height;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Narrow screens: step back so the whole motif stays in frame.
    camera.position.copy(base).multiplyScalar(camera.aspect < 1 ? 1 + Math.min(1.2, (1 - camera.aspect) * 1.4) : 1);
    camera.lookAt(...(built.look ?? [0, 0, 0]));
    camera.updateProjectionMatrix();
    // Resizing clears the canvas; the still frame has to be drawn again.
    if (still) draw();
  };

  let pointerX = 0;
  let pointerY = 0;
  if (!still) {
    window.addEventListener("pointermove", (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
  }

  let last = performance.now();
  let time = 0;
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    built.update(time, dt);
    scene.rotation.y += (pointerX * 0.12 - scene.rotation.y) * 0.04;
    scene.rotation.x += (pointerY * 0.06 - scene.rotation.x) * 0.04;
    draw();
  };

  if (still) {
    // One settled frame: advance the motion a little so it isn't caught mid-start.
    for (let i = 0; i < 40; i++) built.update(i * 0.05, 0.05);
  }
  resize();
  new ResizeObserver(resize).observe(el);
  canvas.addEventListener("webglcontextrestored", () => still && draw());

  if (!still) {
    // The loop runs only while the scene is on screen and the tab is in front.
    let onScreen = false;
    const sync = () => {
      const run = onScreen && !document.hidden;
      last = performance.now();
      renderer.setAnimationLoop(run ? frame : null);
    };
    new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    }).observe(el);
    document.addEventListener("visibilitychange", sync);
  }
  el.classList.add("is-ready");
}
