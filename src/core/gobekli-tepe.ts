/** Sums for Göbekli Tepe: Sirius on the southern horizon, raising a pillar, lunar months, an even triangle, and laying stars on a stone. */
import { DEG, clamp, dot, type Vec3 } from './vec';
import { apply, equinoxLongitude, precession, raDecToVec, riseBearing, sunOfDate, transit, vecToRaDec } from './sky';
import type { Rng } from './rng';

export const LAT = 37.2232;
/** Sirius in 2000: place in degrees, and its own drift in thousandths of an arcsecond a year (Hipparcos). In 11,000 years the drift adds up to four degrees. */
const SIRIUS = { ra: 101.2872, dec: -16.7161, east: -546.01, north: -1223.08, mag: -1.46 };
export function siriusDir(year: number): Vec3 {
  const t = (year - 2000) / 3.6e6, dec = SIRIUS.dec + SIRIUS.north * t, ra = SIRIUS.ra + (SIRIUS.east * t) / Math.cos(SIRIUS.dec * DEG);
  return raDecToVec(ra, dec);
}
export const siriusOfDate = (year: number) => vecToRaDec(apply(precession(year), siriusDir(year)));
/** Solar hour at which Sirius stands due south on a day of the year. */
export const siriusSouth = (year: number, day: number): number => ((((siriusOfDate(year).ra - sunOfDate(day, year).ra) / 15 + 12) % 24) + 24) % 24;
/** Lift by the air near the horizon, degrees, for a true height in degrees (Saemundsson). */
export const airLift = (alt: number): number => 1.02 / Math.tan((Math.max(alt, -1) + 10.3 / (Math.max(alt, -1) + 5.11)) * DEG) / 60;
/** How much air a ray crosses, in units of straight up, for an apparent height in degrees (Kasten and Young 1989). */
export const airMass = (alt: number): number => 1 / (Math.sin(alt * DEG) + 0.50572 * (alt + 6.07995) ** -1.6364);
/** Clear, dry highland air dims a star by about this many magnitudes straight up. */
export const CLEAR = 0.2;
export interface Low { /** Highest true height, degrees. */ geometric: number; /** The same with the lift of the air. */ seen: number; /** Brightness through the air, magnitudes, or null below the horizon. */ mag: number | null; /** Bearing of rising, or null. */ rise: number | null }
/** Sirius at its best on any night of a year: due south, over a level horizon. */
export function siriusAtBest(year: number, lat = LAT, dim = CLEAR): Low {
  const { dec } = siriusOfDate(year), geometric = transit(dec, lat).alt, seen = geometric + airLift(geometric);
  return { geometric, seen, mag: seen > 0 ? SIRIUS.mag + dim * airMass(seen) : null, rise: riseBearing(dec, lat) };
}
/** First year, going forward from the ice age, when `ok` becomes true. */
export function firstYear(ok: (s: Low) => boolean, lat = LAT, from = -12000, to = -5000): number {
  let y = from; while (y < to && !ok(siriusAtBest(y, lat))) y += 5; return y;
}
/** Faintest star an unaided eye finds easily that low in the sky's glow. */
export const EYE = 5;
/** The plain south of the hill lies some 390 m lower, so the far horizon dips by the square root of 2h/R: about 0.63 degrees. */
export const DIP = Math.sqrt((2 * 390) / 6371000) / DEG;
export const siriusClears = (lat = LAT, dip = 0): number => firstYear((s) => s.seen > -dip, lat);
export const siriusShows = (lat = LAT): number => firstYear((s) => s.mag !== null && s.mag < EYE, lat);

/** Years when the Sun of the June solstice stood between two longitudes (J2000), such as the edges of Sagittarius. */
export function solsticeYears(west: number, east: number, from = -16000, to = 0): [number, number] {
  let a = NaN, b = NaN; for (let y = from; y <= to; y += 10) { const l = (equinoxLongitude(y) + 90) % 360; if (l >= west && l < east) { if (Number.isNaN(a)) a = y; b = y; } } return [a, b];
}
export const SAGITTARIUS: [number, number] = [266.2, 299.7];

const G = 9.81;
/** Volume of a T-shaped slab, cubic metres. */
export const tVolume = (h: number, shaft: number, head: number, headH: number, thick: number): number => (shaft * (h - headH) + head * headH) * thick;
/** Hands on the ropes to hold a pillar at an angle (0 lies flat, 90 stands), if each pulls 30 kg-force, square to the pillar near its top. */
export function handsNeeded(angle: number, tonnes = 10, pull = 30): number { return Math.max(0, Math.ceil((tonnes * 1000 * G * 0.5 * Math.cos(clamp(angle, 0, 90) * DEG)) / (pull * G) - 1e-6)); }

