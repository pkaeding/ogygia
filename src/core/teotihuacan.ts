/** Teotihuacan: the street's own axes, the planets laid along it, and the two evenings when the Sun sets square to it. */
import { between, rng, type Rng } from './rng';
import { riseBearing, tilt } from './sky';
import { DEG, turn } from './vec';

export const LAT = 19.6925;
/** Bearing of the Street of the Dead, degrees east of north (Sprajc 2000: about 15 degrees 28 minutes). */
export const STREET = 15.47;
/** Proposed units, metres: Sugiyama's, and Harleston's "hunab". */
export const TMU = 0.83, HUNAB = 1.059;

const S = Math.sin(STREET * DEG), C = Math.cos(STREET * DEG), MOON = { x: -25, z: -800 };
/** From the street's axes (metres right of the middle line looking north, metres south of the Pyramid of the Moon) to x east, z south. */
export const world = (right: number, south: number): { x: number; z: number } => ({ x: MOON.x + C * right - S * south, z: MOON.z + S * right + C * south });
export const street = (x: number, z: number): { right: number; south: number } => ({ right: C * (x - MOON.x) + S * (z - MOON.z), south: -S * (x - MOON.x) + C * (z - MOON.z) });

/** Middles in street axes, read off the height data and the satellite picture: good to about 10 metres. */
export const SUN = { right: 237, south: 764, base: 224, height: 64 }, MOON_PYRAMID = { right: 0, south: 0, wide: 156, deep: 152, height: 45 }, SERPENT = { right: 286, south: 2008, base: 65, height: 19 }, CITADEL = { right: 236, south: 2008, side: 400 };

/** Things you can point to along the street, metres north of the middle of the Feathered Serpent pyramid. */
export const MARKS: readonly { name: string; at: number }[] = [
  { name: 'north face of the Feathered Serpent pyramid', at: 33 }, { name: 'north side of the Ciudadela', at: 200 }, { name: 'the San Juan river', at: 465 }, { name: 'south side of the Pyramid of the Sun', at: 1132 }, { name: 'middle of the Pyramid of the Sun', at: 1244 },
  { name: 'north side of the Pyramid of the Sun', at: 1356 }, { name: 'south side of the Plaza of the Moon', at: 1805 }, { name: 'foot of the stair of the Moon', at: 1910 }, { name: 'middle of the Pyramid of the Moon', at: 2008 },
];
/** Mean distances from the Sun, in Earth's distances (NASA fact sheet). */
export const PLANETS: readonly { id: string; name: string; au: number; known: boolean }[] = [
  { id: 'mercury', name: 'Mercury', au: 0.387, known: true }, { id: 'venus', name: 'Venus', au: 0.723, known: true }, { id: 'earth', name: 'Earth', au: 1, known: true }, { id: 'mars', name: 'Mars', au: 1.524, known: true }, { id: 'belt', name: 'the asteroids', au: 2.7, known: false },
  { id: 'jupiter', name: 'Jupiter', au: 5.203, known: true }, { id: 'saturn', name: 'Saturn', au: 9.537, known: true }, { id: 'uranus', name: 'Uranus', au: 19.19, known: false }, { id: 'neptune', name: 'Neptune', au: 30.07, known: false }, { id: 'pluto', name: 'Pluto', au: 39.48, known: false },
];
export const NEAR_ENOUGH = 25, UNITS: [number, number] = [60, 140];
export interface Hit { planet: string; mark: string; off: number }
/** Planets that land within `within` metres of a mark when Earth stands `units` hunabs from the middle. */
export function planetHits(units: number, marks: readonly { name: string; at: number }[] = MARKS, within = NEAR_ENOUGH): Hit[] {
  return PLANETS.flatMap((p) => {
    const at = p.au * units * HUNAB; let best: Hit | null = null;
    for (const m of marks) { const off = Math.abs(m.at - at); if (off <= within && (!best || off < best.off)) best = { planet: p.name, mark: m.name, off }; }
    return best ? [best] : [];
  });
}
/** The scale in the slider's range that catches most planets, and how many. */
export function bestScale(marks: readonly { name: string; at: number }[] = MARKS): { units: number; count: number } {
  let units = UNITS[0], count = -1;
  for (let u = UNITS[0]; u <= UNITS[1]; u++) { const n = planetHits(u, marks).length; if (n > count) { count = n; units = u; } }
  return { units, count };
}
const randomStreet = (r: Rng) => MARKS.map((m) => ({ name: m.name, at: between(r, 0, 2008) }));
/** Best scores of streets with as many marks, strewn by chance: how many streets reach each count. */
export function randomStreets(tries = 1000, seed = 5): number[] {
  const r = rng(seed), out: number[] = []; for (let i = 0; i < tries; i++) { const n = bestScale(randomStreet(r)).count; out[n] = (out[n] ?? 0) + 1; }
  return Array.from({ length: PLANETS.length + 1 }, (_, i) => out[i] ?? 0);
}
export const shareReaching = (counts: readonly number[], n: number): number => counts.slice(n).reduce((a, b) => a + b, 0) / counts.reduce((a, b) => a + b, 0);

