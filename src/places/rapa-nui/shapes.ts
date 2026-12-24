/** Statues, topknots, palms and the tablet of Rapa Nui. Everything is worked out here; nothing is a scan. */
import * as THREE from 'three';
import { between, type Rng } from '../../core/rng';
import { clamp, lerp, smooth } from '../../core/vec';
import { merge, tint } from '../../engine/stones';

/** Lumpy noise in space, -1..1, for worn surfaces and broken cliffs. */
const cell = (i: number, j: number, k: number) => { let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(k, 2147483629); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1; };
export function lumps(x: number, y: number, z: number): number {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), s = (t: number) => t * t * (3 - 2 * t), a = s(x - i), b = s(y - j), c = s(z - k), row = (q: number, p: number) => lerp(cell(i, j + q, k + p), cell(i + 1, j + q, k + p), a);
  return lerp(lerp(row(0, 0), row(1, 0), b), lerp(row(0, 1), row(1, 1), b), c);
}
const gauss = (v: number, s: number) => Math.exp(-(v / s) * (v / s));
/** Height, half width, front, back: all as shares of the statue's height. */
const FORM: [number, number, number, number][] = [
  [0, 0.186, 0.088, 0.098], [0.05, 0.19, 0.1, 0.1], [0.14, 0.184, 0.113, 0.098], [0.27, 0.178, 0.106, 0.092], [0.4, 0.187, 0.097, 0.087], [0.47, 0.19, 0.09, 0.084], [0.52, 0.18, 0.08, 0.08], [0.55, 0.15, 0.068, 0.075], [0.572, 0.112, 0.056, 0.07],
  [0.59, 0.1, 0.053, 0.067], [0.603, 0.103, 0.066, 0.066], [0.614, 0.111, 0.104, 0.066], [0.632, 0.117, 0.121, 0.066], [0.67, 0.12, 0.116, 0.066], [0.72, 0.119, 0.106, 0.066], [0.8, 0.117, 0.1, 0.065], [0.852, 0.12, 0.104, 0.065], [0.876, 0.123, 0.118, 0.064], [0.9, 0.12, 0.112, 0.062], [0.95, 0.112, 0.1, 0.058], [0.985, 0.104, 0.088, 0.054], [1, 0.094, 0.076, 0.048],
];
function form(y: number): [number, number, number] {
  let i = 1; while (i < FORM.length - 1 && FORM[i]![0] < y) i++;
  const a = FORM[i - 1]!, b = FORM[i]!, t = smooth(0, 1, (y - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t)];
}
export interface MoaiLook { height: number; /** Width and depth beside the usual, 1 is plain. */ wide?: number; deep?: number; /** Length of the nose and heaviness of the brow, 1 is plain. */ nose?: number; brow?: number; ears?: number; /** 0 fresh from the quarry, 1 badly worn. */ worn?: number; /** Hollows for eyes: cut only once a statue stood on its platform. */ sockets?: boolean; /** Forward lean, degrees. */ lean?: number; /** Detail: 1 is full. */ fine?: number; shade?: number }
/** Bumps on the front of the face and body: how far out, and how dark the hollow. */
function carve(x: number, y: number, o: Required<MoaiLook>): [number, number] {
  const u = Math.abs(x); let out = 0, dark = 0;
  if (y > 0.6) {
    out += gauss(y - 0.874, 0.013) * smooth(0.122, 0.1, u) * 0.013 * o.brow;
    const under = smooth(0.864, 0.856, y) * smooth(0.77, 0.845, y) * smooth(0.012, 0.03, u) * smooth(0.112, 0.092, u); out -= under * 0.021; dark += under * 0.42;
    if (o.sockets) { const e = Math.hypot((u - 0.056) / 0.036, (y - 0.834) / 0.0175), s = smooth(1.12, 0.72, e); out -= s * 0.02; dark += s * 0.4; }
    const t = (0.864 - y) / 0.15, w = 0.0125 + 0.024 * clamp(t, 0, 1) ** 1.7;
    const ridge = smooth(0.709 - 0.006, 0.716, y) * smooth(0.885, 0.86, y); out += ridge * smooth(w * 1.3, w * 0.62, u) * (0.024 + 0.036 * clamp(t, 0, 1)) * o.nose;
    out += Math.exp(-(((u - 0.026) / 0.012) ** 2) - ((y - 0.722) / 0.011) ** 2) * 0.008; dark += gauss(y - 0.703, 0.006) * smooth(0.05, 0.02, u) * 0.4;
    const mouth = smooth(0.066, 0.05, u); out += (gauss(y - 0.686, 0.0065) * 0.012 + gauss(y - 0.664, 0.007) * 0.012) * mouth; const line = gauss(y - 0.675, 0.004) * mouth; out -= line * 0.007; dark += line * 0.5;
    out -= gauss(y - 0.77, 0.04) * gauss(u - 0.062, 0.02) * 0.006;
  } else {
    dark += smooth(0.612, 0.6, y) * smooth(0.55, 0.59, y) * 0.55;
    out += Math.exp(-(((u - 0.088) / 0.013) ** 2) - ((y - 0.42) / 0.012) ** 2) * 0.008; out += gauss(Math.hypot(u, y - 0.175) - 0.012, 0.005) * 0.005;
    // Arms: straight down the sides, then long hands meeting low on the belly.
    const arm = smooth(0.128, 0.138, u) * smooth(0.5, 0.44, y) * smooth(0.06, 0.1, y), groove = gauss(u - 0.13, 0.006) * smooth(0.47, 0.42, y) * smooth(0.15, 0.2, y); out += arm * 0.007 - groove * 0.009; dark += groove * 0.4;
    const along = clamp((0.165 - u) / 0.135, 0, 1), mid = lerp(0.135, 0.07, along), v = (y - mid) / 0.034, hand = smooth(1, 0.8, Math.abs(v)) * smooth(0.02, 0.032, u) * smooth(0.18, 0.165, u); out += hand * 0.012;
    if (along > 0.42) { const f = Math.abs(((v * 2 + 8) % 1) - 0.5), cut = smooth(0.34, 0.48, f) * hand; out -= cut * 0.007; dark += cut * 0.35; }
    out += gauss(y - 0.525 + u * 0.35, 0.006) * smooth(0.12, 0.08, u) * smooth(0.012, 0.03, u) * 0.005;
  }
  const keep = 1 - o.worn * 0.55, bold = y > 0.6 ? 1 : 1.9; return [out * keep * bold, dark * keep * (y > 0.6 ? 1 : 1.5)];
}
const plain = (l: MoaiLook): Required<MoaiLook> => ({ wide: 1, deep: 1, nose: 1, brow: 1, ears: 1, worn: 0.4, sockets: false, lean: 0, fine: 1, shade: 1, ...l });
/** A statue facing +z, foot at y = 0. The head is about two fifths of it, and it stops at the hips. */
export function moai(look: MoaiLook, r: Rng): THREE.BufferGeometry {
  const o = plain(look), H = o.height, cols = Math.round(76 * Math.sqrt(o.fine)), ys: number[] = [], seed = r() * 90, tan = Math.tan((o.lean * Math.PI) / 180);
  for (const [a, b, n] of [[0, 0.2, 16], [0.2, 0.55, 15], [0.55, 0.61, 9], [0.61, 0.73, 26], [0.73, 0.8, 7], [0.8, 0.9, 22], [0.9, 1, 9]] as const) { const m = Math.max(3, Math.round(n * Math.sqrt(o.fine))); for (let i = 0; i < m; i++) ys.push(a + ((b - a) * i) / m); } ys.push(1);
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  const rows = ys.length, add = (x: number, y: number, z: number, c: number) => { pos.push(x * H, y * H, (z + y * tan) * H); col.push(c, c * 0.995, c * 0.97); };
  for (const y of ys) {
    const [w0, f0, b0] = form(y), w = w0 * o.wide, f = f0 * o.deep, b = b0 * o.deep, n = y > 0.6 ? 4.2 : 3.2;
    for (let i = 0; i < cols; i++) {
      // More points on the front than the back.
      const k = i / cols, a = (k + 0.16 * Math.sin(2 * Math.PI * k) / (2 * Math.PI) * 2.6) * 2 * Math.PI, s = Math.sin(a), c = Math.cos(a), sx = s, cz = -c;
      const q = 1 / (Math.abs(sx) ** n + Math.abs(cz) ** n) ** (1 / n); let x = w * q * sx, z = (cz > 0 ? f : b) * q * cz, d = 0;
      const front = smooth(0.12, 0.42, cz); if (front > 0) { const [out, dark] = carve(x / o.wide, y, o); z += out * front; d += dark * front; }
      const flank = smooth(0.8, 0.95, Math.abs(sx * q)); if (flank && y > 0.63 && y < 0.9) { const lobe = 0.017 + 0.006 * smooth(0.74, 0.67, y), e = smooth(lobe * 1.5, lobe, Math.abs(z / o.deep + 0.012)) * smooth(0.645, 0.66, y) * smooth(0.886, 0.868, y); x += Math.sign(x) * e * 0.02 * o.ears; d += smooth(0.6, 0, Math.abs(e - 0.45)) * 0.22; }
      const g = 7, m = lumps(x * g + seed, y * g, z * g) * 0.6 + lumps(x * 19 + seed, y * 19, z * 19) * 0.28 + lumps(x * 47, y * 47 + seed, z * 47) * 0.12, chip = Math.max(0, lumps(x * 11 - seed, y * 11, z * 11 + 5) - 0.45);
      const e = 1 + (m * 0.03 - chip * 0.09) * o.worn * 1.6; add(x * e, clamp(y + (y > 0.9 ? m * 0.012 * o.worn : 0), 0, 1.02), z * e, o.shade * (1 - Math.min(0.78, d)) * (1 + m * 0.12));
    }
  }
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols; i++) { const a = j * cols + i, b = j * cols + ((i + 1) % cols), c = a + cols, d = b + cols; idx.push(a, c, b, b, c, d); }
  for (const [y, j, flip] of [[0, 0, true], [1.004, rows - 1, false]] as const) { const m = pos.length / 3; add(0, y, 0.005, o.shade); for (let i = 0; i < cols; i++) { const a = j * cols + i, b = j * cols + ((i + 1) % cols); if (flip) idx.push(m, a, b); else idx.push(m, b, a); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/** White coral eyes with red stone pupils, looking a little upward, for a statue made with the same look. */
export function eyes(look: MoaiLook): THREE.BufferGeometry {
  const o = plain(look), H = o.height, z = (form(0.834)[1] * o.deep - 0.021 * (1 - o.worn * 0.55) - 0.004) * H, parts: THREE.BufferGeometry[] = [];
  for (const s of [-1, 1]) {
    const x = s * 0.056 * o.wide * H; parts.push(tint(new THREE.SphereGeometry(1, 20, 12).scale(0.034 * H, 0.0165 * H, 0.012 * H).translate(x, 0.834 * H, z), new THREE.Color('#e9e2d0')));
    parts.push(tint(new THREE.SphereGeometry(1, 14, 10).scale(0.0115 * H, 0.0115 * H, 0.006 * H).translate(x, 0.838 * H, z + 0.0088 * H), new THREE.Color('#7e2f1f')), tint(new THREE.SphereGeometry(1, 10, 8).scale(0.0052 * H, 0.0052 * H, 0.004 * H).translate(x, 0.838 * H, z + 0.0125 * H), new THREE.Color('#130d0a')));
  }
  return merge(parts);
}
/** A pukao: a drum of red scoria with a knob on top. */
export function topknot(w: number, h: number, r: Rng): THREE.BufferGeometry {
  const g = new THREE.LatheGeometry([[0, 0], [0.42, 0], [0.49, 0.05], [0.5, 0.35], [0.49, 0.68], [0.43, 0.76], [0.25, 0.78], [0.235, 0.95], [0.19, 1], [0, 1]].map(([x, y]) => new THREE.Vector2(x! * w, y! * h)), 30), p = g.getAttribute('position'), k = r() * 50;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), m = 1 + lumps(x * 1.7 + k, y * 1.7, z * 1.7) * 0.07; p.setXYZ(i, x * m, y, z * m); }
  g.computeVertexNormals(); return tint(g.toNonIndexed());
}
/** The lost palm: like its living cousin in Chile, thick in the trunk and heavy in the head. */
export function palm(r: Rng, lean = false): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], trunk = new THREE.CylinderGeometry(0.34, 0.5, 9, lean ? 5 : 8, lean ? 2 : 3, true).translate(0, 4.5, 0), p = trunk.getAttribute('position');
  for (let i = 0; i < p.count; i++) { const k = 1 + 0.14 * Math.sin((p.getY(i) / 9) * Math.PI); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } trunk.computeVertexNormals(); parts.push(tint(trunk, new THREE.Color('#6d6455')));
  for (let i = 0; i < 24; i++) {
    if (lean && i % 4 === 3) continue;
    const long = between(r, 3.2, 4.3), up = i < 8 ? between(r, 0.9, 1.4) : i < 17 ? between(r, 0.3, 0.8) : between(r, -0.5, 0.1), g = new THREE.PlaneGeometry(1.15, long, lean ? 1 : 2, 3).rotateX(-Math.PI / 2).translate(0, 0, long / 2), q = g.getAttribute('position');
    for (let k = 0; k < q.count; k++) { const t = q.getZ(k) / long, x = q.getX(k); q.setXYZ(k, x * (0.35 + 1.3 * t * (1.15 - t)) * 1.5, up * long * t * 0.8 - 2.4 * t * t - Math.abs(x) * 0.65, q.getZ(k) * (1 - 0.12 * t)); }
    g.computeVertexNormals(); parts.push(tint(g.rotateY(i * 2.399).translate(0, 9, 0), new THREE.Color('#566f3c').multiplyScalar(i > 16 ? between(r, 0.7, 0.95) : between(r, 0.9, 1.3))));
  }
  return merge(parts);
}
/** Marks in the manner of rongorongo: birds, fish, people, moons, plants. They are ours and say nothing. */
export function marks(c: CanvasRenderingContext2D, w: number, h: number, rows: number, r: Rng): void {
  const unit = h / rows; c.lineCap = c.lineJoin = 'round';
  const sign = (k: number) => {
    const l = (...p: number[]) => { c.beginPath(); c.moveTo(p[0]!, p[1]!); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i]!, p[i + 1]!); c.stroke(); }, curve = (...p: number[]) => { c.beginPath(); c.moveTo(p[0]!, p[1]!); for (let i = 2; i < p.length; i += 4) c.quadraticCurveTo(p[i]!, p[i + 1]!, p[i + 2]!, p[i + 3]!); c.stroke(); }, ring = (x: number, y: number, a: number, b = a) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.stroke(); };
    if (k === 0) { ring(0, -0.32, 0.09, 0.08); curve(0.09, -0.32, 0.2, -0.32, 0.2, -0.22); curve(-0.05, -0.24, -0.2, 0.02, -0.05, 0.22, 0.13, 0.05, 0.05, -0.24); curve(-0.1, -0.1, -0.33, -0.05, -0.27, 0.22); l(-0.04, 0.22, -0.1, 0.42); l(0.03, 0.2, 0.09, 0.42); }
    else if (k === 1) { ring(0, -0.33, 0.08); l(0, -0.25, 0, 0.1); l(-0.05, 0.1, -0.13, 0.42); l(0.05, 0.1, 0.13, 0.42); curve(-0.02, -0.16, -0.26, -0.1, -0.22, -0.36); curve(0.02, -0.16, 0.26, -0.1, 0.22, 0.12); }
    else if (k === 2) { curve(0, -0.42, -0.24, -0.05, 0, 0.26, 0.24, -0.05, 0, -0.42); l(0, 0.26, -0.13, 0.42, 0.13, 0.42, 0, 0.26); l(-0.1, -0.06, 0.1, -0.06); }
    else if (k === 3) { curve(0.1, -0.38, -0.26, 0, 0.1, 0.38); curve(0.1, -0.38, -0.05, 0, 0.1, 0.38); }
    else if (k === 4) { l(0, 0.42, 0, -0.4); for (const y of [-0.25, -0.05, 0.15]) { curve(0, y + 0.12, -0.16, y + 0.06, -0.18, y - 0.1); curve(0, y + 0.12, 0.16, y + 0.06, 0.18, y - 0.1); } }
    else if (k === 5) { l(0, -0.42, 0.13, -0.21, 0, 0, -0.13, -0.21, 0, -0.42); l(0, 0, 0.13, 0.21, 0, 0.42, -0.13, 0.21, 0, 0); }
    else if (k === 6) { l(-0.07, -0.4, -0.07, 0.4); l(0.07, -0.4, 0.07, 0.4); l(-0.07, -0.2, 0.07, -0.1); l(-0.07, 0.1, 0.07, 0.2); }
    else { ring(0, 0, 0.13, 0.19); l(0, -0.19, 0, -0.4); l(0, 0.19, 0, 0.4); l(-0.13, 0, -0.24, -0.08); l(0.13, 0, 0.24, -0.08); }
  };
  for (let j = 0; j < rows; j++) for (let x = unit * 0.5; x < w - unit * 0.3; x += unit * between(r, 0.5, 0.62)) { c.save(); c.translate(x, (j + 0.5) * unit); if (j % 2) c.rotate(Math.PI); c.scale(unit, unit); c.rotate(between(r, -0.06, 0.06)); c.lineWidth = 0.06; sign(Math.floor(r() * 8)); c.restore(); }
}
