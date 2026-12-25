import { describe, expect, it } from 'vitest';
import { air, cube, DIPPER, findDipper, floorAt, HALL, lamplight, levelOn, measure, MOUTH, PILLARS, pillarAt, roofAt, ROCK, roofLoad, scatter, skylight, slip, stairAt, wallLeft, wetShare, years } from '../src/core/longyou';
import { rng } from '../src/core/rng';
describe('Longyou: the hall', () => {
  it('keeps the published size of cavern 2', () => { const m = measure(); expect(m.area).toBeGreaterThan(HALL.area * 0.95); expect(m.area).toBeLessThan(HALL.area * 1.05); expect(HALL.z1 - HALL.z0).toBe(35); expect(HALL.roof - HALL.floor).toBeCloseTo(15); expect(m.volume).toBeGreaterThan(7500); expect(m.volume).toBeLessThan(10000); });
  it('has pillars within the published heights and sections', () => { PILLARS.forEach((p, i) => { const h = roofAt(p.z) - floorAt(p.z); expect(h).toBeGreaterThan(4.6); expect(h).toBeLessThan(12); const c = pillarAt(i, floorAt(p.z) + h / 2), a = Math.abs((c[1]![0] - c[0]![0]) * (c[2]![1] - c[0]![1]) - (c[2]![0] - c[0]![0]) * (c[1]![1] - c[0]![1])) / 2; expect(a).toBeGreaterThan(1.3); expect(a).toBeLessThan(5); }); });
  it('is under a pond of about 20 square metres', () => expect(4 * MOUTH.x * MOUTH.z).toBeCloseTo(20.8));
  it('is air in the middle and rock outside, with solid pillars and steps', () => { expect(air(-1, -15, -3)).toBeLessThan(-1); expect(air(0, -2, 0)).toBeLessThan(0); expect(air(30, -10, 0)).toBeGreaterThan(0); expect(air(PILLARS[0]!.x, -15, PILLARS[0]!.z)).toBeGreaterThan(0); expect(air(-5, stairAt(-5) - 0.6, 2)).toBeGreaterThan(0); expect(air(-5, stairAt(-5) + 1.6, 1.6)).toBeLessThan(0); });
});
describe('Longyou: the sums', () => {
  it('lowers the water by the days on record', () => { expect(levelOn(3)).toBeGreaterThan(-3.2); expect(levelOn(4)).toBeLessThan(-3.2); expect(levelOn(9)).toBeLessThan(roofAt(PILLARS[0]!.z)); expect(levelOn(17)).toBeLessThan(HALL.floor); });
  it('matches the often quoted six years, on its own terms', () => expect(years(ROCK.high, 1000, 1_000_000 / (1000 * 365 * 6), 365)).toBeCloseTo(6));
  it('makes a cube a hundred metres high of a million cubic metres', () => expect(cube(1e6)).toBeCloseTo(100));
  it('spreads light by the square of the distance', () => { expect(lamplight(4 * Math.PI, 1, 1)).toBeCloseTo(1); expect(lamplight(150, 1, 2)).toBeCloseTo(150 / (16 * Math.PI)); expect(skylight(10000, 28, 14)).toBeLessThan(60); });
  it('breaks a 50 cm wall with less than a degree of error', () => { expect(slip(0.5, 35)).toBeLessThan(1); expect(wallLeft(0.5, slip(0.5, 35), 35)).toBeCloseTo(0); });
  it('takes the water’s lift from the roof', () => { expect(roofLoad(5, 1) / roofLoad(5, 0)).toBeCloseTo(1.4 / 2.4); expect(wetShare(-0.5)).toBe(1); expect(wetShare(-25)).toBe(0); });
});
describe('Longyou: the Dipper', () => {
  it('knows the figure', () => { const d = (i: number, j: number) => Math.hypot(DIPPER[i]![0] - DIPPER[j]![0], DIPPER[i]![1] - DIPPER[j]![1]); expect(d(0, 1)).toBeCloseTo(6.7, 0); expect(d(5, 6)).toBeCloseTo(5.4, 0); expect(d(3, 4)).toBeCloseTo(4.5, 0); });
  it('finds a Dipper that is there', () => { const a = 0.7, dots = DIPPER.map(([x, y]) => [9 * (x * Math.cos(a) - y * Math.sin(a)), 9 * (x * Math.sin(a) + y * Math.cos(a))] as const); const f = findDipper([[400, 400], ...dots, [-300, 200]]); expect(f.off).toBeLessThan(1e-6); expect(f.pick).toEqual([1, 2, 3, 4, 5, 6, 7]); });
  it('finds a fair one among ponds thrown at random, about as often as the page says', () => { const r = rng('ponds'), off = Array.from({ length: 200 }, () => findDipper(scatter(r, 24, 290, 215)).off).sort((a, b) => a - b); expect(scatter(r).length).toBe(24); expect(off[100]).toBeGreaterThan(0.03); expect(off[100]).toBeLessThan(0.05); expect(off[4]).toBeGreaterThan(0.02); expect(off[199]).toBeLessThan(0.08); }, 60_000);
});
