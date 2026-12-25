/**
 * The city in numbers. Metres; x east, y up, z south; y = 0 is the surface of First Street in the Lower Town.
 * Published: the street 9.1 to 9.75 m wide (Mackay, 1938), the bath 12 by 7 by 2.4 m, the pillared hall about 27.5 m square with 20 piers in 4 rows,
 * the "granary" 50 m long on 27 blocks. Ours: the exact plan of houses and lanes, the way the river runs, and every height above the street.
 */
import { between, pick, rng } from './rng';
import { lerp, smooth, type Vec3 } from './vec';

export const STREET = 9.5, LANE = 2.4, PLAIN = -4.8, RIVER = -5.9, STOREY = 3.1, PARAPET = 0.7;
/** Edges of the brick platform of the Lower Town that we build. */
export const TOWN = { x0: -168, x1: 168, z0: -200, z1: 150 } as const;
/** Middle of the Great Bath, on the high platform to the west. The stupa of today stands about 60 m east of it. */
export const CITADEL = { x: -670, z: 205, y: 6, x0: -760, x1: -560, z0: 60, z1: 420, stupa: [62, 0] } as const;
export const BATH = { long: 12, wide: 7, deep: 2.4 } as const;
export const HALL = { side: 27.5, rows: 4, each: 5, x: -10, z: 150 } as const;
export const GRANARY = { long: 50, wide: 27, across: 9, down: 3, x: -44, z: 6 } as const;

export interface Plot { x0: number; z0: number; x1: number; z1: number; /** Which sides look on a street or lane, always true at the edge of a block. */ open: { n: boolean; s: boolean; e: boolean; w: boolean }; hero?: boolean; id: number }
/** The house whose water we follow: west side of First Street, on the corner of a lane. */
export const HERO = { x0: -20.75, x1: -4.75, z0: LANE, z1: 18.4 } as const;
const BLOCK = 30;
/** Blocks of thirty metres, four houses to a block, with lanes between and one wider street across. */
export function plan(): Plot[] {
  const r = rng('mohenjo-daro plan'), out: Plot[] = [], columns: [number, number][] = [], rows: [number, number][] = [];
  for (let x: number = STREET / 2; x + BLOCK <= TOWN.x1; x += BLOCK + LANE) { columns.push([x, x + BLOCK], [-x - BLOCK, -x]); }
  for (let z = LANE; z + BLOCK <= TOWN.z1; z += BLOCK + LANE) rows.push([z, z + BLOCK]);
  for (let z = 0, k = 0; z - BLOCK >= TOWN.z0; k++) { rows.push([z - BLOCK, z]); z -= BLOCK + (k === 1 ? 6 : LANE); }
  for (const [x0, x1] of columns) for (const [z0, z1] of rows) {
    const hero = x1 === -STREET / 2 && z0 === LANE, mx = hero ? HERO.x0 : x0 + pick(r, [12, 15, 18]), mz = hero ? HERO.z1 : z0 + pick(r, [12, 15, 18]);
    for (const [a, b, w, e] of [[x0, mx, true, false], [mx, x1, false, true]] as const) for (const [c, d, n, s] of [[z0, mz, true, false], [mz, z1, false, true]] as const) out.push({ x0: a, x1: b, z0: c, z1: d, open: { n, s, e, w }, hero: hero && a === mx && c === z0, id: out.length });
  }
  return out;
}

