/** Angkor Wat itself, in its own frame: u runs in along the axis (east), v to the right (south), y up from the ground. The middle tower stands at 0, 0. */
import * as THREE from 'three';
import { AXIS } from '../../core/angkor';
import { DEG } from '../../core/vec';
import { merge, put, solid, tint } from '../../engine/stones';
import { bay, box, copy, crossing, hall, join, khmer, parts, place, plinth, run, stairs, tower, type Parts } from './khmer';

/** Measured off the satellite picture, metres from the middle tower: moat outside and inside, and the outer wall (1,024 by 802 m). */
export const MOAT = { u0: -785, u1: 695, v0: -615, v1: 605 }, ISLE = { u0: -600, u1: 520, v0: -461, v1: 466 }, WALL = { u0: -554, u1: 470, v0: -399, v1: 403 };
export const PONDS = [{ u: -248, v: -62, w: 66, d: 46 }, { u: -248, v: 62, w: 66, d: 46 }];
export const FLOOR = { outer: 3.4, second: 11, top: 22 };
const c = Math.cos(AXIS * DEG), s = Math.sin(AXIS * DEG);
/** From the temple's frame to the map's, and back. */
export const out = (u: number, v: number): [number, number] => [u * c - v * s, u * s + v * c];
export const into = (x: number, z: number): [number, number] => [x * c + z * s, -x * s + z * c];

interface Slot { u: number; v: number; y: number; turn: number; sx?: number; sy?: number }
export interface Stuff { wall: THREE.Material; roof: THREE.Material; gilt: THREE.Material }
export const stuff = (): Stuff => ({
  wall: khmer({ coat: '#dcc6a0' }),
  roof: khmer({ colour: '#857d70', course: 0, rib: 0.52, coat: '#a5532f', grown: 0.4, streaks: 0.6, bump: 0.02 }),
  gilt: khmer({ colour: '#938a7b', course: 0.5, long: 1.2, coat: '#e8b24a', gold: 1, streaks: 1 }),
});
export function crowd(p: Parts, m: Stuff, at: readonly Slot[]): THREE.Group {
  const g = new THREE.Group(), o = new THREE.Object3D();
  for (const [list, mat] of [[p.wall, m.wall], [p.roof, m.roof]] as const) { if (!list.length) continue; g.add(slots(merge(list), mat, at, o)); } return g;
}
export function slots(geo: THREE.BufferGeometry, mat: THREE.Material, at: readonly Slot[], o = new THREE.Object3D()): THREE.InstancedMesh {
  const x = new THREE.InstancedMesh(geo, mat, at.length); at.forEach((q, i) => { o.position.set(q.u, q.y, q.v); o.rotation.y = -q.turn * DEG; o.scale.set(q.sx ?? 1, q.sy ?? 1, 1); o.updateMatrix(); x.setMatrixAt(i, o.matrix); });
  x.castShadow = x.receiveShadow = true; x.computeBoundingSphere(); return x;
}
/** A platform with moulded sides, top at `h`. */
export function base(u0: number, u1: number, v0: number, v1: number, h: number, lean = 1.2, y = 0): THREE.BufferGeometry[] {
  const p = plinth(h, lean), w = u1 - u0, d = v1 - v0, u = (u0 + u1) / 2, v = (v0 + v1) / 2, end = (L: number) => run(p, L + lean * 1.9, { ends: false });
  return [put(end(w), u, y, v1), put(end(w), u, y, v0, 180), put(end(d), u1, y, v, -90), put(end(d), u0, y, v, 90), box(w + lean, 0.06, d + lean, u, y + h - 0.05, v)];
}
/** Bays round a rectangle, looking outwards. */
function round(u0: number, u1: number, v0: number, v1: number, y: number, L: number): Slot[] {
  const list: Slot[] = [], side = (a: number, b: number, at: (t: number) => Slot) => { const n = Math.max(1, Math.round((b - a) / L)), k = (b - a) / n; for (let i = 0; i < n; i++) list.push({ ...at(a + (i + 0.5) * k), sx: k / L }); };
  side(u0, u1, (t) => ({ u: t, v: v1, y, turn: 0 })); side(u0, u1, (t) => ({ u: t, v: v0, y, turn: 180 })); side(v0, v1, (t) => ({ u: u1, v: t, y, turn: -90 })); side(v0, v1, (t) => ({ u: u0, v: t, y, turn: 90 })); return list;
}
/** The many-headed serpent that rears at the end of every rail. Faces +x. */
export function nagaHead(): THREE.BufferGeometry {
  const list: THREE.BufferGeometry[] = [], ball = (x: number, y: number, z: number, a: number, b: number, d: number, k = 1) => list.push(tint(new THREE.SphereGeometry(1, 8, 6).scale(a, b, d).translate(x, y, z).toNonIndexed(), k));
  for (let i = 0; i < 6; i++) { const t = i / 5; ball(-0.5 + t * 0.62, 0.72 + t * t * 0.75, 0, 0.26, 0.26, 0.24 + t * 0.12); }
  ball(0.02, 1.75, 0, 0.16, 0.72, 0.72, 0.9);
  for (let i = -3; i <= 3; i++) { const a = i * 0.36, R = 0.78 - Math.abs(i) * 0.03, y = 1.62 + Math.cos(a) * R, z = Math.sin(a) * R * 1.05; ball(0.14, y, z, 0.17, 0.27, 0.15, 1.05); ball(0.32, y + 0.06, z, 0.13, 0.1, 0.09, 1.15); }
  return merge(list);
}
/** A serpent rail from a to b, with a head at either end. */
function rail(u0: number, u1: number, v: number, y: number): THREE.BufferGeometry[] {
  const L = u1 - u0, list = [run([[0.22, 0.66], [0.27, 0.84], [0.17, 1.02], [-0.17, 1.02], [-0.27, 0.84], [-0.22, 0.66]], L, { cuts: 1 })]; put(list[0]!, (u0 + u1) / 2, y, v);
  for (let i = 0, n = Math.round(L / 2.6); i <= n; i++) list.push(box(0.46, 0.68, 0.42, u0 + 0.5 + ((L - 1) * i) / n, y, v, 0.95)); return list;
}

