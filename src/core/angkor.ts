/** Sums for Angkor: the ages of the world in cubits, the equinox Sun and the tower, Bakheng's towers, and the dragon laid on the ground. */
import { rng, type Rng } from './rng';
import { apply, bearing, precession, raDecToVec, sunLocal } from './sky';
import { starDir, type Figure, type Stars } from './stars';
import { DEG, cross, dot, norm, type Vec3 } from './vec';

export const LAT = 13.4125, LON = 103.867;

// ---- the ages of the world ----
/** The Khmer cubit, metres, as Eleanor Mannikka worked it out from the building. */
export const HAT = 0.43545;
/** Subhash Kak's four lengths (arXiv physics/9811040), in cubits of that size, and the age each is said to stand for. */
export const AGES = [
  { id: 'moat', name: 'Kali', want: 432, hat: 439.78 }, { id: 'causeway', name: 'Dvapara', want: 864, hat: 867.03 },
  { id: 'gate', name: 'Treta', want: 1296, hat: 1296.07 }, { id: 'bridge', name: 'Krita', want: 1728, hat: 1734.41 },
] as const;
/** The same lengths in metres. */
export const ageMetres = (i: number): number => AGES[i]!.hat * HAT;
/** How far each length misses its age, as a share, if the cubit were this many metres. */
export const ageMiss = (cubit: number): number[] => AGES.map((a, i) => ageMetres(i) / cubit / a.want - 1);

// ---- the equinox ----
export const TIP = 65;
/** Degrees the axis is turned south of east as you walk in. */
export const AXIS = 0.75;
/** How high the tip of the central tower stands for an eye this many metres from its middle, degrees. */
export const tipHeight = (far: number, eye = 1.7, tip = TIP): number => Math.atan2(tip - eye, far) / DEG;
/** Finds the hour at which the climbing Sun is as high as the tip, and how far to the side of it the Sun then stands (degrees, plus is right, to the south). */
export function sunAtTip(day: number, year: number, far: number, az = 90 + AXIS, eye = 1.7): { hour: number; side: number; alt: number } {
  const alt = tipHeight(far, eye); let lo = 5, hi = 11;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (bearing(sunLocal({ hour: m, day, year }, LAT)).alt < alt) lo = m; else hi = m; }
  return { hour: lo, side: bearing(sunLocal({ hour: lo, day, year }, LAT)).az - az, alt };
}
/** The day, counted from the March equinox, when the Sun comes closest to standing on the tip. */
export function dayOnTip(far: number, year: number): number {
  let lo = -20, hi = 20; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (sunAtTip(m, year, far).side > 0) lo = m; else hi = m; }
  return lo;
}

// ---- Phnom Bakheng ----
export type Ring = 'foot' | 'steps' | 'top' | 'middle';
export interface Turret { x: number; z: number; /** 0 at the foot, 5 on the top platform. */ tier: number; ring: Ring }
/** 44 towers round the foot, 12 on each of five steps, four on top, and one in the middle. Plan in metres; the spacing is ours, the counts are not. */
export function bakhengTowers(foot = 47, base = 36, step = 4.6): Turret[] {
  const out: Turret[] = [];
  for (let s = 0; s < 4; s++) for (let i = 0; i < 11; i++) { const u = -foot + ((i + 0.5) / 11) * 2 * foot, [x, z] = side(s, u, foot); out.push({ x, z, tier: 0, ring: 'foot' }); }
  for (let t = 0; t < 5; t++) { const h = base - t * step; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) out.push({ x: a * h, z: b * h, tier: t + 1, ring: 'steps' }); for (let s = 0; s < 4; s++) for (const u of [-4.2, 4.2]) { const [x, z] = side(s, u, h); out.push({ x, z, tier: t + 1, ring: 'steps' }); } }
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) out.push({ x: a * 9, z: b * 9, tier: 5, ring: 'top' });
  out.push({ x: 0, z: 0, tier: 5, ring: 'middle' }); return out;
}
const side = (s: number, u: number, h: number): [number, number] => (s === 0 ? [u, -h] : s === 1 ? [h, u] : s === 2 ? [-u, h] : [-h, -u]);

