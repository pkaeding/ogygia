/**
 * The Barabar caves: the shape of the rooms, how long a sound lasts in them, and when a wall turns into a mirror.
 * Sizes are from Markham Kittoe's drawing of 1847, in feet. x is along the hall towards the doorway end, y up from the floor, z out towards the hillside. Metres, seconds, hertz.
 */
import { clamp } from './vec';
export type P3 = [number, number, number];
export const FOOT = 0.3048;
const ft = (f: number, inch = 0): number => (f + inch / 12) * FOOT;
/** A hall with a barrel roof, a straight way out to the hillside, and at the far end a round hut of stone, its curved wall standing out into the hall. */
export interface Cave {
  hall: { west: number; east: number; half: number; spring: number; high: number };
  /** The round wall of the hut as seen from the hall: middle and radius. */ hut: { x: number; r: number };
  /** The way into the hut, along x. */ inner: { from: number; to: number; foot: number; top: number; high: number };
  dome: { x: number; y: number; rx: number; ry: number; rz: number };
  door: { x: number; from: number; to: number; foot: number; top: number; high: number };
}
const make = (long: number, corner: number, wide: number, spring: number, high: number, dome: { rx: number; ry: number; rz: number; y: number }, gap: number): Cave => {
  const east = long / 2, half = wide / 2, sag = corner - long, r = (half * half + sag * sag) / (2 * sag), west = -east, d = west - gap - dome.rx;
  return { hall: { west: west - sag, east, half, spring, high }, hut: { x: west - r, r }, inner: { from: d + dome.rx * 0.5, to: west + 0.02, foot: 0.43, top: 0.36, high: 1.78 }, dome: { x: d, ...dome }, door: { x: east - 1.45, from: half - 0.25, to: half + 1.85, foot: 0.42, top: 0.34, high: 1.98 } };
};
/** Radius and height of the middle of the round room, as a laser scan is reported to give them. */
export const SCAN_DOME = { r: 3.0513, y: 1.0113 } as const;
/** Kittoe: 32 ft 9 in down the middle, 37 ft 8½ in along the wall, 19 ft 5½ in wide. The two heights, 6 ft 9 in and 12 ft 3 in, are the ones usually quoted. */
export const SUDAMA: Cave = make(ft(32, 9), ft(37, 8.5), ft(19, 5.5), ft(6, 9), ft(12, 3), { rx: SCAN_DOME.r, ry: SCAN_DOME.r, rz: SCAN_DOME.r, y: SCAN_DOME.y }, 0.95);
/** Kittoe: 33 ft 8 in, 36 ft 6 in, 19 ft 8 in, and an oval of 17 by 14 ft. We gave it the heights of its neighbour. */
export const LOMAS: Cave = make(ft(33, 8), ft(36, 6), ft(19, 8), ft(6, 9), ft(12, 3), { rx: ft(14) / 2, ry: 2.5, rz: ft(17) / 2, y: 0.95 }, 1.0);
/** Radius and height of the middle of the barrel roof. */
export const vault = (h: Cave['hall']): { r: number; y: number } => { const rise = h.high - h.spring, r = (h.half ** 2 + rise ** 2) / (2 * rise); return { r, y: h.high - r }; };

// ---- walking ----
/** Negative where there is air. `end` is how far the hall has been cut, `opened` whether the hut has been. */
export function air(c: Cave, { end = c.hall.west, hut = true, wide = 0 }: { end?: number; hut?: boolean; /** The side of the doorway taken away, metres. */ wide?: number } = {}): (x: number, y: number, z: number) => number {
  const h = c.hall, v = vault(h), i = c.inner, d = c.door, s = c.dome, least = Math.min(s.rx, s.ry, s.rz);
  const slot = (u: number, y: number, along: number, p: { from: number; to: number; foot: number; top: number; high: number }, out: number) => Math.max(Math.abs(u) - (p.foot + ((p.top - p.foot) * clamp(y, 0, p.high)) / p.high), y - p.high, -y, p.from - along, along - out);
  return (x, y, z) => {
    const roof = y > h.spring ? Math.hypot(z, y - v.y) - v.r : -9, hall = Math.max(Math.abs(z) - h.half, x - h.east, end - x, -y, y - h.high, roof, end <= h.west + 0.01 ? c.hut.r - Math.hypot(x - c.hut.x, z) : -9);
    let a = Math.min(hall, wide ? Math.max(slot(x - d.x, y, z, d, d.to) > 0 ? Math.max(x - d.x - d.top, d.x - wide - x) : -0.3, y - d.high, -y, d.from - z, z - d.to) : slot(x - d.x, y, z, d, d.to));
    if (hut) a = Math.min(a, slot(z, y, x, { ...i }, i.to + 0.2), Math.max((Math.hypot((x - s.x) / s.rx, (y - s.y) / s.ry, z / s.rz) - 1) * least, -y));
    return a;
  };
}

