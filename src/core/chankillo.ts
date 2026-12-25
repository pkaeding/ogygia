/** Chankillo: thirteen towers on a ridge, and what they do to the sunrise. Metres from the place's origin: x east, y up, z south. */
import type { Rng } from './rng';
import { between } from './rng';
import { bearing, sunLocal, sunOfDate, toLocal, tilt, MOON_TILT } from './sky';
import { DEG, clamp } from './vec';

export const LAT = -9.559;
/** The year we stand in: 250 BC, near the start of the span UNESCO gives. */ export const YEAR = -249;
export type Height = (x: number, z: number) => number;
export interface Tower { x: number; z: number; /** Degrees clockwise from above. */ turn: number; /** Across the ridge. */ w: number; /** Along the ridge. */ d: number; /** Height over the crest. */ h: number; /** Lean of the plan, so that some are rhomboids. */ skew: number }

/** The row follows the crest in the height model, and bends south-west after the tenth. Gaps are 4.7 to 5.1 m and plans 75 to 125 square metres, as published; which tower has which size is our guess. */
export const TOWERS: Tower[] = (() => {
  const w = [8.6, 8.2, 9, 7.4, 8.8, 9.2, 8, 9.6, 9.2, 9.8, 11.2, 11.3, 9.4], d = [11, 10.7, 10.9, 10.6, 11.1, 10.8, 10.9, 11, 10.7, 11, 11.1, 11, 10.3];
  const h = [6, 5.6, 5.3, 4.7, 4.9, 4.4, 4.1, 3.9, 3.6, 3.4, 3.1, 2.9, 2.4], gap = [4.9, 4.7, 5, 5.1, 4.8, 4.9, 4.7, 5, 4.9, 4.8, 5, 4.9], skew = [0.05, -0.08, 0.1, 0.02, -0.06, 0.12, 0, -0.1, 0.07, 0.04, 0.16, 0.14, 0.1];
  const heading = [177.5, 177.5, 177.5, 178, 178, 178.5, 179, 179.5, 180, 188, 202, 212]; // from each tower to the next
  let x = 441, z = 158; const out: Tower[] = [];
  for (let i = 0; i < 13; i++) {
    const turn = (i < 12 ? heading[i]! : 212) - 180; out.push({ x, z, turn, w: w[i]!, d: d[i]!, h: h[i]!, skew: skew[i]! });
    if (i < 12) { const s = d[i]! / 2 + gap[i]! + d[i + 1]! / 2, a = heading[i]! * DEG; x += Math.sin(a) * s; z -= Math.cos(a) * s; }
  }
  return out;
})();
/** Corners of a tower's plan, north-west first, clockwise from above. */
export function corners(t: Tower): [number, number][] {
  const a = t.turn * DEG, c = Math.cos(a), s = Math.sin(a);
  return ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]) => { const v = (j * t.d) / 2, u = (i * t.w) / 2 + v * t.skew; return [t.x + u * c - v * s, t.z + u * s + v * c]; });
}

/** The open end of the white corridor, west of the row: the western observing point. */ export const WEST = { x: 214, z: 250 };
/** Its twin in the east: on the same east-west line, and as far from the towers. */ export const EAST = { x: 670, z: 250 };
/** The corridor runs back from the opening; you walk out of it along this bearing. */ export const CORRIDOR = { out: 118, long: 40, wide: 2.4, high: 2.2 };
/** A spot by the corridor: `s` metres in from the opening (negative is outside), `t` to the right as you walk out. */
export function onCorridor(s: number, t = 0): [number, number] { const a = CORRIDOR.out * DEG; return [WEST.x - Math.sin(a) * s - Math.cos(a) * t, WEST.z + Math.cos(a) * s - Math.sin(a) * t]; }
/** Where we stand to watch: a pace outside. */ export const EYE = (() => { const [x, z] = onCorridor(-1.5); return { x, z, up: 1.6 }; })();

