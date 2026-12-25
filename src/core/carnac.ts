/**
 * Carnac: the plan of the rows, the sea that climbed over the Gulf, the Moon behind the great stone, and how easily a line hits something.
 * Place metres: x east, z south, 0 at the west end of the Kermario rows.
 */
import { between, rng } from './rng';
import { seaLevel } from './sea';
import { MOON_TILT, moonExtremes, riseBearing, tilt } from './sky';
import { DEG, clamp, smooth, turn, turnDiff } from './vec';

export const LAT = 47.5964;
/** Today's sea on the place's own scale: the west end of Kermario stands this far above it. */
export const SEA = -21.3;
/** Kermario, after the published count and length. The bearing is read off the satellite picture. */
export const KERMARIO = { stones: 1029, rows: 10, long: 1120, wide: 100, bearing: 57.2 } as const;
/** From along (metres from the west end) and across (metres to the right) to x and z. */
export const field = (along: number, across: number, bearing: number = KERMARIO.bearing): [x: number, z: number] => { const a = bearing * DEG; return [Math.sin(a) * along + Math.cos(a) * across, -Math.cos(a) * along + Math.sin(a) * across]; };
export interface Menhir { /** Metres along and across the field. */ along: number; across: number; row: number; high: number; wide: number; deep: number; /** Degrees. */ turn: number; lean: number; way: number; kind: number }
/** Tall at the west end, knee-high in the middle, and a little taller again at the far end. */
export const tallAt = (share: number): number => 0.72 + 2.5 * Math.exp(-share * 7.5) + 0.55 * smooth(0.8, 1, share);
export const KINDS = 9;
/** Our own planting: the count, the length, the number of rows and the run of heights are published; where each stone stands is not. */
export function rows(): Menhir[] {
  const r = rng('kermario'), out: Menhir[] = [], per = KERMARIO.stones / KERMARIO.rows;
  for (let row = 0; row < KERMARIO.rows; row++) {
    const n = Math.floor(per * (row + 1)) - Math.floor(per * row), wander = between(r, 0, 6), gap = between(r, 0.3, 0.8);
    for (let i = 0; i < n; i++) {
      // Closer together at the west end, with a few holes where stones were carted off.
      let s = ((i + 0.5) / n) ** 1.28; if (s > gap) s = gap + (s - gap) * (1 - 0.03 / (1 - gap)) + 0.03;
      const along = s * KERMARIO.long + between(r, -1, 1), fan = 1 - 0.42 * s, across = ((row + 0.5) / KERMARIO.rows - 0.5) * KERMARIO.wide * fan + Math.sin(along * 0.011 + wander) * 1.4 + between(r, -0.55, 0.55);
      const high = Math.max(0.5, tallAt(s) * between(r, 0.72, 1.26)), wide = high * between(r, 0.42, 0.78) + 0.25;
      out.push({ along, across, row, high, wide, deep: wide * between(r, 0.5, 0.85), turn: KERMARIO.bearing + between(r, -28, 28), lean: between(r, 0, 1) ** 2 * 11, way: r() * 360, kind: Math.floor(r() * KINDS) });
    }
  }
  return out;
}

/** Regional sea level against today's, metres: turning points for southern Brittany. Good to a metre or two. */
const COAST: [year: number, metres: number][] = [[-6000, -11.5], [-5000, -7.5], [-4500, -6], [-3500, -4.8], [-2000, -3], [0, -1.2], [2000, 0]];
export function seaAt(year: number): number {
  if (year <= -6200) return Math.min(-11.5, seaLevel(year)); if (year >= 2000) return 0; if (year < -6000) { const t = (year + 6200) / 200; return seaLevel(-6200) * (1 - t) - 11.5 * t; }
  let i = 1; while (COAST[i]![0] < year) i++; const [a, p] = COAST[i - 1]!, [b, q] = COAST[i]!; return p + ((q - p) * (year - a)) / (b - a);
}
export interface Event { id: string; year: number; text: string }
export const EVENTS: Event[] = [
  { id: 'menhir', year: -4699, text: 'The great stone stands at Locmariaquer.' },
  { id: 'rows', year: -4599, text: 'Rows of stones go up round Carnac.' },
  { id: 'lannic', year: -4299, text: 'Two rings stand at Er Lannic, on dry ground.' },
  { id: 'gavrinis', year: -4099, text: 'The mound of Gavrinis is built on a hill, and roofed with a piece of a broken giant.' },
  { id: 'shut', year: -2999, text: 'The mound of Gavrinis has been closed.' },
];

export interface Mark { name: string; az: number; body: 'sun' | 'moon' }
/** Where the Sun and Moon rise and set at the ends of their swings, on a level horizon. */
export function marks(year: number): Mark[] {
  const e = tilt(year), m = moonExtremes(year), out: Mark[] = [], add = (dec: number, name: string, body: Mark['body']) => { const az = riseBearing(dec, LAT); if (az !== null) out.push({ name: `${name} rising`, az, body }, { name: `${name} setting`, az: 360 - az, body }); };
  add(e, 'the midsummer Sun', 'sun'); add(0, 'the Sun at the equinox', 'sun'); add(-e, 'the midwinter Sun', 'sun');
  for (const [d, n] of [[m.major, 'widest'], [m.minor, 'narrowest']] as const) { add(d, `the Moon at its ${n}, north`, 'moon'); add(-d, `the Moon at its ${n}, south`, 'moon'); }
  return out;
}
/** What a line hits, looking along it both ways, to within `near` degrees. */
export const hits = (bearing: number, near: number, all: readonly Mark[]): Mark[] => all.filter((m) => Math.min(Math.abs(turnDiff(m.az, bearing)), Math.abs(turnDiff(m.az, bearing + 180))) <= near);
/** Share of all the directions in the world that hit at least one. */
export function luck(near: number, all: readonly Mark[]): number { let n = 0; for (let i = 0; i < 1800; i++) if (hits(i / 10, near, all).length) n++; return n / 1800; }

