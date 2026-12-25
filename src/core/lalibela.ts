/** Lalibela: the pit of St George, the tunnel in the dark, the order of the cuts, and three clocks. Metres; x east, y up, z south. */
import { ball, box } from './nets';
import { smooth } from './vec';

// ---- Bete Giyorgis ----
/** The church: how far each arm reaches from the middle, half the width of an arm, the pit's half width, and the depth of its floor below the roof. */
export const CROSS = { reach: 6.2, arm: 3.5, pit: 10.4, deep: 11.4, foot: 1.05 } as const;
export type P2 = readonly [number, number];
export const plan = (a: number = CROSS.reach, w: number = CROSS.arm): P2[] => [[-w, a], [w, a], [w, w], [a, w], [a, -w], [w, -w], [w, -a], [-w, -a], [-w, -w], [-a, -w], [-a, w], [-w, w]];
/** Distance to a cross seen from above, negative inside. */
export const cross = (x: number, z: number, a: number = CROSS.reach, w: number = CROSS.arm): number => { const X = Math.abs(x), Z = Math.abs(z); return Math.min(Math.max(X - a, Z - w), Math.max(X - w, Z - a)); };
const wob = (x: number, z: number) => 0.16 * Math.sin(x * 0.37 + z * 0.23) * Math.cos(z * 0.31 - x * 0.11) + 0.05 * Math.sin(x * 1.3 + 1) * Math.sin(z * 1.1);
/** The rock slope the church was cut into, close by. It leans down to the south. */
export const slope = (x: number, z: number): number => 0.35 - 0.085 * z + 0.035 * x + wob(x, z) * 1.6;
/** The slope, melting into the measured land farther out. */
export const land = (x: number, z: number, raw: number): number => { const k = smooth(26, 62, Math.hypot(x, z)); return k >= 1 ? raw : slope(x, z) * (1 - k) + raw * k; };

