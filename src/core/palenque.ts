/** Palenque: where things stand, the hidden stair as hollow rock, water under pressure, and a king's date in AD 4772. */
import { box } from './nets';
import { bearing, sunLocal } from './sky';
import { clamp, DEG, smooth } from './vec';
import type { Hollow } from './walk';

export const LAT = 17.484;
/** The city's own axes: `e` runs to its east and `s` to its south, from the middle of the Palace, turned a little from true (read off Maudslay's plan of 1889 to 1902). */
export const CITY = { x: 20, z: -5, turn: 17 } as const;
const C = Math.cos(CITY.turn * DEG), S = Math.sin(CITY.turn * DEG);
export const toWorld = (e: number, s: number): [x: number, z: number] => [CITY.x + e * C - s * S, CITY.z + e * S + s * C];
export const toCity = (x: number, z: number): [e: number, s: number] => { const a = x - CITY.x, b = z - CITY.z; return [a * C + b * S, -a * S + b * C]; };
/** Middle of the Temple of the Inscriptions, in the city's axes. */
export const TOMB = { e: -60, s: 76 } as const;
export const tombToWorld = (x: number, z: number): [number, number] => toWorld(TOMB.e + x, TOMB.s + z);

// ---- the calendar ----
/** Days in one round of the 260-day and 365-day calendars together, about 52 years. */
export const ROUND = 18980;
/** Day number (Julian) of the start of this creation, by the usual match of the two calendars. */
export const START = 584283;
/** A Long Count as days since the start: five places, or six when a piktun has turned. */
export function longDays(count: readonly number[]): number { const size = [2_880_000, 144_000, 7200, 360, 20, 1]; return [...Array<number>(6 - count.length).fill(0), ...count].reduce((s, v, i) => s + v * size[i]!, 0); }
export function longCount(days: number): number[] { const out: number[] = []; for (const size of [2_880_000, 144_000, 7200, 360, 20, 1]) { out.push(Math.floor(days / size)); days %= size; } return out; }
const DAYS = ['Imix', 'Ik’', 'Ak’bal', 'K’an', 'Chikchan', 'Kimi', 'Manik’', 'Lamat', 'Muluk', 'Ok', 'Chuwen', 'Eb', 'Ben', 'Ix', 'Men', 'Kib', 'Kaban', 'Etz’nab', 'Kawak', 'Ajaw'], MONTHS = ['Pop', 'Wo', 'Sip', 'Sotz’', 'Sek', 'Xul', 'Yaxk’in', 'Mol', 'Ch’en', 'Yax', 'Sak', 'Keh', 'Mak', 'K’ank’in', 'Muwan', 'Pax', 'K’ayab', 'Kumk’u', 'Wayeb'];
/** The name of a day in the Calendar Round. Day 0 is 4 Ajaw 8 Kumk'u. */
export function roundName(days: number): string { const y = (((days + 348) % 365) + 365) % 365; return `${((((days + 3) % 13) + 13) % 13) + 1} ${DAYS[(((days + 19) % 20) + 20) % 20]!} ${y % 20} ${MONTHS[Math.floor(y / 20)]!}`; }
/** Gregorian date of a day since the start. */
export function gregorian(days: number): { year: number; month: number; day: number } { let l = days + START + 68569; const n = Math.floor((4 * l) / 146097); l -= Math.floor((146097 * n + 3) / 4); const i = Math.floor((4000 * (l + 1)) / 1461001); l = l - Math.floor((1461 * i) / 4) + 31; const j = Math.floor((80 * l) / 2447), day = l - Math.floor((2447 * j) / 80), k = Math.floor(j / 11); return { year: 100 * (n - 49) + i + k, month: j + 2 - 12 * k, day }; }
/** Pakal is born, is made king, and enters the road, as his own texts count it. */
export const PAKAL = { born: longDays([9, 8, 9, 13, 0]), crowned: longDays([9, 9, 2, 4, 8]), died: longDays([9, 12, 11, 5, 18]) } as const;
/** His crowning, so many rounds later. */
export const again = (rounds: number): number => PAKAL.crowned + rounds * ROUND;

