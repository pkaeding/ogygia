import { describe, expect, it } from 'vitest';
import { H, layKit, lakeRise, missOf, orders, POSNANSKY_TILT, sunMark, swing, yearsOfTilt } from '../src/core/puma-punku';
import { rng } from '../src/core/rng';
import { tilt } from '../src/core/sky';

describe('Posnansky’s sum', () => {
  it('starts from the tilt he knew: 23° 27′ in 1930', () => expect(tilt(1930)).toBeCloseTo(23.45, 2));
  it('finds his tilt near his own date of 15,000 BC, and once more in the future', () => {
    const y = yearsOfTilt(POSNANSKY_TILT); expect(y).toHaveLength(2);
    expect(y[0]).toBeGreaterThan(-16200); expect(y[0]).toBeLessThan(-14800); expect(y[1]).toBeGreaterThan(4000); expect(y[1]).toBeLessThan(4700);
    for (const v of y) expect(tilt(v)).toBeCloseTo(POSNANSKY_TILT, 3);
  });
  it('gives a gap near the 36′ 24″ he published between the building’s swing and the Sun’s in 1930', () => expect((swing(tilt(1930)) - swing(POSNANSKY_TILT)) * 60).toBeCloseTo(38, 0));
  it('turns 1,400 years of doubt into less than a metre and a half of stone', () => {
    expect(missOf(1930)).toBeGreaterThan(0.75); expect(missOf(1930)).toBeLessThan(0.9); expect(missOf(600)).toBeGreaterThan(missOf(1930)); expect(missOf(600)).toBeLessThan(1.5);
    expect(sunMark(tilt(-7500))).toBeLessThan(59);
  });
});
describe('the kit', () => {
  it('fits in any order when every stone is alike', () => { const k = layKit(4, 2, 0, rng(1)); expect(k.slip).toBe(0); expect(k.courses[1]![3]).toBeCloseTo(3 * H.w, 9); expect(orders(8)).toBe(40320); });
  it('drifts apart when they are not, but never by more than every error added up', () => { for (let s = 0; s < 40; s++) { const k = layKit(4, 2, 10, rng(s)); expect(k.slip).toBeLessThanOrEqual(80.001); } expect(layKit(4, 2, 20, rng(3)).slip).toBeCloseTo(2 * layKit(4, 2, 10, rng(3)).slip, 6); });
});
it('needs the lake more than 100 feet higher to wet the foot of the mound', () => expect(lakeRise(-6)).toBeGreaterThan(30.5));
