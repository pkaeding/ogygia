/** The broken giant of Locmariaquer, and the stele that became three roofs. Both can be put back together. */
import * as THREE from 'three';
import { STONE } from '../../core/carnac';
import { between, rng } from '../../core/rng';
import { DEG, clamp, smooth } from '../../core/vec';
import { block, merge, put, solid } from '../../engine/stones';
import { granite } from './stones';

type Pose = { p: THREE.Vector3; q: THREE.Quaternion };
const UP = new THREE.Vector3(0, 1, 0);
const between2 = (o: THREE.Object3D, a: Pose, b: Pose, t: number, arc: number) => { o.position.lerpVectors(a.p, b.p, t); o.position.y += Math.sin(Math.PI * t) * arc; o.quaternion.slerpQuaternions(a.q, b.q, t); };

/** Where the breaks run up the stone, metres. The whole length is published; how it divides is by eye. */
const BREAKS = [0, 9.6, 14.2, 17.8, STONE.high];
const half = (y: number): [number, number] => { const u = y / STONE.high, k = (0.9 + 0.22 * Math.sin(Math.min(1, u * 1.5) * Math.PI * 0.75)) * (1 - 0.52 * u ** 2.4) * (1 - 0.75 * smooth(0.965, 1.01, u)); return [1.98 * k, 1.2 * k * (1 + 0.06 * Math.sin(u * 9))]; };
const crack = (n: number, x: number, z: number) => (n === 0 || n === BREAKS.length - 1 ? 0 : 0.34 * Math.sin(x * 1.3 + n * 2.1) + 0.26 * Math.sin(z * 1.9 + n) + 0.12 * Math.sin(x * 4.4 + z * 3 + n * 5) + 0.05 * Math.sin(x * 11 - z * 9));
function piece(k: number): THREE.BufferGeometry {
  const rows = 26 + (k ? 0 : 16), turns = 36, caps = 7, pos: number[] = [], col: number[] = [], idx: number[] = [], lo = BREAKS[k]!, hi = BREAKS[k + 1]!, mid = (lo + hi) / 2;
  const at = (y: number, a: number, rad: number): [number, number] => { const [w, d] = half(y), c = Math.cos(a), s = Math.sin(a), e = 2 / 2.7, lump = 1 + 0.035 * Math.sin(a * 3 + 1) * Math.sin(y * 0.9 + a) + 0.03 * Math.sin(a * 5) * Math.sin(y * 1.3 + 2) + 0.02 * Math.sin(a * 8 + 2) * Math.sin(y * 2.9) + 0.012 * Math.sin(a * 13 + Math.sin(y * 5.1)) + 0.012 * Math.sin(y * 7.7 + 3 * Math.sin(a * 2)); return [Math.sign(c) * Math.abs(c) ** e * w * lump * rad, Math.sign(s) * Math.abs(s) ** e * d * lump * rad]; };
  const add = (n: number, y: number, a: number, rad: number, fresh: number) => { const [x, z] = at(y, a, rad); pos.push(x, y + (n >= 0 ? crack(n, x, z) : 0) - mid, z); const t = fresh ? 1.22 : 1; col.push(t, t * (fresh ? 0.97 : 1), t * (fresh ? 0.9 : 1)); };
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= turns; i++) { const f = j / rows, a = (i / turns) * 6.28318, [x0, z0] = at(lo, a, 1), [x1, z1] = at(hi, a, 1), y0 = lo + crack(k, x0, z0), y1 = hi + crack(k + 1, x1, z1), y = y0 + (y1 - y0) * f, [x, z] = at(y, a, 1); pos.push(x, y - mid, z); col.push(1, 1, 1); if (j < rows && i < turns) { const p = j * (turns + 1) + i, q = p + turns + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); } }
  for (const [n, y, up] of [[k, lo, false], [k + 1, hi, true]] as const) { const base = pos.length / 3; for (let j = 0; j <= caps; j++) for (let i = 0; i <= turns; i++) { add(n, y, (i / turns) * 6.28318, 1 - j / caps, n === 0 || n === 4 ? 0 : 1); if (j < caps && i < turns) { const p = base + j * (turns + 1) + i, q = p + turns + 1; if (up) idx.push(p, q, p + 1, p + 1, q, q + 1); else idx.push(p, p + 1, q, p + 1, q + 1, q); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export interface Whole { group: THREE.Group; /** 0 is in pieces, 1 is whole. */ mend(t: number): void }
export function greatStone(height: (x: number, z: number) => number): Whole {
  const group = new THREE.Group(), skin = granite({ colour: '#aca294', size: 1.7, bump: 0.014, contrast: 0.55 }), parts = BREAKS.slice(1).map((_, k) => solid(piece(k), skin)); for (const p of parts) group.add(p);
  const g0 = height(STONE.x, STONE.z), lay = (d: number, side: number, bearing: number, k: number, roll: number): Pose => { const a = bearing * DEG, along = new THREE.Vector3(Math.sin(a), 0, -Math.cos(a)), x = STONE.x + along.x * d - along.z * side, z = STONE.z + along.z * d + along.x * side, m = (BREAKS[k]! + BREAKS[k + 1]!) / 2, q = new THREE.Quaternion().setFromUnitVectors(UP, along).multiply(new THREE.Quaternion().setFromAxisAngle(UP, roll * DEG)); return { p: new THREE.Vector3(x, height(x, z) + half(m)[1] * 0.8, z), q }; };
  // The foot fell one way and the rest the other, as they lie today.
  const down = [lay(7.4, 0, 322, 0, 88), lay(5.6, 1.2, 112, 1, 92), lay(10.8, 0.4, 116, 2, 84), lay(15.2, 1.4, 109, 3, 97)], stood = parts.map((_, k): Pose => ({ p: new THREE.Vector3(STONE.x, g0 + (BREAKS[k]! + BREAKS[k + 1]!) / 2 - 0.05, STONE.z), q: new THREE.Quaternion().setFromAxisAngle(UP, 26 * DEG) }));
  const mend = (t: number) => parts.forEach((p, k) => between2(p, down[k]!, stood[k]!, smooth(k * 0.14, 0.58 + k * 0.14, t), k ? 1.5 + k : 0)); mend(0); return { group, mend };
}

// ---- the stele: 14 metres of one slab, after the published drawing, in the drawing's own units ----
export const STELE = { long: 14, wide: 3.7, thick: 0.8, joins: [6.4, 9.9] } as const;
const X = (u: number) => 6.4 + (u - 232) * 0.0177, Y = (v: number) => (v - 26) * 0.0166;
const line = (c: CanvasRenderingContext2D, pts: [number, number][], shut = false) => { c.beginPath(); pts.forEach(([u, v], i) => (i ? c.lineTo(X(u), Y(v)) : c.moveTo(X(u), Y(v)))); if (shut) c.closePath(); c.stroke(); };
const bow = (c: CanvasRenderingContext2D, u: number, v: number, r: number, a: number, b: number) => { c.beginPath(); c.ellipse(X(u), Y(v), r * 0.0177, r * 0.0166, 0, a * DEG, b * DEG); c.stroke(); };
export type Figure = 'ox' | 'axes' | 'plough';
function drawStele(c: CanvasRenderingContext2D, only?: Figure): void {
  c.lineCap = c.lineJoin = 'round'; c.lineWidth = 0.075;
  if (!only || only === 'axes') { line(c, [[46, 176], [56, 160], [100, 158], [90, 130], [97, 121], [106, 128], [106, 153], [120, 157], [118, 168], [104, 171], [62, 183]], true); line(c, [[128, 168], [144, 160], [158, 146], [165, 149], [160, 155]]); bow(c, 34, 158, 8, 200, 60); bow(c, 135, 98, 8, 250, 100); }
  if (!only || only === 'ox') { for (const r of [30, 23, 17]) bow(c, 243, 100, r, 172, 372); line(c, [[213, 92], [200, 90], [200, 118], [178, 122], [180, 130], [202, 128], [206, 158], [204, 184], [214, 190]]); line(c, [[212, 100], [213, 150], [216, 176]]); for (const q of [0, 6, 12]) line(c, [[262 + q, 168 - q * 0.3], [265 + q, 145 - q * 0.6], [281 + q * 0.6, 126 + q * 0.6], [304, 118 + q * 0.7], [322 - q, 122 + q * 0.4]]); line(c, [[262, 160], [250, 163], [256, 172], [244, 180], [262, 184], [264, 192]]); line(c, [[286, 160], [288, 200], [290, 247]]); }
  if (!only || only === 'plough') { line(c, [[272, 50], [368, 52], [366, 58], [340, 58], [274, 57]], true); line(c, [[336, 58], [358, 92], [372, 122], [385, 158], [364, 184], [368, 208], [388, 214]]); line(c, [[347, 58], [368, 90], [384, 124], [394, 158], [375, 186], [378, 204]]); line(c, [[400, 118], [425, 123]]); }
}
export interface Stele extends Whole { glow(f: Figure | null): void }
export function stele(q: { tier: string }, height: (x: number, z: number) => number): Stele {
  const group = new THREE.Group(), px = q.tier === 'low' ? 80 : 130, make = () => { const c = document.createElement('canvas'); c.width = STELE.long * px; c.height = STELE.wide * px; const x = c.getContext('2d')!; return { c, x }; }, wear = rng('stele');
  const art = make(), rough = make(), glow = make();
  { const x = art.x; x.fillStyle = '#b9b3a8'; x.fillRect(0, 0, art.c.width, art.c.height); x.setTransform(px, 0, 0, px, 0, 0); for (let i = 0; i < 2600; i++) { x.fillStyle = wear() < 0.5 ? 'rgba(80,72,62,.2)' : 'rgba(235,226,208,.2)'; x.beginPath(); x.arc(wear() * 14, wear() * 3.7, between(wear, 0.01, 0.07), 0, 7); x.fill(); } x.strokeStyle = '#f7ecd4'; drawStele(x); }
  { const x = rough.x; x.fillStyle = '#777'; x.fillRect(0, 0, rough.c.width, rough.c.height); x.setTransform(px, 0, 0, px, 0, 0); x.filter = `blur(${Math.max(1, px / 60)}px)`; x.strokeStyle = '#fff'; drawStele(x); }
  const tex = (c: HTMLCanvasElement, srgb: boolean) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }, face = granite({ colour: '#c2b8a8', contrast: 0.45, size: 1.3, bump: 0.006, grown: 0.05, streaks: 0.1 }), plain = granite({ colour: '#a59b8d', size: 1.4, bump: 0.014 });
  face.map = tex(art.c, true); face.bumpMap = tex(rough.c, false); face.bumpScale = 5; const lit = tex(glow.c, true); face.emissiveMap = lit; face.emissive.set('#ffb347'); face.emissiveIntensity = 0;
  // Local axes: x along the stele from its foot, y across, z out of the carved face. Middle of each piece at 0.
  const top = (x: number) => 0.08 * Math.sin(x * 0.7) + 0.35 * Math.max(0, (x - 10) / 4) ** 2 + 0.3 * Math.max(0, (1.2 - x) / 1.2) ** 2, bottom = (x: number) => STELE.wide - 0.06 * Math.sin(x * 1.1 + 1) - 0.7 * Math.max(0, (x - 9) / 5) ** 2 - 0.4 * Math.max(0, (1.2 - x) / 1.2) ** 2, join = (n: number, y: number) => (n === 0 ? 0 : n === 3 ? STELE.long : STELE.joins[n - 1]! + 0.1 * Math.sin(y * 2.3 + n) + 0.06 * Math.sin(y * 6 + n * 3) + (n === 2 ? -0.12 * (y - 1.8) : 0.05 * (y - 1.8)));
  const slab = (k: number) => {
    const nx = 26, ny = 18, mx = (join(k, 1.85) + join(k + 1, 1.85)) / 2, my = STELE.wide / 2, faces: THREE.BufferGeometry[] = [], spot = (i: number, j: number, front: boolean): number[] => { const b = j / ny, y0 = b * STELE.wide, x = join(k, y0) + (join(k + 1, y0) - join(k, y0)) * (i / nx), y = top(x) + (bottom(x) - top(x)) * b, rim = Math.min(j, ny - j, i, nx - i) === 0 ? 0.1 : 0, lump = 0.035 * Math.sin(x * 2.1 + y * 1.3) + 0.02 * Math.sin(x * 5 - y * 4); return [x, y, (front ? 1 : -1) * (STELE.thick / 2 - rim) + (front ? lump : lump * 3)]; };
    for (const front of [true, false]) { const pos: number[] = [], uv: number[] = [], idx: number[] = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const [x, y, z] = spot(i, j, front) as [number, number, number]; pos.push(x - mx, my - y, z); uv.push(x / STELE.long, 1 - y / STELE.wide); if (i < nx && j < ny) { const p = j * (nx + 1) + i, n = p + nx + 1; if (front) idx.push(p, n, p + 1, p + 1, n, n + 1); else idx.push(p, p + 1, n, p + 1, n + 1, n); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(pos.length).fill(1), 3)); g.setIndex(idx); g.computeVertexNormals(); faces.push(g); }
    { const rim: [number, number][] = []; for (let i = 0; i < nx; i++) rim.push([i, 0]); for (let j = 0; j < ny; j++) rim.push([nx, j]); for (let i = nx; i > 0; i--) rim.push([i, ny]); for (let j = ny; j > 0; j--) rim.push([0, j]); const pos: number[] = []; rim.forEach(([i, j], n) => { const [i2, j2] = rim[(n + 1) % rim.length]!, P = (v: number[]) => [v[0]! - mx, my - v[1]!, v[2]!], a = P(spot(i, j, true)), b = P(spot(i2, j2, true)), c = P(spot(i, j, false)), d = P(spot(i2, j2, false)); pos.push(...a, ...c, ...b, ...b, ...c, ...d); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos.map((v) => v), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(pos.length).fill(1.1), 3)); g.computeVertexNormals(); faces.push(g); }
    const o = new THREE.Group(); plain.side = THREE.DoubleSide; o.add(solid(faces[0]!, face), solid(faces[1]!, plain), solid(faces[2]!, plain)); o.userData.mid = mx; group.add(o); return o;
  };
  const pieces = [slab(0), slab(1), slab(2)], r = rng('stubs'), foot = { x: STONE.x + 27, z: STONE.z - 5 }, gy = height(foot.x, foot.z), basis = (x: THREE.Vector3, y: THREE.Vector3) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, new THREE.Vector3().crossVectors(x, y))), E = new THREE.Vector3(1, 0, 0), W = E.clone().negate(), S = new THREE.Vector3(0, 0, 1);
  // Standing: length up, carved face to the south.
  const whole = pieces.map((o): Pose => ({ p: new THREE.Vector3(foot.x, gy + (o.userData.mid as number) - 0.1, foot.z), q: basis(UP, W) })), roofs = [[-10.5, 9.5, 2.05], [0.2, 11, 1.95], [9.2, 9.5, 1.75]] as const;
  // Lying: the big one with its carving under it, where the dead could see it; the Gavrinis one with its carving on top, where nobody could.
  const laid = roofs.map(([x, z, y], k): Pose => ({ p: new THREE.Vector3(foot.x + x, height(foot.x + x, foot.z + z) + y + 0.4, foot.z + z), q: k === 1 ? basis(E, S.clone().negate()) : basis(E, S) }));
  const stubs = roofs.flatMap(([x, z, y], k) => { const long = k === 0 ? 5.4 : 2.7, out: THREE.BufferGeometry[] = []; for (const e of [-1, 1]) for (let i = 0; i < (k ? 2 : 4); i++) { const u = foot.x + x + (((i + 0.5) / (k ? 2 : 4)) - 0.5) * long, v = foot.z + z + e * 1.25; out.push(put(block(1.15, y + 0.12, 0.42, r, { round: 0.5, rough: 0.05, parts: 4, taper: 0.86 }), u, height(u, v) - 0.1, v, between(r, -7, 7), between(r, -3, 3))); } return out; }); group.add(solid(merge(stubs), plain));
  const mend = (t: number) => pieces.forEach((o, k) => between2(o, laid[k]!, whole[k]!, smooth(k * 0.1, 0.8 + k * 0.1, clamp(t, 0, 1)), 3)); mend(0);
  return { group, mend, glow: (f) => { const x = glow.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#000'; x.fillRect(0, 0, glow.c.width, glow.c.height); if (f) { x.setTransform(px, 0, 0, px, 0, 0); x.strokeStyle = '#fff'; drawStele(x, f); } face.emissiveIntensity = f ? 0.9 : 0; lit.needsUpdate = true; } };
}
