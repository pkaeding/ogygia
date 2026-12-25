/** The Greater Vaults at Saqqara: sizes, the dark hollow itself, the sums about flatness, and moving a box. Metres; the gallery runs along x and its floor is y = 0; z is south. */
import { box } from './nets';
import { crew, WAYS, type WayId } from './stones';
export type P3 = [number, number, number];
/** One of the coffers, as Mariette's figures are quoted: outside, hollow, and lid. Tonnes from Linant de Bellefonds' sum. */
export const BOX = { long: 3.85, wide: 2.32, high: 2.32, lid: 0.92, inner: { long: 3.17, wide: 1.46, deep: 1.73 }, tonnes: 37.6, lidTonnes: 24.4 } as const;
export const volume = { body: BOX.long * BOX.wide * BOX.high - BOX.inner.long * BOX.inner.wide * BOX.inner.deep, hollow: BOX.inner.long * BOX.inner.wide * BOX.inner.deep, lid: BOX.long * BOX.wide * BOX.lid } as const;
/** Square metres a scanner would have to see: outside, inside and lid. */
export const skin = 2 * (BOX.long + BOX.wide) * BOX.high + BOX.long * BOX.wide + 2 * (BOX.inner.long + BOX.inner.wide) * BOX.inner.deep + 2 * (BOX.long + BOX.wide) * BOX.lid + BOX.long * BOX.wide;

// ---- the hollow ----
/** The rooms alternate along the gallery: ours is a regular copy of a less regular place. */
export const GALLERY = { half: 1.5, high: 4.5, spring: 3.0, from: -124, to: 74 } as const;
export const ROOM = { half: 2.6, deep: 8, down: 2.2, high: 3.9, spring: 2.3, pitch: 10 } as const;
export const STEPS = { n: 9, run: 0.3, from: -2.6, to: -1.7 } as const;
/** Two wider places in the entrance stretch: the wall of prayers, and the box that never reached its room. */
export const WALL = { x: -106, half: 6, z: -4.2 }, STUCK = { x: -86, half: 5, z: -5.0, boxZ: -2.75 };
/** Middle of a box from the middle of the gallery. */ export const BOX_Z = 6.1;
export interface Berth { x: number; /** -1 is north, 1 is south. */ side: 1 | -1; box: boolean; kind: 0 | 1 | 2; shine: number; slid: number; name?: 'king' | 'blank' }
/** Twenty-eight rooms. Which four are empty, and which box is which stone, are our guesses. */
export const BERTHS: readonly Berth[] = Array.from({ length: 28 }, (_, i) => { const x = -65 + i * 5, side = (i % 2 ? -1 : 1) as 1 | -1; return { x, side, box: ![2, 9, 20, 27].includes(i), kind: ([0, 1, 0, 2, 0, 1, 0, 0, 1, 0, 2, 0, 1, 0, 0, 1, 0, 2, 0, 0, 1, 0, 1, 0, 0, 2, 0, 1] as const)[i]!, shine: [6, 11, 18, 23].includes(i) ? 0.15 : i === 13 || i === 14 ? 0.96 : 0.6 + 0.3 * Math.abs(Math.sin(i * 7)), slid: i === 14 ? 1.45 : 0.3 + 0.35 * Math.abs(Math.sin(i * 3)), ...([3, 10, 17].includes(i) ? { name: 'king' as const } : {}) }; });
/** The box with a room round it to walk in, and the one with its lid pushed back far enough to climb in. */
export const HERO = BERTHS.find((b) => b.x === 0)!, OPEN = BERTHS.find((b) => b.x === 5)!;
const arch = (u: number, v: number, half: number, spring: number, high: number): number => (v < spring ? Math.max(Math.abs(u) - half, -v) : (Math.hypot(u / half, (v - spring) / (high - spring)) - 1) * Math.min(half, high - spring));
/** The gallery and its rooms without the boxes: negative where there is air. */
export function hewn(x: number, y: number, z: number): number {
  let d = Math.max(arch(z, y, GALLERY.half, GALLERY.spring, GALLERY.high), GALLERY.from - x, x - GALLERY.to);
  if (x > -68.5 && x < 73.5) {
    const s = z >= 0 ? 1 : -1, off = s > 0 ? 5 : 0, u = x - off - Math.round((x - off) / ROOM.pitch) * ROOM.pitch, w = Math.abs(z), cx = x - u;
    if (cx > -66 && cx < 71) { const a = arch(u, y + ROOM.down, ROOM.half, ROOM.spring + ROOM.down, ROOM.high + ROOM.down); let r = Math.max(a, GALLERY.half - 0.3 - w, w - GALLERY.half - ROOM.deep);
      // The pit starts at the gallery's edge, with a flight of steps down one side.
      r = Math.max(r, -Math.max(w - GALLERY.half, y)); if (u < STEPS.to + 0.1 && y < 0.2) { const k = Math.floor((w - GALLERY.half) / STEPS.run) + 1, tread = -(Math.min(STEPS.n, Math.max(0, k)) * ROOM.down) / STEPS.n; r = Math.max(r, Math.min(tread - y, STEPS.to - u)); }
      d = Math.min(d, r); }
  }
  for (const n of [WALL, STUCK]) if (Math.abs(x - n.x) < n.half + 2) d = Math.min(d, Math.max(arch(x - n.x, y, n.half, 2.6, 4.1), n.z - z, z - 0.5));
  return d;
}
const B = BOX, H = B.high + B.lid;
/** What a visitor can walk in: the hollow, less the boxes. The open one can be stood in. */
export function air(x: number, y: number, z: number): number {
  let d = hewn(x, y, z);
  if (Math.abs(x - STUCK.x) < 6) d = Math.max(d, -box(x - STUCK.x, y - H / 2, z - STUCK.boxZ, B.long / 2, H / 2, B.wide / 2));
  if (Math.abs(z) > 3.4 && y < 1.6) for (const b of BERTHS) if (b.box && b.side === Math.sign(z) && Math.abs(x - b.x) < 4) d = Math.max(d, -box(x - b.x, y + ROOM.down - H / 2, z - b.side * BOX_Z, B.wide / 2, H / 2, B.long / 2));
  return d;
}
/** Air inside the open box, under the lid that has been pushed back. */
export function within(x: number, y: number, z: number): number {
  const u = x - OPEN.x, w = z - BOX_Z, foot = -ROOM.down + B.high - B.inner.deep, top = -ROOM.down + B.high, room = Math.max(Math.abs(u) - B.inner.wide / 2, Math.abs(w) - B.inner.long / 2, foot - y, y - top);
  return Math.min(room, Math.max(Math.abs(u) - B.inner.wide / 2, Math.abs(w + B.long / 2 - OPEN.slid / 2 - 0.17) - OPEN.slid / 2 + 0.17, top - 0.05 - y, y - top - 1.2));
}
/** How far the gallery floor lies under the desert in our scene. The true depth differs from place to place. */
export const DEEP = 13;
const at = (e: P3, l: P3) => ({ eye: e, look: l });
/** Where the visitor stands below ground, in the gallery's own metres. */
export const VIEWS: Record<string, { eye: P3; look: P3 }> = {
  tunnel: at([-71.2, 1.62, 0.55], [-40, 1.55, -0.35]),
  box: at([1.95, -0.62, -2.5], [-0.35, -0.75, -5.2]),
  edge: at([4.72, -0.42, 5.1], [5.73, -0.1, 5.75]),
  names: at([-102.6, 1.6, 0.75], [-107.6, 1.75, -4.2]),
  blank: at([-83.0, 1.62, 0.95], [-86.6, 1.35, -2.4]),
};
export const inWorld = (id: string, k: 'eye' | 'look'): P3 => { const p = VIEWS[id]![k]; return [p[0], p[1] - DEEP, p[2]]; };

