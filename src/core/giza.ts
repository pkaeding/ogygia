/** The Giza pyramids as numbers: sizes, slopes, the plan on the ground, the belt of Orion laid over it, and the known spaces inside Khufu's. */
import { DEG, clamp, type Vec3 } from './vec';
import { between, type Rng } from './rng';
import { sunOfDate, starOfDate, tilt, toLocal } from './sky';

/** Royal cubit, metres; seven palms of four fingers. */
export const CUBIT = 0.5236;
export interface Pyramid { id: 'khufu' | 'khafre' | 'menkaure'; name: string; /** Centre, metres east and south of the middle of Khufu's (from Petrie's survey). */ x: number; z: number; /** Original side, metres; `deep` is north to south if it differs. */ base: number; deep?: number; /** Original height. */ height: number; /** Height standing today. */ now: number }
export const PYRAMIDS: Record<Pyramid['id'], Pyramid> = {
  khufu: { id: 'khufu', name: 'Khufu', x: 0, z: 0, base: 230.33, height: 146.6, now: 138.5 },
  khafre: { id: 'khafre', name: 'Khafre', x: -334.4, z: 353.9, base: 215.25, height: 143.5, now: 136.4 },
  menkaure: { id: 'menkaure', name: 'Menkaure', x: -574.4, z: 739.1, base: 102.2, deep: 104.6, height: 65.5, now: 61 },
};
/** Steepness of the faces, degrees. */
export const slope = (base: number, height: number): number => Math.atan2(height, base / 2) / DEG;
/** How the Egyptians wrote a slope: palms sideways for each cubit (seven palms) up. */
export const seked = (base: number, height: number): number => (7 * (base / 2)) / height;
export const heightFor = (base: number, palms: number): number => (7 * (base / 2)) / palms;
/** "5 palms 2 fingers" */
export function sekedText(palms: number): string {
  const f = Math.round(palms * 4), p = Math.floor(f / 4), q = f % 4; return `${p} palms${q ? ` ${q} finger${q > 1 ? 's' : ''}` : ''}`;
}
/** Once round the foot, divided by the height. Two pi for a pyramid that "squares the circle". */
export const roundOverHeight = (base: number, height: number): number => (4 * base) / height;
/** Slant height over half the base: phi for a pyramid built on the golden ratio. */
export const slantOverHalf = (base: number, height: number): number => Math.hypot(height, base / 2) / (base / 2);
export const PHI = (1 + Math.sqrt(5)) / 2;
/** Error against a target, percent. */
export const offBy = (got: number, want: number): number => ((got - want) / want) * 100;

/** Mean turn of Khufu's sides from true north, arcminutes, minus being anticlockwise (Glen Dash's working of the 1984 survey). */
export const KHUFU_TURN = -3.6;
/** How far a side of this length strays sideways for a turn in arcminutes, metres. */
export const stray = (length: number, arcmin: number): number => length * Math.tan((arcmin / 60) * DEG);

/** Earth, km: distance round the equator and from the middle to the pole (WGS84). */
export const EARTH = { round: 40075.017, pole: 6356.752 };
/** What the pyramid would stand for if it were a model of the northern hemisphere at 1 to `scale`. */
export const asEarth = (base: number, height: number, scale = 43200) => ({ round: (4 * base * scale) / 1000, pole: (height * scale) / 1000 });

// ---- Orion ----
/** RA, Dec (J2000) and brightness. The belt from its eastern end. */
export const BELT = { alnitak: [85.18969, -1.94257, 1.77], alnilam: [84.05339, -1.20192, 1.69], mintaka: [83.00167, -0.29909, 2.23] } as const;
export type Pt2 = [number, number];
const belt = (year: number): [Pt2, Pt2, Pt2] => {
  const at = [BELT.alnitak, BELT.alnilam, BELT.mintaka].map(([ra, dec]) => starOfDate(ra, dec, year)), mid = at[1]!;
  // Degrees west and north of the middle star, as you would see them facing south: right and up.
  return at.map((s) => [(((mid.ra - s.ra + 540) % 360) - 180) * Math.cos(mid.dec * DEG), s.dec - mid.dec] as Pt2) as [Pt2, Pt2, Pt2];
};
const leanOf = (a: Pt2, b: Pt2) => Math.atan2(b[0] - a[0], b[1] - a[1]) / DEG;
/** Lean of the belt from the north-south line as it crosses due south, degrees westwards. Slow drift of the stars themselves is left out: it is under a tenth of a degree. */
export const beltLean = (year: number): number => { const b = belt(year); return leanOf(b[0], b[2]); };
/** Lean of the line from Khufu's middle to Menkaure's, degrees west of due south. */
export const PLAN_LEAN = Math.atan2(-PYRAMIDS.menkaure.x, PYRAMIDS.menkaure.z) / DEG;
/**
 * The belt laid on the ground, metres east and south. Alnitak is pinned on Khufu's pyramid and the size is set so the belt is as long as the row.
 * 'seen' lays the sky down in front of somebody facing south, so up in the sky is away from them. 'map' puts north on north.
 */
