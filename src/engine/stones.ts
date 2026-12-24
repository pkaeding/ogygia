/** Turns stone patterns into solid shapes. All sizes in metres. */
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { centre, type Pt, type Stone } from '../core/masonry';
import { between, type Rng } from '../core/rng';

export const merge = (list: THREE.BufferGeometry[]): THREE.BufferGeometry => {
  const g = mergeGeometries(list.map((x) => (x.index ? x.toNonIndexed() : x)), false);
  for (const x of list) x.dispose();
  return g;
};
/** Fills in a tint for the whole shape, so stone() has colours to read. Shade 1 is plain. */
export function tint(g: THREE.BufferGeometry, shade: number | THREE.Color = 1): THREE.BufferGeometry {
  const c = typeof shade === 'number' ? [shade, shade, shade] : shade.toArray(), n = g.getAttribute('position').count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set(c, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (!g.getAttribute('uv')) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  return g;
}
export interface WallLook { /** Thickness front to back. */ depth?: number; /** How far each face swells out, as a share of its size. */ bulge?: number; /** Rounding at the joints. */ bevel?: number; /** Spread of tint from stone to stone. */ spread?: number; shade?: number; /** Leaves the back open, for walls against a hill. */ open?: boolean; /** A third of the triangles: for walls seen from afar or used many times. */ lean?: boolean }
/** Stones in the x-y plane, faces towards +z, the back at -depth. Foot at y = 0. */
export function wallGeometry(stones: readonly Stone[], r: Rng, { depth = 0.8, bulge = 0.06, bevel = 0.035, spread = 0.16, shade = 1, open = false, lean = false }: WallLook = {}): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [], col: number[] = [];
  const tri = (a: number[], b: number[], c: number[], na: number[], nb: number[], nc: number[], s: number) => { pos.push(...a, ...b, ...c); nor.push(...na, ...nb, ...nc); for (let i = 0; i < 3; i++) col.push(s, s, s * 0.985); };
  for (const st of stones) {
    const ccw = signed(st.poly) > 0 ? st.poly : [...st.poly].reverse(), n = ccw.length, c = centre(ccw), size = Math.sqrt(Math.abs(signed(ccw)));
    const s = shade * (1 + between(r, -spread, spread)), out = size * bulge * between(r, 0.7, 1.25), b = Math.min(bevel, size * 0.16);
    const ring = (k: number, z: number) => ccw.map(([x, y]) => { const dx = x - c[0], dy = y - c[1], l = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - k / l); return [c[0] + dx * f, c[1] + dy * f, z]; });
    const nring = (tiltOut: number) => ccw.map(([x, y]) => { const v = new THREE.Vector3((x - c[0]) / size, (y - c[1]) / size, 0).normalize().multiplyScalar(tiltOut); v.z = 1; return v.normalize().toArray(); });
    const rings: [number[][], number[][]][] = [[ring(0, -b * 1.6), nring(2.6)], [ring(b * 0.7, 0), nring(1)], [ring(size * 0.24, out * 0.8), nring(0.32)]];
    if (lean) { const f = rings[0]![0], fn = nring(0.8); for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(f[i]!, f[j]!, [c[0], c[1], out + b], fn[i]!, fn[j]!, [0, 0, 1], s); } }
    else for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, [p, pn] = rings[k]!, [q, qn] = rings[k + 1]!; tri(p[i]!, p[j]!, q[j]!, pn[i]!, pn[j]!, qn[j]!, s); tri(p[i]!, q[j]!, q[i]!, pn[i]!, qn[j]!, qn[i]!, s); }
    const top = [c[0], c[1], out], [last, lastN] = rings[2]!; if (!lean) for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(last[i]!, last[j]!, top, lastN[i]!, lastN[j]!, [0, 0, 1], s); }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, [x0, y0] = ccw[i]!, [x1, y1] = ccw[j]!, l = Math.hypot(x1 - x0, y1 - y0) || 1, m = [(y1 - y0) / l, -(x1 - x0) / l, 0], z = -b * 1.6; tri([x0, y0, -depth], [x1, y1, -depth], [x1, y1, z], m, m, m, s); tri([x0, y0, -depth], [x1, y1, z], [x0, y0, z], m, m, m, s); }
    if (!open) for (let i = 1; i < n - 1; i++) tri([...ccw[0]!, -depth], [...ccw[i + 1]!, -depth], [...ccw[i]!, -depth], [0, 0, -1], [0, 0, -1], [0, 0, -1], s);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  return g;
}
const signed = (p: readonly Pt[]): number => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]!; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;

