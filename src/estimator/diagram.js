// Editable 3D job diagram (three.js). Shapes are drawn from the same objects the page edits; dragging a
// shape moves it on the ground. Sizes are changed in the shape list next to the diagram.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { STOREY_M } from './measure.js';

const STYLE = {
  paving: '#a8a29e', concrete: '#cbd5e1', deck: '#b07a4a', turf: '#4ade80', loft: '#fde68a',
  tile: '#e2e8f0', floor: '#d6b48a', plaster: '#f5efe6', brick: '#b45f3c', fence: '#8b5a2b', hedge: '#2f7d32', house: '#f1f5f9',
};
const SELECT = '#0f766e', GUTTER = '#0f766e', GLASS = '#1e3a5f', ROOF = '#64748b';

export function createDiagram(container, { onSelect, onChange, fmtLen }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  container.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-label', 'Job diagram. Drag a shape to move it; drag the background to turn the view.');

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#eef4f7');
  scene.add(new THREE.HemisphereLight('#ffffff', '#b8c4cf', 2.2));
  const sun = new THREE.DirectionalLight('#ffffff', 1.6);
  sun.position.set(8, 14, 10);
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: '#e3eaef' }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.01;
  scene.add(ground);
  const grid = new THREE.GridHelper(60, 60, '#b6c3cf', '#d3dce4');
  scene.add(grid);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
  const controls = new OrbitControls(camera, renderer.domElement);
  // A plain mouse wheel scrolls the page; Ctrl/Cmd + wheel (and a trackpad pinch, which sends ctrlKey) zooms.
  // Plain wheel events are stopped here, in the capture phase, before they reach OrbitControls on the canvas.
  // enableZoom is never touched, so pinch on touch screens and middle-button zoom keep working.
  const onWheel = (e) => { if (!e.ctrlKey && !e.metaKey) e.stopPropagation(); };
  container.addEventListener('wheel', onWheel, { capture: true, passive: true });
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI / 2 - 0.05;

  const world = new THREE.Group();
  scene.add(world);
  let shapes = [], style = 'house', selected = -1, helper = null;

  const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...extra });
  const box = (w, h, d, color, extra) => new THREE.Mesh(new THREE.BoxGeometry(Math.max(w, 0.01), Math.max(h, 0.01), Math.max(d, 0.01)), mat(color, extra));

  function label(text) {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    const font = '600 44px Inter, system-ui, sans-serif';
    ctx.font = font;
    const w = Math.ceil(ctx.measureText(text).width) + 40;
    c.width = w; c.height = 72;
    ctx.font = font;
    ctx.fillStyle = 'rgba(11,18,32,0.82)';
    ctx.beginPath(); ctx.roundRect(0, 0, w, 72, 18); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 20, 38);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
    s.scale.set(w / 110, 72 / 110, 1);
    s.renderOrder = 10;
    return s;
  }

  function windowsOn(g, count, w, h, z, startY, storeys) {
    const perRow = Math.max(1, Math.ceil(count / storeys));
    let placed = 0;
    for (let row = 0; row < storeys && placed < count; row++) {
      const inRow = Math.min(perRow, count - placed);
      for (let i = 0; i < inRow; i++) {
        const x = -w / 2 + (w * (i + 1)) / (inRow + 1);
        const win = box(0.9, 1.1, 0.06, GLASS);
        win.position.set(x, startY + row * STOREY_M + 1.3, z);
        g.add(win);
        placed++;
      }
    }
  }

  function buildShape(s) {
    const g = new THREE.Group();
    const color = STYLE[style] ?? '#cbd5e1';
    let top = 0.3, text = s.name;
    if (s.kind === 'area') {
      const m = box(s.w, 0.06, s.l, color); m.position.y = 0.03; g.add(m);
      text = `${s.name}: ${fmtLen(s.w)} × ${fmtLen(s.l)}`;
    } else if (s.kind === 'slab') {
      const d = Math.max(Number(s.d) || 0, 0.04);
      const m = box(s.w, d, s.l, color); m.position.y = d / 2; g.add(m);
      top = d + 0.2;
      text = `${s.name}: ${fmtLen(s.w)} × ${fmtLen(s.l)} × ${fmtLen(s.d)}`;
    } else if (s.kind === 'run') {
      const len = Math.max(Number(s.len) || 0, 0.1), h = Math.max(Number(s.h) || 0, 0.2);
      if (style === 'hedge') {
        const m = box(len, h, 0.8, color); m.position.y = h / 2; g.add(m);
      } else {
        const bays = Math.max(1, Math.ceil(len / 1.83 - 1e-9));
        const bay = len / bays;
        for (let i = 0; i <= bays; i++) { const p = box(0.1, h + 0.1, 0.1, '#5b3a1e'); p.position.set(-len / 2 + i * bay, (h + 0.1) / 2, 0); g.add(p); }
        for (let i = 0; i < bays; i++) { const p = box(bay - 0.1, h - 0.15, 0.04, color); p.position.set(-len / 2 + (i + 0.5) * bay, (h - 0.15) / 2 + 0.15, 0); g.add(p); }
      }
      top = h + 0.4;
      text = `${s.name}: ${fmtLen(s.len)}`;
    } else if (s.kind === 'wall') {
      const w = Math.max(Number(s.w) || 0, 0.1), h = Math.max(Number(s.h) || 0, 0.1);
      const m = box(w, h, 0.2, color); m.position.y = h / 2; g.add(m);
      const n = Math.max(0, Math.round(Number(s.openings) || 0));
      for (let i = 0; i < n; i++) { const o = box(0.9, Math.min(1.1, h * 0.6), 0.05, GLASS); o.position.set(-w / 2 + (w * (i + 1)) / (n + 1), h * 0.55, 0.12); g.add(o); }
      top = h + 0.4;
      text = `${s.name}: ${fmtLen(s.w)} × ${fmtLen(s.h)}`;
    } else if (s.kind === 'room') {
      const w = Math.max(Number(s.w) || 0, 0.2), l = Math.max(Number(s.l) || 0, 0.2), h = Math.max(Number(s.h) || 0, 0.2);
      const floor = box(w, 0.05, l, style === 'floor' ? STYLE.floor : '#e7e0d6'); floor.position.y = 0.025; g.add(floor);
      const wallMat = { transparent: true, opacity: 0.38, color: style === 'floor' ? '#f8fafc' : color };
      for (const [ww, dd, x, z] of [[w, 0.08, 0, -l / 2], [w, 0.08, 0, l / 2], [0.08, l, -w / 2, 0], [0.08, l, w / 2, 0]]) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(ww, h, dd), mat(wallMat.color, { transparent: true, opacity: wallMat.opacity }));
        m.position.set(x, h / 2, z); g.add(m);
      }
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, l)), new THREE.LineBasicMaterial({ color: '#64748b' }));
      edges.position.y = h / 2; g.add(edges);
      const doors = Math.max(0, Math.round(Number(s.doors) || 0));
      for (let i = 0; i < doors; i++) { const d = box(0.85, 2, 0.1, '#8b5a2b'); d.position.set(-w / 2 + (w * (i + 1)) / (doors + 1), 1, l / 2); g.add(d); }
      const wins = Math.max(0, Math.round(Number(s.windows) || 0));
      for (let i = 0; i < wins; i++) { const o = box(1.1, 1.1, 0.1, GLASS); o.position.set(-w / 2 + (w * (i + 1)) / (wins + 1), 1.4, -l / 2); g.add(o); }
      top = h + 0.5;
      text = `${s.name}: ${fmtLen(s.w)} × ${fmtLen(s.l)}`;
    } else if (s.kind === 'house') {
      const w = Math.max(Number(s.w) || 0, 1), l = Math.max(Number(s.l) || 0, 1);
      const storeys = Math.max(1, Math.round(Number(s.storeys) || 1));
      const h = storeys * STOREY_M, o = 0.3, rh = (l / 2) * 0.7;
      const body = box(w, h, l, STYLE.house); body.position.y = h / 2; g.add(body);
      let roof;
      if (s.roof === 'hip') {
        const geo = new THREE.ConeGeometry(1, rh, 4, 1);
        geo.rotateY(Math.PI / 4);
        roof = new THREE.Mesh(geo, mat(ROOF));
        roof.scale.set((w + 2 * o) / Math.SQRT2, 1, (l + 2 * o) / Math.SQRT2);
        roof.position.y = h + rh / 2;
      } else {
        const tri = new THREE.Shape([new THREE.Vector2(-l / 2 - o, 0), new THREE.Vector2(l / 2 + o, 0), new THREE.Vector2(0, rh)]);
        const geo = new THREE.ExtrudeGeometry(tri, { depth: w + 2 * o, bevelEnabled: false });
        geo.translate(0, 0, -(w + 2 * o) / 2);
        geo.rotateY(Math.PI / 2);
        roof = new THREE.Mesh(geo, mat(ROOF));
        roof.position.y = h;
      }
      g.add(roof);
      // Gutters along the eaves
      const runs = [[w + 2 * o, 0, l / 2 + o, 0], [w + 2 * o, 0, -l / 2 - o, 0]];
      if (s.roof === 'hip') runs.push([l + 2 * o, w / 2 + o, 0, Math.PI / 2], [l + 2 * o, -w / 2 - o, 0, Math.PI / 2]);
      for (const [len, x, z, r] of runs) { const gt = box(len, 0.12, 0.14, GUTTER); gt.position.set(x, h - 0.02, z); gt.rotation.y = r; g.add(gt); }
      const door = box(0.95, 2.05, 0.06, '#8b5a2b'); door.position.set(-w / 2 + 1, 1.03, l / 2 + 0.01); g.add(door);
      const wins = Math.max(0, Math.round(Number(s.windows) || 0));
      const front = Math.ceil(wins / 2);
      windowsOn(g, front, w, h, l / 2 + 0.02, 0, storeys);
      windowsOn(g, wins - front, w, h, -l / 2 - 0.02, 0, storeys);
      top = h + rh + 0.6;
      text = `${s.name}: ${fmtLen(s.w)} wide, ${storeys} ${storeys === 1 ? 'storey' : 'storeys'}`;
    }
    const tag = label(text);
    tag.position.y = top + 0.5;
    g.add(tag);
    g.position.set(Number(s.x) || 0, 0, Number(s.z) || 0);
    g.rotation.y = ((Number(s.rot) || 0) * Math.PI) / 180;
    return g;
  }

  function disposeTree(o) {
    o.traverse((c) => {
      c.geometry?.dispose();
      const m = c.material;
      if (m) for (const mm of Array.isArray(m) ? m : [m]) { mm.map?.dispose(); mm.dispose(); }
    });
  }

  function rebuild() {
    for (const c of [...world.children]) { world.remove(c); disposeTree(c); }
    if (helper) { scene.remove(helper); helper.dispose?.(); helper = null; }
    shapes.forEach((s, i) => {
      const g = buildShape(s);
      g.userData.index = i;
      g.traverse((c) => { c.userData.index = i; });
      world.add(g);
    });
    if (selected >= 0 && world.children[selected]) {
      helper = new THREE.BoxHelper(world.children[selected], SELECT);
      scene.add(helper);
    }
  }

  function fit(top = false) {
    const b = new THREE.Box3().setFromObject(world);
    if (b.isEmpty()) b.set(new THREE.Vector3(-3, 0, -3), new THREE.Vector3(3, 2, 3));
    const c = b.getCenter(new THREE.Vector3()), size = b.getSize(new THREE.Vector3());
    const d = Math.max(size.x, size.z, size.y * 1.4, 4) * 1.25;
    controls.target.copy(c);
    camera.position.copy(top ? c.clone().add(new THREE.Vector3(0, d * 1.6, 0.01)) : c.clone().add(new THREE.Vector3(d * 0.8, d * 0.7, d * 1.05)));
    camera.near = 0.1; camera.far = d * 20; camera.updateProjectionMatrix();
    controls.update();
  }

  // Picking and dragging
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  let drag = null;
  const toNdc = (e) => {
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
  };
  renderer.domElement.addEventListener('pointerdown', (e) => {
    toNdc(e);
    const hit = ray.intersectObjects(world.children, true).find((h) => h.object.userData.index !== undefined && !h.object.isSprite);
    if (!hit) return;
    const i = hit.object.userData.index;
    const at = ray.ray.intersectPlane(plane, new THREE.Vector3());
    if (!at) return;
    controls.enabled = false;
    drag = { i, dx: (Number(shapes[i].x) || 0) - at.x, dz: (Number(shapes[i].z) || 0) - at.z, moved: false, id: e.pointerId };
    renderer.domElement.setPointerCapture(e.pointerId);
    if (selected !== i) { selected = i; rebuild(); onSelect?.(i); }
  });
  renderer.domElement.addEventListener('pointermove', (e) => {
    if (!drag) return;
    toNdc(e);
    const at = ray.ray.intersectPlane(plane, new THREE.Vector3());
    if (!at) return;
    const s = shapes[drag.i];
    s.x = Math.round((at.x + drag.dx) * 10) / 10;
    s.z = Math.round((at.z + drag.dz) * 10) / 10;
    world.children[drag.i]?.position.set(s.x, 0, s.z);
    helper?.update();
    drag.moved = true;
  });
  const end = () => {
    if (!drag) return;
    const moved = drag.moved;
    try { renderer.domElement.releasePointerCapture(drag.id); } catch { /* already released */ }
    drag = null;
    controls.enabled = true;
    if (moved) onChange?.();
  };
  renderer.domElement.addEventListener('pointerup', end);
  renderer.domElement.addEventListener('pointercancel', end);

  const resize = () => {
    const w = container.clientWidth || 600, h = container.clientHeight || 360;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();
  renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });

  return {
    update(next, sel, st) { shapes = next; selected = sel; style = st ?? style; rebuild(); },
    select(i) { selected = i; rebuild(); },
    fit,
    /** JPEG of the current view, without the selection box: { jpeg (binary string), pxW, pxH }. */
    snapshot() {
      if (helper) helper.visible = false;
      renderer.render(scene, camera);
      const url = renderer.domElement.toDataURL('image/jpeg', 0.86);
      if (helper) helper.visible = true;
      return { jpeg: atob(url.split(',')[1]), pxW: renderer.domElement.width, pxH: renderer.domElement.height };
    },
    dispose() {
      renderer.setAnimationLoop(null);
      ro.disconnect();
      controls.dispose();
      container.removeEventListener("wheel", onWheel, { capture: true });
      for (const c of [...world.children]) disposeTree(c);
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
