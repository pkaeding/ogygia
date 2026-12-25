import { lerp } from '../../core/vec';
/** Complex A in its own axes: the clay court with its fence of basalt columns, the tomb of columns, and low mounds. x across, z down the axis; the court floor is y = 0. */
import * as THREE from 'three';
import { between, rng, type Rng } from '../../core/rng';
import { PIT } from '../../core/la-venta';
import { dress, stone } from '../../engine/dress';
import { block, boulder, merge, put, solid, tint } from '../../engine/stones';
import { lumps } from '../rapa-nui/shapes';

/** A natural column of basalt: five or six uneven sides, one unit thick, foot at y = 0. */
export function column(long: number, wide: number, r: Rng, shade = 1): THREE.BufferGeometry {
  const n = r() < 0.4 ? 5 : 6, R = Array.from({ length: n }, () => between(r, 0.42, 0.56) * wide), g = new THREE.CylinderGeometry(1, 1, long, n, 3).translate(0, long / 2, 0), p = g.getAttribute('position'), a0 = r();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), k = ((Math.round((Math.atan2(x, z) / 6.2832) * n) % n) + n) % n, y = p.getY(i), q = Math.hypot(x, z) * R[k]! * (y > long * 0.98 ? 0.72 : 1) * (1 + 0.05 * Math.sin(y * 2.3 + k)), a = (k / n) * 6.2832 + a0; p.setXYZ(i, Math.sin(a) * q, y + (y > long * 0.9 ? 0.06 * Math.sin(k * 2.1) * wide : 0), Math.cos(a) * q); }
  const f = g.toNonIndexed(); f.computeVertexNormals(); return tint(f, shade * between(r, 0.82, 1.15));
}
export const basalt = () => stone({ colour: '#6f6a66', contrast: 0.45, size: 0.8, bump: 0.012, growth: '#66703f', grown: 0.22, streaks: 0.3 });
/** Half width, and the south and north ends of the court along the axis. */
export const COURT = { a: 20.6, s: -100, n: -156 };
export function fence(): THREE.Object3D[] {
  const r = rng('fence'), g = new THREE.Group(), shapes = [0, 1, 2, 3].map(() => column(1, 0.4, r)), at: [number, number][] = [];
  const line = (u0: number, w0: number, u1: number, w1: number) => { const n = Math.round(Math.hypot(u1 - u0, w1 - w0) / 0.47); for (let i = 0; i < n; i++) at.push([u0 + ((u1 - u0) * i) / n, w0 + ((w1 - w0) * i) / n]); };
  line(-COURT.a, -121, -COURT.a, COURT.n); line(-COURT.a, COURT.n, -3, COURT.n); line(3, COURT.n, COURT.a, COURT.n); line(COURT.a, COURT.n, COURT.a, -121);
  const o = new THREE.Object3D(), c = new THREE.Color(), m = basalt();
  shapes.forEach((s, k) => { const mine = at.filter((_, i) => i % 4 === k), x = new THREE.InstancedMesh(s, m, mine.length); mine.forEach(([u, w], i) => { o.position.set(u + between(r, -0.06, 0.06), 0.55, w + between(r, -0.06, 0.06)); o.rotation.set(between(r, -0.04, 0.04), r() * 6, between(r, -0.04, 0.04)); o.scale.set(1.05, between(r, 1.35, 2.1), 1.05); o.updateMatrix(); x.setMatrixAt(i, o.matrix); x.setColorAt(i, c.setScalar(between(r, 0.75, 1.2))); }); x.castShadow = x.receiveShadow = true; x.computeBoundingSphere(); g.add(x); });
  // The wall of mud bricks they stand in.
  const w: THREE.BufferGeometry[] = [], wall = (u0: number, w0: number, u1: number, w1: number) => { const l = Math.hypot(u1 - u0, w1 - w0); w.push(put(block(l + 1.4, 0.75, 1.4, r, { round: 0.1, rough: 0.03, parts: 6, taper: 0.97 }), (u0 + u1) / 2, -0.05, (w0 + w1) / 2, (Math.atan2(w1 - w0, u1 - u0) * 180) / Math.PI)); };
  wall(-COURT.a, -121, -COURT.a, COURT.n); wall(-COURT.a, COURT.n, -3, COURT.n); wall(3, COURT.n, COURT.a, COURT.n); wall(COURT.a, COURT.n, COURT.a, -121); g.add(solid(merge(w), stone({ colour: '#8f563c', contrast: 0.4, size: 1, bump: 0.02 })));
  return [g];
}
/** Coloured clay floor of the court, with a hole where the great pit is. */
export function floor(): THREE.Mesh {
  const s = new THREE.Shape(), A = COURT.a + 5, S = COURT.s + 14, N = COURT.n - 6; s.moveTo(-A, S); s.lineTo(A, S); s.lineTo(A, N); s.lineTo(-A, N); s.closePath();
  const h = new THREE.Path(), a = PIT.a, b = PIT.b; h.moveTo(PIT.u - a, PIT.w - b); h.lineTo(PIT.u + a, PIT.w - b); h.lineTo(PIT.u + a, PIT.w + b); h.lineTo(PIT.u - a, PIT.w + b); h.closePath(); s.holes.push(h);
  const g = new THREE.ShapeGeometry(s).rotateX(Math.PI / 2), p = g.getAttribute('position'), n = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) n[i * 3 + 1] = 1; g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); const idx = g.getIndex()!; for (let i = 0; i < idx.count; i += 3) { const x = idx.getX(i); idx.setX(i, idx.getX(i + 1)); idx.setX(i + 1, x); }
  const m = new THREE.Mesh(tint(g), stone({ colour: '#9c6a4c', contrast: 0.6, size: 5, bump: 0.02, growth: '#8f8350', grown: 0.35 })); m.receiveShadow = true; return m;
}
export const TOMB = { w: -178, long: 3, wide: 2, high: 1.8, base: 1.1 };
/** The tomb of 44 basalt columns, its door to the north. `door` can be hidden; `mound` is the earth that lay over it. */
export function tomb(): { group: THREE.Group; door: THREE.Object3D; mound: THREE.Object3D } {
  const r = rng('tomb'), T = TOMB, group = new THREE.Group(), m = basalt(), parts: THREE.BufferGeometry[] = [], W = T.wide / 2 + 0.17, L = T.long / 2, H = T.high; group.position.set(0, T.base, T.w);
  for (const s of [-1, 1]) for (let i = 0; i < 10; i++) parts.push(put(column(H + 0.35 + between(r, -0.02, 0.05), 0.35, r), s * W, -0.35, -L + 0.17 + i * 0.32, 0, 0, s * -1.5));
  for (let i = 0; i < 7; i++) parts.push(put(column(H + 0.35, 0.33, r), -W + 0.26 + i * 0.31, -0.35, L + 0.3));
  for (let i = 0; i < 12; i++) parts.push(column(2 * W + 0.85, 0.32, r).rotateZ(-Math.PI / 2).translate(-W - 0.42, H + 0.17 + between(r, -0.02, 0.03), -L - 0.28 + i * 0.315));
  group.add(solid(merge(parts), m)); const lean: THREE.BufferGeometry[] = []; for (let i = 0; i < 5; i++) lean.push(put(column(H + 0.75, 0.42, r), -0.88 + i * 0.44, -0.35, -L - 1.05, 0, 24, 0)); const door = solid(merge(lean), m); group.add(door);
  // The clay it stands on, seen when the mound is lifted away.
  { const f = solid(block(2 * W + 1.6, 1.15, 2 * L + 3.4, r, { round: 0.12, rough: 0.03, parts: 6 }).translate(0, -1.3, -0.55), stone({ colour: '#8a5f42', contrast: 0.5, size: 1.6, bump: 0.02 })); group.add(f); }
  // Slabs, clay, red cinnabar, and two bundles with their jade.
  const slabs: THREE.BufferGeometry[] = []; for (let i = 0; i < 9; i++) slabs.push(put(block(0.66, 0.12, 0.98, r, { round: 0.2, rough: 0.012 }), -0.67 + (i % 3) * 0.67, -0.02, -L + 0.52 + Math.floor(i / 3) * 0.98, between(r, -3, 3))); group.add(solid(merge(slabs), stone({ colour: '#c6b897', contrast: 0.4, size: 0.5, bump: 0.006 })));
  const red: THREE.BufferGeometry[] = [put(boulder(1.5, r, { flat: 0.16, rough: 0.3 }), -0.42, 0.13, 0.35, 8), put(boulder(1.4, r, { flat: 0.17, rough: 0.3 }), 0.45, 0.13, 0.42, -10)]; for (let i = 0; i < 40; i++) red.push(put(boulder(between(r, 0.05, 0.16), r, { flat: 0.3, detail: 1 }), between(r, -0.9, 0.9), 0.11, between(r, -0.7, 1.3))); group.add(solid(merge(red), stone({ colour: '#b3271c', contrast: 0.6, size: 0.3, bump: 0.01 })));
  const jade: THREE.BufferGeometry[] = []; for (let i = 0; i < 34; i++) { const s = i % 2 ? 0.45 : -0.42, big = i < 4; jade.push(put(big ? new THREE.CapsuleGeometry(0.028, 0.09, 3, 8).translate(0, 0.07, 0).toNonIndexed() : new THREE.SphereGeometry(between(r, 0.008, 0.018), 6, 5).toNonIndexed(), s + between(r, -0.18, 0.18), big ? 0.22 : 0.245, between(r, 0.0, 0.7))); } group.add(solid(merge(jade.map((g) => tint(g, between(r, 0.8, 1.2)))), dress(new THREE.MeshStandardMaterial({ color: '#4fae86', roughness: 0.25, vertexColors: true }))));
  const lamp = new THREE.PointLight('#ffb070', 5, 7, 1.6); lamp.position.set(0.1, 1.35, -0.9); lamp.castShadow = false; group.add(lamp);
  // The mound: it wraps the tomb on three sides, open to the north where the door was found.
  const cutAt = (z: number) => 1.9 + 0.34 * Math.max(0, -z - 2.4), clays = ['#6f4a33', '#8a5a3a', '#a07a4c', '#7d4a34', '#8d6b48', '#6a5a38'].map((q) => new THREE.Color(q));
  const g = new THREE.PlaneGeometry(44, 30, 88, 60).rotateX(-Math.PI / 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), e = Math.max(Math.abs(x) / 22, Math.abs(z - 1) / 14.5), cut = Math.abs(x) < cutAt(z) && z < 1.9; let y = Math.min(1, (1 - e) * 3.2) * 3.5 + 0.12 * Math.sin(x * 0.7) * Math.sin(z * 0.9) - 0.2; if (e >= 0.99) y = -0.4; if (cut) y = Math.min(y, z < -8 ? 0.4 + (z + 13) * 0.14 : 1.0); p.setY(i, y - T.base); } g.computeVertexNormals();
  // The cut shows the beds of clay it was raised from, and a trodden floor.
  const foot = (z: number) => (z < -8 ? 0.4 + (z + 13) * 0.14 : 1), brow = (x: number, z: number) => Math.min(1, (1 - Math.max(Math.abs(x) / 22, Math.abs(z - 1) / 14.5)) * 3.2) * 3.5 + 0.12 * Math.sin(x * 0.7) * Math.sin(z * 0.9) - 0.2, side: number[] = [], hue: number[] = [];
  for (const s of [-1, 1]) for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { const at = (u: number, w: number): [number, number, number] => { const v = w * 0.45, z = 1.95 - (u / 40) * 15, x = s * (cutAt(z) - 0.68 + (v / 18) * 0.5 + 0.03 * Math.sin(z * 3 + v)), lo = foot(z) - 0.1; return [x, lerp(lo, Math.max(lo + 0.05, brow(x + s * 0.5, z) + 0.05), v / 18) - T.base, z]; }, q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j), at(i + 1, j + 1), at(i, j + 1)]; if (s > 0) q.reverse(); const h = (q[0]![1] + q[4]![1]) / 2, c = clays[Math.abs(Math.floor(h * 2.4 + 0.35 * Math.sin(i * 0.4) + 20)) % 6]!; for (const v of q) { side.push(...v); hue.push(c.r, c.g, c.b); } }
  const banks = new THREE.BufferGeometry(); banks.setAttribute('position', new THREE.Float32BufferAttribute(side, 3)); banks.setAttribute('color', new THREE.Float32BufferAttribute(hue, 3)); banks.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((side.length / 3) * 2), 2)); banks.computeVertexNormals();
  const turf = turfed(g.toNonIndexed()), tp = turf.getAttribute('position'), tn = turf.getAttribute('normal'), tc = turf.getAttribute('color'); for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i), q = clays[tn.getY(i) > 0.8 ? 0 : 1]!; if (z < 2.5 && Math.abs(x) < cutAt(z) + 0.6 && (tn.getY(i) < 0.8 || Math.abs(x) < cutAt(z))) tc.setXYZ(i, q.r, q.g, q.b); }
  const mound = solid(turf, stone({ colour: '#ffffff', contrast: 0.5, size: 2.4, bump: 0.03, streaks: 0.2 })); (mound.material as THREE.Material).side = THREE.DoubleSide; mound.castShadow = false; { const m2 = (mound.material as THREE.Material), w = solid(banks, m2); w.castShadow = false; mound.add(w); } group.add(mound); return { group, door, mound };
}
/** Clay with grass on it: greener on top, bare where it is steep. */
function turfed(g: THREE.BufferGeometry): THREE.BufferGeometry { tint(g); g.computeVertexNormals(); const p = g.getAttribute('position'), n = g.getAttribute('normal'), k = g.getAttribute('color'), a = new THREE.Color('#7a5a40'), b = new THREE.Color('#5a6a34'), c = new THREE.Color(); for (let i = 0; i < p.count; i++) { const q = 0.5 * lumps(p.getX(i) * 0.4, 3, p.getZ(i) * 0.4) + 0.35 * lumps(p.getX(i) * 1.3, 7, p.getZ(i) * 1.3); c.copy(a).lerp(b, Math.min(1, Math.max(0, (n.getY(i) - 0.62) * 2.6 + q))); k.setXYZ(i, c.r, c.g, c.b); } return g; }
/** Long low mounds of clay, soft with age and rain. */
export function mounds(list: readonly [number, number, number, number, number][]): THREE.Mesh {
  const parts = list.map(([u, w, a, b, h]) => { const g = new THREE.PlaneGeometry(a * 2, b * 2, Math.min(40, Math.ceil(a)), Math.min(60, Math.ceil(b))).rotateX(-Math.PI / 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), e = Math.max(Math.abs(x) / a, Math.abs(z) / b, Math.hypot(x / a, z / b) * 0.8); p.setY(i, e > 0.985 ? -0.5 : Math.min(1, (1 - e) * 2.6) ** 0.8 * h + 0.1 * Math.sin(x * 0.6 + z * 0.8)); } g.computeVertexNormals(); return turfed(g.translate(u, 0, w).toNonIndexed()); });
  return solid(merge(parts), stone({ colour: '#ffffff', contrast: 0.45, size: 3, bump: 0.03, streaks: 0.2 }));
}