/** The way of the water: from an upstairs bathroom to the river. `wide` is the width of the channel. */
export interface Bend { at: Vec3; wide: number; where: Leg }
export type Leg = 'bath' | 'chute' | 'lane' | 'street' | 'dark' | 'out';
export const DRAIN = { x: -3.75, wide: 0.6, deep: 1.05, laneZ: 1.55, laneWide: 0.4, laneDeep: 0.45, chute: -16.5, dark: 42, end: TOWN.z1 } as const;
const D = DRAIN;
export const WAY: readonly Bend[] = [
  { at: [-17.9, STOREY + 0.16, 5.2], wide: 0.3, where: 'bath' }, { at: [-16.9, STOREY + 0.13, 3.7], wide: 0.3, where: 'bath' }, { at: [D.chute, STOREY + 0.08, 3.1], wide: 0.2, where: 'bath' },
  { at: [D.chute, STOREY - 0.05, 2.34], wide: 0.2, where: 'chute' }, { at: [D.chute, STOREY - 0.5, 2.25], wide: 0.2, where: 'chute' }, { at: [D.chute, 0.25, 2.18], wide: 0.2, where: 'chute' }, { at: [D.chute, -0.2, 1.8], wide: 0.24, where: 'chute' },
  { at: [D.chute + 0.4, -0.38, D.laneZ], wide: 0.36, where: 'lane' }, { at: [-10, -0.4, D.laneZ], wide: 0.36, where: 'lane' }, { at: [-4.4, -0.43, D.laneZ], wide: 0.36, where: 'lane' },
  { at: [D.x, -0.9, D.laneZ + 0.5], wide: 0.54, where: 'street' }, { at: [D.x, -0.96, 6], wide: 0.54, where: 'street' }, { at: [D.x, -1.0, D.dark], wide: 0.54, where: 'street' },
  { at: [D.x, -1.5, D.dark + 6], wide: 0.54, where: 'dark' }, { at: [D.x, -2.2, D.end - 1], wide: 0.54, where: 'dark' },
  { at: [D.x, -2.25, D.end + 0.8], wide: 0.6, where: 'out' }, { at: [D.x, PLAIN + 0.3, D.end + 2.2], wide: 0.9, where: 'out' }, { at: [D.x - 2, PLAIN - 0.1, D.end + 14], wide: 1.4, where: 'out' }, { at: [D.x - 10, RIVER + 0.05, D.end + 56], wide: 2.4, where: 'out' },
];
const RUN: readonly number[] = WAY.reduce<number[]>((a, b, i) => (i ? [...a, a[i - 1]! + Math.hypot(...b.at.map((v, k) => v - WAY[i - 1]!.at[k]!))] : [0]), []);
/** Length of the whole way, metres along the water. */
export const LENGTH = RUN[RUN.length - 1]!;
export function along(s: number): Bend {
  const v = Math.min(LENGTH, Math.max(0, s)); let i = 1; while (i < RUN.length - 1 && RUN[i]! < v) i++;
  const a = WAY[i - 1]!, b = WAY[i]!, t = (v - RUN[i - 1]!) / (RUN[i]! - RUN[i - 1]!);
  return { at: a.at.map((p, k) => lerp(p, b.at[k]!, t)) as Vec3, wide: lerp(a.wide, b.wide, t), where: a.where === b.where ? a.where : b.where };
}
/** Water runs faster down the wall and in the big covered drain. Metres a second, for the ride: the pace is ours. */
export const pace = (leg: Leg): number => ({ bath: 0.55, chute: 1.3, lane: 1.5, street: 3.4, dark: 13, out: 5 })[leg];

/** The river, by a line through its middle. Where it ran 4,500 years ago is not known: this course is ours. */
const COURSE: readonly [number, number][] = [[2600, -3000], [1500, -1500], [760, -760], [430, -260], [330, 60], [150, 262], [-120, 330], [-330, 560], [-620, 900], [-1500, 1700], [-3000, 3000]];
export function toRiver(x: number, z: number): number {
  let best = 1e9; for (let i = 1; i < COURSE.length; i++) { const [a, b] = COURSE[i - 1]!, [c, d] = COURSE[i]!, dx = c - a, dz = d - b, t = Math.min(1, Math.max(0, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz))); best = Math.min(best, Math.hypot(x - a - dx * t, z - b - dz * t)); }
  return best;
}
/** The plain as we lay it: today's mounds, which are the ruins themselves, are taken off. */
export function lie(x: number, z: number, y: number): number {
  const C = CITADEL, S = SLICE; if ((x > TOWN.x0 - 4 && x < TOWN.x1 + 4 && z > TOWN.z0 - 4 && z < TOWN.z1 + 4) || (x > C.x0 - 6 && x < C.x1 + 6 && z > C.z0 - 6 && z < C.z1 + 6) || (Math.abs(x - S.x) < 26 && Math.abs(z - S.z) < 34)) return PLAIN;
  const near = smooth(1900, 1300, Math.hypot(x + 250, z - 100)), flat = lerp(y, Math.min(y, PLAIN + 0.25 * Math.sin(x * 0.013) * Math.sin(z * 0.017)), near), bank = smooth(96, 58, toRiver(x, z) + 5 * Math.sin(x * 0.03 + z * 0.02));
  return lerp(flat, RIVER - 3, bank);
}

/** The slice: a house plot that is raised after each flood. */
export const SLICE = { x: 214, z: 40, wide: 15, thick: 8, raise: 0.75, times: 7, base: PLAIN } as const;
/** Height of the ground in the slice after so many raisings. */
export const topOf = (times: number): number => SLICE.base + times * SLICE.raise;

/** Distance in metres at which a burst of so many thousand tonnes of TNT still gives 5 pounds on the square inch, which brings most houses down. Seven kilometres for a million tonnes, and it shrinks with the cube root. */
export const flattened = (kilotons: number): number => 700 * Math.cbrt(kilotons);

/** Heights of today's ruined walls, by the same plan. */
export const stump = (id: number, k: number): number => between(rng(id * 31 + k), 0.4, 1) ** 1.4 * 2.7;
