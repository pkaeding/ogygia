/** The Osireion and the temple of Seti I: where things stand, how much a pillar weighs, the rooms you can walk in, and the flower of nineteen circles. */
export type P3 = [number, number, number];
/**
 * The site's own frame. u runs along the temple's axis, from the desert towards the Nile; v runs to its right, about south-east.
 * y = 0 is the top of the island in the Osireion. The bearing and the spot are read off the satellite picture, to a few degrees and metres.
 */
export const FRAME = { x: -11, z: 3, y: -8, bearing: 40 } as const;
const A = ((90 - FRAME.bearing) * Math.PI) / 180, C = Math.cos(A), S = Math.sin(A);
/** Turn for a three.js group that holds this frame. */ export const TURN = A;
export const toWorld = ([u, y, v]: P3): P3 => [FRAME.x + u * C + v * S, FRAME.y + y, FRAME.z - u * S + v * C];
export const fromWorld = ([x, y, z]: P3): P3 => { const a = x - FRAME.x, b = z - FRAME.z; return [a * C - b * S, y - FRAME.y, a * S + b * C]; };

/** The hall. Length, width, the channel of about 2 m, ten pillars and seventeen cells are published; the split of the rest is ours. */
export const HALL = { long: 30.5, wide: 20, ledge: 1, channel: 2, wall: 6.6, deep: 11, cleared: 4.3, pumped: 3.7, probed: 10.4 } as const;
export const ISLAND = { long: HALL.long - 2 * (HALL.ledge + HALL.channel), wide: HALL.wide - 2 * (HALL.ledge + HALL.channel) } as const;
export const PILLAR = { side: 2.4, high: 3.7, at: [-9.3, -4.65, 0, 4.65, 9.3], row: 4.3 } as const;
export const BEAM = { high: 1.5, deep: 2.2 } as const;
/** Tonnes in a block of granite. */ export const tonnes = (a: number, b: number, c: number, density = 2.65): number => a * b * c * density;
export const pillarTonnes = tonnes(PILLAR.side, PILLAR.side, PILLAR.high);
/** Doors of the cells: six on each long side, two beside the way in, three at the far end. The middle one of the three hid the way to a last room. */
export const CELLS: readonly { u: number; v: number; side: 'long' | 'in' | 'far' }[] = [
  ...[-1, 1].flatMap((s) => [-12.4, -7.45, -2.5, 2.5, 7.45, 12.4].map((u) => ({ u, v: s * 10, side: 'long' as const }))),
  ...[-7.4, 7.4].map((v) => ({ u: -15.25, v, side: 'in' as const })), ...[-7.4, 0, 7.4].map((v) => ({ u: 15.25, v, side: 'far' as const })),
];
/** Steps from the island down into the channel: thirteen at each end, as published. */ export const STEPS = 13;
/** Heights over the island: the temple floor and the desert behind, from published differences of about 8 and 12.5 m. */ export const TEMPLE_Y = 8, DESERT_Y = 12.5;
/** What a stick held upright on the island would show. */
export const depthWords = (y: number): string => (y > 0.02 ? `${Math.round(y * 100)} cm over the island` : y > -0.05 ? 'Level with the island' : `${(-y).toFixed(1)} m below the island`);

