/** La Venta: the plan on its own axis, the great green offering, and a stone head on a raft. No three.js here. */
import { WAYS, crew } from './stones';
import { smooth } from './vec';

/** The site lies along a line about 8 degrees west of north. */
export const TILT = 8;
const C = Math.cos((TILT * Math.PI) / 180), S = Math.sin((TILT * Math.PI) / 180);
/** Middle of the great pyramid, metres from the origin of the place, and the level ground round it. */
export const HUB = { x: -16, z: 107 }, LEVEL = -8, WATER = -25.5;
/** u runs across the axis to its east, w down it to the south, from the middle of the pyramid. */
export const out = (u: number, w: number): [number, number] => [HUB.x + u * C + w * S, HUB.z - u * S + w * C];
export const back = (x: number, z: number): [number, number] => { const a = x - HUB.x, b = z - HUB.z; return [a * C - b * S, a * S + b * C]; };

/** Half sizes and height of the pyramid, metres. About 130 m along the axis and 30 m high; the width is ours. */
export const PYRAMID = { a: 57, b: 65, high: 30, steps: 6 };
/** The four heads of La Venta: published height, width, depth in metres, and tonnes. */
export const HEADS = [
  { id: 1, high: 2.41, wide: 2.08, deep: 1.95, tonnes: 24 }, { id: 2, high: 1.63, wide: 1.35, deep: 0.98, tonnes: 11.8 },
  { id: 3, high: 1.98, wide: 1.6, deep: 1, tonnes: 12.8 }, { id: 4, high: 2.26, wide: 1.98, deep: 1.86, tonnes: 19.8 },
] as const;
/** The heaviest a head could be if it filled its whole box, in basalt of 3 tonnes to the cubic metre. */
export const most = (h: { high: number; wide: number; deep: number }): number => h.high * h.wide * h.deep * 3;

// ---- the massive offering under the south-west platform ----
/** Metres, tonnes. The pit is about 15 by 19 m and 7 m deep; 28 layers of rough serpentine, about 1,000 tonnes; a mosaic of about 485 blocks on top. */
export const PIT = { u: -13, w: -110, a: 7.6, b: 9.6, deep: 7, layers: 28, tonnes: 1000, blocks: 485, thick: 0.135, lift: 0.45 };
/** What a digger takes away, from the top. Heights are metres below the ground, of the bottom of each. */
export interface Bed { id: string; name: string; to: number }
export const BEDS: readonly Bed[] = (() => {
  const list: Bed[] = [{ id: 'bricks', name: 'A platform of mud bricks', to: 0 }, { id: 'red', name: 'Red clay', to: 0.75 }, { id: 'yellow', name: 'Yellow sand', to: 1.5 }, { id: 'pink', name: 'Mottled pink clay', to: 2.1 }, { id: 'olive', name: 'Olive clay, and a face', to: 2.4 }, { id: 'mosaic', name: 'The face is lifted', to: 2.62 }];
  for (let i = 1; i <= PIT.layers; i++) list.push({ id: `green-${i}`, name: `Green stone, layer ${i}`, to: 2.62 + i * PIT.thick }); list.push({ id: 'floor', name: 'The floor of the pit', to: PIT.deep }); return list;
})();
/** Tonnes of serpentine out of the ground after `n` beds have gone. */
export const dug = (n: number): number => (Math.min(PIT.layers, Math.max(0, n - 6)) / PIT.layers) * PIT.tonnes;
/** How deep the digger stands after `n` beds. The first bed is the platform above the ground. */
export const depth = (n: number): number => { const k = Math.min(BEDS.length, Math.max(0, n)), i = Math.floor(k), at = (j: number) => (j === 0 ? -PIT.lift : BEDS[j - 1]!.to); return i >= BEDS.length ? at(i) : at(i) + (at(i + 1) - at(i)) * (k - i); };
/** Share of the space in the green layers that is stone, at 2.6 tonnes to the cubic metre. The rest is clay. */
export const packed = (): number => PIT.tonnes / 2.6 / (PIT.a * 2 * PIT.b * 2 * PIT.layers * PIT.thick);
/** Trips by canoe, at a tonne a trip. */
export const trips = (tonnes: number): number => Math.ceil(tonnes);

// ---- the raft ----
/** Logs 0.6 m thick and 14 m long, of light wood at 0.5 of the weight of water. */
export const LOG = { thick: 0.6, long: 14, dense: 0.5 };
export const logTonnes = (Math.PI / 4) * LOG.thick ** 2 * LOG.long * LOG.dense;
/** How much of the raft is under water with this load, 0 to 1; over 1 it sinks. Ten people come along, at 60 kg. */
export const sunk = (logs: number, tonnes: number): number => ((tonnes + 0.6) / (2 * logs * logTonnes) + 0.5);
/** Fewest logs that keep the stone out of the water, with a tenth to spare. */
export const logsFor = (tonnes: number): number => { let n = 1; while (sunk(n, tonnes) > 0.9) n++; return n; };
/** People on the ropes, if the BBC's trial on greased timber, up 1 in 20, scales straight. */
export const haulers = (tonnes: number): number => crew(tonnes, WAYS.find((w) => w.id === 'timber')!);

// ---- the land ----
/** The creek we have let in from the east, so that a raft can land: middle line from the swamp to the landing. */
export const CREEK = { x0: 440, z0: 262, x1: 168, z1: 208, half: 17 };
const alongCreek = (x: number, z: number): number => { const { x0, z0, x1, z1 } = CREEK, dx = x1 - x0, dz = z1 - z0, t = Math.min(1, Math.max(-0.6, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - x0 - dx * t, z - z0 - dz * t); };
/** 1 on the levelled ground of the town, 0 in the wild. */
export const town = (x: number, z: number): number => { const [u, w] = back(x, z), e = Math.hypot(u / 92, (w + 10) / 262); return 1 - smooth(1, 1.38, e); };
/** The land with its trees taken down: `y` is the measured height, on the place's scale. */
export function lie(x: number, z: number, y: number): number {
  const e = y + 27.5; let g = e - 13.5 * smooth(3, 21, e); g = g * (1 - town(x, z)) + (LEVEL + 27.5) * town(x, z);
  // Low ground goes under water, all but some hummocks.
  const wet = 1 - smooth(3.5, 7.5, g), hum = Math.sin(x * 0.021 + 1.3) * Math.sin(z * 0.017) + Math.sin(x * 0.047 + z * 0.031) * 0.6 + Math.sin(z * 0.06 - x * 0.02) * 0.4; g -= wet * (3.4 - 2.6 * Math.max(0, hum));
  const c = alongCreek(x, z), k = smooth(CREEK.half + 90, CREEK.half - 4, c); g = Math.min(g, g * (1 - k) + 0.2 * k); return g - 27.5;
}
