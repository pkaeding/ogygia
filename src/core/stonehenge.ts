/**
 * Stonehenge: where the stones stand, Fred Hoyle's eclipse machine, the angle between Sun and Moon,
 * and how many people it takes to move a stone.
 */
import { riseBearing, tilt, MOON_TILT } from './sky';
import { DEG, turn, turnDiff } from './vec';

/** Bearing of the main axis, from the Altar Stone out along the Avenue. */
export const AXIS = 49.9;
/** `u` metres along the axis towards midsummer sunrise, `v` metres to the right of it. */
export function onAxis(u: number, v: number): [x: number, z: number] {
  const s = Math.sin(AXIS * DEG), c = Math.cos(AXIS * DEG);
  return [u * s + v * c, -u * c + v * s];
}
/** A spot at a bearing and a distance from the middle. */
export const round = (bearing: number, r: number): [number, number] => [Math.sin(bearing * DEG) * r, -Math.cos(bearing * DEG) * r];

export const RING = { radius: 15.4, stones: 30, height: 4.1, width: 2.1, thick: 1.1, lintel: 0.8 };
/** Uprights are numbered clockwise; the axis passes between 30 and 1. */
export const uprightBearing = (n: number): number => turn(AXIS + (n - 0.5) * (360 / RING.stones));
export const HOLES = { count: 56, radius: 43.3 };

export interface Trilithon { stones: [number, number]; u: number; v: number; /** Bearing the inner face looks to. */ faces: number; height: number }
/** The horseshoe of five, open towards the sunrise, tallest at the back. Heights run to the top of the lintel. */
export const TRILITHONS: Trilithon[] = [
  { stones: [51, 52], u: 3.9, v: 7.2, faces: AXIS - 90, height: 6 }, { stones: [53, 54], u: -2.6, v: 7.5, faces: AXIS - 78, height: 6.5 },
  { stones: [55, 56], u: -7.4, v: 0, faces: AXIS, height: 7.3 },
  { stones: [57, 58], u: -2.6, v: -7.5, faces: AXIS + 78, height: 6.5 }, { stones: [59, 60], u: 3.9, v: -7.2, faces: AXIS + 90, height: 6 },
];
/** Four stones on the Aubrey ring, on a rectangle with its short sides along the axis. */
export const STATIONS: { n: number; u: number; v: number }[] = [{ n: 91, u: 16.6, v: 40 }, { n: 92, u: -16.6, v: 40 }, { n: 93, u: -16.6, v: -40 }, { n: 94, u: 16.6, v: -40 }];

// ---- the Moon and its eclipses: Meeus, Astronomical Algorithms, chapters 25, 47, 49 and 54 ----
const sin = (d: number) => Math.sin(d * DEG), cos = (d: number) => Math.cos(d * DEG);
const LUNATION = 29.530588861;
export interface FullMoon { jd: number; /** Share of the Moon's width inside the Earth's dark shadow; 1 or more is total, below 0 is none. */ dark: number }
/** The full moon numbered k (whole numbers; 0 is January 2000). */
export function fullMoon(index: number): FullMoon {
  const k = index + 0.5, T = k / 1236.85, T2 = T * T, T3 = T2 * T, T4 = T3 * T;
  const M = 2.5534 + 29.1053567 * k - 0.0000014 * T2 - 0.00000011 * T3, m = 201.5643 + 385.81693528 * k + 0.0107582 * T2 + 0.00001238 * T3 - 0.000000058 * T4;
  const F = 160.7108 + 390.67050284 * k - 0.0016118 * T2 - 0.00000227 * T3 + 0.000000011 * T4, O = 124.7746 - 1.56375588 * k + 0.0020672 * T2 + 0.00000215 * T3;
  const E = 1 - 0.002516 * T - 0.0000074 * T2, f = F - 0.02665 * sin(O);
  const jd = 2451550.09766 + LUNATION * k + 0.00015437 * T2 - 0.00000015 * T3 + 0.00000000073 * T4
    - 0.4065 * sin(m) + 0.1727 * E * sin(M) + 0.0161 * sin(2 * m) - 0.0097 * sin(2 * f) + 0.0073 * E * sin(m - M) - 0.005 * E * sin(m + M) + 0.0021 * E * sin(2 * M);
  const P = 0.207 * E * sin(M) + 0.0024 * E * sin(2 * M) - 0.0392 * sin(m) + 0.0116 * sin(2 * m) - 0.0073 * E * sin(m + M) + 0.0067 * E * sin(m - M) + 0.0118 * sin(2 * f);
  const Q = 5.2207 - 0.0048 * E * cos(M) + 0.002 * E * cos(2 * M) - 0.3299 * cos(m) - 0.006 * E * cos(m + M) + 0.0041 * E * cos(m - M);
  const g = (P * cos(f) + Q * sin(f)) * (1 - 0.0048 * Math.abs(cos(f))), u = 0.0059 + 0.0046 * E * cos(M) - 0.0182 * cos(m) + 0.0004 * cos(2 * m) - 0.0005 * cos(M + m);
  // Far from the node the two circles never meet, and the formula no longer means anything.
  return { jd, dark: Math.abs(sin(f)) > 0.36 ? -1 : (1.0128 - u - Math.abs(g)) / 0.545 };
}
const centuries = (jd: number) => (jd - 2451545) / 36525;
/** The Sun's place on its yearly road, degrees from the March equinox. */
export function sunPlace(jd: number): number {
  const T = centuries(jd), M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  return turn(280.46646 + 36000.76983 * T + 0.0003032 * T * T + (1.914602 - 0.004817 * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M));
}
/** Where the Moon's road crosses the Sun's going up, degrees from the March equinox. It creeps backwards once round in 18.6 years. */
export const nodePlace = (jd: number): number => turn(125.04452 - 1934.136261 * centuries(jd) + 0.0020708 * centuries(jd) ** 2);
/** Midsummer of an astronomical year. */
export function midsummer(year: number): number {
  let jd = 2451716.6 + (year - 2000) * 365.2422;
  for (let i = 0; i < 6; i++) jd += (turnDiff(90, sunPlace(jd)) / 360) * 365.2422;
  return jd;
}