/** The whole temple. */
export function wat(m: Stuff, low: boolean): { group: THREE.Group; heads: number } {
  const g = new THREE.Group(); g.rotation.y = -AXIS * DEG; const wall: THREE.BufferGeometry[] = [], roof: THREE.BufferGeometry[] = [], gilt: THREE.BufferGeometry[] = [];
  const add = (p: Parts) => { wall.push(...p.wall); roof.push(...p.roof); };
  const A = { u0: -127, u1: 88, v0: -93.5, v1: 93.5 }, B = { u0: -66, u1: 49, v0: -50, v1: 50 }, C = 30;

  // ---- three platforms ----
  wall.push(...base(A.u0 - 30, A.u1 + 24, A.v0 - 24, A.v1 + 24, 0.9, 0.5), ...base(A.u0 - 2, A.u1 + 2, A.v0 - 2, A.v1 + 2, 2.5, 1.5, 0.9), ...base(B.u0 - 3, B.u1 + 3, B.v0 - 3, B.v1 + 3, FLOOR.second - FLOOR.outer, 2.6, FLOOR.outer));
  for (let i = 0; i < 3; i++) { const h = (FLOOR.top - FLOOR.second) / 3, k = C + 3.4 + (2 - i) * 2.7; wall.push(...base(-k, k, -k, k, h, 1.5, FLOOR.second + i * h)); }
  // Twelve stairs, as steep as ladders, to the top.
  for (let q = 0; q < 4; q++) for (const at of [-23, 0, 23]) { const st = stairs(at ? 3 : 4, FLOOR.top - FLOOR.second, 8.4, 32), [u, v] = q === 0 ? [at, C + 12.6] : q === 1 ? [-C - 12.6, at] : q === 2 ? [at, -C - 12.6] : [C + 12.6, at]; wall.push(put(st, u, FLOOR.second, v, q * 90)); }
  for (const q of [0, 1, 2, 3]) for (const at of [-1, 0, 1]) { const lon = q % 2 === 0, [e0, off] = lon ? [q === 0 ? B.v1 : -B.v0, at * 38 - 8] : [q === 3 ? B.u1 : -B.u0, at * 33]; wall.push(put(stairs(3, FLOOR.second - FLOOR.outer, 7, 16), lon ? off : (q === 3 ? 1 : -1) * (e0 + 9.6), FLOOR.outer, lon ? (q === 0 ? 1 : -1) * (e0 + 9.6) : off, q * 90)); }

  // ---- galleries ----
  const L = 3.1, open = bay(L), shut = bay(L, { open: false });
  g.add(crowd(open, m, [...round(A.u0, A.u1, A.v0, A.v1, FLOOR.outer, L), ...[-115, 115].flatMap((v) => { const n = 24; return Array.from({ length: n }, (_, i): Slot => ({ u: WALL.u0, v: Math.sign(v) * (40 + (i + 0.5) * (72 / n)), y: 1.6, turn: 90, sx: 72 / n / L })); })]));
  // The cross-shaped cloister between the first gallery and the second.
  const cloister: Slot[] = []; for (const v of [-21, 0, 21]) for (let i = 0; i < 15; i++) for (const t of v ? [v > 0 ? 180 : 0] : [0, 180]) cloister.push({ u: A.u0 + 7 + (i + 0.5) * 3.2, v: v + (v ? 0 : t ? -1.2 : 1.2), y: FLOOR.outer + (FLOOR.second - FLOOR.outer) * 0.12, turn: t, sx: 3.2 / L });
  g.add(crowd(shut, m, [...round(B.u0, B.u1, B.v0, B.v1, FLOOR.second, L), ...round(-C, C, -C, C, FLOOR.top, L), ...cloister,
    ...[0, 90, 180, 270].flatMap((turn) => Array.from({ length: 6 }, (_, i): Slot => { const d = 9 + i * 3.1, k = turn * DEG; return { u: Math.round(Math.cos(k)) * d, v: Math.round(Math.sin(k)) * d, y: FLOOR.top, turn }; }))]));

  // ---- gates and corner pavilions ----
  const gate = (u: number, v: number, y: number, size: number, arms: [number, number, number, number], steps = 2) => add(place(crossing(5 * size, 4.6 * size, 3.2 * size, arms, steps), u, y, v));
  for (const [u, v] of [[A.u0, A.v0], [A.u1, A.v0], [A.u1, A.v1], [A.u0, A.v1]] as const) gate(u, v, FLOOR.outer, 1.2, [6, 6, 6, 6]);
  gate(A.u0, 0, FLOOR.outer, 1.45, [7, 6, 7, 9], 3); gate(A.u0, -23, FLOOR.outer, 1.15, [4, 4, 4, 6]); gate(A.u0, 23, FLOOR.outer, 1.15, [4, 4, 4, 6]);
  gate(A.u1, 0, FLOOR.outer, 1.35, [6, 8, 6, 5]); gate(-8, A.v0, FLOOR.outer, 1.25, [8, 5, 5, 5]); gate(-8, A.v1, FLOOR.outer, 1.25, [5, 5, 8, 5]);
  for (const [u, v] of [[B.u0, 0], [B.u1, 0], [-8, B.v0], [-8, B.v1]] as const) gate(u, v, FLOOR.second, 1.1, [5, 5, 5, 5]);
  for (const [u, v] of [[C, 0], [-C, 0], [0, C], [0, -C]] as const) gate(u, v, FLOOR.top, 1.1, [4, 4, 4, 4], 1);

  // ---- five towers, and what is left of the lesser ones ----
  const t9 = low ? 8 : 9; add(place(crossing(5.6, 6.2, 4.2, [8.5, 8.5, 8.5, 8.5], 2), 0, FLOOR.top + 1.2, 0)); gilt.push(put(tower(7.6, 43, 15.5, { tiers: t9 }), 0, FLOOR.top, 0));
  const four = tower(5.7, 31.5, 10.5, { tiers: t9 }); g.add(slots(four, m.gilt, ([[C, C], [C, -C], [-C, C], [-C, -C]] as const).map(([u, v]) => ({ u, v, y: FLOOR.top, turn: 0 }))));
  for (const [u, v] of [[C, C], [C, -C], [-C, C], [-C, -C]] as const) add(place(crossing(4.4, 4.6, 3.2, [6.6, 6.6, 6.6, 6.6], 1), u, FLOOR.top + 0.6, v));
  g.add(slots(tower(5.2, 24, 8.5, { tiers: 8, keep: 0.5 }), m.gilt, ([[B.u0, B.v0], [B.u1, B.v0], [B.u1, B.v1], [B.u0, B.v1]] as const).map(([u, v]) => ({ u, v, y: FLOOR.second, turn: 0 }))));
  g.add(slots(tower(6, 26, 9.5, { tiers: 8, keep: 0.42 }), m.gilt, [-33, 0, 33].map((v) => ({ u: WALL.u0, v, y: 1.6, turn: 0, sy: v ? 0.88 : 1 }))));

  // ---- the west gate, its long front, and the other gates ----
  wall.push(...base(WALL.u0 - 6, WALL.u0 + 6, -118, 118, 1.6, 0.7)); gate(WALL.u0, 0, 1.6, 1.35, [8, 9, 8, 9], 2); gate(WALL.u0, 33, 1.6, 1.1, [6, 7, 6, 7]); gate(WALL.u0, -33, 1.6, 1.1, [6, 7, 6, 7]); for (const v of [-114, 114]) add(place(join(hall(7, 8, 4, 16), place(hall(7, 8, 4, 16), 0, 0, 0, 0)), WALL.u0 - 8, 0.6, v, 90));
  gate(WALL.u1, 0, 0.6, 1.3, [7, 8, 7, 8]); gate(-42, WALL.v0, 0.6, 1.3, [8, 7, 8, 7]); gate(-42, WALL.v1, 0.6, 1.3, [8, 7, 8, 7]);
  const fence = (u0: number, u1: number, v0: number, v1: number) => wall.push(box(Math.max(1, u1 - u0), 4.2, Math.max(1, v1 - v0), (u0 + u1) / 2, 0, (v0 + v1) / 2, 0.72), box(Math.max(1.5, u1 - u0), 0.45, Math.max(1.5, v1 - v0), (u0 + u1) / 2, 4.2, (v0 + v1) / 2, 0.85));
  fence(WALL.u0, WALL.u1, WALL.v0, WALL.v0); fence(WALL.u0, WALL.u1, WALL.v1, WALL.v1); for (const [a, b] of [[WALL.v0, -120], [120, WALL.v1]] as const) fence(WALL.u0, WALL.u0, a, b); fence(WALL.u1, WALL.u1, WALL.v0, -20); fence(WALL.u1, WALL.u1, 20, WALL.v1);

  // ---- the way in ----
  const deck = 1.5, w = 5.2, stops = [-535, -478, -421, -364, -307, -250, -196]; wall.push(...base(-545, -186, -w, w, deck, 0.5));
  for (let i = 0; i < stops.length - 1; i++) for (const v of [-w + 0.4, w - 0.4]) wall.push(...rail(stops[i]! + 4, stops[i + 1]! - 4, v, deck));
  for (const u of stops.slice(1, -1)) for (const side of [1, -1]) { wall.push(...base(u - 3, u + 3, side > 0 ? w : -w - 3, side > 0 ? w + 3 : -w, deck, 0.4), put(stairs(4, deck, 1.7, 5), u, 0, side * (w + 4.9), side > 0 ? 0 : 180)); }
  wall.push(...base(-186, -132, -9, 9, 2.4, 0.8), ...base(-172, -152, -22, 22, 2.4, 0.8), put(stairs(6, 0.9, 2, 3), -188.2, deck, 0, 90)); for (const v of [-21, 21]) wall.push(...rail(-171, -153, v, 2.4));
  wall.push(...base(MOAT.u0 - 6, -597, -6, 6, 2.2, 0.4, -1.0)); for (const v of [-5.5, 5.5]) wall.push(...rail(MOAT.u0, -600, v, 1.2));
  const heads: Slot[] = []; const pair = (u: number, y: number, turn: number, half: number) => { for (const v of [-half, half]) heads.push({ u, v, y, turn }); };
  for (let i = 0; i < stops.length - 1; i++) { pair(stops[i]! + 3.8, deck, 180, w - 0.4); pair(stops[i + 1]! - 3.8, deck, 0, w - 0.4); } pair(MOAT.u0, 1.2, 180, 5.5); pair(-600, 1.2, 0, 5.5); for (const v of [-21, 21]) heads.push({ u: -171, v, y: 2.4, turn: 180 }, { u: -153, v, y: 2.4, turn: 0 });
  g.add(slots(nagaHead(), m.wall, heads));

  // ---- libraries, and the stone lips of the ponds and the moat ----
  for (const v of [-62, 62]) { wall.push(...base(-352, -318, v - 9, v + 9, 3, 1)); add(place(crossing(5.6, 5, 3.4, [6, 14, 6, 14]), -335, 3, v)); for (const [q, d] of [[0, 9], [180, -9]] as const) wall.push(put(stairs(3, 3, 3.4, 7), -335, 0, v + d + Math.sign(d) * 4.2, q)); }
  const steps = (u0: number, u1: number, v0: number, v1: number, out: number, n: number, y0: number) => { const o = (i: number) => out * (0.4 + i * 0.7); for (let i = 0; i < n; i++) { const k = o(i), y = y0 - (i + 1) * 0.42, h = 0.42 + 0.3; for (const [a, b, e, f] of [[u0 - k, u1 + k, v0 - k, v0 - k], [u0 - k, u1 + k, v1 + k, v1 + k], [u0 - k, u0 - k, v0 - k, v1 + k], [u1 + k, u1 + k, v0 - k, v1 + k]] as const) wall.push(box(Math.max(0.9, b - a), h, Math.max(0.9, f - e), (a + b) / 2, y, (e + f) / 2, 0.8 + (i % 2) * 0.12)); } };
  for (const p of PONDS) steps(p.u - p.w / 2, p.u + p.w / 2, p.v - p.d / 2, p.v + p.d / 2, -1, 4, 0.1); steps(MOAT.u0, MOAT.u1, MOAT.v0, MOAT.v1, -1, 4, 0.1); steps(ISLE.u0, ISLE.u1, ISLE.v0, ISLE.v1, 1, 4, 0.1);

  g.add(solid(merge(wall), m.wall), solid(merge(roof), m.roof), solid(merge(gilt), m.gilt)); void copy; void parts; return { group: g, heads: heads.length };
}