export function beltOnGround(year: number, way: 'seen' | 'map' = 'seen'): [Pt2, Pt2, Pt2] {
  const b = belt(year), m = PYRAMIDS.menkaure, k = Math.hypot(m.x, m.z) / Math.hypot(b[2][0] - b[0][0], b[2][1] - b[0][1]);
  return b.map(([w, n]) => [-(w - b[0][0]) * k || 0, (n - b[0][1]) * k * (way === 'seen' ? 1 : -1) || 0] as Pt2) as [Pt2, Pt2, Pt2];
}
/** Height of the belt as it stands due south, degrees. */
export const beltHeight = (year: number, lat: number): number => 90 - lat + starOfDate(BELT.alnilam[0], BELT.alnilam[1], year).dec;
/** Day of the season on which something at this right ascension (of date) stands on the meridian at midnight. */
export function midnightDay(ra: number, year: number): number {
  const a = (ra + 180) * DEG, e = tilt(year) * DEG, l = Math.atan2(Math.sin(a) / Math.cos(e), Math.cos(a));
  return (((l / DEG + 360) % 360) / 360) * 365.2422;
}
/** Solar hour at which something at this right ascension (of date) crosses the meridian. */
export const crossing = (ra: number, day: number, year: number): number => (12 + (((ra - sunOfDate(day, year).ra) % 360) + 360) / 15) % 24;

// ---- finding north by two stars (Kate Spence, 2000) ----
export const KOCHAB = [222.6764, 74.1555] as const, MIZAR = [200.9814, 54.9254] as const, THUBAN = [211.0973, 64.3758] as const;
const azimuth = (v: Vec3): number => Math.atan2(v[0], -v[2]) / DEG;
/**
 * When Kochab stands straight above Mizar, a cord hung through both points nearly north.
 * Gives the star time of that moment (degrees) and how far the cord misses, arcminutes, plus being east.
 */
export function cord(year: number, lat = 29.9792): { lst: number; miss: number } {
  const k = starOfDate(...KOCHAB, year), m = starOfDate(...MIZAR, year), gap = (t: number) => azimuth(toLocal(k.ra, k.dec, t, lat)) - azimuth(toLocal(m.ra, m.dec, t, lat));
  let lo = k.ra - 25, hi = k.ra + 25;
  for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (gap(lo) * gap(mid) <= 0) hi = mid; else lo = mid; }
  const t = (lo + hi) / 2; return { lst: ((t % 360) + 360) % 360, miss: azimuth(toLocal(k.ra, k.dec, t, lat)) * 60 };
}

// ---- the stone ----
/** Heights of the courses, foot to top. They shrink as they rise, with a band of tall ones a sixth of the way up, as at Khufu's. */
export function courses(height: number, count: number, r: Rng): number[] {
  const raw = Array.from({ length: count }, (_, i) => { const t = i / count, big = Math.exp(-(((t - 0.17) / 0.018) ** 2)) * 0.75 + Math.exp(-(((t - 0.45) / 0.02) ** 2)) * 0.25; return (1.0 * Math.exp(-t * 14) + 0.95 - 0.38 * clamp(t * 1.6, 0, 1) + big) * between(r, 0.93, 1.07); });
  const k = height / raw.reduce((a, b) => a + b, 0); return raw.map((h) => h * k);
}