/** The line of land and towers against the sky, seen from one spot. */
export interface Skyline { /** Height of the line at a bearing, degrees. */ at: (az: number) => number; from: number; to: number }
export function skyline(height: Height, eye: { x: number; z: number; up: number }, from: number, to: number, towers: readonly Tower[] = TOWERS): Skyline {
  const y0 = height(eye.x, eye.z) + eye.up, STEP = 0.1, FAR = 0.5, up = (dy: number, d: number) => Math.atan2(dy, d) / DEG;
  const ray = (az: number, a: number, b: number, s: number) => { let m = -90; for (let d = a; d < b; d += s) m = Math.max(m, up(height(eye.x + Math.sin(az * DEG) * d, eye.z - Math.cos(az * DEG) * d) - y0, d)); return m; };
  const near = Array.from({ length: Math.ceil((to - from) / STEP) + 2 }, (_, i) => ray(from + i * STEP, 30, 420, 4)), far = Array.from({ length: Math.ceil((to - from) / FAR) + 2 }, (_, i) => Math.max(ray(from + i * FAR, 420, 2900, 24), ray(from + i * FAR, 2900, 22000, 110)));
  const read = (l: number[], step: number, az: number) => { const u = clamp((az - from) / step, 0, l.length - 1.001), i = Math.floor(u); return l[i]! + (l[i + 1]! - l[i]!) * (u - i); };
  const built = towers.map((t) => ({ top: height(t.x, t.z) + t.h - y0, plan: corners(t) }));
  const hit = (plan: [number, number][], az: number) => { const dx = Math.sin(az * DEG), dz = -Math.cos(az * DEG); let d = Infinity; for (let i = 0; i < 4; i++) { const [ax, az_] = plan[i]!, [bx, bz] = plan[(i + 1) % 4]!, ex = bx - ax, ez = bz - az_, k = dx * ez - dz * ex; if (Math.abs(k) < 1e-9) continue; const px = ax - eye.x, pz = az_ - eye.z, q = (px * ez - pz * ex) / k, s = (px * dz - pz * dx) / k; if (q > 0 && s >= 0 && s <= 1) d = Math.min(d, q); } return d; };
  return { from, to, at: (az) => { let m = Math.max(read(near, STEP, az), read(far, FAR, az)); for (const t of built) { const d = hit(t.plan, az); if (d < Infinity) m = Math.max(m, up(t.top, d)); } return m; } };
}
/** Half the Sun's width, degrees. */ export const SUN_R = 0.266;
export interface Rise { hour: number; az: number; alt: number }
/** When and where the middle of the Sun clears the line in the morning. With `edge`, its first gleam instead. */
export function sunrise(day: number, line: Skyline, year = YEAR, edge = false): Rise {
  const clear = (hour: number) => { const b = bearing(sunLocal({ hour, day, year }, LAT)); if (!edge) return { ...b, up: b.alt - line.at(b.az) }; let up = -90; for (let k = 0; k < 12; k++) { const a = k * 30 * DEG, az = b.az + (Math.sin(a) * SUN_R) / Math.cos(b.alt * DEG); up = Math.max(up, b.alt + Math.cos(a) * SUN_R - line.at(az)); } return { ...b, up }; };
  let h = 5.2; while (h < 9 && clear(h).up < 0) h += 1 / 60;
  let lo = h - 1 / 60; for (let i = 0; i < 12; i++) { const m = (lo + h) / 2; if (clear(m).up < 0) lo = m; else h = m; }
  const b = clear(h); return { hour: h, az: b.az, alt: b.alt };
}
/** Where something at a fixed declination, such as the Moon, comes over the line. */
export function riseOf(dec: number, line: Skyline): { az: number; alt: number } {
  let b = { az: 90, alt: -5 }; for (let t = -100; t < -40; t += 0.05) { b = bearing(toLocal(0, dec, t, LAT)); if (b.alt > line.at(b.az)) break; } return b;
}
/** Which tooth or gap a bearing meets, seen from a spot: 3 is Tower 3, 3.5 the gap after it, 0.5 left of the row, 13.5 right of it. */
export function toothAt(az: number, eye: { x: number; z: number } = EYE): number {
  const spans = TOWERS.map((t) => { const b = corners(t).map(([x, z]) => ((Math.atan2(x - eye.x, eye.z - z) / DEG) + 360) % 360); return [Math.min(...b), Math.max(...b)] as const; });
  const right = spans[12]![0] > spans[0]![0]; // from the west the row runs left to right
  for (let i = 0; i < 13; i++) if (az >= spans[i]![0] && az <= spans[i]![1]) return i + 1;
  const passed = spans.filter((s) => (right ? az > s[1] : az < s[0])).length; return passed + 0.5;
}
export const toothText = (n: number): string => (n < 1 ? 'left of Tower 1, over the foot of the mountain' : n > 13 ? 'right of Tower 13' : n % 1 ? `in the gap between Towers ${Math.floor(n)} and ${Math.ceil(n)}` : `behind Tower ${n}`);

