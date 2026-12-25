/** The Kailasa: the hill it was cut from, how the hill comes away, and the sum of the work. No three.js. Metres from the middle of the court: x east, y up from its floor, z south. */
import { clamp, lerp, smooth } from './vec';

/** 276 by 154 feet at the floor, with a cliff of 107 feet at the back: Encyclopaedia Britannica 1911 and Fergusson. */
export const PIT = { long: 84.1, wide: 46.9, back: 32.6, /** Our guess at the rock over the gate. */ front: 12, /** How far the walls lean out by the top. */ lean: 1.6 };
export const X0 = -PIT.long / 2, X1 = PIT.long / 2, ZW = PIT.wide / 2;
/** The scarp where the hill met the plain. */ export const FACE = X0 - 4;
/** The court floor on the scale of the place. */ export const FLOOR = -20;
const wob = (x: number, z: number) => 0.35 * Math.sin(x * 0.13 + z * 0.07) + 0.25 * Math.sin(z * 0.21 - x * 0.05 + 2);
/** Where the old cliff stands, from north to south. */
export const brink = (z: number): number => FACE + 0.25 * Math.sin(z * 0.8) + 1.5 * Math.sin(z * 0.09 + 1) * smooth(27, 40, Math.abs(z)) - 1.2;
/** The top of the untouched hill. We drew it: only the height at the back is known. */
export function hill(x: number, z: number): number {
  const t = (X1 - x) / PIT.long, top = t > 0 ? PIT.back - (PIT.back - PIT.front) * Math.min(1.12, t) ** 1.35 : PIT.back + (x - X1) * 0.16;
  const edge = brink(z);
  return (top + wob(x, z) * (Math.abs(z) > ZW ? 1 : 0.6) * (x > X1 - 8 && x < X1 + 2 ? 0.2 : 1)) * smooth(edge - 1.7, edge + 0.5, x);
}

/** What is left standing, as blocks with a flat top: [x from, x to, half width, height, middle z]. */
export type Mass = readonly [x0: number, x1: number, half: number, high: number, z?: number];
export const TOWER = { x: 24, half: 7.6, /** 96 feet above the court. */ top: 29.3 };
export const PLINTH = 7.8, ROOF = 15.2;
export const MASSES: readonly Mass[] = [
  [FACE, X0 + 5, 6.5, 10], [FACE, FACE + 2.4, ZW + 1.6, 7.6],
  [-26, -17, 4.6, 14.4], [-22.6, -20.4, 1.1, 15.1, -12], [-22.6, -20.4, 1.1, 15.1, 12], [-31.4, -26.4, 1.5, 3.9, -13.5], [-31.4, -26.4, 1.5, 3.9, 13.5],
  [-13, -8, 3.6, 14], [-8, 11, 9.3, ROOF], [-1.5, 4.5, 13.2, 13.6], [11, 36, 13.6, PLINTH], [11, 17, 5, ROOF],
  [14, 18, 1.9, 13.4, -11.2], [14, 18, 1.9, 13.4, 11.2], [27, 31, 1.9, 13.4, -11.2], [27, 31, 1.9, 13.4, 11.2], [32, 35.6, 1.9, 13.4],
  [TOWER.x - 7.6, TOWER.x + 7.6, 7.6, 14.9], [TOWER.x - 5.9, TOWER.x + 5.9, 5.9, 19.4], [TOWER.x - 4.3, TOWER.x + 4.3, 4.3, 23], [TOWER.x - 2.9, TOWER.x + 2.9, 2.9, 27], [TOWER.x - 0.8, TOWER.x + 0.8, 0.8, TOWER.top],
];
/** Height of the finished work over a spot, 0 for open court. `grow` widens every block. */
export function made(x: number, z: number, grow = 0): number {
  let h = 0; for (const [a, b, w, y, c = 0] of MASSES) if (y > h && x > a - grow && x < b + grow && Math.abs(z - c) < w + grow) h = y;
  return h;
}
/** Galleries cut into the foot of the cliffs, and the rooms in the temple. Cubic metres: our own estimate. */
export const HOLLOWS = 5200;
const ISLE = { x0: -14, x1: 38, half: 15.5 };
const fall = (p: number, a: number, b: number, top = 33) => top * (1 - clamp((p - a) / (b - a), 0, 1));
/** Benches, as quarrymen leave them: the level comes down in steps, not all at once across the pit. */
const bench = (x: number, z: number, y: number): number => { if (y <= 0 || y >= 33) return y; const s = 2.4, n = 1.7 * Math.sin(x * 0.19 + z * 0.11) + 1.3 * Math.sin(z * 0.27 - x * 0.08 + 1) + 0.5 * Math.sin(x * 0.9) * Math.sin(z * 0.8), q = (y + n) / s, f = Math.floor(q); return Math.max(0, (f + smooth(0.75, 1, q - f)) * s - 0.2); };
/** The rough rock over a spot when a share p (0..1) of the scheme is done: trenches, then the island from the top, then the carving. A finished spot is below 0. */
export function rock(x: number, z: number, p: number): number {
  const H = hill(x, z); if (p <= 0) return H; if (p >= 1) return -1;
  const isle = x > ISLE.x0 && x < ISLE.x1 && Math.abs(z) < ISLE.half, west = x <= ISLE.x0;
  const cut = isle ? (p < 0.72 ? 33 - 25 * clamp((p - 0.26) / 0.46, 0, 1) : fall(p, 0.72, 0.97, 8)) : west ? fall(p, 0.12, 0.7, 23) : fall(p, 0, 0.46);
  const fine = isle ? fall(p, 0.36, 1) : fall(p, 0.42, 0.98, 23), level = bench(x, z, cut), big = made(x, z, 0.9);
  if (!big) return level < 0.06 ? -0.5 : Math.min(H, level);
  const rough = Math.max(level, big + 0.7 + 0.3 * Math.sin(x * 1.3) * Math.sin(z * 1.1)), k = smooth(0, 5, big + 1.5 - fine), inner = made(x, z, -0.9);
  return Math.min(H, level > big + 1 ? level : lerp(rough, inner ? inner - 0.7 : -0.6, k));
}
/** Cubic metres of hill gone at p. */
export function gone(p: number, step = 1): number {
  let v = 0; for (let x = X0 + step / 2; x < X1; x += step) for (let z = -ZW + step / 2; z < ZW; z += step) { const h = hill(x, z); v += (h - Math.min(h, Math.max(rock(x, z, p), made(x, z)))) * step * step; }
  return v + HOLLOWS * smooth(0.5, 1, p);
}
const N = 50; let table: number[] | null = null;
const tab = (): number[] => (table ??= Array.from({ length: N + 1 }, (_, i) => gone(i / N, 1.5)).map((v, i, a) => Math.max(v, a[Math.max(0, i - 1)]!)));
/** All the rock taken away, cubic metres, in our model. */
export const total = (): number => tab()[N]!;
/** How far the scheme has come when this share of the rock is out: the same gang moves the same rock every day. */
export function stage(share: number): number { const t = tab(), v = clamp(share, 0, 1) * t[N]!; if (share >= 1) return 1; let i = 0; while (i < N - 1 && t[i + 1]! < v) i++; return clamp((i + (v - t[i]!) / Math.max(1e-6, t[i + 1]! - t[i]!)) / N, 0, 1); }
/** The whole hill that once filled the pit, cubic metres: no more than this can have come out of it. */
export const whole = (): number => { let v = 0; for (let x = X0 + 0.5; x < X1; x++) for (let z = -ZW + 0.5; z < ZW; z++) v += hill(x, z); return v; };

