/** The forest seen from above and from beside, a sweep that lifts it off, and the fig that eats a temple. */
import * as THREE from 'three';
import { between, rng, type Rng } from '../../core/rng';
import { dress } from '../../engine/dress';
import { many, type Spot } from '../../engine/scatter';
import { merge, tint } from '../../engine/stones';

/** Everything west of this line (metres east) has been scanned: trees there shrink into the ground. */
export const SWEEP = { value: -1e6 };
/** Makes an instanced material fold its things up behind the sweep. */
export function sweeping<M extends THREE.Material>(m: M): M {
  const before = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); s.uniforms.uSweep = SWEEP; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uSweep;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n{ float k = smoothstep(uSweep - 30.0, uSweep + 40.0, instanceMatrix[3].x); transformed *= vec3(k, k * (1.0 + .5 * (1.0 - k)), k); }\n#endif'); };
  const key = m.customProgramCacheKey(); m.customProgramCacheKey = () => `${key}sweep`; return m;
}
/** Sprays of leaves on clear ground, painted once. */
let spray: THREE.CanvasTexture | null = null;
function sprays(): THREE.CanvasTexture {
  if (spray) return spray; const c = document.createElement('canvas'), S = 128, x = c.getContext('2d')!, r = rng('spray'); c.width = c.height = S;
  for (let i = 0; i < 150; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 50, l = between(r, 7, 13), k = Math.round(between(r, 120, 255)); x.save(); x.translate(64 + Math.cos(a) * d, 64 + Math.sin(a) * d); x.rotate(a + between(r, -0.9, 0.9)); x.fillStyle = `rgb(${k},${k},${Math.round(k * 0.86)})`; x.beginPath(); x.ellipse(0, 0, l, l * 0.38, 0, 0, 7); x.fill(); x.restore(); }
  spray = new THREE.CanvasTexture(c); spray.colorSpace = THREE.SRGBColorSpace; spray.addEventListener('dispose', () => { spray = null; }); return spray;
}
/** The top of one great tree: a dark core and cards of leaves round it, about 10 m wide and 16 tall, foot at y = 0. `n` cards. */
function crown(r: Rng, n = 24, card = 4.6): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [], col: number[] = [], uv: number[] = [], v = new THREE.Vector3(), out = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), mid = new THREE.Vector3(0, 9.6, 0);
  const put3 = (p: THREE.Vector3, s: number, u: number, w: number) => { pos.push(p.x, p.y, p.z); out.copy(p).sub(mid); out.y = out.y * 0.9 + 1.2; out.normalize(); nor.push(out.x, out.y, out.z); col.push(s * 0.95, s, s * 0.8); uv.push(u, w); };
  const core = new THREE.IcosahedronGeometry(1, 0).getAttribute('position'); for (let i = 0; i < core.count; i++) { v.fromBufferAttribute(core, i).multiply(new THREE.Vector3(3.6, 3.6, 3.6)).add(mid); put3(v, 0.3, 0.5, 0.5); }
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, y = 1 - t * 1.45, q = Math.sqrt(Math.max(0, 1 - y * y)), g = i * 2.39996 + between(r, -0.4, 0.4), k = between(r, 0.8, 1.12), c = new THREE.Vector3(Math.cos(g) * q * 4.3 * k, y * 4.4 * k, Math.sin(g) * q * 4.3 * k).add(mid), up = new THREE.Vector3(Math.cos(g) * q, y * 0.8 + 0.25, Math.sin(g) * q).normalize();
    a.set(r() - 0.5, r() - 0.5, r() - 0.5).cross(up).normalize(); b.crossVectors(up, a).normalize(); const h = (card / 2) * between(r, 0.85, 1.25), s = 0.5 + 0.045 * (c.y - 5) + between(r, -0.08, 0.08), P = (e: number, f: number) => v.copy(c).addScaledVector(a, e * h).addScaledVector(b, f * h).addScaledVector(up, -0.12 * h * (e * e + f * f));
    put3(P(-1, -1), s, 0, 0); put3(P(1, -1), s, 1, 0); put3(P(1, 1), s, 1, 1); put3(P(-1, -1), s, 0, 0); put3(P(1, 1), s, 1, 1); put3(P(-1, 1), s, 0, 1);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return g;
}
function leaves(colour: THREE.ColorRepresentation = '#6f8f3e', sway = 0): THREE.MeshStandardMaterial {
  const m = dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, color: colour, map: sprays(), alphaTest: 0.36, side: THREE.DoubleSide }), { sway }), before = m.onBeforeCompile;
  // Both sides of a leaf take the light of the whole crown.
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;'); }; const key = m.customProgramCacheKey(); m.customProgramCacheKey = () => `${key}leaf`; return m;
}
/** Forest as crowns only, in squares so that those out of view cost nothing. */
export function canopy(at: readonly Spot[], cards = 14, cell = 900): THREE.Group {
  const g = new THREE.Group(), r = rng('canopy'), card = cards < 12 ? 6.4 : 5.4, shapes = [crown(r, cards, card), crown(r, cards, card), crown(r, cards, card)], m = sweeping(leaves('#64853a')), bins = new Map<string, Spot[]>();
  for (const s of at) { const k = `${Math.floor(s.x / cell)},${Math.floor(s.z / cell)}`; bins.set(k, [...(bins.get(k) ?? []), s]); }
  let i = 0; for (const list of bins.values()) { const x = many(shapes[i++ % 3]!, m, list, { shade: 0.34, shadow: false, seed: i }); g.add(x); } return g;
}
/** Tall pale-trunked jungle trees for standing under, 24 m or so. */
export function giants(at: readonly Spot[], n = 64): THREE.Group {
  const r = rng('giant'), bark = new THREE.Color('#a99c86'), stem = new THREE.CylinderGeometry(0.3, 0.6, 17, 7, 5).translate(0, 8.5, 0), p = stem.getAttribute('position'); for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 + 1.3 * Math.max(0, 1 - y / 3) ** 2; p.setX(i, p.getX(i) * k + Math.sin(y * 0.22) * 0.5); p.setZ(i, p.getZ(i) * k); } stem.computeVertexNormals();
  const wood = [tint(stem.toNonIndexed(), bark)]; for (let i = 0; i < 5; i++) { const a = i * 1.3; wood.push(tint(limb([new THREE.Vector3(-0.3, 12 + i * 0.7, 0), new THREE.Vector3(Math.cos(a) * 1.6, 15 + i * 0.4, Math.sin(a) * 1.6), new THREE.Vector3(Math.cos(a) * 4, 17 + (i % 3), Math.sin(a) * 4)], 0.22, 0.07, 4, 5), bark)); }
  const g = new THREE.Group(); g.add(many(merge(wood), sweeping(dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true }), { grain: { contrast: 0.9, size: 1.4, bump: 0.05 } })), at, { shade: 0.2 }), many(canopyOf(r, n), sweeping(leaves('#6d8a3c', 0.02)), at, { shade: 0.3 })); return g;
}
/** Several crowns joined, for one spreading head. */
function canopyOf(r: Rng, n: number): THREE.BufferGeometry { const list: THREE.BufferGeometry[] = []; for (let i = 0; i < 4; i++) { const a = i * 1.7, d = i ? 3 : 0; list.push(crown(r, Math.round(n / 4) + 6, 3.4).scale(0.72, 0.62, 0.72).translate(Math.cos(a) * d, 11.5 + (i % 2) * 2.4, Math.sin(a) * d)); } return merge(list); }

