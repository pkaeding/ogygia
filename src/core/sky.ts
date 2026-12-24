/**
 * The sky over an ancient place: where the Sun and stars stood, any time in the last 20,000 years or so.
 * Frames: J2000 equatorial (z to the pole), equatorial of date, and local (x east, y up, z south).
 */
import { DEG, angleDeg, clamp, cross, dot, norm, turn, type Vec3 } from './vec';

// Vondrak, Capitaine & Wallace 2011 (A&A 534, A22): the pole of the equator, good for 200,000 years.
// Period in centuries, then cosine terms for X and Y, then sine terms for X and Y, in arcseconds.
const POLE_WAVES = [
  [256.75, -819.940624, 75004.344875, 81491.287984, 1558.515853], [708.15, -8444.676815, 624.033993, 787.163481, 7774.939698],
  [274.2, 2600.009459, 1251.136893, 1251.296102, -2219.534038], [241.45, 2755.17563, -1102.212834, -1257.950837, -2523.969396],
  [2309, -167.659835, -2660.66498, -2966.79973, 247.850422], [492.2, 871.855056, 699.291817, 639.744522, -846.485643],
  [396.1, 44.769698, 153.16722, 131.600209, -1393.124055], [288.9, -512.313065, -950.865637, -445.040117, 368.526116],
  [231.1, -819.415595, 499.754645, 584.522874, 749.045012], [1610, -538.071099, -145.18821, -89.756563, 444.704518],
  [620, -189.793622, 558.116553, 524.429630, 235.934465], [157.87, -402.922932, -23.923029, -13.549067, 374.049623],
  [220.3, 179.516345, -165.405086, -210.157124, -171.33018], [1200, -9.814756, 9.344131, -44.919798, -22.899655],
] as const;
const POLE_X = [5453.282155, 0.4252841, -0.00037173, -0.000000152];
const POLE_Y = [-73750.93035, -0.7675452, -0.00018725, 0.000000231];
const AS = DEG / 3600;
const EPS0 = 23.4392911 * DEG;

/** Where Earth's north pole pointed, J2000 equatorial. */
export function polePointing(year: number): Vec3 {
  const t = (year - 2000) / 100;
  let x = POLE_X.reduce((s, c, i) => s + c * t ** i, 0);
  let y = POLE_Y.reduce((s, c, i) => s + c * t ** i, 0);
  for (const [period, xc, yc, xs, ys] of POLE_WAVES) {
    const a = (2 * Math.PI * t) / period;
    x += Math.cos(a) * xc + Math.sin(a) * xs;
    y += Math.cos(a) * yc + Math.sin(a) * ys;
  }
  return [x * AS, y * AS, Math.sqrt(1 - (x * AS) ** 2 - (y * AS) ** 2)];
}
/** The pole of Earth's orbit, J2000 equatorial. It wanders by about a degree and a half in 12,000 years (IAU 2006 series). */
export function orbitPole(year: number): Vec3 {
  const t = (year - 2000) / 100;
  const p = (4.199094 * t + 0.1939873 * t * t - 0.00022466 * t ** 3) * AS;
  const q = (-46.811015 * t + 0.0510283 * t * t + 0.00052413 * t ** 3) * AS;
  const z = Math.sqrt(1 - p * p - q * q); // [p, -q, z] is the pole in J2000 ecliptic axes
  return [p, -q * Math.cos(EPS0) - z * Math.sin(EPS0), -q * Math.sin(EPS0) + z * Math.cos(EPS0)];
}
/** Tilt of the Earth's axis, degrees. */
export const tilt = (year: number): number => angleDeg(polePointing(year), orbitPole(year));

/** Rows of the turn from J2000 to the equator and equinox of a year. */
export function precession(year: number): [Vec3, Vec3, Vec3] {
  const z = polePointing(year), x = norm(cross(z, orbitPole(year)));
  return [x, cross(z, x), z];
}
export const apply = (m: [Vec3, Vec3, Vec3], v: Vec3): Vec3 => [dot(m[0], v), dot(m[1], v), dot(m[2], v)];

export const raDecToVec = (ra: number, dec: number): Vec3 => [Math.cos(dec * DEG) * Math.cos(ra * DEG), Math.cos(dec * DEG) * Math.sin(ra * DEG), Math.sin(dec * DEG)];
export const vecToRaDec = (v: Vec3): { ra: number; dec: number } => ({ ra: turn(Math.atan2(v[1], v[0]) / DEG), dec: Math.asin(clamp(v[2], -1, 1)) / DEG });
/** RA and Dec in the axes of a given year, for a J2000 RA and Dec. */
export const starOfDate = (ra: number, dec: number, year: number) => vecToRaDec(apply(precession(year), raDecToVec(ra, dec)));

/** `day` counts from the March equinox. Sun's longitude round the year; the orbit's slight ovalness is left out (2 degrees at most). */
export const sunLongitude = (day: number): number => turn((day / 365.2422) * 360);
export function sunOfDate(day: number, year: number): { ra: number; dec: number } {
  const l = sunLongitude(day) * DEG, e = tilt(year) * DEG;
  return { ra: turn(Math.atan2(Math.sin(l) * Math.cos(e), Math.cos(l)) / DEG), dec: Math.asin(Math.sin(e) * Math.sin(l)) / DEG };
}