/** Tonnes in a cubic metre of compact Deccan basalt (2.93 dry, measured at Koyna). */
export const DENSE = 2.93;
export const FOOT = 0.3048 ** 3;
/** Rock one cutter frees in a day, cubic metres. */
export const RATES = {
  /** M. K. Dhavalikar's working assumption: 4 cubic feet. */ dhavalikar: 4 * FOOT,
  /** Worked out from day marks in a tomb at Luxor, TT32: 0.07 to 0.14, in softer limestone. */ tomb: 0.07,
  /** Our guess at a slow day in hard basalt with iron: a fifth of Dhavalikar's. */ slow: (4 * FOOT) / 5,
  /** Pounding basalt with a basalt hammer: 17.1 cubic centimetres an hour, for ten hours. */ stone: 17.1e-6 * 10,
};
/** Our guesses: working days in a year, hours in a day, and tonnes one bearer can take out of the pit in a day. */
export const GUESS = { days: 300, hours: 10, carry: 1.5 };
export interface Sum { tonnes: number; hourly: number; cutters: number; bearers: number }
export function work(cubic: number, years: number, rate: number): Sum { const days = years * GUESS.days, tonnes = cubic * DENSE; return { tonnes, hourly: tonnes / (days * GUESS.hours), cutters: cubic / (days * rate), bearers: tonnes / days / GUESS.carry }; }
/** Cutters with 2 by 2 metres each who fit on the floor of the pit. */
export const ROOM = Math.floor((PIT.long * PIT.wide) / 4);
/** Loose rock takes up half as much space again. Radius and height of a heap that slopes at 35 degrees. */
export function heap(cubic: number): { r: number; h: number } { const k = Math.tan((35 * Math.PI) / 180), r = Math.cbrt((3 * cubic * 1.5) / (Math.PI * k)); return { r, h: r * k }; }

type P3 = [number, number, number];
/** The pillared hall inside, its size our guess: sixteen pillars in fours. Metres from the middle of its floor. */
export const HALL = { x: 1.5, y: PLINTH, w: 17.4, d: 16.8, h: 4.9, eye: [-7.9, 1.6, 0.75] as P3, look: [4, 1.9, -0.6] as P3 };
