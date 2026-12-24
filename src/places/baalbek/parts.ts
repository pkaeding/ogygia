/** Columns, mouldings and roofs of the temples, the capstans, and three things to weigh a stone by. */
import * as THREE from 'three';
import type { Rng } from '../../core/rng';
import { dress } from '../../engine/dress';
import { block, boulder, merge, put, tint } from '../../engine/stones';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** A pole from one point to another. */
export function pole(a: THREE.Vector3, b: THREE.Vector3, r0: number, r1 = r0, sides = 6): THREE.BufferGeometry {
  const d = new THREE.Vector3().subVectors(b, a), l = d.length();
  return new THREE.CylinderGeometry(r1, r0, l, sides).applyMatrix4(new THREE.Matrix4().compose(a.clone().addScaledVector(d, 0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))).toNonIndexed();
}
const flatBox = (w: number, h: number, d: number, x = 0, y = 0, z = 0, shade = 1) => tint(new THREE.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed(), shade);

/** An unfluted Corinthian column with its foot at 0: base, three drums, two rows of leaves and the plate on top. */
export function column(H: number, D: number, sides = 18): THREE.BufferGeometry {
  const R = D / 2, base = H * 0.05, cap = D * 1.12, s0 = base, s1 = H - cap, parts: THREE.BufferGeometry[] = [], lathe = (p: [number, number][], shade: number, n = sides) => parts.push(tint(new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), n).toNonIndexed(), shade));
  parts.push(flatBox(D * 1.36, base * 0.34, D * 1.36, 0, base * 0.17, 0, 0.94));
  lathe([[R * 1.3, base * 0.34], [R * 1.36, base * 0.48], [R * 1.3, base * 0.62], [R * 1.12, base * 0.68], [R * 1.12, base * 0.78], [R * 1.2, base * 0.86], [R * 1.12, base * 0.96], [R * 1.02, base]], 0.96);
  // Three drums, with a fine dark joint between them.
  const wide = (t: number) => R * (1 - 0.13 * t * t), cuts = [0, 0.31, 0.65, 1];
  for (let k = 0; k < 3; k++) { const a = cuts[k]!, b = cuts[k + 1]!, p: [number, number][] = []; for (let i = 0; i <= 3; i++) { const t = a + ((b - a) * i) / 3; p.push([wide(t), s0 + (s1 - s0) * t]); } p[0]![1] += 0.02; if (k < 2) p[3]![1] -= 0.02; lathe([[p[0]![0] * 0.97, p[0]![1] - 0.02], ...p, [p[3]![0] * 0.97, p[3]![1] + 0.02]], [1, 0.95, 1.04][k]!); }
  const r = wide(1); lathe([[r * 0.95, s1 - 0.01], [r * 1.08, s1], [r * 1.08, s1 + cap * 0.05], [r * 0.95, s1 + cap * 0.07], [r * 0.95, s1 + cap * 0.55], [r * 1.2, s1 + cap * 0.88]], 0.72);
  for (const [row, n, y0, high, out] of [[0, 8, 0.05, 0.42, 0.34], [1, 8, 0.2, 0.52, 0.42], [2, 4, 0.5, 0.42, 0.62]] as const) for (let i = 0; i < n; i++) {
    const g = new THREE.PlaneGeometry(r * (row === 2 ? 0.42 : 0.74), cap * high, 2, 4), p = g.getAttribute('position');
    for (let k = 0; k < p.count; k++) { const t = p.getY(k) / (cap * high) + 0.5, x = p.getX(k); p.setXYZ(k, x * (1 - 0.5 * t * t), cap * (y0 + high * (t < 0.85 ? t : 0.85 - (t - 0.85) * 0.9)), r * 0.98 + out * r * t ** 3 - Math.abs(x) * 0.28); }
    g.computeVertexNormals(); parts.push(tint(g.rotateY(((i + (row === 1 ? 0.5 : 0) + (row === 2 ? 0.5 : 0)) / n) * Math.PI * 2).translate(0, s1, 0).toNonIndexed(), row === 1 ? 1.02 : 0.95));
  }
  parts.push(flatBox(D * 1.28, cap * 0.12, D * 1.28, 0, H - cap * 0.06, 0, 1.03));
  return merge(parts);
}
/** The beam over the columns, `L` long along x, foot at 0. Outer face towards +z. */
export function beam(L: number, H: number, half: number, ends = 0): THREE.BufferGeometry {
  const out: [number, number][] = [[1, 0], [1, 0.12], [1.05, 0.12], [1.05, 0.23], [1.1, 0.23], [1.1, 0.33], [1.24, 0.36], [1.24, 0.38], [1.02, 0.39], [1.04, 0.58], [1.3, 0.62], [1.3, 0.68], [1.75, 0.72], [1.78, 0.82], [2.02, 0.92], [2.05, 1]];
  const s = new THREE.Shape([...out.map(([x, y]) => new THREE.Vector2(x * half, y * H)), new THREE.Vector2(-half, H), new THREE.Vector2(-half, 0)]);
  const parts = [tint(new THREE.ExtrudeGeometry(s, { depth: L + ends * 2, bevelEnabled: false }).translate(0, 0, -L / 2 - ends).rotateY(-Math.PI / 2), 1)];
  const n = Math.round(L / (half * 0.62)); for (let i = 0; i < n; i++) parts.push(flatBox(half * 0.36, H * 0.055, half * 0.3, ((i + 0.5) / n - 0.5) * L, H * 0.655, half * 1.42, 1.02));
  // Lions’ heads and brackets along the frieze and gutter.
  const m = Math.round(L / (half * 2.1)); for (let i = 0; i < m; i++) { const x = ((i + 0.5) / m - 0.5) * L; parts.push(flatBox(half * 0.34, H * 0.17, half * 0.34, x, H * 0.49, half * 1.12, 0.95), tint(new THREE.IcosahedronGeometry(half * 0.24, 0).translate(x, H * 0.9, half * 2.02), 0.9)); }
  return merge(parts);
}
export interface TempleSpec { w: number; d: number; front: number; side: number; column: number; dia: number; beam: number; inset: number; rise: number }
/** Where the columns of a temple stand: u along it, v across, with the side each belongs to. */
export function ring({ w, d, front, side, inset }: TempleSpec): { x: number; z: number; i: number; edge: 's' | 'n' | 'w' | 'e' }[] {
  const W = w / 2 - inset, D = d / 2 - inset, out: { x: number; z: number; i: number; edge: 's' | 'n' | 'w' | 'e' }[] = [];
  for (let i = 0; i < side; i++) { const x = -W + (2 * W * i) / (side - 1); out.push({ x, z: D, i, edge: 's' }, { x, z: -D, i, edge: 'n' }); }
  for (let i = 1; i < front - 1; i++) { const z = -D + (2 * D * i) / (front - 1); out.push({ x: -W, z, i, edge: 'w' }, { x: W, z, i, edge: 'e' }); }
  return out;
}
/** Beams all round and a tiled roof with a gable at each end, standing on the columns: foot at the column tops. */
export function lid(t: TempleSpec): { stone: THREE.BufferGeometry; tiles: THREE.BufferGeometry } {
  const h = t.dia * 0.5, W = t.w - 2 * t.inset, D = t.d - 2 * t.inset, H = t.beam, over = h * 2.05, stone: THREE.BufferGeometry[] = [], tiles: THREE.BufferGeometry[] = [];
  stone.push(beam(W, H, h, h * 1.7).translate(0, 0, D / 2), beam(W, H, h, h * 1.7).rotateY(Math.PI).translate(0, 0, -D / 2), beam(D, H, h, h * 1.7).rotateY(Math.PI / 2).translate(W / 2, 0, 0), beam(D, H, h, h * 1.7).rotateY(-Math.PI / 2).translate(-W / 2, 0, 0));
  const half = D / 2 + over, a = Math.atan2(t.rise, half), l = Math.hypot(t.rise, half) + 0.3, long = W + over * 2;
  for (const e of [1, -1]) {
    const tri = new THREE.Shape([new THREE.Vector2(-half + 1, 0), new THREE.Vector2(half - 1, 0), new THREE.Vector2(0, t.rise - 0.4)]);
    stone.push(tint(new THREE.ExtrudeGeometry(tri, { depth: 0.8, bevelEnabled: false }).rotateY(Math.PI / 2).translate(e * (W / 2 + 0.1) - 0.4, H, 0), 0.9));
    for (const s of [1, -1]) for (const [q, up, out] of [[0.55, -0.35, 1.6], [0.4, 0.12, 2.05]] as const) stone.push(tint(new THREE.BoxGeometry(h * out, q, l).rotateX(s * a).translate(e * (W / 2 + (h * out) / 2), H + t.rise / 2 + up, (s * half) / 2).toNonIndexed(), 1.02));
    stone.push(tint(new THREE.CylinderGeometry(0.2, 0.9, 1.8, 6).translate(e * (W / 2 + h * 1.4), H + t.rise + 0.9, 0).toNonIndexed(), 1));
  }
  for (const s of [1, -1]) {
    const slab = (g: THREE.BufferGeometry, x: number, up: number) => g.rotateX(s * a).translate(x, H + t.rise / 2 + up, (s * half) / 2).toNonIndexed();
    tiles.push(tint(slab(new THREE.BoxGeometry(long, 0.24, l), 0, 0.12), 1)); const n = Math.round(long / 1.15); for (let i = 0; i <= n; i++) tiles.push(tint(slab(new THREE.BoxGeometry(0.26, 0.2, l), (i / n - 0.5) * long, 0.34), i % 2 ? 1.12 : 0.95));
  }
  tiles.push(tint(new THREE.CylinderGeometry(0.35, 0.35, long, 6).rotateZ(Math.PI / 2).translate(0, H + t.rise + 0.35, 0).toNonIndexed(), 1.05));
  return { stone: merge(stone), tiles: merge(tiles) };
}