const YEARLONG = 365.2422;
/** Days between two days of the year, the short way round. */
export const daysApart = (a: number, b: number): number => { const d = Math.abs(a - b) % YEARLONG; return Math.min(d, YEARLONG - d); };
/** The other day of the year on which the Sun rises in the same spot. */
export const twinDay = (day: number): number => (((YEARLONG / 2 - day) % YEARLONG) + YEARLONG) % YEARLONG;
/** How far the sunrise moves along the skyline from one day to the next, degrees; negative is to the left, northward. */
export const dailyStep = (day: number, line: Skyline, year = YEAR): number => (sunrise(day + 2, line, year).az - sunrise(day - 2, line, year).az) / 4;
/** Is the Sun moving north (left, from the west)? */
export const goingNorth = (day: number, year = YEAR): boolean => sunOfDate(day + 0.5, year).dec > sunOfDate(day - 0.5, year).dec;

// ---- luck ----
/** Sunrise at the two solstices over a line about as high as this ridge, and the sunsets that mirror them. */
export function solsticeBearings(year = YEAR, alts: [number, number] = [6.5, 10.5]): [number, number] {
  const e = tilt(year), az = (dec: number, alt: number) => Math.acos((Math.sin(dec * DEG) - Math.sin(LAT * DEG) * Math.sin(alt * DEG)) / (Math.cos(LAT * DEG) * Math.cos(alt * DEG))) / DEG;
  return [az(e, alts[0]), az(-e, alts[1])];
}
const gapBetween = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
export interface Chance { /** Middle of the row from the watcher. */ x: number; z: number; /** Direction of the row, degrees from north. */ lie: number }
export const ROW_LONG = Math.hypot(TOWERS[12]!.x - TOWERS[0]!.x, TOWERS[12]!.z - TOWERS[0]!.z);
/** Do the two ends stand at the two solstices, each to within `off` degrees? Counts sunrise and sunset. */
export function spans(c: Chance, off: number, sol = solsticeBearings()): boolean {
  const dx = (Math.sin(c.lie * DEG) * ROW_LONG) / 2, dz = (-Math.cos(c.lie * DEG) * ROW_LONG) / 2, az = (x: number, z: number) => (Math.atan2(x, -z) / DEG + 360) % 360, a = az(c.x - dx, c.z - dz), b = az(c.x + dx, c.z + dz);
  for (const [n, s] of [[sol[0], sol[1]], [360 - sol[0], 360 - sol[1]]] as const) if ((gapBetween(a, n) < off && gapBetween(b, s) < off) || (gapBetween(b, n) < off && gapBetween(a, s) < off)) return true;
  return false;
}
/** One tower and one gap, as seen from the corridor. */ export const TOOTH = 3.9;
/** A row like this one set down anywhere from 100 to 600 m from the watcher, lying any way. */
export function randomRow(r: Rng): Chance { const a = r() * 2 * Math.PI, d = Math.sqrt(between(r, 100 ** 2, 600 ** 2)); return { x: Math.sin(a) * d, z: Math.cos(a) * d, lie: r() * 180 }; }
/** The real row left where it is, and the watcher standing anywhere from 100 to 600 m from its middle. */
export function randomWatcher(r: Rng): Chance { return { ...randomRow(r), lie: Math.atan2(TOWERS[12]!.x - TOWERS[0]!.x, TOWERS[0]!.z - TOWERS[12]!.z) / DEG }; }
export const share = (make: (r: Rng) => Chance, r: Rng, tries: number, off = TOOTH): number => { const sol = solsticeBearings(); let n = 0; for (let i = 0; i < tries; i++) if (spans(make(r), off, sol)) n++; return n / tries; };

