/**
 * Karahan Tepe: where the winter Sun falls when it comes through the hole in the wall of the pillar pit.
 * Pit axes, metres: x to the right as you look out through the hole, y up from the pit's floor, z back from the hole (the hole is at -z, the head at +z).
 */
import { bearing, sunLocal } from './sky';
import { DEG, clamp, smooth } from './vec';

export const LAT = 37.0922;
/** The day the Sun stands farthest south, counted from the March equinox. */
export const MIDWINTER = 365.2422 * 0.75;
/** Half the width of the Sun, degrees. */
export const HALF = 0.2664;
/** Height of the ridge a kilometre off, over which the winter Sun rises, seen from the hole. Worked out from the Copernicus heights. */
export const HILL = 1.15;
export const PIT = {
  /** Compass bearing from the head out through the middle of the hole. Set so that our light keeps the times Newman and Ainsworth gave for 2021. */ out: 126.3,
  /** Published: about 7 by 6 metres, 3.5 deep. Half-widths here. */ across: 3.5, along: 3.0, deep: 3.5,
  /** The hole. Published: about 70 cm wide. Its height, sill and depth are ours. */ hole: { wide: 0.7, sill: 1.54, high: 0.6, from: -2.98, to: -3.42 },
  /** Middle of the head; its size and height over the floor are ours. */ head: { x: 0, y: 1.36, z: 2.02, wide: 0.42, tall: 0.6, thick: 0.5 }, /** Compass bearing the face looks along. */ faces: 93,
};
/** The great ring. Published: 23 m across inside, cut 4.5 m into the rock on one side. */
export const RING = { z: -15.35, r: 11.5, floor: -0.45, /** Top of the far wall over the pit's floor: as low as it is now, or whole. The whole height is a guess. */ low: 1.8, whole: 3.1, /** Underside of a roof, if there was one. */ roof: 3.25, /** A window under the eaves. */ gap: { wide: 3, sill: 1.8, top: 3.2 } };
export type Cover = 'open' | 'wall' | 'roof' | 'gap';

/** World metres of a spot in the pit: x east, z south. The pit's middle is the origin; its floor is 3.5 m down. */
export const toWorld = (x: number, z: number): [number, number] => { const s = Math.sin(PIT.out * DEG), c = Math.cos(PIT.out * DEG); return [x * c - z * s, x * s + z * c]; };
export const toPit = (x: number, z: number): [number, number] => { const s = Math.sin(PIT.out * DEG), c = Math.cos(PIT.out * DEG); return [x * c + z * s, -x * s + z * c]; };
/** Under the dig the plain ground is taken down to this height, so that the cut rock can stand in it. */
export const SUNK = -4.7;

/** How far the air lifts a light, degrees, for its true height (Saemundsson). */
export const lift = (alt: number): number => 1.02 / 60 / Math.tan((alt + 10.3 / (alt + 5.11)) * DEG);
export interface Sun { az: number; alt: number }
export function sunAt(hour: number, day: number, year: number): Sun { const b = bearing(sunLocal({ hour, day, year }, LAT)); return { az: b.az, alt: b.alt + (b.alt > -2 ? lift(b.alt) : 0) }; }
/** Solar hour at which the first edge of the Sun shows over the ridge. */
export function sunrise(day: number, year: number, hill = HILL): number { let a = 2, b = 11.9; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (sunAt(m, day, year).alt + HALF < hill) a = m; else b = m; } return b; }
export const dawnSun = (minutes: number, off: number, year: number): Sun => sunAt(sunrise(MIDWINTER + off, year) + minutes / 60, MIDWINTER + off, year);

