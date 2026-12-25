/** Above ground: a temple as at Tarxien, and bare rock with cart ruts. */
import * as THREE from 'three';
import { between, rng, type Rng } from '../../core/rng';
import { smooth } from '../../core/vec';
import { stone } from '../../engine/dress';
import type { Kit } from '../../engine/kit';
import { grass, many, spots, trees, type Spot } from '../../engine/scatter';
import { block, boulder, merge, put, solid, tint } from '../../engine/stones';
import { RUTS, TEMPLE } from '../../core/hypogeum';
import { person } from './rooms';

/** The same bodies as below ground, out in the sun. 0 faces away from a visitor to the south. */
const folk = (pose: Parameters<typeof person>[0], cloth: string, at: Spot[], low: boolean): THREE.InstancedMesh => many(person(pose, cloth, low ? 0.03 : 0.018), stone({ colour: '#ffffff', contrast: 0.15, size: 0.4, bump: 0 }), at.map((q) => ({ ...q, turn: (q.turn ?? 0) + 180 })), { shade: 0.12 });

/** A concave front with a doorway of trilithons, a bench at its foot, and the walls behind it. Faces south. */
export function temple(kit: Kit, low: boolean): THREE.Group {
  const r = rng('tarxien'), g = new THREE.Group(), pale = stone({ colour: '#d3b98c', contrast: 0.42, size: 1.5, bump: 0.03, streaks: 0.45, beds: 0.3 }), grey = stone({ colour: '#a59a82', contrast: 0.5, size: 1.6, bump: 0.03, growth: 0.2 }), y0 = kit.height(TEMPLE.x, TEMPLE.z), parts: THREE.BufferGeometry[] = [], back: THREE.BufferGeometry[] = [];
  // The front runs along an arc: middle drawn in, arms reaching out to you.
  const HALF = 13.5, R = 17, on = (u: number, y: number, w: number, h: number, d: number, out = 0, look = {}) => { const t = u / R, q = R - out; parts.push(put(block(w * 1.02, h, d, r, { round: 0.07, rough: 0.012, parts: low ? 3 : 5, shade: between(r, 0.84, 1.1), ...look }), q * Math.sin(t), y, R - q * Math.cos(t), (t * 180) / Math.PI)); };
  for (const s of [-1, 1]) { let u = 1.75; while (u < HALF) { const w = between(r, 1.05, 1.6), h = 2.55 + 0.35 * Math.sin(u * 2.1) * 0.4; on(s * (u + w / 2), 0, w - 0.03, h, 0.75); u += w; } on(s * (HALF + 0.35), 0, 1.2, 3.6, 1.15, -0.1); }
  // Courses above, each a little proud of the one below towards the top.
  let y = 2.62; for (let c = 0; c < 6; c++) { const h = c === 5 ? 0.62 : between(r, 0.42, 0.52), out = c < 3 ? 0 : (c - 2) * 0.12; let u = -HALF + between(r, 0, 0.5); while (u < HALF - 0.2) { const w = between(r, 1.1, 2.3); if (!(Math.abs(u + w / 2) < 2.2 && c < 1)) on(u + w / 2, y, w - 0.03, h - 0.02, 0.85, out); u += w; } y += h; }
  // Doorway: a trilithon inside a trilithon, and a passage behind.
  for (const s of [-1, 1]) { on(s * 1.42, 0, 0.7, 2.62, 1.2, 0.15); on(s * 0.93, 0, 0.36, 2.0, 0.9, 0.0); on(s * 0.95, 0, 0.4, 2.0, 1.6, -1.5); } on(0, 2.62, 3.9, 0.55, 1.15, 0.12); on(0, 2.0, 2.3, 0.45, 0.95, 0); on(0, 2.0, 2.3, 0.45, 1.6, -1.5); on(0, -0.12, 1.5, 0.2, 1.4, 0.2);
  for (const s of [-1, 1]) { let u = 2.0; while (u < HALF - 0.4) { const w = between(r, 1.3, 2.0); on(s * (u + w / 2), 0, w - 0.04, 0.42, 0.62, 0.66, { round: 0.16 }); u += w; } }
  // The outer wall behind, of rough coralline slabs, and a roof of beams and clay whose true form nobody knows.
  for (let i = 0; i < 40; i++) { const a = Math.PI * (i / 39), x = Math.cos(a) * 13.6, z = 3.6 - Math.sin(a) * 17; const h = between(r, 3.0, 4.2); back.push(put(block(between(r, 1.3, 2.1), h, 0.8, r, { round: 0.25, rough: 0.07, parts: 3 }), x, 0, z, 90 - (a * 180) / Math.PI + 90)); }
  const roof = tint(new THREE.SphereGeometry(1, 40, 10, 0, 6.2832, 0, 1.5).scale(13.6, 1.5, 9.2).translate(0, 3.9, -8.6)); const dark = tint(new THREE.BoxGeometry(2.2, 2.6, 0.2).translate(0, 1.2, -5.2), 0.12);
  // Round stones, as lie at the temples today, and a tall one before the door.
  for (let i = 0; i < 9; i++) back.push(put(boulder(0.26, r, { detail: 2, flat: 1 }), 7.5 + between(r, -1.4, 1.4), 0.2, 8.5 + between(r, -1, 1))); const post = put(block(0.9, 3.1, 0.55, r, { round: 0.25, rough: 0.05, taper: 0.8 }), 8.6, -0.1, 10.6, 20); const glow = new THREE.PointLight('#ff9a4a', 14, 9, 2); glow.position.set(0, 1.1, -2.9);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(17, 48).rotateX(-Math.PI / 2).scale(1, 1, 0.78).translate(0, 0.03, 7.5), stone({ colour: '#cdb68c', contrast: 0.35, size: 2.4, bump: 0.02 })); tint(floor.geometry); floor.receiveShadow = true;
  g.add(solid(merge(parts), pale), solid(merge([...back, post]), grey), solid(roof, stone({ colour: '#a4875b', contrast: 0.4, size: 2 })), new THREE.Mesh(dark, pale), floor, glow); g.position.set(TEMPLE.x, y0, TEMPLE.z);
  const P = (x: number, z: number, turn: number, size = 1): Spot => ({ x, y: 0.03, z, turn, size }); g.add(folk('stand', '#9a4e35', [P(0.35, 3.0, 0), P(-3.2, 5.2, 120), P(4.6, 6.4, 60), P(6.2, 6.9, 285), P(-9.4, 8.2, 60)], low), folk('lamp', '#c2a678', [P(-2.2, 5.7, 285, 0.94), P(5.5, 5.9, 330, 0.93), P(-0.8, 4.4, 5, 0.95), P(9.6, 9.5, 290)], low)); return g;
}
/** Depth of the ruts at a spot, metres. Two pairs of tracks, 1.40 m from wheel to wheel, that cross. */
const GAUGE = 1.4, TRACKS: ((z: number) => number)[] = [(z) => 0.9 * Math.sin(z * 0.09) + z * 0.06, (z) => 3.4 + z * -0.2 + 0.8 * Math.sin(z * 0.13 + 1), (z) => -5.4 + 0.5 * Math.sin(z * 0.16) - z * 0.03];
export const track = (i: number, z: number): number => TRACKS[i]!(z);
const rut = (x: number, z: number): number => { let d = 0; TRACKS.forEach((f, i) => { const m = f(z), deep = [0.36, 0.26, 0.2][i]! * (0.8 + 0.25 * Math.sin(z * 0.6 + i)); for (const s of [-0.5, 0.5]) { const q = Math.abs(x - m - s * GAUGE); d = Math.max(d, deep * (1 - smooth(0.05, 0.13, q))); } }); return d; };
export interface Ruts { group: THREE.Group; vehicle: (v: string) => void; tick: (t: number, calm: boolean) => void }
export function ruts(kit: Kit, low: boolean): Ruts {
  const r = rng('ruts'), group = new THREE.Group(), S = 44 , X0 = RUTS.x, Z0 = RUTS.z, base = -42.5, g = new THREE.PlaneGeometry(26, S, low ? 340 : 520, low ? 150 : 260).rotateX(-Math.PI / 2), p = g.getAttribute('position');
  // Closer rows near the eye, where the ruts are looked at.
  for (let i = 0; i < p.count; i++) { let x = p.getX(i); x = 13 * Math.sign(x) * (Math.abs(x) / 13) ** 1.5; const z = p.getZ(i), edge = Math.max(Math.abs(x) / 13, Math.abs(z) / (S / 2)), wear = 0.06 * Math.sin(x * 1.7 + z * 0.6) * Math.sin(z * 1.1 - x * 0.4) + 0.03 * Math.sin(x * 4.3) * Math.sin(z * 3.7 + x), pit = 0.05 * Math.max(0, Math.sin(x * 2.3 + 4 * Math.sin(z * 0.7)) * Math.sin(z * 2.9 + 3 * Math.sin(x)) - 0.55); p.setXYZ(i, x, 0.12 + wear * 0.45 - pit * 1.8 - 0.05 * smooth(0.93, 0.99, Math.abs(Math.sin(x * 0.9 + 1.3 * Math.sin(z * 0.5)))) - rut(x, z) - 1.1 * smooth(0.8, 1, edge), z); }
  tint(g); const c = g.getAttribute('color'); for (let i = 0; i < p.count; i++) { const k = 1 - rut(p.getX(i), p.getZ(i)) * 1.4; c.setXYZ(i, k, k * 0.97, k * 0.92); } g.computeVertexNormals(); const rock = new THREE.Mesh(g, stone({ colour: '#cdbf9f', contrast: 0.6, size: 1.3, bump: 0.008, growth: 0.18 })); rock.receiveShadow = true; rock.position.set(X0, base, Z0); group.add(rock);
  const free = (x: number, z: number) => { const dx = x - X0, dz = z - Z0; if (Math.abs(dx) > 13 || Math.abs(dz) > 21) return kit.height(x, z) > -48 ? kit.height(x, z) - 0.03 : null; const far = Math.min(...TRACKS.map((f) => Math.abs(dx - f(dz)))); return far > 1.4 && r() < 0.16 ? base + 0.06 : null; };
  group.add(grass(spots(kit.quality.amount * 15000, [X0 - 45, Z0 - 60, X0 + 45, Z0 + 32], r, free), { colour: '#8d8650', height: 0.28 }), many(boulder(1, r, { detail: 1 }), stone({ colour: '#b8ac90', contrast: 0.4, size: 0.8, growth: 0.3 }), spots(low ? 130 : 320, [X0 - 60, Z0 - 90, X0 + 60, Z0 + 30], r, (x, z) => (Math.abs(x - X0) < 12 && Math.abs(z - Z0) < 21 ? null : Math.max(kit.height(x, z), -53.5))).map((q) => ({ ...q, size: between(r, 0.12, 0.5) })), { shade: 0.2 }), trees(spots(26, [X0 - 170, Z0 - 110, X0 + 170, Z0 + 20], r, (x, z) => (kit.height(x, z) > -46 ? kit.height(x, z) - 0.2 : null)).map((q) => ({ ...q, size: 0.42 + r() * 0.3 })), 'round', '#4e5a34'));
  const wood = stone({ colour: '#7a5634', contrast: 0.5, size: 0.5 }), T = (q: THREE.BufferGeometry, x: number, y: number, z: number) => tint(q.toNonIndexed().translate(x, y, z)), cart = new THREE.Group(), sled = new THREE.Group();
  const wheels = [-1, 1].map((s) => { const w = solid(tint(new THREE.CylinderGeometry(0.62, 0.62, 0.1, 28).rotateZ(Math.PI / 2)), wood); w.position.set((s * GAUGE) / 2, 0.62, 0); cart.add(w); return w; });
  cart.add(solid(merge([T(new THREE.BoxGeometry(1.5, 0.09, 0.09), 0, 0.62, 0), T(new THREE.BoxGeometry(1.1, 0.08, 1.9), 0, 0.76, 0), T(new THREE.BoxGeometry(0.08, 0.08, 3.6), 0.42, 0.72, -1.7), T(new THREE.BoxGeometry(0.08, 0.08, 3.6), -0.42, 0.72, -1.7), T(new THREE.BoxGeometry(1.1, 0.08, 0.08), 0, 0.74, -3.3)]), wood), solid(put(block(0.85, 0.6, 1.3, r, { round: 0.12, rough: 0.03 }), 0, 0.8, 0), stone({ colour: '#cbb384', contrast: 0.4, size: 0.8 })));
  sled.add(solid(merge([-1, 1].map((s) => T(new THREE.BoxGeometry(0.12, 0.3, 3.0), (s * GAUGE) / 2, 0.15, 0)).concat([-1, 0, 1].map((k) => T(new THREE.BoxGeometry(1.6, 0.1, 0.16), 0, 0.35, k)))), wood), solid(put(block(0.9, 0.62, 1.4, r, { round: 0.12, rough: 0.03 }), 0, 0.4, 0), stone({ colour: '#cbb384', contrast: 0.4, size: 0.8 })));
  const crew = folk('lamp', '#9a5b3c', [{ x: -0.42, y: 0.12, z: -3.6, turn: 0 }, { x: 0.42, y: 0.12, z: -3.6, turn: 0 }], low), rig = new THREE.Group(); rig.add(cart, sled, crew); group.add(rig, folk('stand', '#c2a878', [{ x: X0 - 1.9, y: base + 0.08, z: Z0 - 1.5, turn: 20 }], low)); let kind = 'none';
  const place = (z: number) => { const x = track(0, z), t = Math.atan2(track(0, z - 0.6) - track(0, z + 0.6), 1.2); rig.position.set(X0 + x, base - 0.16, Z0 + z); rig.rotation.y = -t; for (const w of wheels) w.rotation.x = z / 0.62; };
  place(2); const vehicle = (v: string) => { kind = v; cart.visible = v === 'cart'; sled.visible = v === 'sledge'; crew.visible = v !== 'none'; }; vehicle('none');
  return { group, vehicle, tick: (t, calm) => { if (kind !== 'none') place(calm ? 1.5 : 7 - ((t * 0.55) % 24)); } };
}
/** Garrigue over the modern town: bushes, thin grass and stones. */
export function garrigue(kit: Kit, low: boolean): THREE.Group {
  const r = rng('garrigue'), g = new THREE.Group(), { x: X, z: Z } = TEMPLE, clear = (x: number, z: number) => Math.hypot((x - X) / 19, (z - Z - 4) / 19) > 1, h = (x: number, z: number) => (clear(x, z) ? kit.height(x, z) - 0.05 : null);
  g.add(grass(spots(kit.quality.amount * 22000, [X - 80, Z - 70, X + 80, Z + 45], r, h), { colour: '#8f8a4c', height: 0.34 }), trees(spots(low ? 70 : 150, [X - 260, Z - 330, X + 260, Z + 30], r, (x, z) => (Math.hypot(x - X, z - Z) > 34 ? kit.height(x, z) - 0.2 : null)).map((q) => ({ ...q, size: 0.4 + r() * 0.45 })), 'round', '#4a5a33'), many(boulder(1, r, { detail: 1 }), stone({ colour: '#bcae90', contrast: 0.4, size: 0.8, growth: 0.3 }), spots(low ? 160 : 420, [X - 90, Z - 90, X + 90, Z + 45], r, h).map((q) => ({ ...q, size: between(r, 0.12, 0.6) })), { shade: 0.2 })); return g;
}
export type { Rng };
