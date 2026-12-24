import { describe, expect, it } from 'vitest';
import { BELT } from '../src/core/giza';
import { bestScale, dateAfter, daysToLongitude, HUNAB, longitudeAfter, MARKS, planetHits, randomStreets, SERPENT, shareReaching, squareEvenings, street, STREET, SUN, sunsetBearing, threeInARow, threePyramids, TMU, world } from '../src/core/teotihuacan';

describe('the street', () => {
  it('has the Pyramid of the Sun at the place’s middle', () => { const p = world(SUN.right, SUN.south); expect(Math.hypot(p.x, p.z)).toBeLessThan(3); });
  it('goes there and back', () => { const p = world(286, 2008), q = street(p.x, p.z); expect(q.right).toBeCloseTo(286, 6); expect(q.south).toBeCloseTo(2008, 6); });
  it('runs 15.5 degrees east of north', () => { const a = world(0, 1000), b = world(0, 0); expect((Math.atan2(b.x - a.x, a.z - b.z) * 180) / Math.PI).toBeCloseTo(STREET, 6); });
});
describe('Sugiyama’s unit', () => it('puts about 260 along the Pyramid of the Sun, once its lost skin is allowed for', () => { expect(260 * TMU).toBeCloseTo(215.8, 1); expect(Math.abs(260 * TMU - SUN.base) / SUN.base).toBeLessThan(0.05); }));
describe('the Sun’s year', () => {
  it('has the published lengths of the seasons', () => { expect(daysToLongitude(90, 2000)).toBeCloseTo(92.76, 1); expect(daysToLongitude(180, 2000) - daysToLongitude(90, 2000)).toBeCloseTo(93.65, 1); });
  it('runs both ways', () => { for (const d of [3, 40, 145, 300]) expect(daysToLongitude(longitudeAfter(d, 200), 200)).toBeCloseTo(d, 3); });
  it('sets square to the street at the end of April and near 12 August, 260 days apart the long way', () => {
    const [a, b] = squareEvenings(2000); expect(['28 April', '29 April', '30 April', '1 May']).toContain(dateAfter(a)); expect(['11 August', '12 August', '13 August', '14 August']).toContain(dateAfter(b));
    expect(365.2422 - (b - a)).toBeGreaterThan(257); expect(365.2422 - (b - a)).toBeLessThan(263);
    expect(sunsetBearing(a, 2000)).toBeCloseTo(285.47, 2); expect(sunsetBearing(b, 2000)).toBeCloseTo(285.47, 2);
  });
});
describe('planets on the street', () => {
  it('starts from the Feathered Serpent', () => { expect(MARKS.find((m) => /middle of the Pyramid of the Moon/.test(m.name))!.at).toBe(SERPENT.south); });
  it('scores by hand', () => { expect(planetHits(SERPENT.south / (19.19 * HUNAB)).some((h) => h.planet === 'Uranus' && h.off < 0.01)).toBe(true); expect(planetHits(96, []).length).toBe(0); });
  it('compares with chance', () => { const c = randomStreets(300); expect(c.reduce((a, b) => a + b, 0)).toBe(300); expect(shareReaching(c, 0)).toBe(1); expect(shareReaching(c, bestScale().count)).toBeGreaterThan(0); });
});
describe('the three pyramids and Orion’s belt', () => it('differ: the belt is evenly spaced and nearly straight', () => {
  const sky = ([ra, dec]: readonly [number, number, number]): [number, number] => [-ra * Math.cos((dec * Math.PI) / 180), dec], belt = threeInARow(sky(BELT.alnitak), sky(BELT.alnilam), sky(BELT.mintaka)), city = threePyramids();
  expect(belt.ratio).toBeCloseTo(1.02, 1); expect(belt.bend).toBeLessThan(9); expect(city.ratio).toBeCloseTo(0.64, 1); expect(city.bend).toBeCloseTo(15, 0);
}));