const OAK = '#8f7a5c', DARK = '#66523c', ROPE = '#c9ac74';
/** The frame and drum of a capstan. The rope comes to it from +z. The bars are separate: they sit on top at 1.15 m. */
export function capstan(): { frame: THREE.BufferGeometry; drum: THREE.BufferGeometry } {
  const oak = new THREE.Color(OAK), dark = new THREE.Color(DARK), f: THREE.BufferGeometry[] = [], bar = (w: number, h: number, d: number, x: number, y: number, z: number, c = oak) => f.push(tint(new THREE.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed(), c));
  for (const s of [1, -1]) { bar(0.26, 0.26, 3.2, s * 0.62, 0.13, 0); bar(0.2, 0.62, 0.2, s * 0.62, 0.5, 0.5, dark); bar(0.2, 0.62, 0.2, s * 0.62, 0.5, -0.5, dark); bar(0.16, 0.14, 1.2, s * 0.62, 0.84, 0); f.push(tint(pole(V(s * 0.62, 0, -1.45), V(s * 0.72, 0.8, -1.7), 0.08), dark)); }
  bar(1.5, 0.16, 0.3, 0, 0.84, 0); bar(1.5, 0.2, 0.26, 0, 0.14, 1.3); bar(1.5, 0.2, 0.26, 0, 0.14, -1.3);
  const d = [tint(new THREE.CylinderGeometry(0.25, 0.25, 1.3, 12).translate(0, 0.7, 0).toNonIndexed(), dark), tint(new THREE.CylinderGeometry(0.34, 0.34, 0.3, 10).translate(0, 1.2, 0).toNonIndexed(), oak)];
  for (let i = 0; i < 4; i++) d.push(tint(new THREE.TorusGeometry(0.28, 0.035, 5, 14).rotateX(Math.PI / 2).translate(0, 0.38 + i * 0.075, 0).toNonIndexed(), new THREE.Color(ROPE)));
  return { frame: merge(f), drum: merge(d) };
}
/** A pulley block: cheeks, wheels and a hook of rope. Ropes leave towards +z. */
export function pulley(): THREE.BufferGeometry {
  const oak = new THREE.Color(DARK), g = [-0.21, -0.07, 0.07, 0.21].map((x) => tint(new THREE.CylinderGeometry(0.34, 0.34, 0.06, 10).rotateZ(Math.PI / 2).translate(x, 0, 0).toNonIndexed(), oak));
  g.push(tint(new THREE.CylinderGeometry(0.05, 0.05, 0.62, 6).rotateZ(Math.PI / 2).toNonIndexed(), new THREE.Color('#8c6236'))); return merge(g);
}
export const plain = (rough = 1) => dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough }));