export interface BlockLook { /** 0 is a crisp box, 1 is nearly a ball. */ round?: number; /** Lumps, metres. */ rough?: number; shade?: number; /** Squares along each edge. */ parts?: number; /** Width and depth at the top, as a share of the foot. */ taper?: number }
/** A worked or weathered block, standing on y = 0, middle at x = z = 0. */
export function block(w: number, h: number, d: number, r: Rng, { round = 0.12, rough = 0.02, shade = 1, parts = 5, taper = 1 }: BlockLook = {}): THREE.BufferGeometry {
  let g: THREE.BufferGeometry = new THREE.BoxGeometry(w, h, d, parts, parts, parts); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4);
  const p = g.getAttribute('position'), v = new THREE.Vector3(), e = round * Math.min(w, h, d) * 0.5, f = [between(r, 1.1, 2.3), between(r, 1.1, 2.3), between(r, 0, 9), between(r, 0, 9)] as const, k = 2.2 / Math.max(w, h, d);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    if (e > 0) { const q = new THREE.Vector3(THREE.MathUtils.clamp(v.x, -w / 2 + e, w / 2 - e), THREE.MathUtils.clamp(v.y, -h / 2 + e, h / 2 - e), THREE.MathUtils.clamp(v.z, -d / 2 + e, d / 2 - e)), o = v.clone().sub(q); if (o.lengthSq() > 1e-9) v.copy(q).addScaledVector(o.normalize(), e); }
    if (rough) { const n = v.clone().normalize(), s = Math.sin(v.x * k * 3 * f[0] + f[2]) * Math.sin(v.y * k * 3 * f[1] + f[3]) + Math.sin(v.z * k * 4 * f[0] + f[3]) * 0.6 + (r() - 0.5) * 0.5; v.addScaledVector(n, s * rough); }
    const t = 1 + (taper - 1) * (v.y / h + 0.5); p.setXYZ(i, v.x * t, v.y + h / 2, v.z * t);
  }
  g.computeVertexNormals();
  return tint(g, shade * (1 + between(r, -0.07, 0.07)));
}
export function boulder(size: number, r: Rng, { rough = 0.16, shade = 1, flat = 0.75, detail = 3 }: { rough?: number; shade?: number; flat?: number; detail?: number } = {}): THREE.BufferGeometry {
  let g: THREE.BufferGeometry = new THREE.IcosahedronGeometry(size / 2, detail); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4);
  const p = g.getAttribute('position'), v = new THREE.Vector3(), dirs = Array.from({ length: 9 }, () => [new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), between(r, 0.62, 0.95)] as const);
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(); let l = 1; for (const [d, c] of dirs) { const k = n.dot(d); if (k > 0) l = Math.min(l, c / Math.max(k, 0.01)); } v.multiplyScalar(l * (1 + (r() - 0.5) * rough * 0.35)); p.setXYZ(i, v.x, v.y * flat, v.z); }
  g.computeVertexNormals();
  return tint(g, shade * (1 + between(r, -0.1, 0.1)));
}
/** Moves and turns (degrees clockwise from above) a geometry in place. */
export function put(g: THREE.BufferGeometry, x: number, y: number, z: number, turn = 0, tiltX = 0, tiltZ = 0): THREE.BufferGeometry {
  const rad = Math.PI / 180;
  return g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(tiltX * rad, -turn * rad, tiltZ * rad, 'YXZ')), new THREE.Vector3(1, 1, 1)));
}
export function solid(g: THREE.BufferGeometry, m: THREE.Material): THREE.Mesh { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; return x; }