/** How far north, and south, the Moon gets in a month, this many years into its 18.6-year swing. Degrees of declination. */
export const MOON_SWING = 18.61;
export const moonReach = (years: number, year = YEAR): number => tilt(year) + MOON_TILT * Math.cos((years / MOON_SWING) * 2 * Math.PI);

// ---- the hilltop ----
export const FORT = { x: -500, z: -238 };
/** Three walls. Outlines read off a satellite picture (10 m to the dot); thickness and height of the outer one are published, the rest are guesses. */
export const RINGS = [{ a: 108, b: 141, thick: 6.5, h: 8, gates: [128, 62, 205, 275, 345] }, { a: 88, b: 119, thick: 5, h: 6, gates: [122, 230, 350] }, { a: 60, b: 80, thick: 3.6, h: 4.5, gates: [118] }] as const;
/** The middle line of a wall, at a bearing from the middle of the hill. */
export function ringAt(ring: { a: number; b: number }, az: number): [number, number] {
  const s = Math.sin(az * DEG), c = Math.cos(az * DEG), egg = 1 + 0.07 * c * s - 0.05 * s, r = 1 / Math.hypot(s / ring.a, c / ring.b); return [FORT.x + s * r * egg, FORT.z - c * r * egg];
}
/** The Temple of the Pillars: its place inside the third wall and its size are guesses, its bearing is the published axis. */
export const TEMPLE = { x: -497, z: -190, out: 119, w: 17, d: 13 };
export function onTemple(s: number, t: number): [number, number] { const a = TEMPLE.out * DEG; return [TEMPLE.x + Math.sin(a) * s - Math.cos(a) * t, TEMPLE.z - Math.cos(a) * s - Math.sin(a) * t]; }
/** The gate that looks to the towers: on the outer face of the outer wall. */
export const GATE = (() => { const a = RINGS[0].gates[0], [x, z] = ringAt(RINGS[0], a), [u, w] = ringAt(RINGS[0], a + 0.5), [p, q] = ringAt(RINGS[0], a - 0.5), l = Math.hypot(u - p, w - q), nx = -(w - q) / l, nz = (u - p) / l, s = nx * (x - FORT.x) + nz * (z - FORT.z) < 0 ? -1 : 1, T = RINGS[0].thick / 2; return { x: x + nx * s * T, z: z + nz * s * T, out: (Math.atan2(nx * s, -nz * s) / DEG + 360) % 360 }; })();
/** A spot before that gate: `d` metres out, `s` to the left as you look out. */
export function atGate(d: number, s: number): [number, number] { const a = GATE.out * DEG; return [GATE.x + Math.sin(a) * d + Math.cos(a) * s, GATE.z - Math.cos(a) * d + Math.sin(a) * s]; }
/** A spot east of Tower 1 from which the June Sun sets behind whoever stands on it. */ export const PLAZA = { x: 575.5, z: 224.5 };