/** The great stone, and the shore five kilometres south-east of it, by the cairn of Petit Mont. */
export const STONE = { x: 8854, z: 2781, high: 20.6 } as const;
/** How far north of the equator the Moon stands, days after its farthest north, in a month when it swings widest. */
export const moonDec = (days: number, year: number): number => Math.asin(Math.sin((tilt(year) + MOON_TILT) * DEG) * Math.cos((days / 27.3216) * 2 * Math.PI)) / DEG;
/** Where it sets over a level horizon. The Moon is near: it looks 0.95 degrees low, and the air lifts it by 0.57. */
export const moonSets = (dec: number): number => 360 - riseBearing(dec, LAT, 0, 0.57 - 0.95)!;
export const SHORE = 5200;
/** Where to stand so that the Moon sets behind the great stone. */
export function backsight(az: number, far = SHORE): [x: number, z: number] { const a = (az - 180) * DEG; return [STONE.x + Math.sin(a) * far, STONE.z - Math.cos(a) * far]; }
/** How many metres to the side of the turning-night spot you must stand on another night. Along the shore, to the north-east. */
export const stake = (days: number, year: number): number => Math.tan(turnDiff(moonSets(moonDec(0, year)), moonSets(moonDec(days, year))) * DEG) * -SHORE;

/** Er Lannic: heights above today's sea. An island now; the south side runs down under the water. */
export const LANNIC = { x: 11085, z: 2965, north: { x: 0, z: -4, r: 27 }, south: { x: 6, z: 52, r: 27 } } as const;
export function lannicAt(x: number, z: number): number {
  const u = x - LANNIC.x, v = z - LANNIC.z, top = 4.6 - (u / 72) ** 2 * 5.2 - (v < 0 ? (v / 34) ** 2 * 5 : 0);
  return top - 7.6 * smooth(8, 62, v) - 0.045 * Math.max(0, v - 62) - 0.03 * Math.max(0, Math.abs(u) - 72);
}
/** The island of Gavrinis, metres above today's sea: a long low hill, highest at its south end where the mound stands. */
export function gavrinisAt(x: number, z: number): number {
  const t = clamp((z - 2330) / 260, 0, 1), d = Math.hypot(x - 10895 - 80 * t, z - 2330 - 260 * t), top = 7 + 4.2 * t; return top - 11 * smooth(38, 150, d) - 0.055 * Math.max(0, d - 120);
}
export const GAVRINIS = { x: 10975, z: 2590, r: 25, high: 6.4, /** Bearing out of the door: midwinter sunrise. */ out: 128 } as const;
/** Two horseshoes of stones, open to the east; about sixty in all. */
export function lannicRings(): { x: number; z: number; high: number; wide: number; turn: number; south: boolean }[] {
  const r = rng('er lannic'), out: ReturnType<typeof lannicRings> = [];
  for (const [ring, n, south] of [[LANNIC.north, 31, false], [LANNIC.south, 29, true]] as const) for (let i = 0; i < n; i++) { const a = 118 + (i / (n - 1)) * 304 + between(r, -2, 2), high = i === 6 && !south ? 4.4 : between(r, 1.3, 3), d = ring.r + between(r, -0.9, 0.9); out.push({ x: LANNIC.x + ring.x + Math.sin(a * DEG) * d, z: LANNIC.z + ring.z - Math.cos(a * DEG) * d, high, wide: between(r, 0.7, 1.4), turn: turn(a), south }); }
  return out;
}

/** The tomb, in its own metres: x to the right as you walk in, y up from the floor, s inwards from the door. */
export const TOMB = { long: 14, wide: 0.84, high: 1.62, room: 2.55, roomHigh: 1.9 } as const;
export const ceilAt = (s: number): number => 1.52 + 0.1 * smooth(3, 13, s);
/** Negative where there is air. */
export function tombAir(x: number, y: number, z: number): number {
  const s = -z, t = TOMB, side = t.wide / 2 - 0.05, passage = Math.max(Math.abs(x) - side, y - ceilAt(s), s - t.long - 0.4, 0.5 - s), half = t.room / 2 - 0.07, room = Math.max(Math.abs(x) - half, y - t.roomHigh, t.long + 0.06 - s, s - t.long - t.room + 0.09);
  return Math.max(Math.min(passage, room), -y);
}
/** The tremor: how far a stone rocks, degrees, `t` seconds after a jolt at a spot `d` metres away. */
export function rock(d: number, t: number, high: number): number { const u = t - d / 130; if (u < 0) return 0; return (3.2 + 2.2 * clamp(high / 3, 0, 1)) * Math.exp(-u * 1.7) * Math.sin(u * (13 - 2.2 * Math.min(high, 3))); }