/** A moment at a place: `hour` is by the Sun (12 is when it stands highest). */
export interface Moment { hour: number; day: number; year: number }
/** Local star time in degrees. */
export const starTime = (m: Moment): number => turn(sunOfDate(m.day, m.year).ra + (m.hour - 12) * 15);

/** Local direction (x east, y up, z south) from RA and Dec of date. */
export function toLocal(ra: number, dec: number, lst: number, lat: number): Vec3 {
  const h = (lst - ra) * DEG, d = dec * DEG, f = lat * DEG;
  const north = Math.sin(d) * Math.cos(f) - Math.cos(d) * Math.cos(h) * Math.sin(f);
  return [-Math.cos(d) * Math.sin(h), Math.sin(d) * Math.sin(f) + Math.cos(d) * Math.cos(h) * Math.cos(f), -north];
}
/** The turn from J2000 to local axes, as rows. */
export function skyTurn(m: Moment, lat: number): [Vec3, Vec3, Vec3] {
  const p = precession(m.year), lst = starTime(m);
  const cols = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => { const { ra, dec } = vecToRaDec(apply(p, v as Vec3)); return toLocal(ra, dec, lst, lat); });
  return [0, 1, 2].map((r) => [cols[0]![r], cols[1]![r], cols[2]![r]] as Vec3) as [Vec3, Vec3, Vec3];
}
export function sunLocal(m: Moment, lat: number): Vec3 {
  const { ra, dec } = sunOfDate(m.day, m.year);
  return toLocal(ra, dec, starTime(m), lat);
}
/** Compass bearing (0 north, 90 east) and height, degrees. */
export const bearing = (v: Vec3): { az: number; alt: number } => ({ az: turn(Math.atan2(v[0], -v[2]) / DEG), alt: Math.asin(clamp(v[1], -1, 1)) / DEG });
export const fromBearing = (az: number, alt = 0): Vec3 => [Math.sin(az * DEG) * Math.cos(alt * DEG), Math.sin(alt * DEG), -Math.cos(az * DEG) * Math.cos(alt * DEG)];

/** Bearing where something at this declination rises, or null if it never does. The air lifts a light at the horizon by about 0.57 degrees. */
export function riseBearing(dec: number, lat: number, horizonAlt = 0, bend = 0.57): number | null {
  const h = (horizonAlt - bend) * DEG, f = lat * DEG;
  const c = (Math.sin(dec * DEG) - Math.sin(f) * Math.sin(h)) / (Math.cos(f) * Math.cos(h));
  return Math.abs(c) > 1 ? null : Math.acos(c) / DEG;
}
/** Solar hour at which the Sun's middle meets the horizon in the morning, or null. */
export function sunriseHour(day: number, year: number, lat: number, horizonAlt = -0.57): number | null {
  const d = sunOfDate(day, year).dec * DEG, f = lat * DEG;
  const c = (Math.sin(horizonAlt * DEG) - Math.sin(f) * Math.sin(d)) / (Math.cos(f) * Math.cos(d));
  return Math.abs(c) > 1 ? null : 12 - Math.acos(c) / DEG / 15;
}
/** Highest a star stands as it crosses the meridian, and whether that is to the north or south. */
export function transit(dec: number, lat: number): { alt: number; side: 'north' | 'south' } {
  return { alt: 90 - Math.abs(lat - dec), side: dec > lat ? 'north' : 'south' };
}
/** Farthest north the Moon ever rises in its 18.6-year swing, and the least: declinations. */
export const MOON_TILT = 5.145;
export const moonExtremes = (year: number) => ({ major: tilt(year) + MOON_TILT, minor: tilt(year) - MOON_TILT });

/** Zodiac sign behind the Sun at the March equinox: the "age". Modern constellation edges on the ecliptic, J2000 longitude. */
const ZODIAC: [string, number][] = [['Aries', 28.7], ['Taurus', 53.4], ['Gemini', 90.1], ['Cancer', 118], ['Leo', 138], ['Virgo', 173.9], ['Libra', 217.8], ['Scorpius', 241], ['Ophiuchus', 247.7], ['Sagittarius', 266.2], ['Capricornus', 299.7], ['Aquarius', 327.5], ['Pisces', 351.6]];
export function equinoxLongitude(year: number): number {
  const v = precession(year)[0], e = EPS0;
  return turn(Math.atan2(v[1] * Math.cos(e) + v[2] * Math.sin(e), v[0]) / DEG);
}
export function constellationAt(longitude: number): string {
  let name = 'Pisces';
  for (const [n, from] of ZODIAC) if (turn(longitude) >= from) name = n;
  return name;
}
export const zodiacAge = (year: number): string => constellationAt(equinoxLongitude(year));
/** Constellation the Sun stands in on a day of the season. */
export const sunHouse = (day: number, year: number): string => constellationAt(equinoxLongitude(year) + sunLongitude(day));