// ---- water ----
/** The buried channel at Piedras Bolas: length from the published report (217 feet), fall and flow as in French and Duffy's sum. The mouth is ours. */
export const PIPE = { long: 66, fall: 6, wide: 0.95, spring: 0.18 } as const;
/** How high the water stands behind a mouth so many metres square, and how high it then leaps. The spring gives what it gives; the pipe can only fill to its top. */
export function squeeze(mouth: number, spring: number = PIPE.spring): { head: number; jet: number; spills: boolean } { const v = spring / (0.62 * mouth * mouth), need = (v * v) / 19.62, head = Math.min(PIPE.fall, need); return { head, jet: head * 0.94, spills: need > PIPE.fall }; }

// ---- the evening behind the temple ----
export const MIDWINTER = 276;
/** Where the Sun stands, `hour` by the Sun, `off` days from midwinter. */
export const evening = (hour: number, off: number, year: number) => bearing(sunLocal({ hour, day: MIDWINTER + off, year }, LAT));

// ---- the hidden stair: metres, x east, z south, from under the middle of the temple; y = 0 is the plaza ----
export const RISE = 0.345, TREAD = 0.29, TOP = 22, FIRST = 45, SECOND = 21;
export const STAIR = { top: 0.75, z1: 3, z2: 1, half: 0.85, land: 0.75 - FIRST * TREAD, landY: TOP - FIRST * RISE, foot: 0.75 - (FIRST - SECOND) * TREAD, footY: TOP - (FIRST + SECOND) * RISE, door: -2.7 } as const;
export const CRYPT = { half: 2, north: -7, south: 2, floor: -2, spring: 1.2, top: 5 } as const;
export const COFFIN = { z: -2.9, wide: 2.2, long: 3.8, thick: 0.25, high: 1.1 } as const;
const vault = (u: number, up: number, wall: number, top: number, half: number, slot = 0.16): number => { const k = clamp((up - wall) / (top - wall), 0, 1); return Math.max(Math.abs(u) - (half + (slot - half) * k), -up, up - top); };
const HIGH = 3.1, WALL = 1.7;
const flight = (x: number, y: number, z: number, x0: number, x1: number, floor: number, mid: number): number => Math.max(vault(z - mid, y - floor, WALL, HIGH, STAIR.half), x0 - x, x - x1);
/** Height of the first flight and the second under a spot, along the noses of the steps. */
export const firstAt = (x: number): number => Math.min(TOP, STAIR.landY + (x - STAIR.land) * (RISE / TREAD));
export const secondAt = (x: number): number => Math.max(STAIR.footY, STAIR.landY - (x - STAIR.land) * (RISE / TREAD));
/** Half the width of the three-cornered way through, so high above its sill. */
export const doorway = (up: number): number => 0.72 - 0.52 * clamp((up - 0.2) / 1.75, 0, 1);
/** The whole hollow, negative where there is air. The three-cornered door is `open` or not. */
export const hollow = (open: () => boolean, lid: () => boolean = () => true): Hollow => (x, y, z) => {
  const a = flight(x, y, z, STAIR.land - 0.3, STAIR.top + 1.4, firstAt(x), STAIR.z1), b = flight(x, y, z, STAIR.land - 0.3, STAIR.door, secondAt(x), STAIR.z2);
  const l = Math.max(STAIR.land - 2 - x, x - STAIR.land, STAIR.z2 - STAIR.half - z, z - STAIR.z1 - STAIR.half, STAIR.landY - y, y - STAIR.landY - 3);
  const c = crypt(x, y, z, lid()), d = open() ? Math.max(STAIR.door - 0.6 - x, x + CRYPT.half - 0.6, Math.abs(z - STAIR.z2) - doorway(y - STAIR.footY), STAIR.footY - y, y - STAIR.footY - 1.95) : 1;
  return Math.min(a, b, l, c, d);
};
/** Floor of the crypt: steps down from the door, at its south end. */
export const cryptFloor = (x: number, z: number): number => { const k = smooth(-1.95, -0.7, x) , m = smooth(1.75, 1.45, Math.abs(z - STAIR.z2) + 0.75); return CRYPT.floor + (STAIR.footY - CRYPT.floor) * (1 - k) * m; };
function crypt(x: number, y: number, z: number, lid: boolean): number {
  const room = Math.max(vault(x, y - CRYPT.floor, CRYPT.spring - CRYPT.floor, CRYPT.top - CRYPT.floor, CRYPT.half, 0.35), CRYPT.north - z, z - CRYPT.south, cryptFloor(x, z) - y), top = CRYPT.floor + COFFIN.high + (lid ? COFFIN.thick : 0);
  return Math.max(room, -box(x, y - (CRYPT.floor + top) / 2, z - COFFIN.z, COFFIN.wide / 2, (top - CRYPT.floor) / 2, COFFIN.long / 2));
}
/** How much of the rubble is out after so much of Ruz's four seasons (0 to 4), as steps cleared. The first landing came at the 46th step. */
export const cleared = (seasons: number): number => { const marks = [0, 23, 45, 58, FIRST + SECOND], s = clamp(seasons, 0, 4), i = Math.min(3, Math.floor(s)); return marks[i]! + (marks[i + 1]! - marks[i]!) * (s - i); };

