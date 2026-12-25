/** The things people made: houses, fences, banks, boats, weirs, and the people themselves. */
import * as THREE from 'three';
import { at, DITCH, houses, onRoad, PLAZA, relief, RING, ROADS } from '../../core/kuhikugu';
import { between, rng, type Rng } from '../../core/rng';
import { dress, stone } from '../../engine/dress';
import { many, type Spot } from '../../engine/scatter';
import { merge, put, solid, tint } from '../../engine/stones';
import { cut, folds } from './wave';

type Floor = (x: number, z: number) => number;
/** The great house of the upper Xingu: roof and wall one curve of thatch, a low door in the middle of each long side. Long side faces +z. */
export function greatHouse(l: number, w: number, h: number, r: Rng, fine = false): THREE.BufferGeometry {
  const A = fine ? 40 : 18, B = fine ? 24 : 12, pos: number[] = [], col: number[] = [], P = (i: number, j: number): [number, number, number] => {
    const s = (i / A) * 2 - 1, f = (j / B) * Math.PI, k = Math.abs(s), wide = (w / 2) * Math.sqrt(Math.max(0, 1 - k ** 3.2)), tall = h * (1 - 0.62 * k ** 3.4), c = Math.cos(f), n = Math.sin(f);
    return [s * (l / 2) * (1 - 0.1 * n * k * k), tall * n ** 0.72, wide * Math.sign(c) * Math.abs(c) ** 0.8];
  };
  const pts: [number, number, number][][] = []; for (let i = 0; i <= A; i++) { pts.push([]); for (let j = 0; j <= B; j++) { const p = P(i, j); if (j > 0 && j < B) { const k = between(r, -0.07, 0.07); p[1] += k; p[2] += Math.sign(p[2]) * ((B - j) % 2 ? 0.1 : 0); } pts[i]!.push(p); } }
  for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = pts[i]![j]!, b = pts[i + 1]![j]!, c = pts[i + 1]![j + 1]!, d = pts[i]![j + 1]!, s = between(r, 0.86, 1.1) * (0.72 + 0.34 * Math.min(1, a[1] / (h * 0.5))); pos.push(...a, ...b, ...c, ...a, ...c, ...d); for (let q = 0; q < 6; q++) col.push(s, s, s); }
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); smoothNormals(g);
  const parts = [g], dark = new THREE.Color(0.05, 0.04, 0.03), wood = new THREE.Color(0.5, 0.4, 0.3);
  for (const s of [1, -1]) { parts.push(tint(new THREE.BoxGeometry(1.5, 1.9, 0.5).translate(0, 0.95, s * (w / 2 - 0.08)).toNonIndexed(), dark)); for (const x of [-0.85, 0.85]) parts.push(tint(new THREE.BoxGeometry(0.16, 2.1, 0.7).translate(x, 1.05, s * (w / 2 - 0.05)).toNonIndexed(), wood)); }
  // Horns at each end of the ridge, and the ridge bundle.
  parts.push(tint(new THREE.CylinderGeometry(0.28, 0.28, l * 0.52, 6).rotateZ(Math.PI / 2).translate(0, h + 0.06, 0).toNonIndexed(), 0.7));
  for (const s of [1, -1]) for (const z of [-0.5, 0.5]) parts.push(tint(new THREE.CylinderGeometry(0.05, 0.12, 2.6, 4).translate(0, 1.1, 0).rotateZ(-s * 0.75).rotateX(z).translate(s * l * 0.27, h - 0.3, 0).toNonIndexed(), wood));
  return merge(parts);
}
function smoothNormals(g: THREE.BufferGeometry): void {
  const p = g.getAttribute('position'), key = (i: number) => `${p.getX(i).toFixed(2)},${p.getY(i).toFixed(2)},${p.getZ(i).toFixed(2)}`, sum = new Map<string, THREE.Vector3>(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); b.cross(c); for (let k = 0; k < 3; k++) { const q = key(i + k), v = sum.get(q); if (v) v.add(b); else sum.set(q, b.clone()); } }
  for (let i = 0; i < p.count; i++) { a.copy(sum.get(key(i))!); if (a.lengthSq() < 1e-9) a.set(0, 1, 0); a.normalize(); n.set([a.x, a.y, a.z], i * 3); } g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
}
export const thatchLook = (): THREE.MeshStandardMaterial => { const m = stone({ colour: '#b09a68', contrast: 0.75, size: 0.55, bump: 0.05, growth: '#6b6a4a', grown: 0.18, streaks: 0.55, beds: 0.7 }); m.side = THREE.DoubleSide; return m; };
/** Many houses of a few shapes. */
export function village(list: readonly { x: number; z: number; turn: number; l: number }[], floor: Floor, when: 'now' | 'then', r: Rng): THREE.Group {
  const g = new THREE.Group(), m = folds(thatchLook(), when), shapes = [0, 1, 2].map(() => greatHouse(26, 13, 7.8, r));
  // +z is the door side, and turn 0 faces north (-z).
  shapes.forEach((s, k) => { const mine = list.filter((_, i) => i % 3 === k); if (mine.length) g.add(many(s, m, mine.map((h) => ({ x: h.x, y: floor(h.x, h.z) - 0.1, z: h.z, turn: h.turn + 180, size: h.l / 26 })), { shade: 0.16, seed: k + 3 })); }); return g;
}
/** The ditch with its bank, bent round the town. `fresh` as dug, else as the forest left it. */
export function ditch(floor: Floor, fresh: boolean, low: boolean): THREE.Mesh {
  const half = 22, cross = low ? 18 : 30, step = low ? 0.55 : 0.32, pos: number[] = [], col: number[] = [], idx: number[] = [], n = cross + 1, r = rng('ditch'); let rows = 0;
  for (let t = DITCH.from - 4; t <= DITCH.to + 4; t += step, rows++) for (let k = 0; k <= cross; k++) { const d = ((k / cross) * 2 - 1) * half, [x, z] = at(RING + d, t), y = relief(x, z, fresh), rim = k === 0 || k === cross; pos.push(x, floor(x, z) + y + (rim ? -0.5 : 0.07), z); const s = (fresh ? 1 : 0.6) * between(r, 0.88, 1.1) * (1 + Math.min(0, y) * 0.12); col.push(s, s, s); }
  for (let i = 0; i + 1 < rows; i++) for (let k = 0; k < cross; k++) { const a = i * n + k; idx.push(a, a + 1, a + n, a + 1, a + n + 1, a + n); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); if (g.getAttribute('normal').getY(3) < 0) { g.setIndex(idx.map((_, i) => idx[i - (i % 3) + [0, 2, 1][i % 3]!]!)); g.computeVertexNormals(); }
  const m = cut(stone(fresh ? { colour: '#a5724a', contrast: 0.45, size: 2.2, bump: 0.05, growth: '#7d7a48', grown: 0.1 } : { colour: '#3a2b1a', contrast: 0.95, size: 7, bump: 0.045, growth: '#38401d', grown: 0.3 }), fresh ? 'then' : 'now'); m.side = THREE.DoubleSide;
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; return mesh;
}
/** Low banks along both sides of each road, and round the plaza. */
export function kerbs(floor: Floor, fresh: boolean): THREE.Mesh {
  const parts: THREE.BufferGeometry[] = [], strip = (n: number, spot: (i: number, d: number) => [number, number], w: number) => {
    const pos: number[] = [], idx: number[] = [], C = 6; for (let i = 0; i <= n; i++) for (let k = 0; k <= C; k++) { const d = ((k / C) * 2 - 1) * w, [x, z] = spot(i, d); pos.push(x, floor(x, z) + (k === 0 || k === C ? -0.3 : relief(x, z, fresh) + 0.05), z); }
    for (let i = 0; i < n; i++) for (let k = 0; k < C; k++) { const a = i * (C + 1) + k; idx.push(a, a + C + 1, a + 1, a + 1, a + C + 1, a + C + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); parts.push(tint(g.toNonIndexed(), fresh ? 1 : 0.6));
  };
  for (const q of ROADS) for (const s of [-1, 1]) { const n = Math.round((q.to - PLAZA - 2) / 2.5); strip(n, (i, d) => at(PLAZA + 2 + ((q.to - PLAZA - 2) * i) / n, q.turn, s * (q.width / 2 + 2.2) + d), 3); }
  // The rim of the plaza, open where roads come in.
  const open = ROADS.map((q) => [q.turn, (Math.asin((q.width / 2 + 5) / PLAZA) * 180) / Math.PI] as const).sort((a, b) => a[0] - b[0]);
  open.forEach(([t, w], i) => { const [t2, w2] = open[(i + 1) % open.length]!, a = t + w, b = (t2 < t ? t2 + 360 : t2) - w2, n = Math.max(2, Math.round((b - a) / 4)); strip(n, (k, d) => at(PLAZA + 3 + d, a + ((b - a) * k) / n), 4); });
  const m = cut(stone(fresh ? { colour: '#a06f48', contrast: 0.45, size: 1.6, bump: 0.04, growth: '#7a8040', grown: 0.25 } : { colour: '#3a2b1a', contrast: 0.9, size: 0.7, bump: 0.05 }), fresh ? 'then' : 'now'); m.side = THREE.DoubleSide;
  const x = new THREE.Mesh(merge(parts), m); x.castShadow = fresh; x.receiveShadow = true; return x;
}
/** Tree-trunk fence on the bank, in lengths of ten, open where the great roads pass. Gateposts stand taller. */
export function palisade(floor: Floor, r: Rng): THREE.Group {
  const logs = (n: number, tall: number) => merge(Array.from({ length: n }, (_, i) => { const h = tall * between(r, 0.88, 1.1), w = between(r, 0.12, 0.19); return tint(put(merge([new THREE.CylinderGeometry(w * 0.85, w, h, 6, 1, true).translate(0, h / 2 - 0.3, 0), new THREE.ConeGeometry(w * 0.85, 0.3, 6, 1, true).translate(0, h - 0.15, 0)]), (i - (n - 1) / 2) * 0.33, 0, between(r, -0.05, 0.05), 0, between(r, -3, 3), between(r, -3, 3)), between(r, 0.72, 1.12)); }));
  const R = RING - DITCH.width / 2 - 4, list: Spot[] = [], posts: Spot[] = [], step = (3.3 / R) * 57.2958;
  for (let t = DITCH.from; t < DITCH.to; t += step) { const [x, z] = at(R, t), gate = ROADS.some((q) => { const [u, v] = onRoad(x, z, q); return u > 0 && Math.abs(v) < q.width / 2 + 3.4; }); if (!gate) list.push({ x, y: floor(x, z) + relief(x, z, true) - 0.1, z, turn: t }); }
  for (const q of ROADS) if (q.to > RING) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const [x, z] = at(R + (k - 1) * 0.7, q.turn, s * (q.width / 2 + 2.6 + k * 0.4)); posts.push({ x, y: floor(x, z) - 0.2, z, turn: k * 40, size: 1 }); }
  const m = folds(stone({ colour: '#8d7a5e', contrast: 0.6, size: 0.8, bump: 0.02, streaks: 0.4 }), 'then'), g = new THREE.Group();
  g.add(many(logs(10, 3.6), m, list, { shade: 0.14 }), many(tint(new THREE.CylinderGeometry(0.2, 0.3, 6.4, 8).translate(0, 3, 0).toNonIndexed(), 0.9), m, posts)); return g;
}
/** People of the upper Xingu as they still dress for a feast: bare skin, red and black paint. 1.6 m or so. */
export function folk(at: readonly Spot[], when: 'now' | 'then' | 'always' = 'then', arms: 'down' | 'up' = 'down'): THREE.InstancedMesh {
  const skin = new THREE.Color('#8a5535'), red = new THREE.Color('#a32c17'), black = new THREE.Color('#17120f'), cream = new THREE.Color('#d8c79c'), parts: THREE.BufferGeometry[] = [];
  const limb = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, w: number, c: THREE.Color) => { const a = new THREE.Vector3(x0, y0, z0), b = new THREE.Vector3(x1, y1, z1), d = b.clone().sub(a), l = d.length(); parts.push(tint(new THREE.CapsuleGeometry(w, l, 2, 6).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2).toNonIndexed(), c)); };
  for (const s of [-1, 1]) { limb(s * 0.09, 0.82, 0, s * 0.11, 0.46, 0.03 * s, 0.072, skin); limb(s * 0.11, 0.46, 0.03 * s, s * 0.11, 0.06, 0, 0.052, skin); limb(s * 0.11, 0.4, 0.026 * s, s * 0.11, 0.36, 0.022 * s, 0.063, red); if (arms === 'up') { limb(s * 0.2, 1.3, 0, s * 0.42, 1.38, 0.18, 0.04, skin); limb(s * 0.42, 1.38, 0.18, s * 0.5, 1.6, 0.3, 0.035, skin); } else { limb(s * 0.2, 1.29, 0, s * 0.26, 1.03, 0.03, 0.043, skin); limb(s * 0.26, 1.03, 0.03, s * 0.24, 0.79, 0.11, 0.036, skin); } }
  parts.push(tint(new THREE.LatheGeometry([[0, 0.8], [0.15, 0.82], [0.14, 0.95], [0.155, 1.12], [0.185, 1.28], [0.13, 1.37], [0.05, 1.4], [0.05, 1.46]].map(([x, y]) => new THREE.Vector2(x, y)), 9).scale(1, 1, 0.68).toNonIndexed(), skin), tint(new THREE.CylinderGeometry(0.158, 0.158, 0.06, 9, 1, true).scale(1, 1, 0.72).translate(0, 0.88, 0).toNonIndexed(), cream), tint(new THREE.SphereGeometry(0.1, 9, 7).scale(0.9, 1.12, 1).translate(0, 1.54, 0.01).toNonIndexed(), skin), tint(new THREE.SphereGeometry(0.112, 9, 6, 0, 6.3, 0, 1.55).translate(0, 1.565, -0.012).toNonIndexed(), black));
  const m = dress(new THREE.MeshStandardMaterial({ roughness: 0.8, vertexColors: true })); return many(merge(parts), when === 'always' ? m : folds(m, when), at.map((s) => ({ ...s, size: Math.min(1.08, Math.max(0.94, s.size ?? 1)) })), { shade: 0.15 });
}
/** A traveller of 1925: wide hat, pack, one arm up with a machete. Looks to +z. */
export function traveller(): THREE.Mesh {
  const shirt = new THREE.Color('#b8a888'), dark = new THREE.Color('#4a3b2a'), skin = new THREE.Color('#b98c6c'), steel = new THREE.Color('#dfe3e6'), parts: THREE.BufferGeometry[] = [];
  const limb = (a: number[], b: number[], w: number, c: THREE.Color) => { const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p), l = d.length(); parts.push(tint(new THREE.CapsuleGeometry(w, l, 3, 8).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2).toNonIndexed(), c)); };
  limb([0.1, 0.9, 0], [0.12, 0.5, 0.2], 0.085, shirt); limb([0.12, 0.5, 0.2], [0.12, 0.08, 0.1], 0.075, dark); limb([-0.1, 0.9, 0], [-0.12, 0.5, -0.08], 0.085, shirt); limb([-0.12, 0.5, -0.08], [-0.13, 0.1, -0.28], 0.075, dark);
  limb([0, 0.95, 0], [0, 1.38, 0.06], 0.165, shirt); limb([-0.2, 1.42, 0.05], [-0.34, 1.16, 0.2], 0.055, shirt); limb([-0.34, 1.16, 0.2], [-0.24, 1.14, 0.46], 0.045, skin);
  limb([0.2, 1.44, 0.05], [0.42, 1.6, 0.12], 0.055, shirt); limb([0.42, 1.6, 0.12], [0.46, 1.88, 0.16], 0.045, skin); parts.push(tint(new THREE.BoxGeometry(0.02, 0.62, 0.075).rotateX(-0.5).translate(0.46, 2.18, 0.02).toNonIndexed(), steel));
  parts.push(tint(new THREE.SphereGeometry(0.11, 12, 9).scale(0.9, 1.15, 1).translate(0, 1.7, 0.1).toNonIndexed(), skin), tint(new THREE.CylinderGeometry(0.24, 0.25, 0.018, 16).rotateX(0.08).translate(0, 1.77, 0.1).toNonIndexed(), dark), tint(new THREE.CylinderGeometry(0.1, 0.125, 0.13, 12).translate(0, 1.84, 0.1).toNonIndexed(), dark), tint(new THREE.BoxGeometry(0.34, 0.46, 0.2).translate(0, 1.22, -0.2).toNonIndexed(), new THREE.Color('#6b5638')));
  return solid(merge(parts), dress(new THREE.MeshStandardMaterial({ roughness: 0.85, vertexColors: true })));
}
/** Stake fences in the water, bent into Vs that lead fish into round pens, and low earth banks behind. Middle at the origin, open water to -x. */
export function weirs(r: Rng): { stakes: THREE.BufferGeometry; banks: THREE.BufferGeometry; pens: [number, number][] } {
  const stakes: THREE.BufferGeometry[] = [], banks: THREE.BufferGeometry[] = [], pens: [number, number][] = [];
  const fence = (pts: [number, number][]) => { for (let i = 1; i < pts.length; i++) { const [x0, z0] = pts[i - 1]!, [x1, z1] = pts[i]!, l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(l / 0.42)); for (let k = 0; k < n; k++) { const t = k / n, h = between(r, 1.7, 2.5); stakes.push(tint(new THREE.CylinderGeometry(0.035, 0.05, h, 4, 1, true).rotateZ(between(r, -0.07, 0.07)).translate(x0 + (x1 - x0) * t, h / 2 - 1.1, z0 + (z1 - z0) * t).toNonIndexed(), between(r, 0.6, 1.15))); } for (const y of [0.35, 0.85]) stakes.push(tint(new THREE.CylinderGeometry(0.04, 0.04, l, 4, 1, true).rotateX(Math.PI / 2).rotateY(Math.atan2(x1 - x0, z1 - z0)).translate((x0 + x1) / 2, y, (z0 + z1) / 2).toNonIndexed(), 0.8)); } };
  for (let i = 0; i < 4; i++) { const z = (i - 1.5) * 34, px = 4 + (i % 2) * 5; fence([[-26, z - 16], [px - 5, z - 1.2]]); fence([[-26, z + 16], [px - 5, z + 1.2]]); const ring: [number, number][] = []; for (let k = 0; k <= 14; k++) { const a = Math.PI + 0.24 + (k / 14) * (6.283 - 0.48); ring.push([px + Math.cos(a) * 5, z + Math.sin(a) * 5]); } fence(ring); pens.push([px, z]); }
  const bank = (x0: number, z0: number, x1: number, z1: number, w: number) => { const l = Math.hypot(x1 - x0, z1 - z0), g = new THREE.CylinderGeometry(w, w, l, 10, Math.ceil(l / 5), false, 0, Math.PI * 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { p.setX(i, p.getX(i) * between(r, 0.92, 1.08)); p.setZ(i, p.getZ(i) * 0.36 + between(r, -0.06, 0.06)); } g.rotateX(Math.PI / 2).rotateY(Math.atan2(x1 - x0, z1 - z0)); g.computeVertexNormals(); banks.push(tint(g.translate((x0 + x1) / 2, -0.15, (z0 + z1) / 2).toNonIndexed(), between(r, 0.9, 1.05))); };
  for (const [a, b, c, d] of [[24, -70, 22, -2], [22, 6, 24, 72], [24, -70, 58, -74], [24, 72, 60, 74], [23, -2, 62, 0], [23, 36, 60, 38], [24, -36, 60, -38]] as const) bank(a, b, c, d, 2.4);
  return { stakes: merge(stakes), banks: merge(banks), pens };
}
/** A dugout, 8 m, bows to +z. */
export function canoe(): THREE.BufferGeometry { const g = new THREE.CylinderGeometry(0.42, 0.42, 8, 10, 14, true, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const t = Math.abs(p.getZ(i)) / 4, k = Math.sqrt(1 - Math.min(0.96, t ** 5)); p.setX(i, p.getX(i) * k); p.setY(i, -Math.abs(p.getY(i)) * k + 0.42 + t ** 4 * 0.22); } g.computeVertexNormals(); return tint(g.toNonIndexed(), 0.8); }
export const HOMES = houses();
