import { describe, expect, it } from 'vitest';
import { answer, crowd, inRoom, laid, loudness, MEASURED, modes, nearest, ORACLE, perYear, RING, shape, spread, village, VIEWS, type P3 } from '../src/core/hypogeum';

const all = modes(260), corner: P3 = [0, 0, 0];
describe('the notes of the Oracle Room, as a box', () => {
  it('follow Rayleigh: half a wave of the lowest note is the length of the room', () => { expect(all[0]!.n).toEqual([0, 0, 1]); expect(all[0]!.hz).toBeCloseTo(343 / 2 / ORACLE.along, 6); });
  it('give 72 and 76 Hz because the width and height were set by them', () => { for (const hz of [72, 76]) expect(Math.abs(nearest(hz, all).hz - hz)).toBeLessThan(0.5); });
  it('put a note of the length at 68 to 70 Hz, where Debertolis found one', () => { const m = all.find((q) => q.n.join() === '0,0,2')!; expect(m.hz).toBeGreaterThan(68); expect(m.hz).toBeLessThan(70); });
  it('miss the 41 Hz that Till measured, by more than 5', () => { expect(Math.abs(nearest(41, all).hz - 41)).toBeGreaterThan(5); });
  it('are so crowded near 110 Hz that any note finds one', () => { expect(crowd(110, 8, all)).toBeGreaterThanOrEqual(4); expect(crowd(41, 8, all)).toBeLessThanOrEqual(1); for (const hz of MEASURED.debertolis) expect(Math.abs(nearest(hz, all).hz - hz)).toBeLessThan(4); });
});
describe('its answer to a voice', () => {
  const loud = (hz: number, at = corner) => loudness(answer(hz, at, all));
  it('swells on a room note and sinks between them', () => { expect(loud(69)).toBeGreaterThan(2.5 * loud(52)); expect(loud(34)).toBeGreaterThan(2 * loud(42)); });
  it('dies for a mode if the singer stands where that mode is still', () => { const m = all.find((q) => q.n.join() === '0,0,1')!; expect(shape(m, [0.5, 0.5, 0.5])).toBeCloseTo(0, 9); expect(loud(34, [0.5, 0.5, 0.5])).toBeLessThan(0.1 * loud(34)); });
  it('is never NaN, on the peak or off it', () => { for (let hz = 30; hz <= 130; hz += 0.5) expect(Number.isFinite(loud(hz))).toBe(true); });
  it('rings 8 to 9 seconds, and a wavering voice is wider than that ring', () => { expect(RING).toBeGreaterThan(8); expect(RING).toBeLessThan(9); expect(spread(70)).toBeCloseTo(0.84, 2); });
});
describe('the dead', () => {
  it('come at fewer than five a year, which one village could fill', () => { expect(perYear).toBeCloseTo(4.67, 1); expect(village).toBeGreaterThan(120); expect(village).toBeLessThan(150); expect(laid(4000)).toBe(0); expect(laid(2500)).toBe(7000); });
});
it('stands its visitors above each floor', () => { for (const [id, v] of Object.entries(VIEWS)) { expect(v.eye[1]).toBeGreaterThan(0.2); expect(inRoom(id, 'eye')[1]).toBeCloseTo(v.eye[1] - v.deep, 9); } });
