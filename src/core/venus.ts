/** Where Venus stood, from mean orbits (Standish, "Keplerian elements for approximate positions of the major planets", 3000 BC to AD 3000). Good to a few arcminutes. */
import { apply, precession, riseBearing, vecToRaDec } from './sky';
import { angleDeg, DEG, norm, turn, type Vec3 } from './vec';

type Orbit = readonly [a: number, e: number, tilt: number, long: number, peri: number, node: number, da: number, de: number, dtilt: number, dlong: number, dperi: number, dnode: number];
const VENUS: Orbit = [0.72332102, 0.00676399, 3.39777545, 181.9797085, 131.76755713, 76.67261496, -0.00000026, -0.00005107, 0.00043494, 58517.8156026, 0.05679648, -0.27274174];
const EARTH: Orbit = [1.00000018, 0.01673163, -0.00054346, 100.46691572, 102.93005885, -5.11260389, -0.00000003, -0.00003661, -0.01337178, 35999.37306329, 0.3179526, -0.24123856];
/** Place in the orbit, Sun at the middle, J2000 ecliptic axes, astronomical units. */
function at(o: Orbit, t: number): Vec3 {
  const [a, e, i, l, w, n] = [0, 1, 2, 3, 4, 5].map((k) => o[k]! + o[k + 6]! * t) as [number, number, number, number, number, number], m = turn(l - w) * DEG;
  let E = m; for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E));
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), p = (w - n) * DEG, N = n * DEG, I = i * DEG, u = x * Math.cos(p) - y * Math.sin(p), v = x * Math.sin(p) + y * Math.cos(p);
  return [u * Math.cos(N) - v * Math.sin(N) * Math.cos(I), u * Math.sin(N) + v * Math.cos(N) * Math.cos(I), v * Math.sin(I)];
}
/** Julian day at the start of a (Julian calendar) year. */
export const julianDay = (year: number): number => 2451557.5 + Math.floor(365.25 * (year - 2000));
export interface VenusNow { /** Declination of date, degrees. */ dec: number; ra: number; /** Degrees from the Sun; positive when it sets after it, as the evening star. */ gap: number; /** The Sun's longitude counted from the March equinox, degrees. */ season: number }
export function venus(jd: number): VenusNow {
  const t = (jd - 2451545) / 36525, year = 2000 + t * 100, v = at(VENUS, t), e = at(EARTH, t), tilt = 23.4392911 * DEG;
  const up = (p: Vec3): Vec3 => apply(precession(year), norm([p[0], p[1] * Math.cos(tilt) - p[2] * Math.sin(tilt), p[1] * Math.sin(tilt) + p[2] * Math.cos(tilt)]));
  const V = up([v[0] - e[0], v[1] - e[1], v[2] - e[2]]), S = up([-e[0], -e[1], -e[2]]), a = vecToRaDec(V), s = vecToRaDec(S), east = turn(a.ra - s.ra) < 180;
  // The Sun's longitude from its right ascension and declination of date.
  const season = turn(Math.atan2(Math.sin(s.ra * DEG) * Math.cos(tilt) + Math.tan(s.dec * DEG) * Math.sin(tilt), Math.cos(s.ra * DEG)) / DEG);
  return { ...a, gap: (east ? 1 : -1) * angleDeg(V, S), season };
}
/** Compass bearing where something of this declination sets, seen from `lat`. */
export const setting = (dec: number, lat: number): number => 360 - (riseBearing(dec, lat) ?? 90);
