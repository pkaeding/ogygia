/** Sums for Sacsayhuamán: what it takes to drag a great stone, and the plan of the zigzag walls. */
import { clamp, smooth } from './vec';
import type { Pt } from './masonry';
import type { Rng } from './rng';
import { between } from './rng';

const G = 9.81, RAD = Math.PI / 180;
export type SurfaceId = 'dry' | 'gravel' | 'clay' | 'rollers';
export interface Surface { id: SurfaceId; name: string; /** Drag, as a share of the stone's weight. */ mu: number; from: string }
/**
 * dry: what Protzen's sum for Ollantaytambo implies (see tests). gravel and clay: masonry on gravel and on moist clay in engineers' tables.
 * rollers: the low end of 0.2 to 0.4 quoted for logs rolling on ground; it also fits the Bougon trial (32 t, 200 people).
 */
export const SURFACES: readonly Surface[] = [
  { id: 'dry', name: 'Dry earth', mu: 0.7, from: 'worked back from Protzen’s sum for Ollantaytambo' },
  { id: 'gravel', name: 'Gravel', mu: 0.6, from: 'engineers’ tables, masonry on gravel' },
  { id: 'clay', name: 'Wet clay', mu: 0.33, from: 'engineers’ tables, brick on moist clay' },
  { id: 'rollers', name: 'Log rollers', mu: 0.2, from: 'the kinder end of 0.2 to 0.4 for logs on bare ground' },
];
/** Newtons one person can put into a rope in a heave: 50 kg, the share in Protzen's sum. */
export const PULL = 50 * G;
/** Watts a fit labourer can keep up through a working day. */
export const STEADY = 75;
/** Hours of pulling in a day. Our guess. */
export const HOURS = 6;
/** Fastest anyone would let a great stone go, metres a second. Our guess. */
export const TOP = 0.5;
export const QUARRIES = { limestone: 15, rumiqolqa: 35 } as const;

/** Newtons to drag a stone up a slope. */
export const dragForce = (tonnes: number, slope: number, mu: number): number => tonnes * 1000 * G * (Math.sin(slope * RAD) + mu * Math.cos(slope * RAD));
export const handsNeeded = (tonnes: number, slope: number, mu: number): number => Math.ceil(dragForce(tonnes, slope, mu) / PULL - 1e-9);
/** Metres a second, 0 if it will not budge. */
export function dragSpeed(tonnes: number, slope: number, mu: number, people: number): number { const f = dragForce(tonnes, slope, mu); return people * PULL < f ? 0 : Math.min(TOP, (STEADY * people) / f); }
export const daysFor = (km: number, speed: number): number => (speed > 0 ? (km * 1000) / speed / 3600 / HOURS : Infinity);
/** People stand eight abreast, two to each of four ropes, 0.9 m from row to row. */
export const ABREAST = 8, ROW = 0.9;
export const teamLength = (people: number): number => Math.ceil(people / ABREAST) * ROW;
/** Steepest slope, degrees, on which a stone left alone stays put. */
export const holdsTo = (mu: number): number => Math.atan(mu) / RAD;

/** Limestone, tonnes in a cubic metre. */
export const LIMESTONE = 2.6;

// ---- the plan: x east, z south, metres ----
/** The line of the outermost wall, west to east. The plaza is north of it (outside), the hill south. */
const LINE: Pt[] = [[-184, 108], [-176, 68], [-140, 46], [-80, 48], [-20, 58], [50, 66], [94, 76], [114, 102], [118, 130]];
export const PATH: Pt[] = LINE.slice(0, -1).flatMap((p, i) => Array.from({ length: 6 }, (_, k): Pt => {
  const t = k / 6, a = LINE[Math.max(0, i - 1)]!, c = LINE[i + 1]!, d = LINE[Math.min(LINE.length - 1, i + 2)]!, f = (j: 0 | 1) => p[j] + 0.5 * t * (c[j] - a[j] + t * (2 * a[j] - 5 * p[j] + 4 * c[j] - d[j] + t * (3 * (p[j] - c[j]) + d[j] - a[j])));
  return [f(0), f(1)];
})).concat([LINE[LINE.length - 1]!]);
export const length = (p: readonly Pt[]): number => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i]![0], q[1] - p[i]![1]), 0);

/** Metres behind the outer wall line (minus is outside, on the plaza), and metres beyond either end. */
export function behind(x: number, z: number): { d: number; beyond: number } {
  let best = Infinity, d = 0, beyond = 0;
  for (let i = 0; i < PATH.length - 1; i++) {
    const [ax, az] = PATH[i]!, [bx, bz] = PATH[i + 1]!, ux = bx - ax, uz = bz - az, l = Math.hypot(ux, uz), t = ((x - ax) * ux + (z - az) * uz) / (l * l), k = clamp(t, 0, 1);
    const e = Math.hypot(x - ax - ux * k, z - az - uz * k);
    if (e < best - 1e-9) { best = e; const side = (z - az) * ux - (x - ax) * uz; d = side < 0 ? -e : e; beyond = i === 0 && t < 0 ? -t * l : i === PATH.length - 2 && t > 1 ? (t - 1) * l : 0; }
  }
  return { d, beyond };
}
/** The point `s` metres along the line, pushed `off` metres back from it. */
export function along(s: number, off: number): Pt {
  let i = 0, left = s; for (; i < PATH.length - 2; i++) { const l = Math.hypot(PATH[i + 1]![0] - PATH[i]![0], PATH[i + 1]![1] - PATH[i]![1]); if (left <= l) break; left -= l; }
  const a = PATH[i]!, b = PATH[i + 1]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]), at = (q: number): Pt => { const p = PATH[Math.max(0, q - 1)]!, n = PATH[Math.min(PATH.length - 1, q + 1)]!, m = Math.hypot(n[0] - p[0], n[1] - p[1]); return [-(n[1] - p[1]) / m, (n[0] - p[0]) / m]; };
  const t = left / l, n0 = at(i), n1 = at(i + 1), nx = n0[0] + (n1[0] - n0[0]) * t, nz = n0[1] + (n1[1] - n0[1]) * t, m = Math.hypot(nx, nz);
  return [a[0] + (b[0] - a[0]) * t + (nx / m) * off, a[1] + (b[1] - a[1]) * t + (nz / m) * off];
}
/** A saw-toothed wall: corners west to east. Odd corners stick out towards the plaza. */
export function teeth(count: number, back: number, depth: number, r: Rng): Pt[] {
  const total = length(PATH), pitch = total / count, out: Pt[] = [];
  for (let i = 0; i < count; i++) {
    const a = depth * between(r, 0.85, 1.15), s = i * pitch;
    out.push(along(s + (i ? between(r, -0.06, 0.06) * pitch : 0), back + depth / 2), along(s + pitch * between(r, 0.7, 0.78), back + depth / 2 - a));
  }
  out.push(along(total, back + depth / 2)); return out;
}
/** Height of the road, metres, `s` metres from its foot: up a slope for `run`, over a rounded top, down the other side. */
export function rampHeight(s: number, slope: number, run = 34): number {
  const t = Math.tan(slope * RAD), e = 5, tri = run - Math.abs(s - run); // rounded with a soft minimum
  return tri <= -e ? 0 : t * (tri < e ? ((tri + e) ** 2) / (4 * e) : tri) - t * 2.5 * smooth(8, 0, Math.abs(s - run));
}
