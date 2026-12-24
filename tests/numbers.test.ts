import { describe, expect, it } from 'vitest';
import { blownUp, degreeOfLatitude, FAMOUS, hatFinds, hunt, KHUFU, lightLineMetres, sekedAngle, sekedPi, stripMetres } from '../src/core/numbers';

const khufu = [{ name: 'side', m: KHUFU.side }, { name: 'height', m: KHUFU.height }];
describe('the hunt', () => {
  it('finds pi in the Great Pyramid', () => { const f = hunt(khufu, 0.001, FAMOUS.filter((x) => x.id === 'pi')); expect(f.length).toBe(1); expect(f[0]).toMatchObject({ times: 2, a: 0, b: 1 }); expect(f[0]!.value).toBeCloseTo(3.1427, 3); });
  it('puts the closest first and keeps to its limit', () => { const f = hunt([1, 1.6, 2.7, 3.1, 4.4].map((m, i) => ({ name: `${i}`, m })), 0.05); expect(f.length).toBeGreaterThan(3); f.forEach((x, i) => { expect(x.off).toBeLessThanOrEqual(0.05); if (i) expect(x.off).toBeGreaterThanOrEqual(f[i - 1]!.off); }); });
  it('lets the decimal point float for the year and for light', () => { const f = hunt([{ name: 'a', m: 365.2422 }, { name: 'b', m: 1 }], 0.0001); expect(f.some((x) => x.target.id === 'year')).toBe(true); });
  it('does not care which unit you use', () => { const feet = khufu.map((s) => ({ ...s, m: s.m / 0.3048 })); expect(hunt(feet, 0.02).map((f) => f.target.id)).toEqual(hunt(khufu, 0.02).map((f) => f.target.id)); });
  it('gives a hat about what chance would, the same every time', () => { const eight = [2, 3, 5, 8, 13, 21, 34, 55].map((m) => ({ name: `${m}`, m })); expect(hatFinds(eight, 0.01, 50)).toBe(hatFinds(eight, 0.01, 50)); expect(hatFinds(eight, 0.02, 200) / hatFinds(eight, 0.01, 200)).toBeCloseTo(2, 0); });
});
describe('slope and Earth', () => {
  it('knows the published angles', () => { expect(sekedAngle(5.5)).toBeCloseTo(51.843, 2); expect(sekedAngle(5.25)).toBeCloseTo(53.13, 2); expect(sekedPi(5.5)).toBeCloseTo(22 / 7, 10); expect(sekedPi(5.25)).toBe(3); });
  it('agrees with the surveyed base about the height', () => expect((KHUFU.side / 2) * Math.tan((sekedAngle(5.5) * Math.PI) / 180)).toBeCloseTo(KHUFU.height, 0));
  it('fits the Earth at 43,200 as the claim says', () => { const b = blownUp(43200); expect(b.heightOff).toBeCloseTo(-0.0037, 4); expect(b.roundOff).toBeCloseTo(-0.0067, 4); expect(Math.abs(blownUp(43000).roundOff)).toBeGreaterThan(0.01); });
});
describe('the latitude', () => {
  it('has degrees of the right length', () => { expect(degreeOfLatitude(0)).toBeCloseTo(110574, -1); expect(degreeOfLatitude(90)).toBeCloseTo(111694, -1); });
  it('leaves this much ground', () => { expect(stripMetres(3)).toBeCloseTo(110.9, 0); expect(stripMetres(7)).toBeCloseTo(0.011, 3); expect(lightLineMetres()).toBeGreaterThan(7); expect(lightLineMetres()).toBeLessThan(10); });
});
