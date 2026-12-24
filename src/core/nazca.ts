/** Nazca: where things lie, what it takes to make a figure, and a fair test of lines against the sky. Metres, x east, z south. */
import { bearing, riseBearing, starOfDate, tilt, MOON_TILT } from './sky';
import { DEG, turn } from './vec';

export const HERE = { lat: -14.698, lon: -75.134 };
/** Metres from the middle of the place, for a position on the map. */
export const onMap = (lat: number, lon: number): { x: number; z: number } => ({ x: (lon - HERE.lon) * 111320 * Math.cos(HERE.lat * DEG), z: -(lat - HERE.lat) * 110640 });
const dms = (d: number, m: number, s: number) => -(d + m / 60 + s / 3600);
/** Published positions: hummingbird, condor and spider from Wikidata, the monkey from a table of map coordinates for travellers. */
export const AT = {
  hummingbird: onMap(dms(14, 41, 31.44), dms(75, 8, 55.94)), condor: onMap(dms(14, 41, 50.16), dms(75, 7, 34.77)),
  spider: onMap(dms(14, 41, 38.37), dms(75, 7, 20.46)), monkey: onMap(dms(14, 42, 26.66), dms(75, 8, 20.38)),
};

/** A cleared strip: from, to, and its width at each end. */
export interface Strip { a: [number, number]; b: [number, number]; w: number; v: number }
const s = (ax: number, az: number, bx: number, bz: number, w: number, v = w): Strip => ({ a: [ax, az], b: [bx, bz], w, v });
/** Long lines, traced by us from the satellite picture under this place (10 m to a pixel, so good to about 10 m, and only the broad ones show). */
export const LINES: readonly Strip[] = [
  s(-1990, 480, -88, -134, 11), s(-88, -134, 262, -302, 12), s(-124, -206, 278, -377, 6), s(-2640, 130, -2300, 250, 9), s(-2300, 250, -1720, 360, 7),
  s(80, 280, 1304, 577, 8), s(-1420, 424, 560, 648, 5), s(-592, 640, 560, 692, 6), s(962, -179, 1511, 100, 9), s(760, 32, 1502, 550, 7),
  s(732, 22, 530, 190, 5), s(1052, 46, 854, 964, 7), s(850, 955, 703, 1595, 6), s(703, 1595, 1029, 1532, 4), s(1016, 298, 476, 982, 8),
  s(476, 982, -315, 2351, 9), s(-315, 2351, -672, 2950, 9), s(100, 480, 378, 1375, 10), s(378, 1375, 735, 2677, 11), s(-745, 1543, -315, 2341, 8),
  s(-315, 2341, -21, 2950, 8), s(-680, 1710, -1900, 2800, 10), s(-672, 1732, -850, 2257, 6), s(-640, 1600, 45, 1040, 5), s(-1980, 680, -1740, 590, 7),
  s(-1980, 680, -1870, 1090, 7), s(-2820, -220, -2400, -360, 9), s(620, -494, 782, -557, 15), s(980, -638, 1268, -755, 10), s(710, -377, 1124, -512, 7),
  s(1250, -710, 1304, -510, 7), s(260, -179, 530, -332, 5),
];
/** The great clearings, as corners. */
export const FIELDS: readonly (readonly [number, number][])[] = [
  [[1556, 638], [1556, 700], [560, 696], [560, 646]], [[815, -228], [870, -165], [1400, -355], [1385, -418]],
  [[-1296, 566], [-1268, 552], [-738, 1538], [-748, 1546]], [[-2900, 838], [-2900, 806], [-2180, 594], [-2180, 608]],
  [[-2900, 1190], [-2900, 1130], [-2100, 852], [-2100, 896]], [[-2900, 340], [-2900, 392], [-2040, 492], [-2040, 470]], [[-2300, -700], [-2258, -700], [-2208, -310], [-2230, -308]],
];
/** Which way a strip runs, as a compass bearing from 0 to 180: a line points two ways at once. */
export const bearingOf = (l: Strip): number => { const b = turn(Math.atan2(l.b[0] - l.a[0], -(l.b[1] - l.a[1])) / DEG); return b >= 180 ? b - 180 : b; };
export const lengthOfStrip = (l: Strip): number => Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]);
export const areaOf = (p: readonly (readonly [number, number])[]): number => Math.abs(p.reduce((t, a, i) => { const b = p[(i + 1) % p.length]!; return t + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;

// ---- how long would it take? ----
/** Joe Nickell and five helpers, 7 August 1982: 165 points of the 440-foot condor staked in some nine hours. */
export const NICKELL = { points: 165, people: 6, hours: 9, long: 134 };
/** Anthony Aveni and helpers: twelve people cleared a line about 20 yards by 2 in one morning, which we take as four hours. */
export const AVENI = { people: 12, hours: 4, area: 20 * 0.9144 * 2 * 0.9144 };
export const STAKE_PACE = NICKELL.points / (NICKELL.people * NICKELL.hours);
export const SWEEP_PACE = AVENI.area / (AVENI.people * AVENI.hours);
export interface Job { /** Length of the line, metres. */ line: number; area: number; stakeHours: number; sweepHours: number; hours: number; days: number }
/** Hours for a crew to stake a figure and sweep its line clear. The same number of stakes does for any size. */
export function job(long: number, people: number, { points = NICKELL.points, lineAtFull = 1709, width = 0.5, day = 8 } = {}): Job {
  const line = (lineAtFull * long) / NICKELL.long, area = line * width, stakeHours = points / (STAKE_PACE * people), sweepHours = area / (SWEEP_PACE * people), hours = stakeHours + sweepHours;
  return { line, area, stakeHours, sweepHours, hours, days: hours / day };
}

// ---- do the lines point at the sky? ----
export interface Target { name: string; az: number }
/** Bright stars: name, right ascension and declination in the year 2000. Brightest first. */
export const BRIGHT: readonly [string, number, number][] = [
  ['Sirius', 101.287, -16.716], ['Canopus', 95.988, -52.696], ['Alpha Centauri', 219.902, -60.834], ['Arcturus', 213.915, 19.182], ['Vega', 279.234, 38.784], ['Capella', 79.172, 45.998], ['Rigel', 78.634, -8.202], ['Procyon', 114.825, 5.225],
  ['Achernar', 24.429, -57.237], ['Betelgeuse', 88.793, 7.407], ['Beta Centauri', 210.956, -60.373], ['Altair', 297.696, 8.868], ['Alpha Crucis', 186.65, -63.099], ['Aldebaran', 68.98, 16.509], ['Spica', 201.298, -11.161], ['Antares', 247.352, -26.432],
  ['Pollux', 116.329, 28.026], ['Fomalhaut', 344.413, -29.622], ['Deneb', 310.358, 45.28], ['Beta Crucis', 191.93, -59.689],
];
const both = (name: string, dec: number): Target[] => { const az = riseBearing(dec, HERE.lat); return az === null ? [] : [{ name: `${name} rising`, az }, { name: `${name} setting`, az: 360 - az }]; };
export type Sky = 'sun' | 'moon' | 'ten' | 'twenty';
/** Everything on the horizon that a line might be said to point at. Each choice holds the one before. */
export function targets(sky: Sky, year: number): Target[] {
  const e = tilt(year), sun = [...both('June Sun', e), ...both('December Sun', -e)]; if (sky === 'sun') return sun;
  const moon = ([['farthest north Moon', e + MOON_TILT], ['farthest south Moon', -e - MOON_TILT], ['near north Moon', e - MOON_TILT], ['near south Moon', MOON_TILT - e]] as const).flatMap(([n, d]) => both(n, d)); if (sky === 'moon') return [...sun, ...moon];
  return [...sun, ...moon, ...BRIGHT.slice(0, sky === 'ten' ? 10 : 20).flatMap(([n, ra, dec]) => both(n, starOfDate(ra, dec, year).dec))];
}
const apart = (a: number, b: number): number => { const d = Math.abs(a - b) % 180; return Math.min(d, 180 - d); };
/** The nearest target to either end of a line, if it lies within so many degrees. */
export function match(az: number, list: readonly Target[], within: number): Target | null {
  let best: Target | null = null, off = within; for (const t of list) { const d = apart(az, t.az); if (d <= off) { off = d; best = t; } } return best;
}
/** The share of all directions that hit something: what a line laid down at random would score. */
export function coverage(list: readonly Target[], within: number): number {
  if (!list.length) return 0; if (within >= 90) return 1;
  const cuts = list.flatMap(({ az }) => { const lo = ((az - within) % 180 + 180) % 180, hi = lo + 2 * within; return hi > 180 ? [[lo, 180], [0, hi - 180]] : [[lo, hi]]; }).sort((a, b) => a[0]! - b[0]!);
  let end = 0, sum = 0; for (const [lo, hi] of cuts as [number, number][]) { if (hi > end) { sum += hi - Math.max(lo, end); end = hi; } } return sum / 180;
}
/** The chance of `hits` or more out of `n` by luck, when each has the chance `p`. */
export function luckOf(n: number, hits: number, p: number): number {
  let term = (1 - p) ** n, sum = 0; if (p >= 1) return 1;
  for (let k = 0; k <= n; k++) { if (k >= hits) sum += term; term *= ((n - k) / (k + 1)) * (p / (1 - p)); } return Math.min(1, sum);
}
export function skyTest(sky: Sky, within: number, year: number): { list: Target[]; hits: (Target | null)[]; count: number; byLuck: number; chance: number } {
  const list = targets(sky, year), hits = LINES.map((l) => match(bearingOf(l), list, within)), count = hits.filter(Boolean).length, p = coverage(list, within);
  return { list, hits, count, byLuck: p * LINES.length, chance: luckOf(LINES.length, count, p) };
}
/** Compass bearing from one spot to another. */
export const towards = (x: number, z: number): number => bearing([x, 0, z]).az;