// ---- the dragon ----
export interface Temple { id: string; name: string; lat: number; lon: number; /** Year AD, about. */ year: number; king: string }
/** The large temples of the middle of Angkor whose places we checked against the satellite picture. */
export const TEMPLES: Temple[] = [
  { id: 'wat', name: 'Angkor Wat', lat: 13.4125, lon: 103.867, year: 1130, king: 'Suryavarman II' },
  { id: 'bakheng', name: 'Phnom Bakheng', lat: 13.42418, lon: 103.85601, year: 900, king: 'Yasovarman I' },
  { id: 'baksei', name: 'Baksei Chamkrong', lat: 13.42531, lon: 103.85813, year: 948, king: 'Harshavarman I, Rajendravarman II' },
  { id: 'bayon', name: 'Bayon', lat: 13.4412, lon: 103.8587, year: 1200, king: 'Jayavarman VII' },
  { id: 'baphuon', name: 'Baphuon', lat: 13.44361, lon: 103.85583, year: 1060, king: 'Udayadityavarman II' },
  { id: 'phimeanakas', name: 'Phimeanakas', lat: 13.44556, lon: 103.85583, year: 1000, king: 'Suryavarman I' },
  { id: 'preah-khan', name: 'Preah Khan', lat: 13.46196, lon: 103.87159, year: 1191, king: 'Jayavarman VII' },
  { id: 'neak-pean', name: 'Neak Pean', lat: 13.4632, lon: 103.8945, year: 1190, king: 'Jayavarman VII' },
  { id: 'ta-som', name: 'Ta Som', lat: 13.46455, lon: 103.91321, year: 1195, king: 'Jayavarman VII' },
  { id: 'east-mebon', name: 'East Mebon', lat: 13.44667, lon: 103.92, year: 953, king: 'Rajendravarman II' },
  { id: 'pre-rup', name: 'Pre Rup', lat: 13.43547, lon: 103.92045, year: 961, king: 'Rajendravarman II' },
  { id: 'ta-prohm', name: 'Ta Prohm', lat: 13.4347, lon: 103.8891, year: 1186, king: 'Jayavarman VII' },
  { id: 'banteay-kdei', name: 'Banteay Kdei', lat: 13.42972, lon: 103.89833, year: 1190, king: 'Jayavarman VII' },
  { id: 'ta-keo', name: 'Ta Keo', lat: 13.4447, lon: 103.882, year: 1000, king: 'Jayavarman V' },
  { id: 'thommanon', name: 'Thommanon', lat: 13.44667, lon: 103.87722, year: 1120, king: 'Suryavarman II' },
  { id: 'kravan', name: 'Prasat Kravan', lat: 13.41972, lon: 103.89972, year: 921, king: 'Harshavarman I' },
];
/** Metres east and south of Angkor Wat's central tower. */
export const onGround = ({ lat, lon }: { lat: number; lon: number }): [number, number] => [(lon - LON) * 111320 * Math.cos(LAT * DEG), -(lat - LAT) * 110640];

export type Pt = [number, number];
/** Stars of a figure, each once. */
export const figureStars = (f: Figure): number[] => [...new Set(f.lines.flat())];
/** A patch of sky as a flat picture, about its own middle, in degrees: right and up as you see it when it stands due north (or south, if it never goes north). */
export function picture(s: Stars, list: readonly number[], year: number): Pt[] {
  const m = precession(year), v = list.map((i) => apply(m, starDir(s, i, year))), c = norm(v.reduce((a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]] as Vec3, [0, 0, 0]));
  // Looking north, the pole is below a star that has climbed past it, and east is on the right.
  const pole: Vec3 = [0, 0, 1], east = norm(cross(pole, c)), north = cross(c, east);
  return v.map((d) => { const k = dot(d, c), f = Math.acos(Math.min(1, k)) / (Math.sqrt(1 - k * k) || 1) / DEG; return [dot(d, east) * f, -dot(d, north) * f]; });
}
export interface Laid { /** Metres east and south, one for each star. */ at: Pt[]; /** Which temple each star falls to. */ to: number[]; /** Root mean square miss, metres. */ miss: number; /** Metres to a degree. */ scale: number; /** Degrees clockwise the picture was turned. */ turn: number }
/**
 * Lays a pattern on the temples as kindly as possible: any size, any place, and any turn unless `turn` is given.
 * Each star gets a temple of its own. `flip` mirrors it first.
 */