// ---- inside Khufu's pyramid: a north-south slice, z south of the middle and y above the base, metres ----
export interface Space { id: string; kind: 'room' | 'way' | 'shaft'; /** Ends of the middle line. */ a: Pt2; b: Pt2; /** Height across it. */ tall: number; /** How far it runs east and west of x = 7.3. */ east: number; west: number }
const along = ([z, y]: Pt2, deg: number, length: number, south = 1): Pt2 => [z + south * Math.cos(deg * DEG) * length, y + Math.sin(deg * DEG) * length];
/** The passages keep to one plane, this far east of the middle. */
export const PASSAGE_X = 7.3;
export const SPACES: Space[] = (() => {
  const door: Pt2 = [-101.8, 17], low = along(door, -26.52, 105.3), fork = along(door, -26.52, 28.2), foot = along(fork, 26.04, 39.3), head = along(foot, 26.28, 47);
  const way = { kind: 'way' as const, east: 0.52, west: 0.52 }, shaft = { kind: 'shaft' as const, tall: 0.22, east: 0.11, west: 0.11 }, up = (p: Pt2, d: number): Pt2 => [p[0], p[1] + d];
  return [
    { id: 'descending', ...way, a: door, b: low, tall: 1.2 }, { id: 'low-way', ...way, a: low, b: [low[0] + 8.9, low[1]], tall: 0.95 },
    { id: 'pit', kind: 'room', a: [low[0] + 8.9, low[1] + 0.6], b: [low[0] + 17.2, low[1] + 0.6], tall: 3.5, east: 1.1, west: 13 },
    { id: 'ascending', ...way, a: fork, b: foot, tall: 1.2 }, { id: 'gallery', kind: 'way', a: up(foot, 3.9), b: up(head, 3.9), tall: 8.6 / Math.cos(26.28 * DEG) * 0.8, east: 0.9, west: 0.9 },
    { id: 'queens-way', ...way, a: [foot[0], 21.4], b: [-2.6, 21.4], tall: 1.3 }, { id: 'queens-chamber', kind: 'room', a: [-2.61, 23.5], b: [2.62, 23.5], tall: 5.2, east: 0.4, west: 5.4 },
    { id: 'kings-way', ...way, a: [head[0], 43.55], b: [8.4, 43.55], tall: 1.1 }, { id: 'antechamber', kind: 'room', a: [3, 44.9], b: [6, 44.9], tall: 3.8, east: 0.6, west: 0.8 },
    { id: 'kings-chamber', kind: 'room', a: [8.4, 45.92], b: [13.63, 45.92], tall: 5.84, east: 0.6, west: 9.9 },
    ...[50.9, 53.7, 56.4, 59.1].map((y, i) => ({ id: `relieving-${i + 1}`, kind: 'room' as const, a: [8.4, y] as Pt2, b: [13.63, y] as Pt2, tall: 1 - (i % 2) * 0.25, east: 0.6, west: 9.9 })), { id: 'relieving-5', kind: 'room', a: [8.4, 62], b: [13.63, 62], tall: 1.3, east: 0.6, west: 9.9 },
    { id: 'kings-north', ...shaft, a: [8.4, 44.1], b: along([8.4, 44.1], 32.6, 69, -1) }, { id: 'kings-south', ...shaft, a: [13.63, 44.1], b: along([13.63, 44.1], 45, 52) },
    { id: 'queens-north', ...shaft, a: [-2.61, 22.7], b: along([-2.61, 22.7], 39.1, 63.6, -1) }, { id: 'queens-south', ...shaft, a: [2.62, 22.7], b: along([2.62, 22.7], 39.6, 63.6) },
  ];
})();
/** Spaces known only from cosmic rays. The corridor has since been seen with a camera. Where the big one sits is good to a few metres; its shape is unknown. */
export const UNSEEN = { corridor: { a: [-97, 20.6] as Pt2, b: [-88, 20.6] as Pt2, tall: 2.1 }, void: { a: [-32, 51] as Pt2, b: [-5, 64.3] as Pt2, tall: 8 } };
/** True if a point of the slice lies inside the original pyramid. */
export const within = ([z, y]: Pt2, x = PASSAGE_X, p = PYRAMIDS.khufu): boolean => { const half = (p.base / 2) * (1 - y / p.height); return y >= 0 && Math.abs(z) <= half && Math.abs(x) <= half; };