/** The way down, after the plan Simon printed in 1885: a bent stair in the open, then a short roofed passage to the west side of the pit. */
export const WAY: readonly P2[] = [[-10, -0.6], [-15.8, -0.4], [-17.2, 11.4], [-3, 24], [6, 31.5]];
export const WAY_W = 0.95, ROOFED = -10.6, ROOFED_END = -14.4;
const LEGS = WAY.slice(1).map((b, i) => { const a = WAY[i]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]); return { a, u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] as P2, l }; });
export const WAY_LONG = LEGS.reduce((s, l) => s + l.l, 0);
/** Nearest point of the way: how far off it, and how far along from the pit. */
export function onWay(x: number, z: number): [off: number, along: number] {
  let best = Infinity, at = 0, run = 0;
  for (const { a, u, l } of LEGS) { const t = Math.min(l, Math.max(0, (x - a[0]) * u[0] + (z - a[1]) * u[1])), d = Math.hypot(x - a[0] - u[0] * t, z - a[1] - u[1] * t); if (d < best) { best = d; at = run + t; } run += l; }
  return [best, at];
}
/** Spot on the way, by metres from the pit. */
export function wayAt(s: number): P2 { for (const { a, u, l } of LEGS) { if (s <= l) return [a[0] + u[0] * s, a[1] + u[1] * s]; s -= l; } const e = WAY[WAY.length - 1]!; return e; }
/** Floor of the way: level near the pit, then uneven steps up to the grass. */
export function wayFloor(s: number): number { const from = 8, k = Math.min(1, Math.max(0, (s - from) / (WAY_LONG - from - 1))), rise = CROSS.deep - 2.0, n = 34, q = k * n, f = q - Math.floor(q); return -CROSS.deep + ((Math.floor(q) + smooth(0.78, 1, f)) / n) * rise; }
/** Hollows in the wall of the pit: where monks lived and pilgrims were buried. [angle side 0 N 1 E 2 S 3 W, along, up from the floor, half width, half height, depth] */
const NICHES: readonly (readonly [number, number, number, number, number, number])[] = [[0, -6.4, 0.9, 0.8, 0.9, 1.5], [0, 4.6, 3.4, 0.55, 0.45, 0.9], [1, -3.8, 0.8, 0.7, 0.85, 1.3], [1, 5.6, 2.6, 0.9, 0.5, 1.1], [2, -5, 0.95, 0.9, 1, 1.6], [2, 3.1, 0.7, 0.6, 0.75, 1.1], [2, 7.2, 3.3, 0.5, 0.4, 0.8], [3, 6, 0.8, 0.65, 0.85, 1.2], [3, -7, 2.9, 0.7, 0.5, 0.9]];
/** Open air round the church, as if the church were not there. Negative where there is air. `top` is the height of the land. */
export function pitAir(x: number, y: number, z: number, top: number): number {
  let d = top - y; const P = CROSS.pit, floor = -CROSS.deep;
  if (Math.abs(x) < P + 3 && Math.abs(z) < P + 3) {
    const w = 0.1 * Math.sin(y * 1.7 + x * 0.4 + z * 0.5) + 0.06 * Math.sin(y * 4.1 + x * 1.3 - z * 1.1), lean = 0.05 * (y - floor), h = Math.max(Math.abs(x), Math.abs(z)) - P - lean + w; d = Math.min(d, Math.max(h, floor - y + 0.03 * Math.sin(x * 2.1) * Math.sin(z * 1.7)));
    if (h > -0.4 && y < floor + 5) for (const [s, a, up, w2, h2, deep] of NICHES) { const u = s === 0 || s === 2 ? x : z, v = s === 0 ? -z : s === 1 ? x : s === 2 ? z : -x; d = Math.min(d, ball(u - a, y - floor - up, v - P, w2, h2, deep)); }
  }
  const [off, s] = onWay(x, z);
  if (off < 2.5) { const f = wayFloor(s), wall = off - WAY_W - 0.05 * Math.sin(y * 2.3 + s), roofed = x < ROOFED && x > ROOFED_END && Math.abs(z) < 2; d = Math.min(d, Math.max(wall, f - y, roofed ? y - (floor + 2.25 - 0.5 * (off / WAY_W) ** 2) : -9)); }
  return d;
}
/** The same, with the church and its steps standing in it: what a visitor can walk through. */
export function openAir(x: number, y: number, z: number, top: number): number {
  const up = y + CROSS.deep, step = up < 0.35 ? 1.2 : up < 0.7 ? 0.8 : up < CROSS.foot ? 0.4 : 0.05, west = x < 0 && Math.abs(z) < 2.1 && up < 1.75 ? -x - 7.4 - (1.75 - up) * 1.1 : 9;
  return Math.max(pitAir(x, y, z, top), -Math.min(up < CROSS.deep ? cross(x, z) - step : 9, west));
}
/** Cubic metres of rock taken from round the church, below the old slope. */
export function dug(step = 0.25): number { let v = 0; for (let x = -11.5; x < 11.5; x += step) for (let z = -11.5; z < 11.5; z += step) if (Math.max(Math.abs(x), Math.abs(z)) < CROSS.pit && cross(x, z) > 0) v += (slope(x, z) + CROSS.deep) * step * step; return v; }

// ---- the tunnel in the dark ----
/** Thirty-five metres, by the guidebooks. The bends are ours. */
export const DARK = { long: 35, half: 0.5, high: 1.86 } as const;
export const bend = (x: number): number => { const k = smooth(0, 4, x) * smooth(DARK.long, DARK.long - 2, x); return k * (1.15 * Math.sin(x * 0.23) + 0.5 * Math.sin(x * 0.52 + 1)) + 1.9 * smooth(DARK.long - 6, DARK.long, x); };
const uneven = (x: number) => 0.05 * Math.sin(x * 1.9) + 0.03 * Math.sin(x * 4.3 + 1);
/** Negative where there is air. A room at each end, the tunnel between. */
export function darkAir(x: number, y: number, z: number): number {
  const L = DARK.long, c = bend(x), dz = Math.abs(z - c), floor = uneven(x), roof = DARK.high + 0.09 * Math.sin(x * 0.9) + 0.05 * Math.sin(x * 2.7) - 0.32 * (dz / DARK.half) ** 2;
  const rough = 0.03 * Math.sin(x * 5.1 + y * 3.7) * Math.sin(y * 6.3 + z * 2.1) + 0.015 * Math.sin(x * 13 + y * 9);
  let d = Math.max(dz - DARK.half - 0.07 * Math.sin(x * 1.3 + 0.6) + rough, floor - y, y - roof, -x - 0.4, x - L - 0.4) * 0.85;
  d = Math.min(d, box(x + 1.9, y - 1.3, z, 1.9, 1.3, 1.7, 0.25) + rough);
  const e = bend(L); d = Math.min(d, box(x - L - 2, y - 1.6, z - e, 2.1, 1.6, 1.9, 0.12) + rough * 0.5, box(x - L - 3.4, y - 1.15, z - e - 2.4, 0.6, 1.15, 1.3, 0.05));
  return d;
}
/** Where the way goes, for walking it by itself: spot at `s` metres in. */
export const darkAt = (s: number): readonly [number, number, number] => [s, 1.5, bend(s)];