/** A tube that thins from a to b along a bent path. */
export function limb(points: THREE.Vector3[], r0: number, r1: number, sides = 6, steps = points.length * 4): THREE.BufferGeometry {
  const c = new THREE.CatmullRomCurve3(points), g = new THREE.TubeGeometry(c, steps, 1, sides), p = g.getAttribute('position'), v = new THREE.Vector3(), at = new THREE.Vector3();
  for (let i = 0; i <= steps; i++) { c.getPointAt(i / steps, at); const k = r0 + (r1 - r0) * (i / steps) ** 0.8; for (let j = 0; j <= sides; j++) { const o = i * (sides + 1) + j; v.fromBufferAttribute(p, o).sub(at).multiplyScalar(k * (1 + 0.16 * Math.sin(j * 2.1 + i * 0.5))).add(at); p.setXYZ(o, v.x, v.y, v.z); } }
  g.computeVertexNormals(); return tint(g.toNonIndexed());
}
/**
 * Roots poured over a wall. The wall's top edge runs along x at height `top`, its face looks to +z at z = 0, its roof slopes away behind.
 * `solid(y)` says how far out the wall stands at a height, `gaps` are doorways the roots part round.
 */
export function strangler(r: Rng, top: number, solidAt: (y: number) => number, gaps: [number, number, number][], low: boolean): THREE.BufferGeometry {
  const list: THREE.BufferGeometry[] = [], V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), n = low ? 26 : 40;
  const apart = (x: number, y: number) => { for (const [a, b, h] of gaps) if (y < h + 0.9 && x > a - 0.35 && x < b + 0.35) return x < (a + b) / 2 ? a - 0.35 : b + 0.35; return x; };
  for (let i = 0; i < n; i++) {
    const s = (i + 0.5) / n * 2 - 1, big = r() < 0.34, x0 = s * 1.5, reach = s * between(r, 3.2, 6.4) + between(r, -0.6, 0.6), pts = [V(x0 * 0.6, top + 3.2, -1.5 + between(r, -0.3, 0.3)), V(x0, top + 1.3, -0.9)]; let x = x0 * 1.3, drift = (reach - x0) / 5;
    for (let k = 0; k <= 6; k++) { const y = top + 0.25 - ((top + 0.35) * k) / 6; x += drift * between(r, 0.3, 1.5) * (1 - k / 8); const xx = apart(x + Math.sin(k * 1.7 + i) * 0.16, y); pts.push(V(xx, y, solidAt(y) + 0.1 + (big ? 0.12 : 0.02))); }
    const e = pts[pts.length - 1]!; pts.push(V(e.x + s * between(r, 0.3, 1.4), -0.05, e.z + between(r, 0.8, 2.8)), V(e.x + s * between(r, 1, 3), -0.3, e.z + between(r, 2.5, 6)));
    list.push(limb(pts, big ? 0.36 : 0.17, big ? 0.15 : 0.05, low ? 5 : 7, low ? 22 : 36));
    if (r() < 0.6) { const a = pts[4]!.clone(), b = pts[5]!, side = r() < 0.5 ? 1 : -1, x1 = apart(a.x + side * between(r, 0.6, 1.4), b.y), x2 = apart(x1 + side * 0.4, 0.6); list.push(limb([a, V(x1, b.y, solidAt(b.y) + 0.08), V(x2, 0.6, solidAt(0.6) + 0.08), V(x2 + side * 0.5, -0.2, solidAt(0) + 1)], 0.1, 0.05, 5, 14)); }
  }
  // The trunk: several stems grown into one, with buttresses.
  for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283, q = 1.15; list.push(limb([V(Math.cos(a) * q * 1.5, top + 0.6, -1.3 + Math.sin(a) * q * 1.1), V(Math.cos(a) * q, top + 3, -1.4 + Math.sin(a) * q), V(Math.cos(a + 0.5) * q * 0.72, top + 9, -1.6 + Math.sin(a + 0.5) * q * 0.72), V(Math.cos(a + 0.9) * q * 0.6 + 0.5, top + 19, -2 + Math.sin(a + 0.9) * q * 0.6)], 0.62, 0.46, 7, 16)); }
  for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.283 + 0.3; list.push(limb([V(0.5, top + 16, -2), V(0.5 + Math.cos(a) * 3, top + 20, -2 + Math.sin(a) * 3), V(0.5 + Math.cos(a) * 7, top + 23, -2 + Math.sin(a) * 7)], 0.4, 0.12, 5, 8)); }
  return merge(list);
}
/** Leaves for the top of the fig. */
export function head(r: Rng, y: number): THREE.Mesh { const list: THREE.BufferGeometry[] = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, d = Math.sqrt(i / 9) * 8; list.push(crown(r, 40, 3.4).scale(0.9, 0.7, 0.9).translate(Math.cos(a) * d + 0.5, y - 6 + between(r, -2, 2), Math.sin(a) * d - 2)); } const m = new THREE.Mesh(merge(list), leaves('#6d8a3c')); m.castShadow = true; return m; }
