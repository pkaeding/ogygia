/**
 * Two sums for Tiwanaku: how far sunrise creeps along a wall as the Earth's tilt changes (Arthur Posnansky's way of dating
 * the Kalasasaya), and how well stones from a kit fit when nobody cares which one comes next.
 */
import type { Rng } from './rng';
import { riseBearing, tilt } from './sky';
import { DEG } from './vec';

export const KALASASAYA = { lat: -16.5547, lon: -68.6733 };
/** The tilt Posnansky read from the walls: 23 degrees 8 minutes 48 seconds. */
export const POSNANSKY_TILT = 23 + 8 / 60 + 48 / 3600;
/** From the observer at the west wall to the measuring board inside the east wall, metres. The enclosure is 128.74 m long by his tape. */
export const SIGHT = 124;
/** How high the Sun's middle stands when we mark it, degrees, true height. */
export const MARK_ALT = 1;

/** Angle between midsummer and midwinter sunrise at a tilt, degrees. */
export function swing(tiltDeg: number, lat = KALASASAYA.lat, alt = 0): number {
  return riseBearing(-tiltDeg, lat, alt, 0)! - riseBearing(tiltDeg, lat, alt, 0)!;
}
/** Where the December sunrise falls on the board: metres south of the middle line. */
export const sunMark = (tiltDeg: number): number => SIGHT * Math.tan((riseBearing(-tiltDeg, KALASASAYA.lat, MARK_ALT, 0)! - 90) * DEG);
/** Metres between the December sunrise of a year and Posnansky's mark. Positive is further out, to the south. */
export const missOf = (year: number): number => sunMark(tilt(year)) - sunMark(POSNANSKY_TILT);
/** Every year in a span when the Earth leaned by just this much. */
export function yearsOfTilt(want: number, from = -20000, to = 8000, step = 50): number[] {
  const out: number[] = []; let a = tilt(from) - want;
  for (let y = from + step; y <= to; y += step) {
    const b = tilt(y) - want;
    if (a < 0 !== b < 0) { let lo = y - step, hi = y; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (tilt(m) - want < 0 === a < 0) lo = m; else hi = m; } out.push(Math.round((lo + hi) / 2)); }
    a = b;
  }
  return out;
}

/** An H-block, metres: 97 by 99 by 55 cm and about 600 kg. */
export const H = { w: 0.97, h: 0.99, d: 0.55 };
export interface Kit { /** Left edge of each stone, course by course, metres. */ courses: number[][]; /** Largest slip between a joint and the joint below it, mm. */ slip: number }
/** Stones laid end to end in level courses. Each is `error` mm too long or too short, one way or the other, and nobody trims anything. */
export function layKit(perCourse: number, courses: number, error: number, r: Rng): Kit {
  const rows = Array.from({ length: courses }, () => { let x = 0; return Array.from({ length: perCourse + 1 }, (_, i) => { const at = x; if (i < perCourse) x += H.w + ((r() < 0.5 ? -1 : 1) * error) / 1000; return at; }); });
  let slip = 0;
  for (let c = 1; c < courses; c++) for (let i = 0; i <= perCourse; i++) slip = Math.max(slip, Math.abs(rows[c]![i]! - rows[c - 1]![i]!) * 1000);
  return { courses: rows.map((c) => c.slice(0, -1)), slip };
}
/** Orders in which n stones can be laid. */
export const orders = (n: number): number => (n < 2 ? 1 : n * orders(n - 1));

/** Ground heights here count from 3,851.8 m above the sea. The lake lies near 3,809 m in the same survey. */
export const LAKE_TODAY = 3808.9, GROUND_ZERO = 3851.8;
/** Metres the lake must climb to wet something at height y on the scene's scale. */
export const lakeRise = (y: number): number => y + GROUND_ZERO - LAKE_TODAY;