// ---- how flat is flat ----
export interface Mark { mm: number; what: string }
/** Things to hold beside an error, smallest first. */
export const MARKS: readonly Mark[] = [
  { mm: 0.0025, what: 'About the thinnest line of light that machinists say they can see under a good edge.' },
  { mm: 0.00508, what: 'Two ten-thousandths of an inch: how true Christopher Dunn’s straight edge was.' },
  { mm: 0.07, what: 'A human hair.' },
  { mm: 0.25, what: 'The sag of a stretched string, in one test of how masons kept stone level.' },
  { mm: 4, what: 'The small rounding that is claimed for the inner corners.' },
];
/** The mark nearest to an error, on a scale of ratios. */
export const nearest = (mm: number): Mark => MARKS.reduce((a, b) => (Math.abs(Math.log(b.mm / mm)) < Math.abs(Math.log(a.mm / mm)) ? b : a));
/** Dunn's edge of 1995 was six inches long. */ export const EDGE = 0.1524;
/** If a wall curves evenly, a gap under a short edge means this much curve over the whole wall. Same units as the gap. */
export const bow = (gap: number, wall = BOX.inner.long, edge = EDGE): number => gap * (wall / edge) ** 2;
/** An error across the arm of a square, as an angle in degrees. */
export const lean = (mm: number, arm = EDGE): number => (Math.atan(mm / 1000 / arm) * 180) / Math.PI;
/** How bright a lit gap looks, 0 to 1. Nothing is seen below the limit. */
export const glimmer = (mm: number): number => Math.min(1, Math.max(0, Math.log10(mm / MARKS[0]!.mm) / 2.2));

