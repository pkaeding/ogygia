/** Ready-made building parts shared by several places. */
import * as THREE from 'three';
import { coursed, cutOut, polygonal, rubble, type Stone, type WallSpec } from '../core/masonry';
import { between, type Rng } from '../core/rng';
import { merge, put, tint, wallGeometry, type WallLook } from './stones';

export type Style = 'polygonal' | 'coursed' | 'rubble';
export const pattern = (style: Style, w: WallSpec, r: Rng): Stone[] => (style === 'polygonal' ? polygonal(w, r) : style === 'coursed' ? coursed(w, r) : rubble(w, r));
/** Openings are [middle x, foot, width, height]. */
export function wall(style: Style, w: WallSpec, r: Rng, look: WallLook = {}, openings: [number, number, number, number][] = []): THREE.BufferGeometry {
  let s = pattern(style, w, r);
  for (const [x, y, a, b] of openings) s = cutOut(s, x - a / 2, y, x + a / 2, y + b);
  const g = wallGeometry(s, r, look);
  if (style !== 'rubble') return g;
  // Mud behind the loose stones, so you cannot see through.
  let core = coursed({ ...w, foot: w.height, top: w.height, aspect: 99 }, r);
  for (const [x, y, a, b] of openings) core = cutOut(core, x - a / 2, y, x + a / 2, y + b);
  return merge([g, wallGeometry(core, r, { depth: (look.depth ?? 0.8) - 0.09, bulge: 0, bevel: 0, spread: 0, shade: 0.55 }).translate(0, 0, -0.09)]);
}
export interface HouseSpec { width: number; depth: number; height: number; /** Height of the gable above the walls. */ gable?: number; style?: Style; stone?: number; thick?: number; door?: number; shade?: number; /** Fewer triangles, for whole towns. */ lean?: boolean }
/** Four walls, a door at the front (+z) and windows, floor at y = 0. */
export function house(r: Rng, { width: W, depth: D, height: H, gable = 0, style = 'rubble', stone: s = 0.42, thick = 0.75, door = 0.9, shade = 1, lean = false }: HouseSpec): THREE.BufferGeometry {
  const spec = (width: number, height = H): WallSpec => ({ width, height, foot: s * 1.3, top: s * 0.8 }), look = { depth: thick, shade, bevel: 0.03, lean };
  const wins: [number, number, number, number][] = W > 5 ? [[W * 0.22, 1.1, 0.5, 0.65], [W * 0.78, 1.1, 0.5, 0.65]] : [];
  const parts = [
    wall(style, spec(W), r, look, [[W / 2, 0, door, Math.min(1.9, H - 0.3)], ...wins]).translate(-W / 2, 0, D / 2),
    put(wall(style, spec(W), r, look).translate(-W / 2, 0, 0), 0, 0, -D / 2, 180),
    put(wall(style, spec(D), r, look).translate(-D / 2, 0, 0), W / 2, 0, 0, -90),
    put(wall(style, spec(D), r, look).translate(-D / 2, 0, 0), -W / 2, 0, 0, 90),
  ];
  if (gable) for (const side of [1, -1]) {
    const st = pattern(style, { width: D, height: gable, foot: s, top: s * 0.8 }, r).filter((q) => Math.abs(q.at[0] - D / 2) < (D / 2) * (1 - q.at[1] / gable));
    parts.push(put(wallGeometry(st, r, look).translate(-D / 2, H, 0), side * (W / 2), 0, 0, side * -90));
  }
  return merge(parts);
}
/** A thatched roof to sit on house(): same width, depth, height and gable. */
export function thatch(r: Rng, { width: W, depth: D, height: H, gable = 2 }: HouseSpec): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], over = 0.5;
  for (const side of [1, -1]) for (let k = 0; k < 4; k++) {
    const run = Math.hypot(D / 2 + over, gable * (1 + (2 * over) / D)), a = Math.atan2(gable, D / 2), w = run / 4 + 0.35;
    const g = new THREE.BoxGeometry(W + 0.8, 0.28, w, Math.ceil(W * 1.5), 1, 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + between(r, -0.05, 0.05));
    g.computeVertexNormals(); g.translate(0, 0.25 + k * -0.03 + 0.08, (k + 0.5) * (run / 4)); g.rotateX(a); if (side < 0) g.rotateY(Math.PI);
    parts.push(tint(g.translate(0, H + gable, 0).toNonIndexed(), between(r, 0.82, 1.1)));
  }
  return merge(parts);
}
