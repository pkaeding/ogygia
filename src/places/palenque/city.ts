/** The buildings of the middle of Palenque, in the city's own axes: x to its east, z to its south, the plaza at y = 0. */
import * as THREE from 'three';
import { TOMB, TOP } from '../../core/palenque';
import { merge, put } from '../../engine/stones';
import { Faces } from '../teotihuacan/shapes';
import { skin, sliceShadow, type Slice } from './skin';

export const RED = '#a3341f', DEEP = '#6f2114', BLUE = '#2f8f95', CREAM = '#e0d2b2', DARK = '#120c0a', OCHRE = '#c98a35', FLOOR = '#c98f74';
/** A Palenque house: a gallery of piers in front (+z), a thick back, a roof that leans in, and perhaps a stone comb on its crown. Floor at y = 0. */
export function house(w: number, d: number, h: number, doors: number, { comb = 0, back = false, plain = false }: { comb?: number; back?: boolean; plain?: boolean } = {}): THREE.BufferGeometry {
  const f = new Faces(), gap = w / (doors + 0.62 * (doors + 1)), pier = gap * 0.62, z1 = d / 2, roof = h * 0.62, lean = Math.min(1.7, d * 0.2);
  const row = (z: number) => { for (let i = 0; i <= doors; i++) { const x = -w / 2 + pier / 2 + i * (pier + gap); f.box(x, 0, z - Math.sign(z) * 0.45, pier, h - 0.55, 0.9, RED); if (!plain && z > 0) f.box(x, 0.35, z + 0.02, pier * 0.68, h - 1.3, 0.1, i % 2 ? CREAM : BLUE); } f.box(0, h - 0.55, z - Math.sign(z) * 0.45, w, 0.55, 0.9, RED); };
  row(z1); if (back) row(-z1); else f.box(0, 0, -z1 + 0.45, w, h, 0.9, RED); for (const s of [-1, 1]) f.box(s * (w / 2 - 0.45), 0, 0, 0.9, h, d, RED);
  // The wall between the two vaults, with a dark way through.
  f.box(0, 0, 0, w - 1.8, h, 0.9, DEEP); f.box(0, 0, 0.52, gap * 0.9, h * 0.62, 0.12, DARK, DARK, 0.25); f.box(0, 0.03, 0, w - 1.6, 0.06, d - 1.6, FLOOR, FLOOR, 0.6);
  f.sweep(w, d, [[0, h - 0.05], [-0.55, h], [-0.55, h + 0.22], [-0.05, h + 0.3], [lean, h + roof], [lean - 0.22, h + roof], [lean - 0.22, h + roof + 0.32]], [DEEP, CREAM, CREAM, RED, OCHRE, OCHRE], CREAM);
  if (!plain) { const n = Math.max(2, Math.round(w / 3.4)); for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const x = (-0.5 + (i + 0.5) / n) * (w - 2.6), k = 0.45; f.box(x, h + 0.42 + k * 0.2, s * (d / 2 - lean * 0.42), 1.25, roof * 0.55, lean * 0.7, i % 2 ? BLUE : CREAM); } }
  if (comb) { const y = h + roof + 0.3, W = w * 0.62, n = Math.max(3, Math.round(W / 1.5)); for (const s of [-0.42, 0.42]) { for (let i = 0; i <= n; i++) f.box(-W / 2 + (i * W) / n, y, s, 0.38, comb, 0.3, RED); for (let k = 0; k <= 3; k++) f.box(0, y + (k * (comb - 0.3)) / 3, s, W + 0.3, 0.32, 0.36, k % 2 ? CREAM : BLUE); } f.box(0, y + comb - 0.05, 0, W + 0.5, 0.3, 1.3, OCHRE); }
  return f.build();
}
/** Terraces going up to a flat top, with a stair on the +z side. */
export function mound(w: number, d: number, tw: number, td: number, h: number, n: number, stairW: number, y = 0, out = 0): THREE.BufferGeometry {
  const f = new Faces(), s = h / n, a = (w - tw) / 2 / n, b = (d - td) / 2 / n; for (let i = 0; i < n; i++) { const bat = Math.min(a, b) * 0.36; f.sweep(w - 2 * a * i, d - 2 * b * i, [[0, 0], [bat, s - 0.28], [bat - 0.12, s - 0.28], [bat - 0.12, s]], [RED, CREAM, CREAM], FLOOR, 0.94 + (i % 3) * 0.05, 0, y + i * s, 0); }
  if (stairW) { const run = d / 2 - td / 2 + out; f.stair(stairW, h, run, td / 2 + run + 0.2, Math.round(h / 0.36), y, stairW * 0.13, CREAM); } return f.build();
}
/** The Temple of the Inscriptions, front to -z, middle of the temple over the origin. */
export function inscriptions(): THREE.BufferGeometry {
  const f = new Faces(), low = 2.4; f.sweep(63, 47, [[0, 0], [0.5, low]], [RED], FLOOR, 0.95, 0, -0.02, 2);
  const body = mound(57, 42, 27, 13.5, TOP - 2.4, 8, 9.2, 2.35, 4.4), foot = mound(16, 9, 15, 7.6, 2.4, 1, 12, 0, 2.6).translate(0, 0, 28);
  return merge([f.build(), put(merge([body, foot]), 0, 0, 0, 180), put(house(24, 10, 4.4, 5, { comb: 3.2 }), 0, TOP - 0.05, 0, 180)]);
}
export const mansion = (list: [e: number, y: number, s: number, turn: number, g: THREE.BufferGeometry][]): THREE.BufferGeometry => merge(list.map(([e, y, s, turn, g]) => put(g, e, y, s, turn)));
/** The Palace: a great platform, long galleries round courts, and a tower of four floors. */
export function palace(): THREE.BufferGeometry {
  const H = 8.6, base = new Faces(); base.sweep(74, 92, [[0, 0], [1.1, 2.7], [2.6, 2.7], [3.6, 5.6], [5, 5.6], [5.9, H]], [RED, FLOOR], FLOOR); const stair = (wide: number) => { const q = new Faces(); q.stair(wide, H, 11.5, 11.5, 24, 0, 1.2); return q.build(); };
  const t = new Faces(), T = 7.4; t.box(0, 0, 0, T + 1.6, 2.6, T + 1.6, RED, FLOOR); let y = 2.6; for (let k = 0; k < 3; k++) { const s = T - k * 0.35, h = 3.5; for (const a of [-1, 1]) for (const b of [-1, 1]) t.box(a * (s / 2 - 0.95), y, b * (s / 2 - 0.95), 1.9, h - 0.7, 1.9, RED); t.box(0, y, 0, 2.2, h - 0.7, 2.2, DEEP); t.box(0, y + h - 0.7, 0, s, 0.7, s, RED, FLOOR).box(0, y + h - 0.55, 0, s + 0.7, 0.28, s + 0.7, CREAM); y += h; } t.sweep(T - 0.4, T - 0.4, [[-0.3, y], [1.5, y + 2.4], [1.5, y + 2.7]], [RED, CREAM], CREAM);
  const g = (L: number, d: number, n: number, o = {}) => house(L, d, 3.6, n, o);
  return mansion([[0, 0, 0, 0, base.build()], [-4, 0, -45.6, 180, stair(26)], [-36.6, 0, -8, 90, stair(32)], [-10, H, -1, 0, t.build()],
    [-26.5, H, -16, 90, g(38, 7, 7, { back: true })], [26, H, -18, -90, g(40, 7, 8, { back: true })], [0, H, -36.5, 180, g(46, 6.4, 9)], [-6.4, H, -19, 90, g(24, 8, 5, { back: true, comb: 2 })], [1.5, H, 6, 90, g(24, 7.4, 5)], [13, H, -5, 180, g(16, 8.5, 3, { comb: 2 })], [13.5, H, 11, -90, g(17, 7, 4)], [8, H, 28, 0, g(24, 7.5, 5)], [-31, H, 20, 90, g(16, 6, 3)]]);
}
export interface City { group: THREE.Group; /** Things in the way of the cut. */ temple: THREE.Mesh; slice: Slice }
export const CROSS_Y = 7;
/** Which ground the buildings of the Cross Group stand on, and where. */
export const SPOTS = { cross: { e: 150, s: 66 }, foliated: { e: 176, s: 136 }, sun: { e: 86, s: 112 }, xiii: { e: -104, s: 76 }, skull: { e: -152, s: 80 }, count: { e: -22, s: -180 } } as const;
export function city(): City {
  const group = new THREE.Group(), slice: Slice = { value: -1e6 }, wall = skin(), mesh = (g: THREE.BufferGeometry, m: THREE.Material = wall) => { const q = new THREE.Mesh(g, m); q.castShadow = q.receiveShadow = true; group.add(q); return q; };
  const temple = mesh(inscriptions(), skin({ slice })); temple.position.set(TOMB.e, 0, TOMB.s); temple.customDepthMaterial = sliceShadow(slice);
  const shrine = (w: number, d: number, tw: number, td: number, h: number, n: number, y: number, comb: number, doors = 3): THREE.BufferGeometry => merge([mound(w, d, tw + 3, td + 3, h, n, tw * 0.62, y, 2.5), house(tw, td, 3.7, doors, { comb }).translate(0, y + h, 0)]), at = SPOTS;
  mesh(mansion([[0, 0, 0, 0, palace()], [at.xiii.e, 0, at.xiii.s, 180, shrine(34, 30, 17, 7, 10.5, 4, 0, 0, 5)], [at.skull.e, 0, at.skull.s, 180, shrine(30, 30, 13, 7, 12, 4, 0, 1.8)],
    [at.cross.e, 0, at.cross.s, 0, shrine(46, 44, 14.5, 10.5, 15, 7, CROSS_Y, 4.6)], [at.foliated.e, 0, at.foliated.s, 90, shrine(38, 34, 13.5, 9.5, 12, 5, CROSS_Y, 3.6)], [at.sun.e, 0, at.sun.s, -90, shrine(29, 27, 12.5, 9, 7.6, 4, CROSS_Y, 4.4)],
    [at.count.e, 0, at.count.s, 90, shrine(34, 32, 13, 8, 11, 5, -2, 1.6)], [-52, -2, -196, 180, house(60, 8, 3.6, 9, { plain: true })], [118, CROSS_Y, 172, 180, shrine(24, 20, 11, 7, 5, 3, 0, 1.4)]]));
  // The ball court, and the square altar of the Cross Group's plaza.
  { const b = new Faces(); for (const s of [-1, 1]) b.sweep(9, 24, [[0, 0], [1.4, 3.4]], [RED], FLOOR, 1, 46 + s * 8, 0, -92); b.sweep(9, 9, [[0, 0], [0.2, 1.2]], [RED], FLOOR, 1, 128, CROSS_Y, 122); mesh(b.build()); }
  return { group, temple, slice };
}
