/** Baalbek: where things stand, how big the stones are, and the sums for dragging one with capstans. */
import { DEG } from './vec';

/** Middle of the Temple of Jupiter, metres from the origin, and the way it faces: degrees east of north. */
export const TEMPLE = { x: -62, z: 22, axis: 75.5, w: 87.75, d: 47.7, column: 19.9 };
/** Heights on the place's scale: the ground outside, the bed of the trilithon, its top, and the temple floor. */
export const Y = { foot: -7, bed: 0, top: 4.34, floor: 7 };
/** From the sanctuary's own measures (u towards its front, v to the right of that, roughly south) to the place's x and z. */
export const at = (u: number, v: number): [number, number] => {
  const a = TEMPLE.axis * DEG, x = Math.sin(a), z = -Math.cos(a);
  return [TEMPLE.x + u * x - v * z, TEMPLE.z + u * z + v * x];
};
/** The west face of the great wall, and half its width. */
export const WALL = { u: -52, half: 29 };
export interface Mega { id: string; length: number; high: number; deep: number; /** Tonnes, as published. */ tonnes: number }
/** Lengths of the three, north to south as we lay them. */
export const TRILITHON = [19.6, 19.3, 19.1] as const;
export const TRI = { high: 4.34, deep: 3.65, tonnes: 800 };
/** The course beneath: longest side and height after Lohmann, as reported. */
export const UNDER = { length: 9.53, high: 3.89 };
export const QUARRY = { x: -334, z: 857, y: 5 };
export const HIBLA: Mega = { id: 'hibla', length: 20.5, high: 4.27, deep: 4, tonnes: 1000 };
export const SECOND: Mega = { id: 'second', length: 20, high: 4.5, deep: 4.45, tonnes: 1242 };
export const THIRD: Mega = { id: 'third', length: 19.6, high: 5.5, deep: 6, tonnes: 1650 };
/** Tonnes in a cubic metre of a block, if its published size and weight agree. */
export const density = (m: Mega): number => m.tonnes / (m.length * m.high * m.deep);

/** Round figures for weighing by eye, tonnes: a big African bull, a full lorry, an Airbus A380 at its heaviest. */
export const WEIGHTS = { elephants: 6, lorries: 44, airliners: 575 } as const;
export type Weight = keyof typeof WEIGHTS;
export const howMany = (tonnes: number, w: Weight): number => tonnes / WEIGHTS[w];

/** What lies between the block and the road, and the share of its weight you must pull with. */
export const BEDS = { rollers: { name: 'Rollers', drag: 0.095 }, grease: { name: 'Greased beams', drag: 0.2 }, wood: { name: 'Dry beams', drag: 0.45 } } as const;
export type Bed = keyof typeof BEDS;
/** One worker leans on the bar with 17 kg, all day. The bar is eight times as long as the drum is thick. */
export const MAN = 17, LEVER = 8, BAR = 2, STEP = 0.6;
/** Breaking load in tonnes of a hand-laid rope this many millimetres thick: half that of a new 48 mm manila rope (162 kN), by area. */
export const ropeHolds = (mm: number): number => 0.5 * (162 / 9.81) * (mm / 48) ** 2;
export interface Rig { capstans: number; men: number; /** Times the rope runs between the pulley blocks. */ falls: number; rope: number; bed: Bed }
export type Result = 'stuck' | 'snap' | 'creep';
export interface Pull { need: number; have: number; /** Tonnes in each rope while they push. */ strain: number; holds: number; result: Result; /** Metres an hour. */ speed: number; people: number }
/** Losses in the pulleys are left out, as in Adam's sum. */
export function pull({ capstans, men, falls, rope, bed }: Rig): Pull {
  const need = TRI.tonnes * BEDS[bed].drag, most = (MAN * men * LEVER) / 1000, have = most * falls * capstans, holds = ropeHolds(rope);
  const strain = Math.min(most, need / (falls * capstans)), result: Result = strain > holds ? 'snap' : have >= need ? 'creep' : 'stuck';
  return { need, have, strain, holds, result, speed: result === 'creep' ? ((STEP / LEVER / falls) * 3600) : 0, people: capstans * men };
}
/** Adam's crew: six capstans, 24 at each. */
export const ADAM: Rig = { capstans: 6, men: 24, falls: 4, rope: 36, bed: 'rollers' };
