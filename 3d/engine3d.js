// Автор: Игорь (Claude). Прототип: каркасный 4-цилиндровый двигатель, разнесённый вид (exploded view).
// Подключается на главной только с ?anim=engine. Модель целиком процедурная, без внешних файлов.
import * as THREE from 'three';

const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// ---------- размеры (условные единицы, ось коленвала = X, y вверх) ----------
const CYL = [-1.5, -0.5, 0.5, 1.5];     // оси цилиндров
const PHASE = [0, Math.PI, Math.PI, 0]; // колена 1-4 и 2-3
const CR = 0.36;                        // радиус кривошипа
const ROD = 1.15;                       // длина шатуна
const DECK = 2.0, HEAD_TOP = 2.62, CAM_Y = 2.78, CAM_Z = 0.32;

// ---------- генераторы линий ----------
function ring(o, c, axis, r, n = 40) {
  const p = (a) => {
    const u = r * Math.cos(a), v = r * Math.sin(a);
    return axis === 'x' ? [c[0], c[1] + u, c[2] + v] : axis === 'y' ? [c[0] + u, c[1], c[2] + v] : [c[0] + u, c[1] + v, c[2]];
  };
  for (let i = 0; i < n; i++) o.push(...p((i / n) * TAU), ...p(((i + 1) / n) * TAU));
}
function cyl(o, c, axis, r, len, { n = 40, long = 8, rings = [] } = {}) {
  const k = axis === 'x' ? 0 : axis === 'y' ? 1 : 2;
  const at = (d) => { const q = c.slice(); q[k] += d; return q; };
  ring(o, at(-len / 2), axis, r, n);
  ring(o, at(len / 2), axis, r, n);
  for (const d of rings) ring(o, at(d), axis, r, n);
  for (let i = 0; i < long; i++) {
    const a = (i / long) * TAU + 0.3, u = r * Math.cos(a), v = r * Math.sin(a);
    const off = axis === 'x' ? [0, u, v] : axis === 'y' ? [u, 0, v] : [u, v, 0];
    const p0 = at(-len / 2), p1 = at(len / 2);
    o.push(p0[0] + off[0], p0[1] + off[1], p0[2] + off[2], p1[0] + off[0], p1[1] + off[1], p1[2] + off[2]);
  }
}
function box(o, a, b) {
  const [x0, y0, z0] = a, [x1, y1, z1] = b;
  const P = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
  for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) o.push(...P[i], ...P[j]);
}
function edges(o, geo, thr = 24) {
  const e = new THREE.EdgesGeometry(geo, thr), a = e.attributes.position.array;
  for (let i = 0; i < a.length; i++) o.push(a[i]);
  e.dispose(); geo.dispose();
}
// Плоский профиль в плоскости (z, y), вытянутый вдоль X от x0 на len.
function extrudeX(o, shape, x0, len, seg = 24, thr = 24) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: len, bevelEnabled: false, curveSegments: seg });
  g.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, x0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1));
  edges(o, g, thr);
}
const poly = (pts) => { const s = new THREE.Shape(); pts.forEach(([u, v], i) => (i ? s.lineTo(u, v) : s.moveTo(u, v))); s.closePath(); return s; };
const hole = (s, u, v, r) => { const h = new THREE.Path(); h.absarc(u, v, r, 0, TAU, true); s.holes.push(h); return s; };
function gearShape(r, teeth, depth, holeR) {
  const pts = [];
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * TAU, s = TAU / teeth;
    pts.push([Math.cos(a) * (r - depth), Math.sin(a) * (r - depth)]);
    pts.push([Math.cos(a + s * 0.18) * r, Math.sin(a + s * 0.18) * r]);
    pts.push([Math.cos(a + s * 0.5) * r, Math.sin(a + s * 0.5) * r]);
    pts.push([Math.cos(a + s * 0.68) * (r - depth), Math.sin(a + s * 0.68) * (r - depth)]);
  }
  const sh = poly(pts);
  if (holeR) hole(sh, 0, 0, holeR);
  return sh;
}
function tube(o, curve, r, { rings = 6, long = 6, n = 28, steps = 28 } = {}) {
  const fr = curve.computeFrenetFrames(steps, false);
  const at = (i, a) => {
    const p = curve.getPointAt(i / steps), N = fr.normals[i], B = fr.binormals[i];
    return p.addScaledVector(N, Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r);
  };
  for (let k = 0; k < long; k++) {
    const a = (k / long) * TAU;
    for (let i = 0; i < steps; i++) o.push(...at(i, a).toArray(), ...at(i + 1, a).toArray());
  }
  for (let j = 0; j <= rings; j++) {
    const i = Math.round((j / rings) * steps);
    for (let m = 0; m < n; m++) o.push(...at(i, (m / n) * TAU).toArray(), ...at(i, ((m + 1) / n) * TAU).toArray());
  }
}
function hull(pts) {
  pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of pts) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of pts.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