// The Earth speeds up near the Sun, so the seasons are not equal: here that matters, because we count days.
const YEAR = 365.2422, ecc = (y: number) => 0.016709 - 0.00004204 * ((y - 2000) / 100), nearest = (y: number) => 282.937 + 1.7195 * ((y - 2000) / 100);
/** Days from the March equinox until the Sun reaches a longitude (degrees). */
export function daysToLongitude(longitude: number, year: number): number {
  const e = ecc(year), w = nearest(year);
  const mean = (l: number) => { const v = turn(l - w) * DEG, E = 2 * Math.atan2(Math.sqrt(1 - e) * Math.sin(v / 2), Math.sqrt(1 + e) * Math.cos(v / 2)); return turn((E - e * Math.sin(E)) / DEG); };
  return (turn(mean(longitude) - mean(0)) / 360) * YEAR;
}
/** Longitude of the Sun so many days after the March equinox. */
export function longitudeAfter(days: number, year: number): number {
  let lo = 0, hi = 360; const d = ((days % YEAR) + YEAR) % YEAR; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (daysToLongitude(Math.min(m, 359.9999), year) < d) lo = m; else hi = m; } return (lo + hi) / 2;
}
/** Bearing of the sunset, with the Sun's middle on a skyline this high. */
export function sunsetBearing(days: number, year: number, skyline = 0.3): number {
  const dec = Math.asin(Math.sin(tilt(year) * DEG) * Math.sin(longitudeAfter(days, year) * DEG)) / DEG; return 360 - riseBearing(dec, LAT, skyline)!;
}
/** The two evenings, in days after the March equinox, when the Sun sets on this bearing. */
export function squareEvenings(year: number, bearing = 270 + STREET, skyline = 0.3): [number, number] {
  const find = (a: number, b: number) => { const up = sunsetBearing(b, year, skyline) > sunsetBearing(a, year, skyline); let lo = a, hi = b; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (sunsetBearing(m, year, skyline) < bearing === up) lo = m; else hi = m; } return (lo + hi) / 2; };
  const june = daysToLongitude(90, year); return [find(0, june), find(june, daysToLongitude(180, year))];
}
const MONTHS: [string, number][] = [['January', 31], ['February', 28], ['March', 31], ['April', 30], ['May', 31], ['June', 30], ['July', 31], ['August', 31], ['September', 30], ['October', 31], ['November', 30], ['December', 31]];
/** Day and month by our own calendar, taking the equinox at midday on 20 March. */
export function dateAfter(days: number): string { let d = (Math.floor(31 + 28 + 19 + 0.5 + days) % 365 + 365) % 365; for (const [m, n] of MONTHS) { if (d < n) return `${d + 1} ${m}`; d -= n; } return ''; }
/** Three points in a row: how the second step compares with the first in length, and how far the line turns between them, degrees. */
export function threeInARow(a: readonly [number, number], b: readonly [number, number], c: readonly [number, number]): { ratio: number; bend: number } {
  const u = [b[0] - a[0], b[1] - a[1]] as const, v = [c[0] - b[0], c[1] - b[1]] as const, t = Math.abs(turn((Math.atan2(v[1], v[0]) - Math.atan2(u[1], u[0])) / DEG + 180) - 180);
  return { ratio: Math.hypot(...v) / Math.hypot(...u), bend: t };
}
export const threePyramids = () => threeInARow([SERPENT.right, SERPENT.south], [SUN.right, SUN.south], [MOON_PYRAMID.right, MOON_PYRAMID.south]);
