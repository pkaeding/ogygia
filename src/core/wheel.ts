/** The slow turning of the sky, laid flat: the pole of the Earth's orbit in the middle, the zodiac round the rim. */
import { constellationAt, equinoxLongitude, polePointing, raDecToVec } from './sky';
import { DEG, angleDeg, cross, norm, turn, turnDiff, type Vec3 } from './vec';

/** One turn at today's rate, years. */
export const TURN = 25772;
const E0 = 23.4392911 * DEG;
/** J2000 equatorial to J2000 ecliptic axes. */
export const toOrbit = (v: Vec3): Vec3 => [v[0], v[1] * Math.cos(E0) + v[2] * Math.sin(E0), -v[1] * Math.sin(E0) + v[2] * Math.cos(E0)];
/** Longitude and latitude from the Sun's path, J2000, degrees. */
export const orbitLonLat = (v: Vec3): { lon: number; lat: number } => { const o = norm(toOrbit(v)); return { lon: turn(Math.atan2(o[1], o[0]) / DEG), lat: Math.asin(Math.max(-1, Math.min(1, o[2]))) / DEG }; };
/**
 * Flat position, with the rim at 1 and y down the screen. It keeps shapes true (stereographic) and shows the sky as you see it looking up,
 * so longitude runs clockwise. Longitude 0, where the spring Sun stood in 2000, is at the top.
 */
export function flat(lon: number, lat: number): [number, number] { const r = Math.tan(((90 - lat) / 2) * DEG), a = lon * DEG; return [r * Math.sin(a), -r * Math.cos(a)]; }
export const flatVec = (v: Vec3): [number, number] => { const { lon, lat } = orbitLonLat(v); return flat(lon, lat); };
export const flatPole = (year: number): [number, number] => flatVec(polePointing(year));
/** The sky's equator of a year as a ring of points. */
export function equatorRing(year: number, n = 120): [number, number][] {
  const p = polePointing(year), a = norm(cross([1, 0, 0], p)), b = cross(p, a);
  return Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); return flatVec([a[0] * c + b[0] * s, a[1] * c + b[1] * s, a[2] * c + b[2] * s]); });
}
/** Stretches of the Sun's path in each constellation, from longitude to longitude. */
export function houses(step = 0.1): { name: string; from: number; to: number }[] {
  const out: { name: string; from: number; to: number }[] = [];
  for (let l = 0; l < 360; l += step) { const name = constellationAt(l), last = out[out.length - 1]; if (last?.name === name) last.to = l + step; else out.push({ name, from: l, to: l + step }); }
  const first = out[0]!, last = out[out.length - 1]!; if (first.name === last.name && out.length > 1) { last.to = first.to + 360; out.shift(); } return out;
}
/** Bright stars near the pole's path, J2000 right ascension and declination, degrees. */
export const GUIDES: readonly { name: string; ra: number; dec: number }[] = [
  { name: 'Polaris', ra: 37.955, dec: 89.264 }, { name: 'Kochab', ra: 222.676, dec: 74.156 }, { name: 'Thuban', ra: 211.097, dec: 64.376 }, { name: 'Edasich', ra: 231.232, dec: 58.966 },
  { name: 'Vega', ra: 279.235, dec: 38.784 }, { name: 'Deneb', ra: 310.358, dec: 45.28 }, { name: 'Alderamin', ra: 319.645, dec: 62.586 }, { name: 'Errai', ra: 354.837, dec: 77.632 }, { name: 'Iota Herculis', ra: 264.866, dec: 46.006 }, { name: 'Tau Herculis', ra: 244.935, dec: 46.313 },
];
/** The guide nearest the pole, and how far off it stands. (The stars' own small drifts are left out.) */
export function poleStar(year: number): { name: string; off: number } { const p = polePointing(year); return GUIDES.map((g) => ({ name: g.name, off: angleDeg(p, raDecToVec(g.ra, g.dec)) })).sort((a, b) => a.off - b.off)[0]!; }
const SPICA = orbitLonLat(raDecToVec(201.298, -11.161)).lon;
/** How far Spica stood west of the autumn equinox, degrees: the thing Hipparchus measured. */
export const spicaWest = (year: number): number => turnDiff(equinoxLongitude(year) + 180, SPICA);
/** Drift of the equinox between two years, degrees. */
export const drift = (from: number, to: number): number => { const steps = Math.max(1, Math.ceil(Math.abs(to - from) / 5000)); let d = 0; for (let i = 0; i < steps; i++) d += turnDiff(equinoxLongitude(from + ((to - from) * i) / steps), equinoxLongitude(from + ((to - from) * (i + 1)) / steps)); return d; };
/** Dragging the wheel by an angle (degrees anticlockwise) moves time by this many years. */
export const yearsFor = (degrees: number): number => (degrees / 360) * TURN;

/** A number counters like: made only of twos, threes and fives. */
export function tidy(n: number): boolean { if (n < 1 || !Number.isInteger(n)) return false; for (const p of [2, 3, 5]) while (n % p === 0) n /= p; return n === 1; }
/** Whether a number would be hailed as one of the sky's: a whole number of 72s or 54s. */
export const hailed = (n: number): boolean => n % 72 === 0 || n % 54 === 0;
/** Of the tidy numbers in a range, how many would be hailed. */
export function hailedShare(lo: number, hi: number): { all: number; hailed: number } { let all = 0, h = 0; for (let n = lo; n <= hi; n++) if (tidy(n)) { all++; if (hailed(n)) h++; } return { all, hailed: h }; }