// ---------- детали ----------
function build() {
  const P = []; // {name, lines, pos, off, delay, accent, spin}
  const add = (name, lines, opt = {}) => { const p = { name, lines, pos: [0, 0, 0], off: [0, 0, 0], delay: 0, accent: false, ...opt }; P.push(p); return p; };

  // блок цилиндров
  {
    const o = [];
    extrudeX(o, poly([[-0.95, -0.62], [0.95, -0.62], [0.95, 0.3], [0.62, 0.62], [0.62, DECK], [-0.62, DECK], [-0.62, 0.62], [-0.95, 0.3]]), -2.15, 4.3);
    for (const x of CYL) { ring(o, [x, DECK, 0], 'y', 0.42); ring(o, [x, DECK - 0.04, 0], 'y', 0.39); }
    for (const x of [-2, -1, 0, 1, 2]) for (const z of [-0.5, 0.5]) ring(o, [x, DECK, z], 'y', 0.05, 12);
    for (const x of [-1, 0, 1]) for (const z of [-0.62, 0.62]) o.push(x, 0.62, z, x, DECK, z);
    for (const z of [-0.62, 0.62]) o.push(-2.15, 1.3, z, 2.15, 1.3, z);
    for (const x of [-2.15, 2.15]) ring(o, [x, 0, 0], 'x', 0.3);
    ring(o, [1.2, 0.9, 0.95], 'z', 0.18, 24); // масляный фильтр (посадка)
    add('block', o, { delay: 0.3 });
  }
  // масляный фильтр
  { const o = []; cyl(o, [1.2, 0.9, 1.15], 'z', 0.17, 0.38, { long: 10, rings: [0.12] }); add('filter', o, { off: [0, -0.3, 1.0], delay: 0.08 }); }
  // поддон
  {
    const o = [];
    extrudeX(o, poly([[-0.95, -0.62], [0.95, -0.62], [0.85, -1.0], [-0.85, -1.0]]), -2.15, 4.3);
    box(o, [-2.22, -0.66, -1.02], [2.22, -0.62, 1.02]);
    box(o, [0.3, -1.0, -0.7], [2.0, -1.38, 0.7]);
    ring(o, [1.2, -1.38, 0.3], 'y', 0.07, 16);
    add('pan', o, { off: [0, -1.05, 0], delay: 0.1 });
  }
  // головка блока
  {
    const o = [];
    extrudeX(o, poly([[-0.66, DECK], [0.66, DECK], [0.66, 2.45], [0.58, HEAD_TOP], [-0.58, HEAD_TOP], [-0.66, 2.45]]), -2.15, 4.3);
    for (const x of CYL) {
      ring(o, [x, HEAD_TOP, 0], 'y', 0.1, 20);
      for (const z of [-0.66, 0.66]) ring(o, [x, 2.28, z], 'z', 0.13, 24);
    }
    for (const x of [-2, -1, 0, 1, 2]) for (const z of [-CAM_Z, CAM_Z]) ring(o, [x, CAM_Y, z], 'x', 0.11, 16);
    for (const z of [-0.66, 0.66]) o.push(-2.15, 2.1, z, 2.15, 2.1, z);
    add('head', o, { off: [0, 1.5, 0], delay: 0.2 });
  }
  // распредвалы (вращаются с половинной скоростью)
  for (const [i, z] of [[0, -CAM_Z], [1, CAM_Z]]) {
    const o = [];
    cyl(o, [0.0, 0, 0], 'x', 0.065, 4.6, { long: 4, n: 16 });
    for (const x of [-2, -1, 0, 1, 2]) cyl(o, [x, 0, 0], 'x', 0.1, 0.12, { long: 0, n: 20 });
    CYL.forEach((x, c) => {
      for (const dx of [-0.18, 0.18]) {
        const ph = [0, 2, 3, 1][c] * (Math.PI / 2) + i * 0.9 + (dx > 0 ? 0.25 : 0), pts = [];
        for (let k = 0; k < 32; k++) {
          const a = (k / 32) * TAU, rr = 0.12 + 0.085 * Math.pow(Math.max(0, Math.cos(a)), 3);
          pts.push([Math.cos(a + ph) * rr, Math.sin(a + ph) * rr]);
        }
        extrudeX(o, poly(pts), x + dx - 0.05, 0.1, 12, 30);
      }
    });
    add('cam' + i, o, { pos: [0, CAM_Y, z], off: [0, 2.1, z * 0.9], delay: 0.18, accent: true, spin: 0.5 });
  }
  // клапанная крышка
  {
    const o = [], s = new THREE.Shape();
    s.moveTo(-0.6, HEAD_TOP); s.lineTo(0.6, HEAD_TOP); s.lineTo(0.6, 2.86);
    s.quadraticCurveTo(0.58, 3.06, 0.36, 3.08); s.lineTo(-0.36, 3.08); s.quadraticCurveTo(-0.58, 3.06, -0.6, 2.86); s.closePath();
    extrudeX(o, s, -2.2, 4.4, 10, 20);
    for (const z of [-0.36, 0.36]) o.push(-2.2, 3.08, z, 2.2, 3.08, z);
    for (const x of CYL) cyl(o, [x, 3.12, 0], 'y', 0.13, 0.08, { long: 4, n: 24 }); // катушки зажигания
    cyl(o, [1.95, 3.14, 0.3], 'y', 0.12, 0.1, { long: 6, n: 20 }); // крышка маслозаливной горловины
    for (const x of [-1, 0, 1]) o.push(x, 3.08, -0.36, x, 3.08, 0.36);
    add('cover', o, { off: [0, 2.75, 0], delay: 0.0 });
  }
  // поршни
  CYL.forEach((x, c) => {
    const o = [];
    cyl(o, [0, 0.06, 0], 'y', 0.38, 0.48, { long: 8, rings: [0.18, 0.13, 0.08] });
    ring(o, [0, 0.3, 0], 'y', 0.24, 32);
    cyl(o, [0, 0, 0], 'x', 0.075, 0.56, { long: 4, n: 18 });
    add('piston' + c, o, { pos: [x, 0, 0], off: [0, 0.85, 0], delay: 0.22, accent: true, piston: c });
  });
  // шатуны
  CYL.forEach((x, c) => {
    const o = [], L = ROD, s = new THREE.Shape();
    s.absarc(0, 0, 0.13, 0, Math.PI, false); s.lineTo(-0.1, -L * 0.45); s.lineTo(-0.25, -L + 0.02);
    s.absarc(0, -L, 0.25, Math.PI, TAU, false); s.lineTo(0.1, -L * 0.45); s.closePath();
    hole(s, 0, 0, 0.075); hole(s, 0, -L, 0.165);
    extrudeX(o, s, -0.07, 0.14, 16, 30);
    o.push(-0.07, -L + 0.06, -0.25, -0.07, -L + 0.06, 0.25, 0.07, -L + 0.06, -0.25, 0.07, -L + 0.06, 0.25);
    add('rod' + c, o, { pos: [x, 0, 0], off: [0, 0.2, 0], delay: 0.24, accent: true, rod: c });
  });
  // коленвал с противовесами
  {
    const o = [];
    for (const x of [-2, -1, 0, 1, 2]) cyl(o, [x, 0, 0], 'x', 0.17, 0.24, { long: 6, n: 24 });
    CYL.forEach((x, c) => {
      const ph = PHASE[c], rot = (u, v) => [u * Math.cos(ph) - v * Math.sin(ph), u * Math.sin(ph) + v * Math.cos(ph)];
      // шейка колена на (y=CR) при фазе 0; в профиле (u=z, v=y)
      const [pz, py] = rot(0, CR);
      cyl(o, [x, py, pz], 'x', 0.16, 0.24, { long: 6, n: 24 });
      const s = new THREE.Shape(), pts = [];
      for (let k = 0; k <= 12; k++) { const a = (k / 12) * Math.PI; pts.push([Math.cos(a) * 0.22, CR + Math.sin(a) * 0.22]); }
      pts.push([-0.27, 0.05]);
      for (let k = 0; k <= 16; k++) { const a = TAU * (215 + (110 * k) / 16) / 360; pts.push([Math.cos(a) * 0.58, Math.sin(a) * 0.58]); }
      pts.push([0.27, 0.05]);
      const sh = poly(pts.map(([u, v]) => rot(u, v)));
      for (const dx of [-0.19, 0.19]) extrudeX(o, sh, x + dx - 0.06, 0.12, 12, 30);
    });
    cyl(o, [-2.35, 0, 0], 'x', 0.12, 0.5, { long: 4, n: 20 }); // носок
    cyl(o, [2.2, 0, 0], 'x', 0.3, 0.1, { long: 0, n: 28 });   // фланец маховика
    add('crank', o, { off: [0, -0.5, 0], delay: 0.26, accent: true, spin: 1 });
  }
  // маховик
  {
    const o = [], s = gearShape(1.0, 64, 0.05, 0.2);
    for (let k = 0; k < 6; k++) hole(s, Math.cos((k / 6) * TAU) * 0.32, Math.sin((k / 6) * TAU) * 0.32, 0.045);
    for (let k = 0; k < 4; k++) hole(s, Math.cos((k / 4) * TAU + 0.4) * 0.62, Math.sin((k / 4) * TAU + 0.4) * 0.62, 0.11);
    extrudeX(o, s, -0.06, 0.12, 24, 30);
    ring(o, [0.07, 0, 0], 'x', 0.8, 64);
    add('flywheel', o, { pos: [2.36, 0, 0], off: [1.15, 0, 0], delay: 0.12, spin: 1 });
  }
  // привод ГРМ: звёздочки, ролики, ремень
  const BX = -2.42;
  const gear = (name, y, z, r, teeth, spin, off, delay) => {
    const o = [];
    extrudeX(o, gearShape(r, teeth, 0.035, r * 0.25), -0.05, 0.1, 16, 30);
    ring(o, [0, 0, 0], 'x', r * 0.6, 32);
    add(name, o, { pos: [BX, y, z], off, delay, spin, accent: true });
  };
  gear('sprk', 0, 0, 0.22, 20, 1, [-0.85, -0.2, 0], 0.06);
  gear('camsprk0', CAM_Y, -CAM_Z, 0.3, 40, 0.5, [-0.85, 0.55, -0.15], 0.04);
  gear('camsprk1', CAM_Y, CAM_Z, 0.3, 40, 0.5, [-0.85, 0.55, 0.15], 0.04);
  const idl = [[1.35, -0.5, 0.13], [1.0, 0.52, 0.12]];
  for (const [i, [y, z, r]] of idl.entries()) {
    const o = []; cyl(o, [0, 0, 0], 'x', r, 0.12, { long: 0, n: 28 }); ring(o, [0, 0, 0], 'x', r * 0.4, 16);
    add('idler' + i, o, { pos: [BX, y, z], off: [-0.85, 0.15, 0], delay: 0.05, spin: -2 });
  }
  {
    const pts = [];
    const circ = (y, z, r) => { for (let k = 0; k < 48; k++) { const a = (k / 48) * TAU; pts.push([z + Math.cos(a) * r, y + Math.sin(a) * r]); } };
    circ(0, 0, 0.25); circ(CAM_Y, -CAM_Z, 0.33); circ(CAM_Y, CAM_Z, 0.33);
    for (const [y, z, r] of idl) circ(y, z, r + 0.03);
    const h = hull(pts), o = [];
    for (const dx of [-0.06, 0.06]) for (let i = 0; i < h.length; i++) { const a = h[i], b = h[(i + 1) % h.length]; o.push(dx, a[1], a[0], dx, b[1], b[0]); }
    add('belt', o, { pos: [BX, 0, 0], off: [-0.85, 0.05, 0], delay: 0.05 });
  }
  // шкив коленвала
  {
    const o = [];
    cyl(o, [0, 0, 0], 'x', 0.46, 0.22, { long: 0, n: 48, rings: [-0.05, 0, 0.05] });
    ring(o, [-0.11, 0, 0], 'x', 0.16, 24);
    for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; o.push(-0.11, Math.cos(a) * 0.16, Math.sin(a) * 0.16, -0.11, Math.cos(a) * 0.42, Math.sin(a) * 0.42); }
    add('pulley', o, { pos: [-2.72, 0, 0], off: [-1.45, -0.1, 0], delay: 0.0, spin: 1 });
  }
  // впускной коллектор (+z)
  {
    const o = [];
    cyl(o, [-0.05, 1.32, 1.58], 'x', 0.3, 3.7, { long: 8, n: 40 });
    cyl(o, [-2.05, 1.32, 1.58], 'x', 0.22, 0.3, { long: 6, n: 32 }); // дроссель
    for (const x of CYL) tube(o, new THREE.CubicBezierCurve3(new THREE.Vector3(x, 2.28, 0.7), new THREE.Vector3(x, 2.36, 1.3), new THREE.Vector3(x, 2.05, 1.72), new THREE.Vector3(x, 1.6, 1.62)), 0.12, { rings: 4, long: 6 });
    box(o, [-2.0, 2.08, 0.68], [2.0, 2.48, 0.74]);
    add('intake', o, { off: [0, 0.25, 1.35], delay: 0.06 });
  }
  // выпускной коллектор (−z)
  {
    const o = [];
    for (const x of CYL) tube(o, new THREE.CubicBezierCurve3(new THREE.Vector3(x, 2.28, -0.7), new THREE.Vector3(x, 2.28, -1.2), new THREE.Vector3(0.3 + x * 0.3, 1.75, -1.38), new THREE.Vector3(0.3 + x * 0.1, 1.15, -1.38)), 0.11, { rings: 4, long: 6 });
    cyl(o, [0.3, 0.75, -1.38], 'y', 0.18, 0.8, { long: 8, n: 32, rings: [0.25] });
    box(o, [-2.0, 2.08, -0.74], [2.0, 2.48, -0.68]);
    add('exhaust', o, { off: [0, 0.2, -1.35], delay: 0.06 });
  }
  return P;
}