// ---- rooms with solid walls, in the site's frame ----
type Box = readonly [number, number, number, number, number, number];
const inBox = (b: Box, x: number, y: number, z: number): number => Math.max(b[0] - x, x - b[1], b[2] - y, y - b[3], b[4] - z, z - b[5]);
export const COLUMN = 0.98;
export const HYPO = { u0: 56, u1: 71, half: 26, high: 7.4, pitch: 7.2, rows: [61.2, 64.8, 68.4], chapel: { wide: 5.2, deep: 9.5, high: 5.2, door: 2.5, doorHigh: 4.2, wall: 1.2 } } as const;
export const columns: readonly [number, number][] = HYPO.rows.flatMap((u) => [-3, -2, -1, 0, 1, 2].flatMap((j) => [-1.45, 1.45].map((d) => [u, j * HYPO.pitch + HYPO.pitch / 2 + d] as [number, number])));
const F = TEMPLE_Y, doors = [-3, -2, -1, 0, 1, 2, 3].map((k) => k * HYPO.pitch), ch = HYPO.chapel;
const hypoBoxes: Box[] = [[HYPO.u0, HYPO.u1, F, F + HYPO.high, -HYPO.half, HYPO.half], ...doors.flatMap((v): Box[] => [[HYPO.u0 - ch.wall - 0.4, HYPO.u0 + 0.4, F, F + ch.doorHigh, v - ch.door / 2, v + ch.door / 2], [HYPO.u0 - ch.wall - ch.deep, HYPO.u0 - ch.wall, F, F + ch.high, v - ch.wide / 2, v + ch.wide / 2]])];
/** Negative where there is air. */
export function hallAir(u: number, y: number, v: number): number { let d = Infinity; for (const b of hypoBoxes) d = Math.min(d, inBox(b, u, y, v)); if (u > 59) for (const [a, b] of columns) if (Math.abs(b - v) < 4) d = Math.max(d, COLUMN + 0.06 - Math.hypot(u - a, v - b)); return d; }
export const LIST = { u0: 32, u1: 56, v0: 32, v1: 34.9, high: 4.6, /** Middle of the carved list, its foot and size. */ mid: 44, foot: 1.0, cell: 0.2, row: 0.78, n: 38 } as const;
export const listAir = (u: number, y: number, v: number): number => inBox([LIST.u0, LIST.u1, F, F + LIST.high, LIST.v0, LIST.v1], u, y, v);
export const PORCH = { u0: 75, u1: 84, half: 8, high: 7.4, beam: { u: 78.4, foot: 4.1, high: 1.3, wide: 3.7 }, posts: [[78, -3.1], [78, 3.1]] as [number, number][] } as const;
export function porchAir(u: number, y: number, v: number): number { let d = inBox([PORCH.u0, PORCH.u1, F, F + PORCH.high, -PORCH.half, PORCH.half], u, y, v); for (const [a, b] of PORCH.posts) d = Math.max(d, 1.1 - Math.hypot(u - a, v - b)); return Math.max(d, -inBox([77.4, 78.7, F + 4, F + PORCH.high, -PORCH.half, PORCH.half], u, y, v)); }

/** The covered hall as it was meant to be, on the island: pillars, steps and channel. The eye may stand over the water. */
export function islandAir(u: number, y: number, v: number): number {
  const hl = HALL.long / 2, hw = HALL.wide / 2, il = ISLAND.long / 2, iw = ISLAND.wide / 2; let d = Math.min(inBox([-hl, hl, 0, 5.2, -hw, hw], u, y, v), Math.max(inBox([-hl + 1, hl - 1, -HALL.cleared, 5.2, -hw + 1, hw - 1], u, y, v), -inBox([-il, il, -99, 0, -iw, iw], u, y, v)));
  const row = Math.abs(Math.abs(v) - PILLAR.row); d = Math.max(d, -Math.max(PILLAR.high - y, row - BEAM.deep / 2)); for (const p of PILLAR.at) d = Math.max(d, PILLAR.side / 2 - Math.max(Math.abs(u - p), row)); return Math.max(d, -Math.max(hl - 1.3 - Math.abs(u), row - 1.2));
}

