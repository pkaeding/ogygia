/** Nan Madol in numbers: a sinking island, a tide, a raft, and walls laid like a log cabin. Metres and tonnes. */
import { between, rng, type Rng } from './rng';
import { seaLevel } from './sea';
import { clamp, lerp } from './vec';

// ---- the sea ----
/** Between mean lower low water and mean higher high water at Pohnpei (Sefton and others). */
export const RANGE = 0.88;
/** How much lower the sea stood against Pohnpei when the great building began, and how far the site then cleared an ordinary high tide (Sefton and others, 2022). */
export const RISE = 0.94, CLEAR = 0.26, BEGUN = 1190;
/** Floor of the canals against today's middle sea level, which follows from those three. */
export const FLOOR = CLEAR + RANGE / 2 - RISE;
/** Middle sea level at Pohnpei against today's. The island sinks, so the last 5,700 years differ from the world's curve: 4.3 m of rise. */
export function seaAt(year: number): number {
  const old = 1950 - 5700; if (year < old) return seaLevel(year) + (-4.3 - seaLevel(old));
  return year < BEGUN ? lerp(-4.3, -RISE, (year - old) / (BEGUN - old)) : lerp(-RISE, 0, clamp((year - BEGUN) / (2020 - BEGUN), 0, 1));
}
/** Metres above or below the middle, `hours` after a high tide. Two highs a day. */
export const TURN = 12.42;
export const tideAt = (hours: number): number => (RANGE / 2) * Math.cos((hours / TURN) * 2 * Math.PI);
/** Water standing in the canals; 0 when they are dry. */
export const depth = (year: number, tide: number): number => Math.max(0, seaAt(year) + tide - FLOOR);
/** Hours in each tide when at least this much water stands in the canals. */
export function hoursOver(year: number, need: number): number {
  const c = (need + FLOOR - seaAt(year)) / (RANGE / 2); return c <= -1 ? TURN : c >= 1 ? 0 : (Math.acos(c) / Math.PI) * TURN;
}

// ---- the raft ----
/** Tonnes per cubic metre. Bamboo is reckoned with the air shut in its stems; that figure is our guess. */
export const BASALT = 2.9, SEA = 1.025, BAMBOO = 0.35;
export const DECK = { long: 9, wide: 4.2, layer: 0.12 };
export type Carry = 'deck' | 'slung';
export interface Float { /** Of the raft itself, metres. */ draught: number; /** Down to the lowest thing under it. */ need: number; thick: number; /** Most it can bear, tonnes. */ most: number; floats: boolean }
/** Length and thickness of a six-sided stone of this weight, about five times as long as it is thick, and never longer than 6 m. */
export function stoneSize(tonnes: number): { long: number; across: number } {
  const v = tonnes / BASALT, k = 0.8; // area of a six-sided section is about 0.8 of the square round it
  let across = Math.cbrt(v / (5 * k)), long = across * 5; if (long > 6) { long = 6; across = Math.sqrt(v / (6 * k)); } return { long, across };
}
export function float(tonnes: number, layers: number, carry: Carry): Float {
  const area = DECK.long * DECK.wide, thick = layers * DECK.layer, own = area * thick * BAMBOO, load = carry === 'slung' ? tonnes * (1 - SEA / BASALT) : tonnes;
  const draught = (own + load) / (area * SEA), most = (area * thick * (SEA - BAMBOO)) / (carry === 'slung' ? 1 - SEA / BASALT : 1);
  return { draught, need: carry === 'slung' ? draught + stoneSize(tonnes).across + 0.05 : draught, thick, most, floats: draught <= thick };
}
export type Voyage = 'through' | 'aground' | 'sunk';
export const voyage = (f: Float, water: number): Voyage => (!f.floats ? 'sunk' : f.need <= water ? 'through' : 'aground');

