/** Rooms that answer: the notes of plain stone boxes, and how often chance alone makes one that sounds sacred. */
import { answer, loudness, modes, shape, type Mode, type P3 } from './hypogeum';
import { rng } from './rng';
export interface Box { along: number; across: number; up: number }
export interface Room extends Box { id: string; name: string; from: string }
export const ROOMS: readonly Room[] = [
  { id: 'king', name: 'The King’s Chamber', along: 10.47, across: 5.23, up: 5.84, from: 'Measured, and nearly a perfect box of granite. The best test here.' },
  { id: 'oracle', name: 'The Oracle Room', along: 5, across: 2.38, up: 2.26, from: 'Ħal Saflieni, Malta. The length is published. We worked the width and height back from two measured notes.' },
  { id: 'cairn', name: 'A small burial chamber', along: 3.2, across: 1.8, up: 1.9, from: 'A size we made up, in the range of British and Irish tombs.' },
  { id: 'bath', name: 'A bathroom', along: 2.4, across: 1.7, up: 2.4, from: 'A common size. Change it to your own.' },
  { id: 'hall', name: 'A living room', along: 5, across: 4, up: 2.4, from: 'A common size. Curtains and chairs would swallow most of the ring.' },
];
/** The band in which Jahn, Devereux and Ibison found a strong note in all six chambers they tried, and the reach of the notes we try. */
export const BAND = [95, 120] as const, LOW = 30, HIGH = 240;
/** Where the voice is: low down near one end, off the middle, so that no note is missed by standing on its quiet spot. */
export const MOUTH: P3 = [0.29, 0.42, 0.13];
export const notes = (b: Box): Mode[] => modes(HIGH + 40, b);
/** How loudly the room answers, from LOW to HIGH, one value a hertz, with the best set to 1. */
export function curve(all: readonly Mode[], from = LOW, to = HIGH): number[] { const v = Array.from({ length: to - from + 1 }, (_, i) => loudness(answer(from + i, MOUTH, all))), top = Math.max(...v, 1e-12); return v.map((x) => x / top); }
/** Squeeze of the air at a spot, for a hum that long since settled: the mode shapes added up. */
export function field(hz: number, all: readonly Mode[]): (at: P3) => number { const parts = answer(hz, MOUTH, all).slice(0, 5), top = parts.reduce((s, p) => s + p.size, 0) || 1; return (at) => parts.reduce((s, p) => s + (Math.sign(p.im || 1) * p.size * shape(p.mode, at)), 0) / top; }
export interface Dice { box: Box; /** Has any note in the band. */ note: boolean; /** Its loudest note between 60 and 200 hertz, and whether that is in the band. */ best: number; loudest: boolean }
/** Rooms thrown by dice: 2 to 6 m long, 1.2 to 3.5 wide, 1.3 to 3 high. */
export function throwRooms(n: number, seed: string): Dice[] {
  const r = rng(seed), pick = (a: number, b: number) => a + r() * (b - a);
  return Array.from({ length: n }, () => { const box = { along: pick(2, 6), across: pick(1.2, 3.5), up: pick(1.3, 3) }, all = modes(230, box); let best = 60, top = 0; for (let hz = 60; hz <= 200; hz += 2) { const v = loudness(answer(hz, MOUTH, all)); if (v > top) { top = v; best = hz; } } return { box, note: all.some((m) => m.hz >= BAND[0] && m.hz <= BAND[1]), best, loudest: best >= BAND[0] && best <= BAND[1] }; });
}
export const share = (d: readonly Dice[], k: 'note' | 'loudest'): number => d.filter((x) => x[k]).length / d.length;