/**
 * Hoyle's machine: 56 holes and four markers. Hole 0 is on the axis, and holes count the way the Sun goes.
 *   Sun: two holes every 13 days.  Moon: two holes a day.  The two crossings: three holes a year, the other way.
 * A warning is a full moon that finds the Sun's marker within `near` holes of a crossing.
 */
export const START = -2499;
export interface Markers { sun: number; moon: number; node: number }
export interface Watch { day: number; jd: number; dark: number; warned: boolean; at: Markers }
const N = HOLES.count, wrap = (h: number) => ((h % N) + N) % N;
/** Shortest way between two holes, 0 to 28. */
export const holesApart = (a: number, b: number): number => { const d = wrap(a - b); return Math.min(d, N - d); };
/** Every full moon for `years` years from midsummer 2500 BC. With `care`, the Sun's marker goes back to the axis each midsummer; without, it only follows the rule. */
export function runMachine(years: number, { care = true, near = 1, from = START }: { care?: boolean; near?: number; from?: number } = {}): Watch[] {
  const start = midsummer(from), node0 = Math.round((turn(nodePlace(start) - 90) / 360) * N), out: Watch[] = [];
  const end = midsummer(from + years), summers = Array.from({ length: years + 1 }, (_, i) => midsummer(from + i));
  let k = Math.ceil((start - 2451550.1) / LUNATION - 0.5) - 1;
  for (; ; k++) {
    const m = fullMoon(k); if (m.jd < start) continue; if (m.jd >= end) return out;
    const day = Math.floor(m.jd - start), since = care ? Math.floor(m.jd - summers.filter((s) => s <= m.jd).at(-1)!) : day;
    const sun = wrap(2 * Math.round(since / 13)), node = wrap(node0 - Math.round((day * 3) / 365.25)), gap = Math.min(holesApart(sun, node), holesApart(sun, node + N / 2));
    out.push({ day, jd: m.jd, dark: m.dark, warned: gap <= near, at: { sun, node, moon: wrap(sun + N / 2) } });
  }
}
export interface Score { warnings: number; right: number; quiet: number; missed: number }
/** How the warnings fared: `right` were real eclipses, `missed` came with no warning. Only the Earth's dark shadow counts. */
export function score(list: readonly Watch[]): Score {
  const w = list.filter((x) => x.warned), right = w.filter((x) => x.dark > 0).length;
  return { warnings: w.length, right, quiet: w.length - right, missed: list.filter((x) => !x.warned && x.dark > 0).length };
}

/** Angle on the ground between midsummer sunrise and the Moon's farthest south rising, over a level horizon. The Moon is near enough for parallax to lower it by 0.95 degrees. */
export function sunMoonAngle(lat: number, year: number): number | null {
  const sun = riseBearing(tilt(year), lat), moon = riseBearing(-(tilt(year) + MOON_TILT), lat, 0, 0.57 - 0.95);
  return sun === null || moon === null ? null : moon - sun;
}

/** One person on a rope pulls about 300 newtons for a short haul. */
export const PULL = 300;
/** Sliding drag: greased timber rails, and dry logs. Set so that the experiments of the 1990s and 2016 come out right. */
export const DRAG = { greased: 0.05, dry: 0.3 };
/** People on the ropes to drag `tonnes` up a slope of 1 in `rise` (Infinity is level). */
export const haulers = (tonnes: number, drag: number = DRAG.greased, rise = Infinity): number => { const a = Math.atan(1 / rise); return Math.ceil((tonnes * 9810 * (drag * Math.cos(a) + Math.sin(a))) / PULL); };
/** People to pull a leaning stone upright: `lean` degrees off straight, the rope working `arm` times as high as the stone's middle. */
export const raisers = (tonnes: number, lean: number, arm = 2): number => Math.ceil((tonnes * 9810 * Math.sin(lean * DEG)) / arm / PULL);
/** People leaning on levers to lift one end of a lintel: long arm `gain` times the short one, each putting 500 newtons on it. */
export const levermen = (tonnes: number, gain = 6): number => Math.ceil((tonnes * 9810) / 2 / gain / 500);