export function lay(stars: readonly Pt[], temples: readonly Pt[], { turn, flip = false }: { turn?: number; flip?: boolean } = {}): Laid {
  const p = stars.map(([x, y]) => [flip ? -x : x, -y] as Pt), n = p.length, m = temples.length, [pc, ps] = spread(p), [tc, ts] = spread(temples);
  let best: Laid = { at: [], to: [], miss: Infinity, scale: 0, turn: 0 };
  const starts = turn === undefined ? Array.from({ length: 12 }, (_, i) => i * 30) : [turn];
  for (const a0 of starts) for (const grow of [0.8, 1.1, 1.45]) for (const [ox, oz] of [[0, 0], [0.35, 0], [-0.35, 0], [0, 0.35], [0, -0.35]] as const) {
    let k = (ts / ps) * grow, a = a0 * DEG, cx = tc[0] + ox * ts, cz = tc[1] + oz * ts, to: number[] = [], at: Pt[] = [], last = '';
    for (let it = 0; it < 14; it++) {
      const c = Math.cos(a) * k, s = Math.sin(a) * k; at = p.map(([x, z]) => { const u = x - pc[0], v = z - pc[1]; return [cx + u * c - v * s, cz + u * s + v * c]; });
      to = pair(at, temples); const key = to.join(); if (key === last) break; last = key;
      // Least squares for the pairs we have.
      const q = to.map((j) => temples[j]!), qx = q.reduce((t, b) => t + b[0], 0) / n, qz = q.reduce((t, b) => t + b[1], 0) / n; let A = 0, B = 0, S = 0;
      for (let i = 0; i < n; i++) { const u = p[i]![0] - pc[0], v = p[i]![1] - pc[1], x = q[i]![0] - qx, z = q[i]![1] - qz; A += u * x + v * z; B += u * z - v * x; S += u * u + v * v; }
      if (turn === undefined) { a = Math.atan2(B, A); k = Math.hypot(A, B) / S; } else k = (A * Math.cos(a) + B * Math.sin(a)) / S;
      k = Math.max(k, (ts / ps) * 0.6); cx = qx; cz = qz;
    }
    const miss = Math.sqrt(at.reduce((t, b, i) => t + (b[0] - temples[to[i]!]![0]) ** 2 + (b[1] - temples[to[i]!]![1]) ** 2, 0) / n);
    if (miss < best.miss) best = { at, to, miss, scale: k, turn: (a / DEG + 360) % 360 };
  }
  void m; return best;
}
function spread(p: readonly Pt[]): [Pt, number] { const x = p.reduce((s, a) => s + a[0], 0) / p.length, y = p.reduce((s, a) => s + a[1], 0) / p.length; return [[x, y], Math.sqrt(p.reduce((s, a) => s + (a[0] - x) ** 2 + (a[1] - y) ** 2, 0) / p.length)]; }
/** One temple for each star: closest pairs first. */
function pair(at: readonly Pt[], temples: readonly Pt[]): number[] {
  const all: [number, number, number][] = []; for (let i = 0; i < at.length; i++) for (let j = 0; j < temples.length; j++) all.push([(at[i]![0] - temples[j]![0]) ** 2 + (at[i]![1] - temples[j]![1]) ** 2, i, j]);
  all.sort((a, b) => a[0] - b[0]); const to = new Array<number>(at.length).fill(-1), used = new Set<number>(); let left = at.length;
  for (const [, i, j] of all) if (to[i]! < 0 && !used.has(j)) { to[i] = j; used.add(j); if (!--left) break; }
  return to;
}
/** The brightest `n` stars in a round patch of sky this many degrees across, or null if it holds too few. */
export function patch(s: Stars, middle: Vec3, n: number, across: number): number[] | null {
  const k = Math.cos((across / 2) * DEG), out: number[] = []; for (let i = 0; i < s.count; i++) if (s.mag[i]! < 5.2 && s.dir[i * 3]! * middle[0] + s.dir[i * 3 + 1]! * middle[1] + s.dir[i * 3 + 2]! * middle[2] > k) out.push(i);
  return out.length < n ? null : out.sort((a, b) => s.mag[a]! - s.mag[b]!).slice(0, n);
}
/** Other patches of sky, chosen blind, as fair rivals. */
export function rivals(s: Stars, n: number, across: number, count: number, seed: string | Rng = 'rivals'): number[][] {
  const r = typeof seed === 'string' ? rng(seed) : seed, out: number[][] = [];
  while (out.length < count) { const z = 2 * r() - 1, a = 2 * Math.PI * r(), q = Math.sqrt(1 - z * z), p = patch(s, [q * Math.cos(a), q * Math.sin(a), z], n, across); if (p) out.push(p); }
  return out;
}

// ---- the pole that turns ----
/** Bright stars the pole passes near, J2000 right ascension and declination. */
const GUIDES: [string, number, number][] = [['Polaris', 37.95, 89.26], ['Errai', 354.84, 77.63], ['Alderamin', 319.64, 62.59], ['Deneb', 310.36, 45.28], ['Vega', 279.23, 38.78], ['Thuban', 211.1, 64.38], ['Kochab', 222.68, 74.16]];
/** The nearest of them to the pole of a year, and how far off it is. */
export function poleStar(year: number): { name: string; off: number } {
  const p = precession(year)[2]; return GUIDES.map(([name, ra, dec]) => ({ name, off: Math.acos(Math.min(1, dot(p, raDecToVec(ra, dec)))) / DEG })).sort((a, b) => a.off - b.off)[0]!;
}
