import { describe, expect, it } from 'vitest';
import { DENSE, FOOT, gone, heap, hill, made, MASSES, PIT, RATES, rock, ROOM, stage, total, TOWER, whole, work, X0, X1, ZW } from '../src/core/kailasa';

describe('the pit', () => {
  it('has the published size: 276 by 154 feet, 107 at the back', () => { expect(PIT.long / 0.3048).toBeCloseTo(276, 0); expect(PIT.wide / 0.3048).toBeCloseTo(154, 0); expect(hill(X1, 0) / 0.3048).toBeGreaterThan(106); expect(hill(X1, 0) / 0.3048).toBeLessThan(108.5); });
  it('was deep enough to hold everything carved from it', () => { for (const [a, b, w, y, c = 0] of MASSES) for (const x of [a + 0.6, b - 0.1]) for (const z of [c - w, c, c + w]) if (a > X0 - 1) expect(hill(x, z), `${a}..${b}`).toBeGreaterThan(y); expect(hill(TOWER.x - 0.8, 0)).toBeGreaterThan(TOWER.top); });
});
describe('taking away the hill', () => {
  it('starts whole and ends bare', () => { expect(gone(0)).toBe(0); for (const [x, z] of [[0, 0], [24, 0], [-30, 13], [20, 20]] as const) { expect(rock(x, z, 0)).toBe(hill(x, z)); expect(rock(x, z, 1)).toBeLessThan(0); } });
  it('only ever takes rock away', () => { let last = -1; for (let i = 0; i <= 20; i++) { const v = gone(i / 20, 2); expect(v).toBeGreaterThanOrEqual(last - 1); last = v; } });
  it('cuts the trenches first, and frees the tower before the elephants', () => { expect(rock(10, 20, 0.3)).toBeLessThan(rock(10, 8, 0.3) - 8); const bare = (x: number, z: number) => { for (let p = 0; p <= 1; p += 0.01) if (rock(x, z, p) < made(x, z)) return p; return 1; }; expect(bare(24, 0)).toBeLessThan(bare(0, 0)); expect(bare(0, 0)).toBeLessThan(bare(-29, 13.5)); });
  it('agrees with the usual 200,000 tonnes to within a third, and stays under Percy Brown’s twofold', () => { const t = total() * DENSE; expect(t).toBeGreaterThan(150_000); expect(t).toBeLessThan(266_000); });
  it('cannot have given 400,000 tonnes: the whole hill in the pit weighed less', () => { expect(whole() * DENSE).toBeLessThan(330_000); expect(PIT.long * PIT.wide * PIT.back * DENSE).toBeLessThan(400_000); });
  it('turns shares of rock into stages', () => { expect(stage(0)).toBeCloseTo(0, 2); expect(stage(1)).toBe(1); expect(gone(stage(0.5), 1.5) / total()).toBeCloseTo(0.5, 1); expect(ZW).toBeGreaterThan(23); });
});
describe('the sum', () => {
  it('gives back Dhavalikar’s 250 people in five and a half years for 2 million cubic feet', () => { const s = work(2e6 * FOOT, 5.5 * (365 / 300), RATES.dhavalikar); expect(s.cutters).toBeGreaterThan(235); expect(s.cutters).toBeLessThan(260); });
  it('is a straight sum', () => { const a = work(1000, 10, 0.1); expect(a.tonnes).toBeCloseTo(2930); expect(a.cutters).toBeCloseTo(1000 / 300); expect(a.hourly).toBeCloseTo(2930 / 30000); expect(work(1000, 20, 0.1).cutters).toBeCloseTo(a.cutters / 2); });
  it('shows that stone hammers would need more people than the pit could hold', () => { expect(work(total(), 18, RATES.stone).cutters).toBeGreaterThan(ROOM * 20); expect(work(total(), 18, RATES.dhavalikar).cutters).toBeLessThan(ROOM / 4); });
  it('heaps loose rock at 35 degrees', () => { const { r, h } = heap(1000); expect((Math.PI * r * r * h) / 3).toBeCloseTo(1500, 6); });
});