const share = (mid: number, lo: number, hi: number) => clamp((Math.min(hi, mid + HALF) - Math.max(lo, mid - HALF)) / (2 * HALF), 0, 1);
/** Share of the Sun's face that a point in the pit can see through the hole, 0 to 1. */
export function seen(x: number, y: number, z: number, sun: Sun, cover: Cover = 'open'): number {
  const h = PIT.hole; let l = -90, r = 90, lo = HILL, hi = 90;
  for (const at of [h.from, h.to]) { const d = z - at; if (d <= 0.02) return 0; l = Math.max(l, Math.atan((-h.wide / 2 - x) / d) / DEG); r = Math.min(r, Math.atan((h.wide / 2 - x) / d) / DEG); lo = Math.max(lo, Math.atan((h.sill - y) / d) / DEG); hi = Math.min(hi, Math.atan((h.sill + h.high - y) / d) / DEG); }
  const far = z - RING.z + RING.r, over = (t: number) => Math.atan((t - y) / far) / DEG, a = sun.az - PIT.out;
  if (cover === 'roof') return 0;
  if (cover === 'gap') { lo = Math.max(lo, over(RING.gap.sill)); hi = Math.min(hi, over(RING.gap.top)); l = Math.max(l, Math.atan((-RING.gap.wide / 2 - x) / far) / DEG); r = Math.min(r, Math.atan((RING.gap.wide / 2 - x) / far) / DEG); }
  else lo = Math.max(lo, over(cover === 'wall' ? RING.whole : RING.low));
  return share(a, l, r) * share(sun.alt, lo, hi);
}
/** Spots on the head that face the hole: how lit it is, 0 to 1, and which side the light is on (-1 its own left, 1 its own right). */
const SPOTS = (() => { const { head: h } = PIT, turn = (PIT.faces - PIT.out) * DEG, out: [number, number, number, number][] = []; for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) { const a = (i / 4.4) * 1.45, y = h.y + (j / 3.4) * (h.tall / 2), w = Math.sqrt(1 - (j / 3.6) ** 2); out.push([h.x + Math.sin(a) * (h.wide / 2) * w, y, h.z - Math.cos(a) * (h.thick / 2) * w, Math.sin(a - turn)]); } return out; })();
export interface Reading { lit: number; side: number }
export function onHead(sun: Sun, cover: Cover = 'open'): Reading { let n = 0, s = 0; for (const [x, y, z, k] of SPOTS) { const v = seen(x, y, z, sun, cover); n += v; s += v * k; } return { lit: n / SPOTS.length, side: n > 0 ? s / n : 0 }; }
/** First and last minute after sunrise when some light is on the head, or null. */
export function visit(off: number, year: number, cover: Cover = 'open', least = 0.02): [number, number] | null { let a = NaN, b = NaN; for (let m = 0; m <= 150; m += 0.5) if (onHead(dawnSun(m, off, year), cover).lit > least) { if (Number.isNaN(a)) a = m; b = m; } return Number.isNaN(a) ? null : [a, b]; }
/** How many days before and after midwinter light still reaches the head at all, or (with `most`) lights at least that much of it. */
export function season(year: number, most = 0.02): number { let d = 0; while (d < 120 && best(d + 1, year) >= most) d++; return d; }
export function best(off: number, year: number): number { let k = 0; for (let m = 0; m <= 90; m += 2) k = Math.max(k, onHead(dawnSun(m, off, year)).lit); return k; }
/** Share of all the ways a hole and a head could be lined up that would catch one of the year's four great turning points: sunrise or sunset, midwinter or midsummer. `wide` is the arc over which one such line works. */
export const byLuck = (wide: number): number => (4 * wide) / 360;
/** The arc, in degrees, over which the whole visit is counted a hit: the hole as seen from the head. */
export const arc = (): number => (2 * Math.atan((PIT.hole.wide / 2) / (PIT.head.z - PIT.hole.from))) / DEG;

/** Weight of the pillar left in the quarry, tonnes: a T-shape cut from a slab this long, wide and thick. */
export const pillarTonnes = (long = 4.5, wide = 1.5, thick = 0.8, dense = 2.4): number => (wide * 0.95 * thick + wide * 0.72 * (long - 0.95) * thick) * dense;
/** Hands on the ropes to drag so many tonnes up or along a slope. Rubbing 0.6 on bare rock, 0.25 on wet timber; each pulls 30 kg. */
export const hands = (tonnes: number, slope = 0, rub = 0.6, pull = 30): number => Math.ceil((tonnes * 1000 * (rub * Math.cos(slope * DEG) + Math.sin(slope * DEG))) / pull);
/** Litres to fill the pit to a depth, taking away the pillars. */
export function litres(depth: number): number { let v = 0; for (let y = 0.05; y < depth; y += 0.1) v += (Math.PI * PIT.across * PIT.along * 0.93 * (0.86 + 0.14 * smooth(0, 1.2, y)) ** 2 - PILLARS.reduce((s, p) => s + (y < p.h ? Math.PI * p.r * p.r : 0), 0)) * 100; return Math.round(v / 100) * 100; }

export interface Post { x: number; z: number; h: number; r: number }
/** Four tall and six short, all one with the floor; heights after Karul as others report them, thickness judged from photographs. Their places are ours. The eleventh was set in. */
export const PILLARS: Post[] = [
  { x: -2.15, z: -1.2, h: 1.68, r: 0.27 }, { x: -0.95, z: -1.3, h: 1.7, r: 0.29 }, { x: 0.98, z: -1.3, h: 1.65, r: 0.28 }, { x: 2.15, z: -1.0, h: 1.6, r: 0.27 },
  { x: -2.45, z: 0.42, h: 1.2, r: 0.25 }, { x: 0.68, z: 0.05, h: 1.0, r: 0.28 }, { x: 1.55, z: 0.3, h: 1.3, r: 0.25 }, { x: 2.6, z: 0.45, h: 1.12, r: 0.24 }, { x: 1.15, z: 1.4, h: 0.95, r: 0.27 }, { x: 2.0, z: 1.5, h: 1.38, r: 0.25 },
];
export const ELEVENTH: Post = { x: -1.75, z: 1.45, h: 1.45, r: 0.12 };
/** Metres outside the cut rock, in pit axes: the pit with its steps, and the ring. */
export const outside = (x: number, z: number): number => Math.min(Math.hypot(x - Math.min(0, Math.max(-2.8, x)), z) - 5.2, Math.hypot(x, z - RING.z) - 14.4);
/** Where the smaller scenes stand, metres from the pit: x east, z south, and the height the house stands at. Both spots are ours; reports say only that the quarry is at the western foot of the hill. */
export const HOUSE = { x: -34, z: -16, y: 5.6, /** The ground is sunk this far under its floor. */ sunk: 1.5 };
export const QUARRY = { x: -168, z: 14 };
/** For the stops: a spot in pit axes, as metres east, metres over the sunken ground, metres south. */
export const at = (x: number, y: number, z: number): [number, number, number] => { const [e, s] = toWorld(x, z); return [e, y - PIT.deep - SUNK, s]; };
