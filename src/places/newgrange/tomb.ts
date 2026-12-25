/** Passage and chamber, in tomb axes: x to the right as you walk in, y up from the lip of the slit, z = -(metres in from the slit). */
import * as THREE from 'three';
import type { Hollow } from '../../core/walk';
import { TOMB, floorAt } from '../../core/newgrange';
import { between, rng } from '../../core/rng';
import { smooth } from '../../core/vec';
import { dress, stone } from '../../engine/dress';
import type { Quality } from '../../engine/quality';
import { people } from '../../engine/scatter';
import { block, merge, put, solid, tint } from '../../engine/stones';
import { carve } from '../gobekli-tepe/carve';
import { TRIPLE, boulderFace, panel, tripleStone } from './art';
import { beam, cuttable, glare, inside, motes } from './light';

/** Under the roof stones of the passage. */
export const ceil = (s: number): number => (s < 0 ? -0.38 : 0.24 + 0.05 * Math.min(s, 1) + 1.5 * smooth(8, 14.5, s) + 0.7 * smooth(14, 16.6, s));
export const VAULT = { s: 18.1, spring: 1.75, top: 5.65 };
/** Middle of the triple spiral. */
export const SPIRALS: [t: number, y: number, s: number] = [0.77, 1.02, 20.72];
export interface Tomb { group: THREE.Group; lean(straight: number): void; door: THREE.Object3D; shine: THREE.Group; crew: THREE.Object3D; /** Stands on the side that the slice leaves. */ guest: THREE.Object3D }
/** The tomb as a hollow, negative where there is air: passage, chamber with its vault, and three recesses. */
export const hollow: Hollow = (x, y, z) => {
  const s = -z, f = floorAt(s), low = f + 1.98, k = Math.max(0, y - VAULT.spring) / (VAULT.top - 0.35 - VAULT.spring);
  const passage = Math.max(Math.abs(x) - 0.5, y - ceil(s), s - 17.2, -2.3 - s), vault = Math.max(Math.hypot(x, s - VAULT.s) - (y < VAULT.spring ? 1.45 : 2.25 * (1 - 0.8 * Math.min(1, k) ** 1.7)), y - VAULT.top + 0.35);
  const side = Math.max(Math.abs(x) - 3.15, Math.abs(s - 18.2) - 0.76, y - low), end = Math.max(Math.abs(x) - 0.76, 18 - s, s - 21.45, y - low); return Math.max(Math.min(passage, vault, side, end), f - y);
};

