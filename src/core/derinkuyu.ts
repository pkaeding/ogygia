/** The air of an underground city: who breathes it, how the shafts change it, and how long it lasts. No three.js. */
import { clamp } from './vec';

/** Our stand-in for the city. Its true volume has never been published, so these are guesses, and the page says so. */
export const CITY = { levels: 18, floor: 2000, high: 2.2, /** Metres from the ground to the lowest floor. */ deep: 85, shafts: 52, /** Square metres of each shaft. */ bore: 0.25, /** Depth of the great shaft, metres. */ well: 55, /** Air underground, the year round, in Celsius. */ rock: 13 };
/** Carbon dioxide given off, litres an hour. Person: 0.0048 litres a second. Ox: 180 l/h for each kilowatt of heat, for a small ox of 400 kg. Lamp: 10 g of linseed oil an hour, 78% carbon. */
export const GIVES = { person: 0.0048 * 3600, ox: (5.6 * 400 ** 0.75 * 180) / 1000, lamp: 10 * 0.78 * (44 / 12) / 1.84 };
/** Shares of carbon dioxide: outdoors; stuffy; immediately dangerous (NIOSH, 40,000 ppm). */
export const AIR = { fresh: 0.0004, stuffy: 0.01, danger: 0.04 };
/** One lamp for so many people. */
export const PER_LAMP = 10;
const G = 9.81, LOSS = 10, /** Heat, watts. */ WARM = { person: 100, ox: 5.6 * 400 ** 0.75, lamp: 100 }, /** Watts that the rock takes up for each degree: 100,000 square metres of wall at 5 W. */ SOAK = 500_000;

export interface Stay { people: number; oxen: number; /** Air shafts open. */ shafts: boolean; /** Stone doors between the levels open. */ doors: boolean; /** Outdoors, Celsius. */ outside: number }
export const volume = (): number => CITY.levels * CITY.floor * CITY.high;
export const inside = (s: Stay): number => CITY.rock + (s.people * WARM.person + s.oxen * WARM.ox + (s.people / PER_LAMP) * WARM.lamp) / SOAK;
/** Fresh air drawn through the shafts, cubic metres an hour: warm air rises in half of them and cold air sinks in the rest. */
export function draught(s: Stay): number {
  if (!s.shafts) return 0;
  const a = inside(s) + 273.15, b = s.outside + 273.15, pull = (G * CITY.well * Math.abs(a - b)) / Math.min(a, b);
  return Math.sqrt((2 * pull) / LOSS) * ((CITY.shafts * CITY.bore) / 2) * 3600;
}
/** Litres an hour given off on each level, top first. Oxen live on the first two; people on all but the first. */
export function given(s: Stay): number[] {
  const n = CITY.levels, each = (s.people * (GIVES.person + GIVES.lamp / PER_LAMP)) / (n - 1);
  return Array.from({ length: n }, (_, i) => (i < 2 ? (s.oxen * GIVES.ox) / 2 : 0) + (i ? each : 0));
}
/** Share of the draught that reaches each level: the deepest gets half as much as the top. */
const reach = Array.from({ length: CITY.levels }, (_, i) => 1 - (0.5 * i) / (CITY.levels - 1)), sum = reach.reduce((a, b) => a + b);
/** Cubic metres an hour that swap between one level and the next. */
const swap = (open: boolean): number => (open ? 4000 : 60);
const STEP = 0.05;
/** One step of the air on every level; changes `c` in place. */
function breathe(c: number[], gives: readonly number[], q: number, m: number, top: number): void {
  const v = CITY.floor * CITY.high, was = c.slice();
  for (let i = 0; i < c.length; i++) {
    const here = was[i]!; let d = gives[i]! / 1000 + q * (reach[i]! / sum) * (AIR.fresh - here);
    if (i) d += m * (was[i - 1]! - here); else d += top * (AIR.fresh - here);
    if (i < c.length - 1) d += m * (was[i + 1]! - here);
    c[i] = here + (d / v) * STEP;
  }
}
/** Carbon dioxide on each level after so many hours, as a share of the air. */
export function airAfter(s: Stay, hours: number): number[] {
  const c = Array.from({ length: CITY.levels }, () => AIR.fresh as number), g = given(s), q = draught(s), m = swap(s.doors);
  for (let t = 0; t < Math.round(hours / STEP); t++) breathe(c, g, q, m, m);
  return c;
}
/** Hours until some level becomes dangerous, or Infinity if none has after 30 days. */
export function hoursLeft(s: Stay): number {
  const c = Array.from({ length: CITY.levels }, () => AIR.fresh as number), g = given(s), q = draught(s), m = swap(s.doors);
  for (let t = 1; t <= 720 / STEP; t++) { breathe(c, g, q, m, m); if (Math.max(...c) >= AIR.danger) return t * STEP; }
  return Infinity;
}
/** Hours for one shut room of so many cubic metres to fill to a share. */
export const sealedFor = (cubic: number, people: number, share: number = AIR.danger): number => ((share - AIR.fresh) * cubic * 1000) / (people * GIVES.person);
/** Seconds from letting go of a pebble to hearing the splash. */
export const splash = (metres: number): number => Math.sqrt((2 * metres) / G) + metres / 337;
/** 0 fresh, 1 dangerous: for colours. */
export const foul = (share: number): number => clamp((share - 0.004) / (AIR.danger - 0.004), 0, 1);

type P3 = [number, number, number];
/** Where a visitor stands in each room, in that room's own metres: x across, y up from its floor, z towards the visitor. */
export const VIEWS: Record<string, { eye: P3; look: P3; /** Metres from the ground down to its floor. */ deep: number }> = {
  wall: { eye: [0.95, 1.5, 2.1], look: [0.05, 0.95, -1.9], deep: 3.2 },
  stable: { eye: [3.7, 1.55, 2.2], look: [-1.1, 0.8, -1.7], deep: 6 },
  kitchen: { eye: [1.75, 1.5, 2.0], look: [-0.35, 0.75, -0.8], deep: 11 },
  door: { eye: [0.95, 1.5, 3.3], look: [-0.55, 0.85, -0.3], deep: 16 },
  shaft: { eye: [0.12, 40.9, 0.42], look: [0, 30, -0.05], deep: 57 },
  church: { eye: [0.45, 1.6, 7.6], look: [0, 1.35, -6], deep: 34 },
};
/** A room's spot on the place's scale, for a stop. */
export const inRoom = (id: string, k: 'eye' | 'look'): P3 => { const v = VIEWS[id]!, p = v[k]; return [p[0], p[1] - v.deep, p[2]]; };
