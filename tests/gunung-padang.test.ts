import { describe, expect, it } from 'vitest';
import { AXIS, HOLES, STAIR, TERRACES, at, columnWeight, columnWidth, crackSpeed, gedeBearing, layersAt, local, stairSlope, stairY, upsideDown } from '../src/core/gunung-padang';

describe('cooling lava', () => {
  it('makes metre-wide columns when the front creeps, and hand-wide ones when it hurries', () => { expect(columnWidth(1.12)).toBeCloseTo(1, 1); expect(columnWidth(6)).toBeLessThan(0.2); expect(columnWidth(2) / columnWidth(4)).toBeCloseTo(2, 9); });
  it('gives the cores’ 20 to 30 cm columns a front of 4 to 6 cm a day', () => { expect(crackSpeed(0.3)).toBeGreaterThan(3.5); expect(crackSpeed(0.2)).toBeLessThan(6); expect(columnWidth(crackSpeed(0.25))).toBeCloseTo(0.25, 9); });
  it('weighs an average 1.5 m column near the 250 kg that visitors are told', () => expect(columnWeight(0.27, 1.5)).toBeCloseTo(256, -1));
});
describe('the plan', () => {
  it('goes there and back', () => { const [s, v] = local(...at(63, -9)); expect(s).toBeCloseTo(63, 9); expect(v).toBeCloseTo(-9, 9); });
  it('climbs from north to south', () => { expect(at(120, 0)[1]).toBeGreaterThan(at(0, 0)[1]); for (let i = 1; i < 5; i++) { expect(TERRACES[i]!.y).toBeGreaterThan(TERRACES[i - 1]!.y); expect(TERRACES[i]!.s0).toBeGreaterThanOrEqual(TERRACES[i - 1]!.s1); } });
  it('points at Mount Gede to within two degrees', () => expect(Math.abs(gedeBearing - AXIS)).toBeLessThan(2));
  it('has a stair no steeper than a house’s', () => { expect(stairY(0)).toBeCloseTo(0, 9); expect(stairY(STAIR.foot)).toBe(-STAIR.drop); expect(STAIR.drop / STAIR.steps).toBeLessThan(0.26); expect(stairSlope).toBeGreaterThan(20); expect(stairSlope).toBeLessThan(35); });
});
describe('the cores', () => {
  it('has one pair the wrong way up: the deeper soil is younger', () => { expect(upsideDown(HOLES[0]!)).toHaveLength(0); const [p] = upsideDown(HOLES[1]!); expect(p![0].code).toBe('GP2-750'); expect(p![1].code).toBe('GP2-1130'); });
  it('stacks its layers in order', () => { for (let s = -20; s <= 130; s += 10) { const [a, b, c] = layersAt(s); expect(a).toBeLessThan(b); expect(b).toBeLessThan(c); } });
});