/** Where to stand, in the site's frame. `tall` is for narrow screens. */
export interface View { eye: P3; look: P3; tall?: [P3, P3] }
export const VIEWS: Record<string, View> = {
  colour: { eye: [70.2, F + 1.65, 0.5], look: [57, F + 2.7, -0.9], tall: [[70.3, F + 1.65, 0.5], [57, F + 3, -0.6]] },
  dark: { eye: [59.0, F + 1.6, 11.2], look: [56.6, F + 1.75, 2.5], tall: [[58.5, F + 1.6, 9.6], [56.6, F + 1.9, 2]] },
  lintel: { eye: [81.65, F + 4.35, 0.12], look: [78.7, F + 4.68, 0.04], tall: [[83.2, F + 4.1, 0.2], [78.7, F + 4.7, 0.1]] },
  kings: { eye: [40.0, F + 1.75, 34.2], look: [41.9, F + 2.1, 32], tall: [[41.2, F + 1.75, 34.4], [41.7, F + 2.15, 32]] },
  glare: { eye: [-33, 19.5, 17], look: [2, 2.5, -1.5], tall: [[-41, 23.5, 22], [2, 2.5, -1]] },
  water: { eye: [-13.4, 1.75, -1.4], look: [4, 1.4, 0.9], tall: [[-13.8, 1.9, -1.2], [3, 1.6, 0.6]] },
  /** Where the steps go down, once the water is out of the way. */ steps: { eye: [-13.7, 2.5, 3.0], look: [-12.5, -2.6, -1.4], tall: [[-13.6, 2.7, 3.0], [-12.6, -2.4, -1.4]] },
  mound: { eye: [-13.2, 1.7, 1.0], look: [0, 0.85, -0.7] },
  name: { eye: [-1.25, 6.75, 6.7], look: [0.05, 5.25, 4.2], tall: [[-1.5, 7.2, 7.3], [0, 5.2, 4.2]] },
  flower: { eye: [-6.6, 1.7, 0.4], look: [-4.75, 1.75, 3.1], tall: [[-6.5, 1.7, -0.3], [-4.75, 1.75, 3.1]] },
  levels: { eye: [-22, 27, 62], look: [16, -1, 2], tall: [[-46, 54, 112], [16, 1, 6]] },
};
export const inWorld = (id: string, k: 'eye' | 'look'): P3 => toWorld(VIEWS[id]![k]);

/** The Abydos boats: fourteen, about 23 m long on average, in the desert by the great enclosure. The enclosure can be made out on the satellite picture; the boats lie north-east of it. Metres from the middle of the place. */
export const BOATS = { x: -1022, z: -627, n: 14, long: 23, wide: 2.5, gap: 4.4, turn: -137 } as const;

/** Who is missing from the list of 76, and between which numbers they belong. */
export const MISSING = [
  { id: 'hatshepsut', after: 69, names: ['Hatshepsut'] },
  { id: 'amarna', after: 73, names: ['Akhenaten', 'Smenkhkare', 'Tutankhamun', 'Ay'] },
] as const;
export const LISTED: Record<number, string> = { 1: 'Menes', 66: 'Ahmose', 67: 'Amenhotep I', 68: 'Thutmose I', 69: 'Thutmose II', 70: 'Thutmose III', 71: 'Amenhotep II', 72: 'Thutmose IV', 73: 'Amenhotep III', 74: 'Horemheb', 75: 'Ramesses I', 76: 'Seti I' };
/** Row (0 or 1) and column of a king; the list runs from the king's hand outwards. */
export const cellOf = (n: number): [row: number, col: number] => [Math.floor((n - 1) / LIST.n), (n - 1) % LIST.n];

/** Centres of the circles in the pattern now called the Flower of Life, in units of the radius, in the order a compass finds them. */
export function flower(n = 19): [number, number][] {
  const out: [number, number][] = [[0, 0]], ring = (k: number) => Array.from({ length: 6 * k }, (_, i) => { const s = Math.floor(i / k), f = (i % k) / k, a = (s * Math.PI) / 3 + Math.PI / 2, b = a + Math.PI / 3; return [k * (Math.cos(a) * (1 - f) + Math.cos(b) * f), k * (Math.sin(a) * (1 - f) + Math.sin(b) * f)] as [number, number]; });
  for (let k = 1; out.length < n; k++) out.push(...ring(k)); return out.slice(0, n);
}