// ---- the order of the cuts ----
/** Newest first. Each can be filled in only when nothing newer hangs on it. */
export const CUTS = ['pool', 'court', 'stair', 'burrow'] as const;
export type Cut = (typeof CUTS)[number];
/** How many cuts are still open after filling one in, or null if that one is not the newest. */
export const fill = (open: number, cut: Cut): number | null => (open > 0 && CUTS[CUTS.length - open] === cut ? open - 1 : null);

export const YARD = { x0: -8.2, x1: 10.5, z: 9, high: -6, low: -15, z1: 5.6, left: -11.6, right: 5.6 } as const;
/** The cliff at Gabriel-Rufael as a sum of cuts, after Figure 4 of Fauvelle-Aymar and others. Sizes but for the nine metres are ours. `open` is how many cuts have been made. Negative is air. Returns the distance and which cut is nearest: 0 the hill. */
export function cutsAir(x: number, y: number, z: number, open: number): [d: number, by: number] {
  const Y = YARD, r = 0.12 * Math.sin(y * 1.9 + x * 0.6) * Math.sin(x * 0.8 + z) + 0.05 * Math.sin(y * 5 + x * 2.2), top = 0.25 * Math.sin(x * 0.31 + 1) + 0.18 * Math.sin(z * 0.5 + x * 0.15) - 0.03 * z; let d = top - y, by = 0;
  // The old stair, down along the face from the left. When the yard was lowered, the lower half of it was left hanging.
  const s = Math.min(1, Math.max(0, (x - Y.left) / 7.2)), st = 14, tread = Y.high * ((Math.floor(s * st) + smooth(0.8, 1, s * st - Math.floor(s * st))) / st), hung = open >= 3, flight = open >= 2 ? Math.max(z - 1.5 + r * 0.4, y - tread, Y.left - x, x - Y.left - (hung ? 5.7 + 0.25 * Math.sin(y * 4) : 7.3), hung ? Y.high * s - 1.5 - y : -9) : 9;
  const take = (e: number, k: number) => { if (e < d) { d = e; by = k; } };
  if (open >= 1) take(Math.min(Math.hypot(Math.max(Math.abs(x - 7.6) - 0.25, 0), Math.max(Math.abs(y + 3.6) - 0.25, 0), 0) - 0.62 + (z < -6 ? 9 : 0) + r * 0.3, ball(x - 7.6, y + 3.3, z + 4.6, 1.9, 1.5, 1.9), Math.max(Math.hypot(x - 7.6, (z - 1.1) * 0.9 - (y + 3.6) * 0.35) - 0.62, -4 - y)), 1);
  if (open >= 2) {
    take(Math.max(Y.left + 3.4 - x, x - Y.right, r * 0.25 - 0.08 - z, z - Y.z1 + r, Y.high - y, -flight), 2);
    take(Math.max(Y.left - x, x - Y.left - 7.6, Math.abs(z - 0.75) - 0.75 + r * 0.4, tread - y), 2);
    // The door and the hall behind it, with two windows.
    take(box(x + 1.2, y - Y.high - 1.15, z + 0.9, 0.62, 1.15, 1.3, 0.02), 2); take(box(x, y - Y.high - 1.75, z + 4.6, 5, 1.75, 2.9, 0.1), 2); for (const u of [-4, 1.8]) take(box(x - u, y - Y.high - 1.85, z + 0.9, 0.36, 0.42, 1.2, 0.02), 2);
  }
  if (open >= 3) take(Math.max(Y.x0 - x + r, x - Y.x1 + r, -z - 0.02 + r * 0.25, z - Y.z + r, Y.low - y, -flight), 3);
  if (open >= 4) take(Math.max(Math.abs(x - 5) - 1.9, Math.abs(z - 3) - 1.3, Y.low - 2.4 - y) + r * 0.2, 4);
  return [d, by];
}

