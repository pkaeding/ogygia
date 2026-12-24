/** Where things stand, read off Sentinel-2 pictures and good to ten metres or so. x east, z south; `turn` clockwise, 0 facing south. */
import { CASTILLO, COURT } from '../../core/chichen';
import { DEG } from '../../core/vec';
export const FACE_NORTH = 180 + CASTILLO.turn;
export const SPOT = {
  court: { x: -143, z: -186, turn: 197 }, warriors: { x: 146, z: -34, turn: 90 + CASTILLO.turn }, caracol: { x: -212, z: 395, turn: 117.5 }, cenote: { x: 95, z: -535, r: 30, water: -22 },
  venus: { x: 28, z: -98, turn: FACE_NORTH }, eagles: { x: -72, z: -118, turn: 197 }, skulls: { x: -100, z: -92, turn: 107 }, osario: { x: -190, z: 214, turn: 111 },
} as const;
export type Frame = { x: number; z: number; turn: number };
export const CASTLE: Frame = { x: 0, z: 0, turn: FACE_NORTH };
/** From a building's own axes (x to its left as you face its front, z out of the front) to the ground. */
export const from = (f: Frame, x: number, z: number): { x: number; z: number } => { const a = f.turn * DEG, c = Math.cos(a), s = Math.sin(a); return { x: f.x + x * c - z * s, z: f.z + x * s + z * c }; };
export const into = (f: Frame, x: number, z: number): { x: number; z: number } => { const a = f.turn * DEG, c = Math.cos(a), s = Math.sin(a), u = x - f.x, v = z - f.z; return { x: u * c + v * s, z: -u * s + v * c }; };
/** The open ground: grass and trampled earth. The first is the great plaza, the second the clearing round the Caracol. */
export const CLEAR: readonly (readonly [number, number])[][] = [
  [[-205, -112], [-168, -262], [-96, -282], [-84, -178], [-40, -122], [4, -152], [44, -148], [62, -106], [120, -100], [186, -84], [196, 20], [150, 46], [96, 62], [30, 74], [-42, 64], [-96, 28], [-150, -22]],
  [[-300, 300], [-236, 262], [-206, 196], [-150, 170], [-128, 214], [-168, 272], [-150, 344], [-140, 440], [-190, 470], [-300, 470]],
  [[52, -520], [66, -470], [104, -462], [130, -500], [140, -540], [130, -575], [90, -580], [52, -560]],
];
export const within = (p: readonly (readonly [number, number])[], x: number, z: number): boolean => { let on = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i]!, [c, d] = p[j]!; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) on = !on; } return on; };
/** The white road from the plaza to the Sacred Cenote. */
export const ROAD = { a: [24, -146], b: [86, -492], wide: 9 } as const;
export const offRoad = (x: number, z: number): number => { const [ax, az] = ROAD.a, [bx, bz] = ROAD.b, t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2))); return Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)); };
export const COURT_THICK = (COURT.wide - COURT.apart) / 2;
