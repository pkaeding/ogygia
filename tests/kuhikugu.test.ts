import { describe, expect, it } from 'vitest';
import { ACRE, ACRE_LEAVES, CARNEIRO, cellFor, ditchLength, gapChance, HALFWAY, hectares, houses, landEach, marks, PLAZA, reach, relief, restThatFits, RING, ROADS, scan, sheet, STRIP, traced } from '../src/core/kuhikugu';
import { bearing, sunLocal } from '../src/core/sky';

describe('the town', () => {
  it('has the published sizes', () => { expect(PLAZA * 2).toBe(150); expect(hectares(RING)).toBeCloseTo(45.4, 0); expect(ditchLength()).toBeGreaterThan(1600); expect(ditchLength()).toBeLessThan(2500); for (const q of ROADS) expect(q.width).toBeLessThanOrEqual(50); });
  it('turns its main road to the June sunrise', () => { let a = 0; for (let h = 5; h < 8; h += 0.01) { const b = bearing(sunLocal({ hour: h, day: 91, year: 1300 }, -12.5583)); if (b.alt > 0.3) { a = b.az; break; } } expect(Math.abs(a - ROADS[0]!.turn)).toBeLessThan(1.5); });
  it('keeps houses off the roads and the plaza', () => { const h = houses(); expect(h.length).toBeGreaterThan(40); expect(h.length).toBeLessThan(130); for (const q of h) { expect(Math.hypot(q.x - 260, q.z - 230)).toBeGreaterThan(PLAZA + 8); expect(Math.abs(relief(q.x, q.z))).toBeLessThan(0.7); } });
});
describe('the laser', () => {
  it('lets through what a survey in Acre measured', () => { expect(ACRE.sent * gapChance(ACRE_LEAVES)).toBeCloseTo(ACRE.ground, 5); expect(ACRE_LEAVES).toBeGreaterThan(6); expect(ACRE_LEAVES).toBeLessThan(9); });
  it('loses more on a slant', () => expect(gapChance(6, 15)).toBeLessThan(gapChance(6)));
  const top = () => 24, go = (n: number, leaves = ACRE_LEAVES) => { const s = scan(STRIP, n, leaves, (x, z) => relief(x, z), top); return { s, t: traced(sheet(s.ground, STRIP), marks(STRIP), (x, z) => relief(x, z)) }; };
  it('counts its pulses', () => { const { s } = go(11.3), area = (STRIP[2] - STRIP[0]) * (STRIP[3] - STRIP[1]); expect(s.reached / area).toBeGreaterThan(0.2); expect(s.reached / area).toBeLessThan(0.28); expect(s.ground.length).toBe(s.reached * 3); });
  it('misses things in a poor scan and finds them in a good one', { timeout: 60_000 }, () => {
    const poor = go(1), fair = go(12), good = go(40);
    expect(poor.t.road).toBeLessThan(0.3); expect(poor.t.ditch).toBeLessThan(0.75); expect(fair.t.ditch).toBeGreaterThan(poor.t.ditch); expect(good.t.road).toBeGreaterThan(0.8); expect(good.t.ditch).toBeGreaterThan(0.9); expect(good.t.road).toBeGreaterThan(fair.t.road);
  });
  it('finds nothing where nothing was built', { timeout: 60_000 }, () => { const s = scan(STRIP, 40, ACRE_LEAVES, () => 0, top), t = traced(sheet(s.ground, STRIP), marks(STRIP), (x, z) => relief(x, z)); expect(t.road).toBeLessThan(0.12); expect(t.ditch).toBeLessThan(0.02); });
  it('sizes its squares to its points', () => { expect(cellFor(10, STRIP)).toBe(24); expect(cellFor(1e6, STRIP)).toBe(1.5); });
  it('stops leaf hits inside the crown', { timeout: 60_000 }, () => { const { s } = go(4); for (let i = 1; i < s.leaf.length; i += 3) { expect(s.leaf[i]).toBeLessThan(26); expect(s.leaf[i]).toBeGreaterThan(-1); } });
});
describe('bread', () => {
  it('gives back Carneiro’s sum', () => expect(Math.abs((CARNEIRO.acres * 0.404686) / landEach(CARNEIRO.rests) / CARNEIRO.people - 1)).toBeLessThan(0.01));
  it('does not fit a thousand people between two towns with a long rest', () => { expect(reach(1000, 25)).toBeGreaterThan(HALFWAY); const y = restThatFits(1000, HALFWAY); expect(y).toBeGreaterThan(5); expect(y).toBeLessThan(15); expect(reach(1000, y)).toBeCloseTo(HALFWAY, 3); });
});
