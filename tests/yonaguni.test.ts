import { describe, expect, it } from 'vitest';
import { carve, drySince, flow, FOOT, measure, orbital, pluckAt, slideAt, SLAB, TOP, waveNumber } from '../src/core/yonaguni';

describe('the sea over Yonaguni', () => {
  it('covers the foot first and the top last', () => { expect(drySince(FOOT)).toBeGreaterThan(-7400); expect(drySince(FOOT)).toBeLessThan(-6900); expect(drySince(TOP)).toBeGreaterThan(-5100); expect(drySince(TOP)).toBeLessThan(-4700); });
  it('was in before the oldest dated crust of sea life, 6,199 years before 1950', () => expect(1950 - drySince(TOP)).toBeGreaterThan(6199));
});
describe('waves', () => {
  it('has the textbook lengths: 1.56 times the period squared in deep water, and the root of gravity times depth in shallow', () => { expect((2 * Math.PI) / waveNumber(10, 500)).toBeCloseTo(156.1, 0); expect((2 * Math.PI) / waveNumber(60, 5) / 60).toBeCloseTo(Math.sqrt(9.81 * 5), 1); });
  it('fades with depth', () => { expect(orbital(9, 13, 25)).toBeLessThan(orbital(9, 13, 15)); expect(flow(9, 25)).toBeLessThan(flow(9, 3)); expect(flow(9, -10)).toBe(0); });
});
describe('blocks', () => {
  it('needs waves of a few metres to pluck a half-metre bed, as studies of real coasts find (about 2 to 8 m)', () => { const h = pluckAt(0.5) ** 2 / 9.81; expect(h).toBeGreaterThan(2); expect(h).toBeLessThan(8); });
  it('pushes more easily than it plucks, more easily still down a slope, and needs no push past the angle of rest', () => { expect(slideAt(1, 3)).toBeLessThan(pluckAt(1)); expect(slideAt(1, 3, 15)).toBeLessThan(slideAt(1, 3)); expect(slideAt(1, 3, 36)).toBe(0); });
});
describe('nature or mason', () => {
  const surf = { joint: 3, bed: 1, tilt: 8, over: 0 };
  it('is the same every time, and never puts rock back', () => { const a = carve(surf, 60), b = carve(surf, 60), c = carve(surf, 90); expect([...a.left]).toEqual([...b.left]); a.left.forEach((v, i) => expect(c.left[i]).toBeLessThanOrEqual(v)); });
  it('counts every block', () => { const c = carve(surf, 80); expect(c.taken).toBe(c.nx * c.nz * c.layers - c.left.reduce((s, v) => s + v, 0)); expect(c.nx * surf.joint).toBe(SLAB.w); });
  it('makes a terrace, great steps and square corners in the surf', () => { const m = measure(carve(surf, 80), surf); expect(m.floor).toBeGreaterThan(80); expect(m.great).toBeGreaterThan(9); expect(m.corners).toBeGreaterThan(8); });
  it('does almost nothing in deep water, or to thick wide-jointed beds', () => { const s = carve(surf, 80).taken; expect(carve({ ...surf, over: 25 }, 80).taken).toBeLessThan(s * 0.2); expect(carve({ ...surf, joint: 6, bed: 2, tilt: 0 }, 80).taken).toBeLessThan(s); });
});