// ---- moving a box ----
export const PULL = { abreast: 3, row: 0.9 } as const;
export type Haul = Extract<WayId, 'timber' | 'rollers' | 'levers'>;
export const hands = (way: Haul, tonnes: number = BOX.tonnes): number => crew(tonnes, WAYS.find((w) => w.id === way)!);
export const line = (people: number): number => Math.ceil(people / PULL.abreast) * PULL.row;
/** Corner to corner on plan. The gallery is narrower, so a box can only turn with its nose in a doorway. */
export const swing = Math.hypot(BOX.long, BOX.wide);
/** Longest box of a width that goes round a bend from a passage `a` wide into one `b` wide. */
export function longest(a: number, b: number, w: number): number { let m = Infinity; for (let i = 1; i < 900; i++) { const t = (i / 900) * (Math.PI / 2), s = Math.sin(t), c = Math.cos(t); m = Math.min(m, (b * s + a * c - w) / (s * c)); } return m; }
export interface Pose { x: number; y: number; z: number; /** Turned from lying along the gallery, degrees. */ turn: number; /** Height of the sand in the room. */ sand: number; part: 'along' | 'turn' | 'in' | 'down' }
const LEG = { along: 0.34, turn: 0.6, in: 0.8 }, EASE = 0.07;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Where the box is, 0 at the start and 1 when it has come to rest in the north room at x = 0. */
export function pose(s: number): Pose {
  const w = BOX.wide / 2, l = BOX.long, wall = GALLERY.half - EASE, side = ROOM.half - EASE;
  // Turning: its outer long edge slides with one end along the south wall and the other along the east wall.
  const turn = (t: number) => { const a = (t * Math.PI) / 2, c = Math.cos(a), n = Math.sin(a); return { x: side - (l / 2) * c - w * n, z: wall - (l / 2) * n - w * c, turn: t * 90 }; };
  if (s <= LEG.along) { const e = turn(0); return { ...e, x: mix(-13.5, e.x, s / LEG.along), y: 0, sand: 0, part: 'along' }; }
  if (s <= LEG.turn) return { ...turn((s - LEG.along) / (LEG.turn - LEG.along)), y: 0, sand: 0, part: 'turn' };
  const e = turn(1); if (s <= LEG.in) { const t = (s - LEG.turn) / (LEG.in - LEG.turn); return { x: mix(e.x, 0, Math.min(1, t * 1.6)), z: mix(e.z, -BOX_Z, t), turn: 90, y: 0, sand: 0, part: 'in' }; }
  const t = (s - LEG.in) / (1 - LEG.in), y = -ROOM.down * t; return { x: 0, z: -BOX_Z, turn: 90, y, sand: y, part: 'down' };
}
/** Corners and side points of the box on plan. */
export function outline(p: Pose, n = 6): [number, number][] { const a = (-p.turn * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), out: [number, number][] = []; for (let i = 0; i <= n; i++) for (const [u, v] of [[(i / n - 0.5) * BOX.long, BOX.wide / 2], [(i / n - 0.5) * BOX.long, -BOX.wide / 2], [BOX.long / 2, (i / n - 0.5) * BOX.wide], [-BOX.long / 2, (i / n - 0.5) * BOX.wide]] as const) out.push([p.x + u * c - v * s, p.z + u * s + v * c]); return out; }
/** Rows of people who could still stand in front of the box and pull it further in. */
export const roomAhead = (p: Pose): number => Math.max(0, Math.floor((GALLERY.half + ROOM.deep + p.z - (p.turn > 80 ? BOX.long : BOX.wide) / 2) / PULL.row)) * 5;
/** Sand that fills a room up to the gallery's floor. */
export const SAND = { tonnes: ROOM.half * 2 * ROOM.deep * ROOM.down * 1.6, basket: 20 } as const;
export const baskets = (left: number): number => Math.round((SAND.tonnes * 1000 * left) / SAND.basket);
/** A winch: so many people, each pushing like 25 kilograms, on levers ten times as long as the drum is thick, half lost in rubbing. */
export const winch = (people: number): number => (people * 25 * 10 * 0.5) / 1000;

// ---- cutting ----
/** Cubic centimetres of granite an hour, from Denys Stocks' trials: sawing, and drilling. */
export const CUT = { saw: 30, drill: 12 } as const;
/** Years to grind away the whole hollow with so many tools, ten hours a day and three hundred days a year. */
export const years = (tools: number, rate: number = CUT.saw): number => (volume.hollow * 1e6) / rate / (tools * 10 * 300);