// ---- sound ----
/** Volume and bare rock of a cave, cubic and square metres. */
export function sizeOf(c: Cave): { volume: number; skin: number } {
  const h = c.hall, v = vault(h), half = Math.asin(h.half / v.r), area = 2 * h.half * h.spring + v.r ** 2 * (half - Math.sin(half) * Math.cos(half)), round = 2 * h.half + 2 * h.spring + 2 * v.r * half;
  // The hut's bulge takes a slice off the hall.
  const turn = Math.asin(h.half / c.hut.r), slice = c.hut.r ** 2 * (turn - Math.sin(turn) * Math.cos(turn)), len = h.east - h.west, hallV = area * len - slice * (area / (2 * h.half)), hallS = round * len + 2 * area;
  // The dome: a ball cut off by the floor.
  const s = c.dome, r = Math.cbrt(s.rx * s.ry * s.rz), y = (s.y / s.ry) * r, domeV = Math.PI * ((2 / 3) * r ** 3 + r * r * y - y ** 3 / 3), domeS = 2 * Math.PI * r * (r + y) + Math.PI * (r * r - y * y);
  return { volume: hallV + domeV, skin: hallS + domeS };
}
/** Share of a sound that polished stone swallows at each touch, by pitch: the usual table for marble. */
export const SWALLOW: readonly (readonly [hz: number, share: number])[] = [[125, 0.01], [250, 0.01], [500, 0.01], [1000, 0.01], [2000, 0.02], [4000, 0.02]];
/** Air takes its own share, more from high notes: per metre, for warm, damp air. Rounded. */
const AIR_TAKES: readonly (readonly [number, number])[] = [[125, 0.0001], [250, 0.0003], [500, 0.0006], [1000, 0.001], [2000, 0.0019], [4000, 0.0058]];
const read = (t: readonly (readonly [number, number])[], hz: number): number => { const x = Math.log2(clamp(hz, 125, 4000) / 125), i = Math.min(4, Math.floor(x)), k = x - i; return t[i]![1] * (1 - k) + t[i + 1]![1] * k; };
/** One standing listener swallows about as much as this many square metres of open window. */
export const LISTENER = 0.45;
/** Seconds for a sound to sink by 60 decibels, by Sabine's rule. An open doorway swallows all that reaches it. */
export function ring(c: Cave, hz: number, { door = true, people = 1 }: { door?: boolean; people?: number } = {}): number {
  const { volume, skin } = sizeOf(c), d = c.door, hole = door ? (d.foot + d.top) * d.high : 0;
  return (0.1611 * volume) / (skin * read(SWALLOW, hz) + hole + people * LISTENER + 4 * read(AIR_TAKES, hz) * volume);
}

// ---- shine ----
/** Share of light thrown back as from a mirror by a surface with this much roughness (rms, thousandths of a millimetre), at a slant from the upright. Light in the same unit: 0.55 is green. */
export const mirror = (rough: number, slant = 0, light = 0.55): number => Math.exp(-(((4 * Math.PI * rough * Math.cos(slant)) / light) ** 2));
/** Lord Rayleigh's rule of thumb: a surface looks smooth while its bumps are smaller than this. */
export const smoothBelow = (slant: number, light = 0.55): number => light / (8 * Math.cos(slant));
/** Our ladder from a pick to a mirror: roughness in thousandths of a millimetre. */
export const LADDER: readonly { rough: number; name: string }[] = [{ rough: 1000, name: 'Fresh from the pick' }, { rough: 60, name: 'Rubbed with stone and coarse sand' }, { rough: 6, name: 'Fine sand' }, { rough: 1, name: 'Stone flour' }, { rough: 0.2, name: 'Finer than flour' }, { rough: 0.05, name: 'A mirror' }];
/** Slider 0..100 to roughness. */
export const roughAt = (v: number): number => 10 ** (3 - (clamp(v, 0, 100) / 100) * 4.6);