export const MOON_MONTH = 29.530589;
/** Days left over when twelve moons are set against the year. */
export const daysOver = (): number => 365.2422 - 12 * MOON_MONTH;

export type P2 = [number, number];
const gap = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const sides = (t: readonly [P2, P2, P2]): [number, number, number] => [gap(t[0], t[1]), gap(t[1], t[2]), gap(t[2], t[0])];
/** Longest side less shortest, as a share of the mean: 0 is perfectly even. */
export function uneven(t: readonly [P2, P2, P2]): number { const s = sides(t); return (Math.max(...s) - Math.min(...s)) / ((s[0] + s[1] + s[2]) / 3); }
/** Three rings dropped on a round patch of hill, none closer than `apart`. */
export function dropThree(r: Rng, reach = 20, apart = 15): [P2, P2, P2] {
  for (;;) { const p = Array.from({ length: 3 }, () => { const a = r() * 2 * Math.PI, d = Math.sqrt(r()) * reach; return [Math.cos(a) * d, Math.sin(a) * d] as P2; }) as [P2, P2, P2]; if (Math.min(...sides(p)) >= apart) return p; }
}
/** Share of random drops at least as even as `limit`. */
export function evenByChance(r: Rng, limit: number, tries = 4000): number { let n = 0; for (let i = 0; i < tries; i++) if (uneven(dropThree(r)) <= limit) n++; return n / tries; }

/** The turn, stretch and shift that best lays `from` on `to`, without mirroring. `miss` is the root mean square gap, in the units of `to`. */
export interface Fit { a: number; b: number; x: number; y: number; miss: number }
export function fit(from: readonly P2[], to: readonly P2[]): Fit {
  const n = from.length, mean = (p: readonly P2[]): P2 => [p.reduce((s, q) => s + q[0], 0) / n, p.reduce((s, q) => s + q[1], 0) / n], f = mean(from), t = mean(to);
  let c = 0, s = 0, w = 0; from.forEach((p, i) => { const u = p[0] - f[0], v = p[1] - f[1], g = to[i]![0] - t[0], h = to[i]![1] - t[1]; c += u * g + v * h; s += u * h - v * g; w += u * u + v * v; });
  const a = c / w, b = s / w, x = t[0] - a * f[0] + b * f[1], y = t[1] - b * f[0] - a * f[1];
  const k = { a, b, x, y, miss: 0 }; k.miss = Math.sqrt(from.reduce((q, p, i) => q + gap(lay(k, p), to[i]!) ** 2, 0) / n); return k;
}
export const lay = (k: Pick<Fit, 'a' | 'b' | 'x' | 'y'>, p: P2): P2 => [k.a * p[0] - k.b * p[1] + k.x, k.b * p[0] + k.a * p[1] + k.y];
/** Deals the same stars to the same carvings in every order, and counts how many orders fit as well or better, the proposed one included. */
export function ordersAsGood(from: readonly P2[], to: readonly P2[]): { asGood: number; of: number } {
  const best = fit(from, to).miss + 1e-9; let asGood = 0, of = 0;
  const go = (left: P2[], got: P2[]) => { if (!left.length) { of++; if (fit(got, to).miss <= best) asGood++; return; } left.forEach((p, i) => go([...left.slice(0, i), ...left.slice(i + 1)], [...got, p])); };
  go([...from], []); return { asGood, of };
}
/** Flat chart round a middle direction, degrees: x to the right as we see the sky (west), y to the north. */
export function chart(v: Vec3, mid: { ra: number; dec: number }): P2 {
  const { ra, dec } = vecToRaDec(v), h = (ra - mid.ra) * DEG, d = dec * DEG, m = mid.dec * DEG, c = Math.sin(m) * Math.sin(d) + Math.cos(m) * Math.cos(d) * Math.cos(h);
  return [(-Math.cos(d) * Math.sin(h)) / c / DEG, (Math.cos(m) * Math.sin(d) - Math.sin(m) * Math.cos(d) * Math.cos(h)) / c / DEG];
}

export interface Patch { id: string; at: Vec3 }
/** For every patch of sky (each constellation with its nearest neighbours), the best that any choice and order of them can do on these carvings. Gives the share of patches that do at least as well as `miss`. */
export function patchesAsGood(sky: readonly Patch[], to: readonly P2[], miss: number, near = 7): number {
  let good = 0;
  for (const c of sky) {
    const mid = vecToRaDec(c.at), pool = [...sky].sort((a, b) => dot(b.at, c.at) - dot(a.at, c.at)).slice(0, near).map((q) => chart(q.at, mid));
    const go = (left: P2[], got: P2[]): boolean => (got.length === to.length ? fit(got, to).miss <= miss : left.some((p, i) => go([...left.slice(0, i), ...left.slice(i + 1)], [...got, p])));
    if (go(pool, [])) good++;
  }
  return good / sky.length;
}
