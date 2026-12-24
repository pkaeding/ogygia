import { describe, expect, it } from 'vitest';
import { raDecToVec } from '../src/core/sky';
import { drift, equatorRing, flat, flatPole, hailedShare, houses, orbitLonLat, poleStar, spicaWest, tidy, TURN, yearsFor } from '../src/core/wheel';

describe('the wheel', () => {
  it('puts the zodiac on the rim and the middle in the middle', () => { expect(Math.hypot(...flat(123, 0))).toBeCloseTo(1); expect(Math.hypot(...flat(50, 90))).toBeCloseTo(0); expect(flat(90, 0)[0]).toBeCloseTo(1); });
  it('knows where Regulus stands', () => { const r = orbitLonLat(raDecToVec(152.093, 11.967)); expect(r.lon).toBeCloseTo(149.83, 1); expect(r.lat).toBeCloseTo(0.46, 1); });
  it('keeps the pole about 23 to 24.5 degrees from the middle', () => { for (let y = -11999; y < 13700; y += 1000) { const [a, b] = flatPole(y), deg = (2 * Math.atan(Math.hypot(a, b)) * 180) / Math.PI; expect(deg).toBeGreaterThan(21); expect(deg).toBeLessThan(26); } });
  it('turns the way the sky does, anticlockwise as you look up', () => { const [x0, y0] = flatPole(2000), [x1, y1] = flatPole(2500); expect(x0 * y1 - y0 * x1).toBeLessThan(0); });
  it('crosses the Sun’s path with the equator at the spring point', () => { const near = Math.min(...equatorRing(2000, 720).map(([x, y]) => Math.hypot(x, y + 1))); expect(near).toBeLessThan(0.01); });
  it('names the pole stars everybody names', () => { expect(poleStar(2100)).toMatchObject({ name: 'Polaris' }); expect(poleStar(2100).off).toBeLessThan(0.55); expect(poleStar(-2800)).toMatchObject({ name: 'Thuban' }); expect(poleStar(-2800).off).toBeLessThan(0.35); expect(poleStar(-11999).name).toBe('Vega'); });
  it('goes once round in about a turn', () => { expect(drift(-11999, -11999 + TURN)).toBeGreaterThan(350); expect(drift(-11999, -11999 + TURN)).toBeLessThan(370); expect(drift(2000, 2072)).toBeCloseTo(1, 1); expect(yearsFor(90)).toBe(6443); });
  it('covers the whole zodiac with no gaps', () => { const z = houses(); expect(z.length).toBe(13); z.forEach((h, i) => { if (i) expect(h.from).toBeCloseTo(z[i - 1]!.to, 3); }); });
});
describe('Hipparchus', () => { it('was right: Spica stood near 8 degrees, then near 6', () => { expect(Math.round(spicaWest(-293))).toBe(8); expect(Math.round(spicaWest(-127))).toBe(6); }); });
describe('tidy numbers', () => {
  it('are made of twos, threes and fives', () => { for (const n of [1, 60, 72, 432000, 25920]) expect(tidy(n)).toBe(true); for (const n of [0, 7, 71.6, 108.5, 25772]) expect(tidy(n)).toBe(false); });
  it('hit the sky’s numbers about half the time', () => { const s = hailedShare(50, 500000); expect(s.hailed / s.all).toBeCloseTo(0.52, 1); });
});