// ---- error ----
/** The spread of errors (standard deviation) if this share of them lies within so much either way, for ordinary bell-shaped errors. */
export function spread(share: number, within: number): number {
  let lo = 0, hi = 6; const inside = (z: number) => { let s = 0; const n = 200; for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n) * z; s += Math.exp((-x * x) / 2); } return ((2 * s * z) / n) / Math.sqrt(2 * Math.PI); };
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (inside(m) < share) lo = m; else hi = m; } return within / lo;
}
/** The seven, by Kittoe's sizes, in the order they stand in our row. Heights partly ours. */
export interface Shell { id: string; name: string; long: number; wide: number; spring: number; high: number; kind: 'hut' | 'box' | 'round' | 'begun'; note: string }
export const SEVEN: readonly Shell[] = [
  { id: 'sudama', name: 'Sudama', long: ft(32, 9), wide: ft(19, 5.5), spring: ft(6, 9), high: ft(12, 3), kind: 'hut', note: 'The round room fits a ball 3.05 metres in radius, whose middle hangs 1.01 metres above the floor. In the hall, corners slant, and walls are said to be more than one degree off the square.' },
  { id: 'lomas', name: 'Lomas Rishi', long: ft(33, 8), wide: ft(19, 8), spring: ft(6, 9), high: ft(12, 3), kind: 'hut', note: 'Never finished. Its side walls are reported to lean at 87 degrees and not 90, and its roof to be up to 9 centimetres out.' },
  { id: 'karan', name: 'Karan Chaupar', long: ft(33, 6), wide: ft(14), spring: 1.86, high: 3.27, kind: 'box', note: 'One plain room with a low platform at one end. We found no figure for its errors.' },
  { id: 'visvakarma', name: 'Visvakarma', long: ft(14), wide: ft(8, 4), spring: 1.9, high: 2.3, kind: 'begun', note: 'A porch and a rough beginning of a round room. Ashoka gave it away unfinished.' },
  { id: 'gopika', name: 'Gopika', long: ft(46, 5), wide: ft(19, 2), spring: 1.98, high: 3.2, kind: 'round', note: 'The longest. A scan of 350 million points is reported to find 62 in every 100 within 2.5 millimetres of the ideal shape.' },
  { id: 'vadathika', name: 'Vadathika', long: ft(16, 9.5), wide: ft(11, 3), spring: 1.6, high: 2.7, kind: 'box', note: 'The curve of its roof is reported to change along the room, from a radius of 2.02 metres to 2.25.' },
  { id: 'vapiyaka', name: 'Vapiyaka', long: ft(16, 4), wide: ft(11, 3), spring: 1.6, high: 2.7, kind: 'box', note: 'The curve of its roof is reported to be the same at both ends, to about two centimetres.' },
];
export const GOPIKA = { share: 0.62, within: 2.5, points: 350e6 } as const;

// ---- the rock ----
/** The whale-back, said to be about 200 metres long. Its height is judged from people in photographs. Where its middle lies on the ground, and its turn (degrees clockwise), are read from the satellite picture. */
export const ROCK = { x: -30, z: -14, y: 2, turn: 12.6, long: 190, high: 9.6, deep: 17 } as const;
/** The two doorways in its south face, x along the rock. Their distance apart is judged from photographs. */
export const DOORS: readonly { id: 'sudama' | 'lomas'; x: number; half: number; high: number; way: { foot: number; top: number; high: number } }[] = [{ id: 'sudama', x: 0, half: 0.95, high: 2.45, way: SUDAMA.door }, { id: 'lomas', x: 27, half: 1.75, high: 3.6, way: { foot: 0.42, top: 0.34, high: 1.9 } }];

// ---- where people stand, in a cave's own metres ----
export const DEEP = 60;
export const VIEWS: Record<string, { cave: 'sudama' | 'lomas'; eye: P3; look: P3; tall?: { eye: P3; look: P3 } }> = {
  cool: { cave: 'sudama', eye: [3.7, 1.5, -1.75], look: [-3.4, 1.3, -2.55] },
  polish: { cave: 'sudama', eye: [0.75, 1.55, -1.98], look: [0.5, 1.47, -2.97], tall: { eye: [0.75, 1.55, -1.85], look: [0.66, 1.45, -2.97] } },
  match: { cave: 'sudama', eye: [-2.2, 1.5, -1.75], look: [-2.42, 1.44, -2.97], tall: { eye: [-2.2, 1.5, -1.6], look: [-2.42, 1.44, -2.97] } },
  echo: { cave: 'sudama', eye: [4.55, 1.55, 0.85], look: [-4.9, 1.2, -0.75] },
  thread: { cave: 'sudama', eye: [-6.6, 1.75, 1.0], look: [-9.2, 0.25, 0] },
  names: { cave: 'sudama', eye: [2.25, 1.5, 3.95], look: [3.9, 1.42, 3.92], tall: { eye: [0.7, 1.5, 3.93], look: [3.9, 1.42, 3.92] } },
  unfinished: { cave: 'lomas', eye: [4.5, 1.5, -0.9], look: [-5, 1.75, 0.3], tall: { eye: [4.6, 1.5, -0.9], look: [-5, 1.6, 2.2] } },
};
/** How much of the doorway is taken away to stand back from the inscription, metres. */
export const WIDE = 4.2;
export const inWorld = (id: string, k: 'eye' | 'look'): P3 => { const p = VIEWS[id]![k]; return [p[0], p[1] - DEEP, p[2]]; };