// ---- where you stand: 'c' in the city's axes, 't' in the tomb's, 'l' before the lid ----
export type P3 = [number, number, number];
export interface View { in: 'c' | 't'; eye: P3; look: P3; /** On a tall screen. */ tall?: [P3, P3] }
export const MOUTH = { e: -62, s: -26 } as const;
export const TABLET = { e: 16, s: -20, y: 8.6 } as const;
export const VIEWS: Record<string, View> = {
  city: { in: 'c', eye: [92, 40, -62], look: [-20, 7, 30], tall: [[100, 46, -76], [-24, 8, 32]] },
  water: { in: 'c', eye: [-60, 4.2, -5], look: [-66, 3.7, -26], tall: [[-56, 5.4, 6], [-62.6, 3.2, -26]] },
  dusk: { in: 'c', eye: [-4, 11.3, 12], look: [-60, 24.6, 76], tall: [[-4.5, 11.3, 12.5], [-60, 23, 76]] },
  dig: { in: 't', eye: [-1.6, 15, -39], look: [-2.4, 7.2, 0], tall: [[-4, 20, -62], [-4.5, 11.5, 0]] },
  stair: { in: 't', eye: [-6.1, STAIR.footY + 1.62, 1.08], look: [-2.7, STAIR.footY + 1.0, 0.98], tall: [[-6.9, STAIR.footY + 2.35, 1.05], [-2.9, STAIR.footY + 0.55, 1]] },
  king: { in: 't', eye: [0.75, 0.55, 1.25], look: [0, -1.05, -2.9], tall: [[0.35, 0.95, 1.5], [0, -1.5, -2.7]] },
  lid: { in: 't', eye: [0, 0, 5.2], look: [0, 0, 0] },
  queen: { in: 't', eye: [1.25, 1.62, 1.05], look: [-0.55, 0.45, -0.4], tall: [[1.3, 1.95, 1.05], [-0.6, 0.12, -0.32]] },
  eyes: { in: 'c', eye: [10.6, 10.7, -19.4], look: [16, 10.5, -20], tall: [[8.6, 10.8, -19.2], [16, 10.1, -20]] },
  days: { in: 'c', eye: [70, 21, -48], look: [-22, 26, 34], tall: [[72, 27, -50], [-22, 20, 34]] },
};
/** The same view in the world's metres, for the tomb or the city. */
export const place = (v: View, p: P3): P3 => { const [x, z] = v.in === 'c' ? toWorld(p[0], p[2]) : tombToWorld(p[0], p[2]); return [x, p[1], z]; };
