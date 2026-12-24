/** The hill of Gunung Padang: its plan, its cores, and how lava cracks into columns. Metres; x east, z south. */
import { DEG, lerp } from './vec';

/** The line of the five terraces, uphill to downhill, degrees from north. Published measurements run from 335 to 345. */
export const AXIS = 340;
/** The middle of the lowest terrace's front edge. */
export const FRONT = { x: -42, z: -38 };
const S = Math.sin(AXIS * DEG), C = Math.cos(AXIS * DEG);
/** s metres uphill along the axis (roughly south), v metres to its east side. */
export const at = (s: number, v: number): [number, number] => [FRONT.x - S * s + C * v, FRONT.z + C * s + S * v];
export const local = (x: number, z: number): [number, number] => { const dx = x - FRONT.x, dz = z - FRONT.z; return [-S * dx + C * dz, C * dx + S * dz]; };

export interface Terrace { name: string; /** Along the axis. */ s0: number; s1: number; /** Width across. */ w: number; y: number }
/** Widths and lengths as published in 2023: 30 x 40, 20 x 25, 18 x 18, 17 x 17 and 15 x 18 m. A 9 m slope parts the first two. */
export const TERRACES: Terrace[] = [
  { name: 'Terrace 1', s0: 0, s1: 40, w: 30, y: 0 }, { name: 'Terrace 2', s0: 48, s1: 73, w: 20, y: 9 }, { name: 'Terrace 3', s0: 73, s1: 91, w: 18, y: 9.5 },
  { name: 'Terrace 4', s0: 91, s1: 108, w: 17, y: 10 }, { name: 'Terrace 5', s0: 108, s1: 126, w: 15, y: 11 },
];
export const STAIR = { steps: 370, /** Where its foot is, along the axis. */ foot: -175, drop: 86, v: -4, w: 2.2 };
export const stairY = (s: number): number => -STAIR.drop * Math.min(1, Math.max(0, s / STAIR.foot));
/** Degrees above the level of a flight. */
export const stairSlope = Math.atan2(STAIR.drop, -STAIR.foot) / DEG;

/** One dated sample. `bp` is the age as the laboratory gives it; `year` is our own rounding of the calendar year, astronomical. */
export interface Sample { depth: number; bp?: number; year: number; stuff: 'soil' | 'charcoal'; code: string }
export interface Hole { id: string; name: string; /** Along the axis. */ s: number; deep: number; samples: Sample[] }
/** Five of the soil dates the team showed in 2018. Depths are read from the sample numbers, which look like centimetres. */
export const HOLES: Hole[] = [
  { id: 'core1', name: 'Core 1', s: 82, deep: 15, samples: [{ depth: 2.95, bp: 560, year: 1400, stuff: 'soil', code: 'GP1-295' }, { depth: 5, bp: 6700, year: -5599, stuff: 'soil', code: 'GP1-500' }, { depth: 11.15, bp: 13510, year: -14299, stuff: 'soil', code: 'GP1-1115' }] },
  { id: 'core2', name: 'Core 2', s: 116, deep: 15, samples: [{ depth: 7.5, bp: 22750, year: -24999, stuff: 'soil', code: 'GP2-750' }, { depth: 11.3, bp: 19400, year: -21399, stuff: 'soil', code: 'GP2-1130' }] },
  { id: 'wall', name: 'Under a wall', s: 4, deep: 3, samples: [{ depth: 1.6, year: -116, stuff: 'charcoal', code: 'Terrace 1' }] },
];
/** Pairs of samples where the deeper one is the younger: soil has moved, or been moved. */
export const upsideDown = (h: Hole): [Sample, Sample][] => h.samples.flatMap((a) => h.samples.filter((b) => b.depth > a.depth && b.year > a.year).map((b) => [a, b] as [Sample, Sample]));

/** Lava columns. The crack front's speed, times the column's width, over how fast heat spreads, comes out near 0.2 everywhere it has been measured. */
export const PECLET = 0.2, SPREAD = 6.5e-7;
const DAY = 86400;
/** Width of a column in metres, from how far the cracks advance in a day, in centimetres. */
export const columnWidth = (cmPerDay: number): number => (PECLET * SPREAD) / (cmPerDay / 100 / DAY);
export const crackSpeed = (width: number): number => ((PECLET * SPREAD) / width) * DAY * 100;
/** Weight of a stone column in kilograms: six-sided, `across` metres from flat to flat. */
export const columnWeight = (across: number, length: number, density = 2700): number => (Math.sqrt(3) / 2) * across * across * length * density;

/** Lower edges of the three upper layers of the 2023 paper, metres down, at a place along the axis. Simplified: they vary from core to core. */
export const layersAt = (s: number): [number, number, number] => { const k = Math.min(1, Math.max(0, (s + 20) / 120)); return [1.4 + 0.5 * k, lerp(3.4, 6.2, k), lerp(8, 15.5, k)]; };
/** Compass bearing and distance in kilometres from the terraces to the top of Mount Gede, from the height data. */
export const GEDE = { x: -8125, z: -22500 };
export const gedeBearing = (((Math.atan2(GEDE.x - at(116, 0)[0], -(GEDE.z - at(116, 0)[1])) / DEG) % 360) + 360) % 360;