// ---- the city: x runs south-west along the shore from the tomb, z runs inland ----
export interface Islet { x: number; z: number; w: number; d: number; /** Top above the canal floor. */ top: number; part: 'tomb' | 'powe' | 'pah' }
export const ISLETS = 98, POWE = 58;
/** Outer face to outer face of the tomb's walls, and its islet. Heights: 18 to 25 feet. */
export const TOMB = { islet: [84, 70], outer: [62, 52], inner: [30, 25], low: 5.5, high: 7.6 } as const;
type Cell = [number, number, number, number];
function split(cells: Cell[], n: number, r: Rng): Cell[] {
  const out = [...cells];
  while (out.length < n) {
    let k = 0, most = 0; out.forEach((c, i) => { const a = (c[2] - c[0]) * (c[3] - c[1]) * between(r, 0.8, 1.2); if (a > most) { most = a; k = i; } });
    const [x0, z0, x1, z1] = out[k]!, t = between(r, 0.4, 0.6); if (x1 - x0 > (z1 - z0) * between(r, 0.85, 1.2)) { const m = lerp(x0, x1, t); out.splice(k, 1, [x0, z0, m, z1], [m, z0, x1, z1]); } else { const m = lerp(z0, z1, t); out.splice(k, 1, [x0, z0, x1, m], [x0, m, x1, z1]); }
  }
  return out;
}
/** Ninety-eight islets with canals between. Only the tomb is where and as it is; the rest are laid out to match the count, the two halves and the shape of the whole. */
export function islets(): Islet[] {
  const r = rng('nan madol'), list: Islet[] = [{ x: 0, z: 0, w: TOMB.islet[0], d: TOMB.islet[1], top: 1.5, part: 'tomb' }];
  const fill = (cells: Cell[], part: Islet['part']) => { for (const [x0, z0, x1, z1] of cells) { const g = [0, 0, 0, 0].map(() => between(r, 4, 7.5)) as Cell; list.push({ x: (x0 + g[0] + x1 - g[2]) / 2, z: (z0 + g[1] + z1 - g[3]) / 2, w: x1 - x0 - g[0] - g[2], d: z1 - z0 - g[1] - g[3], top: between(r, 1.1, 1.9), part }); } };
  fill(split([[-62, 46, 62, 330], [66, -92, 480, 330]], POWE - 1, r), 'powe'); fill(split([[480, -92, 1130, 330]], ISLETS - POWE, r), 'pah');
  return list;
}
/** Twelve lengths of sea wall on the ocean side: from, to. The gap by the tomb is the way in from the sea. */
export const SEAWALLS: readonly [number, number, number, number][] = [
  [-104, 40, -104, 150], [-104, 170, -100, 300], [-96, -96, -40, -138], [40, -150, 130, -146], [146, -145, 236, -138], [252, -137, 350, -128], [366, -127, 470, -122], [486, -121, 600, -118], [616, -118, 730, -116], [746, -116, 860, -114], [876, -114, 990, -112], [1006, -112, 1110, -108],
];

// ---- the walls ----
export interface Log { x: number; y: number; z: number; /** Along the wall or through it. */ way: 'along' | 'through'; long: number; across: number }
export interface LogWall { length: number; thick: number; /** Height at a distance along it. */ height: (x: number) => number; course?: number; /** Whether the lowest course runs along (stretchers) or through (headers). Walls that meet must differ. */ first?: 'along' | 'through'; /** Openings: from, to. */ gaps?: readonly [number, number][] }
/** Stones laid like the logs of a cabin: a layer along the wall, then a layer across it. x from 0 to length, middle of the wall at z = 0. */
export function logWall({ length, thick, height, course = 0.46, first = 'along', gaps = [] }: LogWall, r: Rng): Log[] {
  const out: Log[] = [], mid = height(length / 2), n = Math.round(mid / course), inGap = (a: number, b: number) => gaps.some(([p, q]) => b > p && a < q);
  for (let k = 0; k < n; k++) {
    const along = (k % 2 === 0) === (first === 'along'), lie = (x: number) => ({ y: ((k + 0.5) / n) * height(x), across: (height(x) / n) * 1.04 });
    if (along) for (const side of [-1, 1]) {
      for (let x = -0.35; x < length; ) { let l = between(r, 3, 6); if (length - x - l < 1.8) l = length + 0.35 - x; for (const [p, q] of gaps) { if (x < p && x + l > p) l = p - x; else if (x >= p && x < q) { x = q; l = between(r, 3, 6); } } if (x >= length) break; if (l > 0.5 && !inGap(x + 0.02, x + l - 0.02)) { const m = x + l / 2, q = lie(m); out.push({ x: m, y: q.y, z: side * (thick / 2 - q.across / 2), way: 'along', long: l - 0.03, across: q.across }); } x += l; }
    } else for (let x = thick + 0.1; x < length - thick - 0.1; ) { const q = lie(x), w = q.across * between(r, 0.92, 1.12); if (!inGap(x, x + w)) out.push({ x: x + w / 2, y: q.y, z: 0, way: 'through', long: thick + between(r, 0.05, 0.4), across: w }); x += w; }
  }
  return out;
}
/** The tomb's walls sweep up towards the corners. */
export const swept = (length: number, low: number, high: number) => (x: number): number => low + (high - low) * clamp(1 - Math.min(x, length - x) / (length * 0.3), 0, 1) ** 1.7;