// ---- three clocks ----
export interface Church { id: string; name: string; /** Middle, metres from Bete Giyorgis. */ x: number; z: number; /** Length west to east, width, height. */ size: readonly [number, number, number]; /** Phillipson: first cut as a fort or palace, 600 to 800. */ old?: true }
/** Places read from the white shelters on the satellite picture, and set out by the published sketch plans. Sizes ours, but for Medhane Alem and Giyorgis. */
export const CHURCHES: readonly Church[] = [
  { id: 'medhane', name: 'Medhane Alem', x: 306, z: -220, size: [33.5, 23.5, 11.5] }, { id: 'maryam', name: 'Maryam', x: 262, z: -216, size: [15, 11, 10] }, { id: 'masqal', name: 'Masqal', x: 262, z: -236, size: [11, 4, 5] }, { id: 'danagel', name: 'Danagel', x: 262, z: -198, size: [9, 6, 5], old: true }, { id: 'golgotha', name: 'Golgotha and Mikael', x: 226, z: -210, size: [19, 16, 10] },
  { id: 'amanuel', name: 'Amanuel', x: 487, z: -13, size: [18, 12, 12] }, { id: 'merkorios', name: 'Merkorios', x: 462, z: 16, size: [25, 20, 8], old: true }, { id: 'libanos', name: 'Abba Libanos', x: 452, z: 42, size: [10, 9, 8] }, { id: 'lehem', name: 'Lehem', x: 428, z: 22, size: [6, 6, 5] }, { id: 'gabriel', name: 'Gabriel-Rufael', x: 408, z: 48, size: [20, 18, 13], old: true },
  { id: 'giyorgis', name: 'Giyorgis', x: 0, z: 0, size: [12.4, 12.4, 11] },
];
export type Clock = 'angels' | 'phillipson' | 'diggers';
/** When a church is first cut by one clock, as [from, to]. For the churches Phillipson gives no figure we could find, a guess between. */
export function began(c: Church, clock: Clock): [number, number] {
  if (clock === 'angels') { const i = CHURCHES.indexOf(c); return [1181 + i * 2, 1184 + i * 2]; }
  if (c.id === 'giyorgis') return [1180, 1225]; if (clock === 'phillipson') return c.old ? [600, 800] : [1000, 1220];
  return [900, 1300];
}
/** How far out of the rock a church stands in a year, 0..1. */
export const stands = (c: Church, clock: Clock, year: number): number => { const [a, b] = began(c, clock); return Math.min(1, Math.max(0, (year - a) / (b - a))); };

// ---- the stela of Axum ----
export const STELA = { long: 33, tonnes: 520, wide: 3.84, deep: 2.35, storeys: 13 } as const;
/** Share of its weight the ropes must hold at a tilt, turning on its foot: half at the start, nothing upright. */
export const pull = (deg: number): number => 0.5 * Math.cos((deg * Math.PI) / 180);

// ---- where to stand ----
/** Things under the ground, or cut open for looking at, are kept this far below the place. */
export const UNDER = -200;
export interface View { eye: readonly [number, number, number]; look: readonly [number, number, number]; /** On a tall screen. */ tall?: readonly [readonly [number, number, number], readonly [number, number, number]] }
const D = -CROSS.deep;
/** In the metres of each scene: the pit's are the place's own, the others count from their own floor. */
export const VIEWS: Record<'down' | 'foot' | 'inside' | 'dark' | 'open' | 'cuts' | 'clock', View> = {
  down: { eye: [-3.4, wayFloor(WAY_LONG - 13.5) + 1.7, 23.6], look: [-9, wayFloor(WAY_LONG - 13.5) + 1.2, 18.6] },
  foot: { eye: [-9.5, D + 1.65, 9.3], look: [-4.4, D + 5.2, 2.2] },
  inside: { eye: [-4.2, 1.6, 0.9], look: [1.4, 2.6, -0.3] },
  dark: { eye: [0.2, 1.55, bend(0.2)], look: [2.2, 1.45, bend(2.2)] },
  open: { eye: [15, 6, 32], look: [19, 1.5, 0], tall: [[14, 13, 74], [21, 1, 0]] },
  cuts: { eye: [4, 3, 24], look: [-1, -6.6, 0], tall: [[-4, 6, 42], [-1, -8, 0]] },
  clock: { eye: [106, 78, 178], look: [122, 0, -28], tall: [[106, 200, 400], [103, 0, -20]] },
};