/** A big bull, 3.3 m at the shoulder, facing +z. */
export function elephant(r: Rng): THREE.BufferGeometry {
  const hide = new THREE.Color('#948b82'), p: THREE.BufferGeometry[] = [], blob = (s: number, x: number, y: number, z: number, sx: number, sy: number, sz: number, k = 1) => p.push(tint(boulder(s, r, { rough: 0.05, flat: 1, detail: 1 }).scale(sx, sy, sz).translate(x, y, z).toNonIndexed(), hide.clone().multiplyScalar(k)));
  blob(2.4, 0, 2.25, -0.35, 0.95, 1, 1.55); blob(1.5, 0, 2.75, 1.85, 0.85, 1.05, 0.9);
  for (const [x, z] of [[0.55, 0.95], [-0.55, 0.95], [0.55, -1.5], [-0.55, -1.5]] as const) p.push(tint(new THREE.CylinderGeometry(0.33, 0.27, 1.8, 7).translate(x, 0.9, z).toNonIndexed(), hide.clone().multiplyScalar(0.92)));
  const trunk = [V(0, 2.55, 2.35), V(0, 1.9, 2.85), V(0, 1.1, 2.95), V(0, 0.35, 3.15)]; trunk.slice(1).forEach((b, i) => p.push(tint(pole(trunk[i]!, b, 0.3 - i * 0.07, 0.23 - i * 0.07, 7), hide)));
  for (const s of [1, -1]) { p.push(tint(new THREE.CylinderGeometry(0.72, 0.5, 0.07, 9).scale(1, 1, 1.25).rotateZ(Math.PI / 2 + s * 0.25).rotateY(s * 0.55).translate(s * 0.95, 2.7, 1.45).toNonIndexed(), hide.clone().multiplyScalar(0.85))); p.push(tint(pole(V(s * 0.3, 2.2, 2.3), V(s * 0.45, 1.55, 3.05), 0.08, 0.03, 5), new THREE.Color('#e6dcc4'))); }
  p.push(tint(pole(V(0, 2.5, -2.1), V(0, 1.2, -2.35), 0.06, 0.04, 4), hide));
  return merge(p);
}
/** An articulated lorry, 16.5 m long, nose towards +z. */
export function lorry(): THREE.BufferGeometry {
  const p: THREE.BufferGeometry[] = [], box = (w: number, h: number, d: number, x: number, y: number, z: number, c: string) => p.push(tint(new THREE.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed(), new THREE.Color(c)));
  box(2.5, 2.8, 13.4, 0, 2.55, -1.4, '#dcd8cc'); box(2.5, 0.35, 13, 0, 1, -1.4, '#39393a'); box(2.45, 2.6, 2.1, 0, 2.05, 6.9, '#a8402f'); box(2.3, 0.95, 0.1, 0, 2.6, 7.96, '#20282e'); box(2.3, 0.7, 0.12, 0, 1, 7.97, '#2c2c2d');
  for (const z of [6.9, 3.9, -4.6, -5.9, -7.2]) for (const s of [1, -1]) p.push(tint(new THREE.CylinderGeometry(0.5, 0.5, 0.34, 10).rotateZ(Math.PI / 2).translate(s * 1.08, 0.5, z).toNonIndexed(), new THREE.Color('#1f1f20')));
  return merge(p);
}
/** An A380: 73 m long, 80 m across, 24 m to the top of the fin, nose towards +z. */
export function airliner(): THREE.BufferGeometry {
  const white = new THREE.Color('#e9e9e6'), dark = new THREE.Color('#39424c'), red = new THREE.Color('#9d2f2a'), p: THREE.BufferGeometry[] = [];
  p.push(tint(new THREE.LatheGeometry(([[0, 36.4], [1.6, 35], [3, 31.5], [3.55, 26], [3.55, -12], [2.6, -24], [1.1, -33], [0.2, -36.3]] as [number, number][]).reverse().map(([x, y]) => new THREE.Vector2(x, y)), 20).scale(1, 1, 1.18).rotateX(Math.PI / 2).translate(0, 6.2, 0).toNonIndexed(), white));
  const plate = (q: [number, number][], y: number, up: number, c: THREE.Color, thick: number) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(q.map(([x, z]) => new THREE.Vector2(x, -z))), { depth: thick, bevelEnabled: false }).rotateX(-Math.PI / 2), a = g.getAttribute('position'); for (let i = 0; i < a.count; i++) a.setY(i, a.getY(i) + y + Math.abs(a.getX(i)) * up); g.computeVertexNormals(); p.push(tint(g, c)); };
  for (const s of [1, -1]) {
    plate([[s * 2, 14], [s * 14, 4], [s * 39.8, -14], [s * 39.8, -17.5], [s * 13, -8], [s * 2, -8]], 4, 0.12, white, 0.9); plate([[s * 0.8, -24.5], [s * 15, -33.5], [s * 15, -36], [s * 0.8, -32]], 8.4, 0.1, white, 0.4);
    for (const [x, z] of [[14.5, 5.5], [25.5, -2.5]] as const) p.push(tint(new THREE.CylinderGeometry(1.7, 1.3, 5.6, 14).rotateX(Math.PI / 2).translate(s * x, 3.4, z).toNonIndexed(), white), tint(new THREE.CylinderGeometry(1.4, 1.4, 0.1, 14).rotateX(Math.PI / 2).translate(s * x, 3.4, z + 2.86).toNonIndexed(), dark));
    for (const y of [5.3, 7.9]) for (let i = 0; i < 40; i++) p.push(tint(new THREE.BoxGeometry(0.08, 0.36, 0.3).translate(s * (y > 6 ? 3.42 : 3.5), y, 25 - i * 0.98).toNonIndexed(), dark));
    for (const z of [1, -4]) p.push(tint(pole(V(s * 4.5, 0.6, z), V(s * 4.5, 4, z), 0.3), dark), tint(new THREE.CylinderGeometry(0.7, 0.7, 1.8, 12).rotateZ(Math.PI / 2).translate(s * 4.5, 0.7, z).toNonIndexed(), dark));
  }
  const fin = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(23, 0), new THREE.Vector2(33, 13.8), new THREE.Vector2(37.5, 13.8), new THREE.Vector2(34, 0)]), { depth: 0.6, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-0.3, 10.2, 0); p.push(tint(fin, red));
  p.push(tint(pole(V(0, 0.5, 29), V(0, 3, 29), 0.25), dark), tint(new THREE.CylinderGeometry(0.6, 0.6, 0.9, 12).rotateZ(Math.PI / 2).translate(0, 0.6, 29).toNonIndexed(), dark), tint(new THREE.BoxGeometry(4, 0.8, 0.6).translate(0, 8.6, 33).toNonIndexed(), dark));
  return merge(p);
}
/** A dressed megalith lying along x, its foot at 0. */
export const megalith = (l: number, h: number, d: number, r: Rng, parts = 12, shade = 1) => block(l, h, d, r, { round: 0.1, rough: 0.035, parts, shade });
/** Fallen stones from a temple: drums, blocks, a capital on its side. */
export function fallen(r: Rng, D: number): THREE.BufferGeometry[] {
  return [tint(new THREE.CylinderGeometry(D / 2, D / 2, D * 1.6, 16, 2).rotateZ(Math.PI / 2).translate(0, D / 2 - 0.15, 0).toNonIndexed(), 0.96), block(D * 1.3, D * 0.7, D * 0.8, r, { rough: 0.05, parts: 4 }).toNonIndexed(), put(block(D * 1.9, D * 0.6, D * 0.7, r, { rough: 0.05, parts: 4 }), 0, 0, 0, 0, 0, 9).toNonIndexed()];
}