export function tomb(q: Quality): Tomb {
  const r = rng('newgrange tomb'), group = new THREE.Group(), parts: THREE.BufferGeometry[] = [], P = 4;
  const rock = inside(stone({ colour: '#9a9484', contrast: 0.6, size: 1.1, bump: 0.02, streaks: 0.15 }));
  const slab = (w: number, h: number, d: number, x: number, y: number, s: number, turn = 0, tx = 0, tz = 0, parts_ = P) => parts.push(put(block(w, h, d, r, { round: 0.22, rough: 0.022, parts: parts_, shade: between(r, 0.8, 1.12) }), x, y, -s, turn, tx, tz));
  // Uprights of the passage: 22 on the left, 21 on the right.
  const leaning: { m: THREE.Mesh; side: number }[] = [];
  for (const [side, n] of [[-1, 22], [1, 21]] as const) for (let i = 0; i < n; i++) {
    const s = -2.3 + (i + 0.5) * (18.9 / n), w = 18.9 / n + 0.06, y = floorAt(s) - 0.25, h = ceil(s) - y + 0.1, thick = between(r, 0.26, 0.36);
    if (Math.abs(s - TOMB.pinch.s) < 0.45) {
      const m = solid(put(block(thick, h, w, r, { round: 0.2, rough: 0.02, parts: 5 }), side * (thick / 2), 0, 0), rock); m.position.set(0, y, -s); group.add(m); leaning.push({ m, side }); continue;
    }
    slab(thick, h, w, side * (0.5 + thick / 2 + between(r, -0.03, 0.06)), y, s, between(r, -4, 4), 0, side * between(r, -2.5, 1));
  }
  // Roof slabs laid across, each a little proud of the last.
  slab(2.6, 0.34, 1.6, 0, -0.37, -0.76, 0, 0, 0, 5);
  for (let s = 0.42; s < 16.6; s += 0.98) slab(2.3, 0.34, 1.12, 0, ceil(s - 0.4), s + 0.14, between(r, -2, 2), -Math.atan2(ceil(s + 0.5) - ceil(s - 0.4), 0.9) * 57.3 * 0.9, 0);

  // The chamber: corner stones, two side recesses, the end recess.
  const up = (x: number, s: number, w: number, d: number, h: number, turn = 0) => slab(w, h, d, x, floorAt(s) - 0.25, s, turn, 0, between(r, -1.5, 1.5), 5);
  for (const side of [-1, 1]) {
    up(side * 0.98, 16.75, 0.75, 0.42, 2.75, side * -16); up(side * 1.62, 17.02, 0.75, 0.42, 2.5, side * -26);
    const wide = side > 0 ? 1.0 : 0.82, mid = 18.2;
    for (const e of [-1, 1]) { up(side * 1.95, mid + e * (wide + 0.2), 0.95, 0.4, 2.35, 0); up(side * 2.85, mid + e * (wide + 0.12), 0.95, 0.4, 2.35, side * e * -5); }
    up(side * 3.4, mid - 0.45, 0.36, 1.05, 2.4); up(side * 3.42, mid + 0.52, 0.36, 1.05, 2.4);
    slab(2.5, 0.36, 2.7, side * 2.75, floorAt(mid) + 2.08, mid, 0, 0, side * 3);
    up(side * 1.32, 19.5, 0.95, 0.42, 2.7, side * 32); if (side < 0) { up(-0.98, 20.15, 0.4, 0.95, 2.35); up(-0.96, 21.05, 0.4, 0.95, 2.35); } else up(1.0, 21.35, 0.4, 0.5, 2.35);
  }
  up(-0.4, TOMB.back + 0.2, 0.95, 0.36, 2.4); up(0.5, TOMB.back + 0.22, 0.95, 0.36, 2.4); slab(2.6, 0.36, 2.5, 0, floorAt(20.8) + 2.08, 21.0);
  // The vault: rings of slabs, each reaching a little farther in, and one stone to close it, six metres up.
  const rings = 15; for (let i = 0; i < rings; i++) {
    const k = i / (rings - 1), y = VAULT.spring + k * (VAULT.top - VAULT.spring - 0.25), R = 2.25 * (1 - 0.8 * k ** 1.7), n = Math.max(6, Math.round(R * 5)), off = r();
    for (let j = 0; j < n; j++) { const a = ((j + off) / n) * Math.PI * 2, d = R + 0.55; if (i < 2 && Math.abs(Math.sin(a)) < 0.32 && Math.cos(a) < 0) continue; parts.push(put(block((2 * Math.PI * R) / n + 0.26, 0.33, between(r, 1.05, 1.3), r, { round: 0.3, rough: 0.025, parts: 3, shade: between(r, 0.72, 1.15) }), Math.sin(a) * d, y, -VAULT.s - Math.cos(a) * d, (a * 180) / Math.PI, between(r, -7, -3) * -1, between(r, -2, 2))); }
  }
  parts.push(put(block(1.7, 0.4, 1.6, r, { round: 0.2, parts: 4 }), 0, VAULT.top, -VAULT.s, 12));
  // Basin stones: shallow dishes in the recesses, two in the great right-hand one.
  const basin = (x: number, s: number, a: number, b: number, h: number) => { const g = new THREE.LatheGeometry([[0, 0.45], [0.35, 0.48], [0.68, 0.72], [0.86, 0.98], [0.98, 0.9], [1, 0.5], [0.92, 0]].map(([u, v]) => new THREE.Vector2(u, v! * h)), 26).toNonIndexed(), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const an = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + 0.06 * Math.sin(an * 3 + x) + 0.05 * Math.sin(an * 5 + s); p.setXYZ(i, p.getX(i) * a * k, p.getY(i), p.getZ(i) * b * k); } g.computeVertexNormals(); parts.push(tint(g, 1.05).translate(x, floorAt(s) - 0.02, -s)); };
  basin(0, 20.95, 0.52, 0.55, 0.15); basin(-2.4, 18.2, 0.7, 0.62, 0.22); basin(2.45, 18.2, 0.8, 0.75, 0.26); basin(2.5, 18.2, 0.48, 0.42, 0.46);
  group.add(solid(merge(parts), rock));

  // The floor, finest where the light walks.
  const strip = (x0: number, x1: number, s0: number, s1: number, cx: number, cs: number) => { const nx = Math.ceil((x1 - x0) / cx), ns = Math.ceil((s1 - s0) / cs), g = new THREE.PlaneGeometry(x1 - x0, s1 - s0, nx, ns).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, -(s0 + s1) / 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const x = p.getX(i), s = -p.getZ(i), n = 0.008 * Math.sin(x * 9.1 + s * 3.3) * Math.sin(s * 5.7 - x * 2.1) + 0.005 * Math.sin(x * 23 + s * 17) + 0.004 * Math.sin(s * 31 - x * 13); p.setY(i, floorAt(s) + n * (Math.abs(x) < 0.79 ? 1 : 0.4)); } g.computeVertexNormals(); return tint(g.toNonIndexed(), 1); };
  const earth = inside(stone({ colour: '#86796a', contrast: 0.75, size: 0.7, bump: 0.018 })), fine = q.tier === 'low' ? 0.1 : 0.06;
  group.add(solid(merge([strip(-0.8, 0.8, -2.7, 16.4, 0.16, 0.2), strip(-0.8, 0.8, 16.4, 21.9, fine, fine), strip(0.8, 3.6, 16.4, 21.9, 0.4, 0.5), strip(-3.6, -0.8, 16.4, 21.9, 0.4, 0.5)]), earth));

  // Carved stones.
  const look = { colour: '#a39c8a', contrast: 0.45, size: 0.8, bump: 0.006 };
  const c10 = carve({ w: TRIPLE.w * 3, h: TRIPLE.h * 3, px: q.tier === 'low' ? 240 : 320, depth: 0.03, step: 0.15, parts: [[0, 0, TRIPLE.w * 3, TRIPLE.h * 3]], look }, (c, ink) => { c.scale(3, 3); tripleStone(c, ink); }); c10.geometry.scale(1 / 3, 1 / 3, 1 / 3); inside(c10.material); boulderFace(c10.geometry, TRIPLE.w, TRIPLE.h, 0.07, r, 0.04);
  // Its drawing sits 0.52 m below the top of the face, which looks across to the left.
  c10.mesh.rotation.y = -Math.PI / 2; c10.mesh.position.set(SPIRALS[0], SPIRALS[1] - (TRIPLE.h - 0.52), -SPIRALS[2] + 0.02); group.add(c10.mesh);
  parts.length = 0; up(1.02, 20.55, 0.36, 1.12, 2.35); group.add(solid(merge([...parts]), rock));
  const roofArt = carve({ w: 1.9, h: 1.5, px: 220, depth: 0.012, step: 0, parts: [[0, 0, 1.9, 1.5]], look }, panel(1.9, 1.5, r)); inside(roofArt.material); roofArt.mesh.rotation.set(Math.PI / 2, 0, 0); roofArt.mesh.position.set(2.5, floorAt(18.2) + 2.05, -18.95); group.add(roofArt.mesh);

  // Blackness behind the stones, with holes for the door and the slit.
  const black = cuttable(dress(new THREE.MeshBasicMaterial({ color: '#000', side: THREE.DoubleSide })));
  const wall = (w: number, y0: number, y1: number, s: number, holes: [number, number, number][]) => { const o = new THREE.Shape([[-w, y0], [w, y0], [w, y1], [-w, y1]].map(([x, y]) => new THREE.Vector2(x, y))); for (const [x, a, b] of holes) o.holes.push(new THREE.Path([[-x, a], [-x, b], [x, b], [x, a]].map(([p, q]) => new THREE.Vector2(p, q)))); return new THREE.ShapeGeometry(o).translate(0, 0, -s); };
  const sleeve = (w: number, y0: number, y1: number, s0: number, s1: number) => { const g = new THREE.BoxGeometry(w * 2, y1 - y0, s1 - s0).translate(0, (y0 + y1) / 2, -(s0 + s1) / 2).toNonIndexed(), n = g.getAttribute('normal'), p = g.getAttribute('position'), keep: number[] = []; for (let i = 0; i < p.count; i++) if (Math.abs(n.getZ(i)) < 0.5) keep.push(p.getX(i), p.getY(i), p.getZ(i)); return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(keep, 3)); };
  const slit: [number, number, number] = [TOMB.slit.wide / 2, 0, TOMB.slit.high];
  for (const g of [sleeve(1.5, -3.2, 1.75, 0.27, 13), sleeve(4.4, -3, 6.6, 13, 26), wall(1.5, -3.2, 1.75, 0.27, [slit, [0.62, -3.15, -0.36]]), wall(4.4, -3, 6.6, 13, [[1.49, -2.9, 1.74]]), wall(4.4, -3, 6.6, 26, [])]) group.add(new THREE.Mesh(g, black));

  const door = solid(put(block(1.15, 2.2, 0.25, r, { round: 0.2 }), 0, floorAt(-2.4) - 0.05, 2.35), rock); group.add(door);
  const shine = new THREE.Group(); shine.add(beam(q.tier === 'low' ? 22 : q.tier === 'medium' ? 36 : 52), motes(Math.round(2600 * q.amount), r), glare()); group.add(shine);
  const one = (x: number, s: number, turn: number) => { const p = people([{ x, y: floorAt(s), z: -s, turn, size: 0.93 }], '#9a8468'); inside(p.material as THREE.Material); group.add(p); return p; }, crew = one(-1.0, 19.1, 262), guest = one(0.95, 17.75, 60);
  const lean = (straight: number) => { for (const { m, side } of leaning) { const now = TOMB.pinch.now / 2, once = TOMB.pinch.once / 2, a = 0.16 * (1 - straight), y = 0.8; m.rotation.z = side * a; m.position.x = side * (now + (once - now) * straight + y * Math.sin(a)); } };
  lean(0); return { group, lean, door, shine, crew, guest };
}