// ---------- сцена ----------
const VS = 'uniform float uNear; uniform float uFar; varying float vF; void main(){ vec4 m = modelViewMatrix * vec4(position, 1.); vF = smoothstep(uNear, uFar, -m.z); gl_Position = projectionMatrix * m; }';
const FS = 'uniform vec3 uColor; uniform float uOpacity; uniform float uFade; varying float vF; void main(){ gl_FragColor = vec4(uColor, uOpacity * (1. - vF * uFade));\n#include <colorspace_fragment>\n}';
const mat = () => new THREE.ShaderMaterial({
  vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, depthTest: false,
  uniforms: { uColor: { value: new THREE.Color() }, uOpacity: { value: 1 }, uFade: { value: 0.7 }, uNear: { value: 10 }, uFar: { value: 30 } },
});
const isDark = () => {
  const t = document.documentElement.dataset.theme;
  if (t) return t === 'dark';
  if (document.body.classList.contains('dark')) return true;
  return matchMedia('(prefers-color-scheme: dark)').matches;
};

export default async function engine(canvas, { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, poster = false, maxDpr = 2 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: reduce || poster, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, maxDpr)); // телефон: maxDpr 1.5
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  const root = new THREE.Group(); scene.add(root);
  const mBase = mat(), mAcc = mat();

  const parts = build().map((p) => {
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p.lines, 3));
    const obj = new THREE.LineSegments(g, p.accent ? mAcc : mBase);
    root.add(obj);
    return { ...p, obj, base: new THREE.Vector3(...p.pos), offV: new THREE.Vector3(...p.off) };
  });

  // кадр под оба состояния: радиус в плоскости XZ (модель вращается вокруг Y) и высота
  const fit = (e) => {
    let R = 0, y0 = 1e9, y1 = -1e9;
    for (const p of parts) {
      const a = p.lines, ox = p.pos[0] + p.off[0] * e, oy = p.pos[1] + p.off[1] * e, oz = p.pos[2] + p.off[2] * e;
      const kin = p.piston !== undefined || p.rod !== undefined;
      for (let i = 0; i < a.length; i += 3) {
        const x = a[i], y = a[i + 1], z = a[i + 2];
        if (p.spin) { // деталь вращается вокруг своей оси X
          const r = Math.hypot(y, z);
          R = Math.max(R, Math.hypot(x + ox, oz + r)); y0 = Math.min(y0, oy - r); y1 = Math.max(y1, oy + r);
        } else {
          R = Math.max(R, Math.hypot(x + ox, z + oz + (kin ? Math.sign(z) * 0.1 : 0)));
          y0 = Math.min(y0, y + oy + (kin ? ROD - CR : 0)); y1 = Math.max(y1, y + oy + (kin ? ROD + CR : 0));
        }
      }
    }
    return { R, cy: (y0 + y1) / 2, h: (y1 - y0) / 2 };
  };
  const F0 = fit(0), F1 = fit(1), ELEV = THREE.MathUtils.degToRad(20);
  const dist = (F, aspect) => {
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const hh = F.h * Math.cos(ELEV) + F.R * Math.sin(ELEV), hw = F.R;
    return Math.max(hh / t, hw / (t * aspect)) * 1.0 + F.R * 0.12;
  };

  let W = 0, H = 0;
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || (w === W && h === H)) return;
    W = w; H = h; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const theme = () => {
    const d = isDark();
    mBase.uniforms.uColor.value.set(d ? 0x5b8cff : 0x4a72e6);
    mAcc.uniforms.uColor.value.set(d ? 0xa9c1ff : 0x1f4fd8);
    mBase.uniforms.uOpacity.value = d ? 0.85 : 0.75;
    mAcc.uniforms.uOpacity.value = d ? 0.8 : 0.95;
    for (const m of [mBase, mAcc]) { m.blending = d ? THREE.AdditiveBlending : THREE.NormalBlending; m.needsUpdate = true; }
    canvas.classList.toggle('dk', d);
  };

  // цикл: 11 с. 0–1.5 собран, 1.5–4.5 разнос, 4.5–7 разнесён, 7–10 сборка, 10–11 собран
  const CYCLE = 11, SPREAD = 0.3;
  const phaseAt = (t) => {
    const p = ((t % CYCLE) + CYCLE) % CYCLE;
    if (p < 1.5) return [0, 0];
    if (p < 4.5) return [(p - 1.5) / 3, 1];
    if (p < 7) return [1, 0];
    if (p < 10) return [(p - 7) / 3, -1];
    return [0, 0];
  };
  const v = new THREE.Vector3();
  const pose = (t, fixedE) => {
    const [u, dir] = fixedE !== undefined ? [fixedE, 0] : phaseAt(t);
    const th = t * TAU * 0.35; // обороты коленвала
    for (const p of parts) {
      // разнос снаружи внутрь, сборка — в обратном порядке
      const d = dir < 0 ? SPREAD - p.delay : p.delay;
      const e = ease(clamp((u - d) / (1 - SPREAD)));
      const k = dir === 0 ? u : dir > 0 ? e : 1 - e;
      p.obj.position.copy(p.base).addScaledVector(p.offV, k);
      if (p.spin) p.obj.rotation.x = th * p.spin;
      if (p.piston !== undefined || p.rod !== undefined) {
        const a = th + PHASE[p.piston ?? p.rod], s = CR * Math.sin(a);
        const yp = CR * Math.cos(a) + Math.sqrt(ROD * ROD - s * s);
        if (p.piston !== undefined) p.obj.position.y += yp;
        else { p.obj.position.y += yp; p.obj.rotation.x = Math.asin(s / ROD); }
      }
    }
    const ge = dir === 0 ? u : dir > 0 ? ease(u) : 1 - ease(u);
    root.rotation.y = -0.6 + t * 0.16;
    const D = THREE.MathUtils.lerp(dist(F0, camera.aspect), dist(F1, camera.aspect), ge);
    const cy = THREE.MathUtils.lerp(F0.cy, F1.cy, ge);
    camera.position.set(0, cy + Math.sin(ELEV) * D, Math.cos(ELEV) * D);
    camera.lookAt(0, cy, 0);
    for (const m of [mBase, mAcc]) { m.uniforms.uNear.value = D - F1.R * 0.6; m.uniforms.uFar.value = D + F1.R * 0.9; }
  };
  const draw = (t, e) => { size(); pose(t, e); renderer.render(scene, camera); };

  theme();
  const mo = new MutationObserver(() => { theme(); if (!running) draw(T, REST); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { theme(); if (!running) draw(T, REST); });

  let T = 2.2, REST = reduce ? 1 : undefined, running = false, visible = false, raf = 0, last = 0, frozen = false;
  const loop = (now) => {
    raf = 0;
    if (!running) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
    if (!frozen) T += dt;
    draw(T, REST);
    raf = requestAnimationFrame(loop);
  };
  const update = () => {
    const go = visible && !document.hidden && !reduce;
    if (go && !running) { running = true; last = 0; raf = requestAnimationFrame(loop); }
    if (!go && running) { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  };
  new IntersectionObserver((en) => { visible = en.some((x) => x.isIntersecting); update(); }).observe(canvas);
  // мало памяти / браузер отобрал видеокарту: не оставляем пустое место — показываем картинку, при возврате снова живой двигатель (Игорь 11.12)
  let lostImg = null;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault(); running = false; if (raf) cancelAnimationFrame(raf); raf = 0;
    if (!lostImg) { lostImg = new Image(); lostImg.src = '3d/engine-poster.webp'; lostImg.alt = ''; lostImg.className = canvas.className + ' ready'; lostImg.setAttribute('aria-hidden', 'true'); canvas.after(lostImg); canvas.style.display = 'none'; }
  });
  canvas.addEventListener('webglcontextrestored', () => {
    if (lostImg) { lostImg.remove(); lostImg = null; canvas.style.display = ''; }
    W = H = 0; draw(T, REST); update();
  });
  document.addEventListener('visibilitychange', update);
  new ResizeObserver(() => { if (!running) draw(T, REST); }).observe(canvas);

  draw(T, REST);
  canvas.classList.add('ready');
  // ручки для прототипа: снимок кадра в любой момент цикла
  canvas.engine = {
    at(t, e) { frozen = true; T = t; draw(T, e ?? REST); return canvas.toDataURL('image/png'); },
    play() { frozen = false; },
    dpr(n) { renderer.setPixelRatio(n); W = 0; draw(T, REST); },
    parts: parts.length,
  };
  return canvas.engine;
}
