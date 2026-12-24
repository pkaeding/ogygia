import { describe, expect, it } from 'vitest';
import { rng } from '../src/core/rng';
import { PATH, SURFACES, along, behind, daysFor, dragForce, dragSpeed, handsNeeded, holdsTo, length, rampHeight, teamLength, teeth } from '../src/core/sacsayhuaman';

const mu = (id: string) => SURFACES.find((s) => s.id === id)!.mu;
describe('dragging a great stone', () => {
  it('gives Protzen’s figures for Ollantaytambo: 140 t up a 10 degree ramp takes about 120 t of pull and 2,400 people', () => {
    expect(dragForce(140, 10, mu('dry')) / 9810).toBeGreaterThan(115); expect(dragForce(140, 10, mu('dry')) / 9810).toBeLessThan(125);
    expect(handsNeeded(140, 10, mu('dry'))).toBeGreaterThan(2300); expect(handsNeeded(140, 10, mu('dry'))).toBeLessThan(2500);
  });
  it('agrees with the NOVA trial: a 15 t block on an 8 degree cobbled slope only just moves for 250 people', () => { const n = handsNeeded(15, 8, mu('gravel')); expect(n).toBeGreaterThan(190); expect(n).toBeLessThanOrEqual(250); });
  it('agrees with the Bougon trial: 32 t on rollers goes for 200 people', () => expect(dragSpeed(32, 0, mu('rollers'), 200)).toBeGreaterThan(0));
  it('stops dead with one pair of hands too few', () => { const n = handsNeeded(100, 5, 0.6); expect(dragSpeed(100, 5, 0.6, n)).toBeGreaterThan(0); expect(dragSpeed(100, 5, 0.6, n - 1)).toBe(0); expect(daysFor(35, 0)).toBe(Infinity); });
  it('makes wet clay about half the work of dry earth, on the level', () => expect(handsNeeded(100, 0, mu('clay')) / handsNeeded(100, 0, mu('dry'))).toBeCloseTo(0.47, 1));
  it('counts a team that is longer than two football pitches', () => expect(teamLength(2400)).toBeCloseTo(270));
  it('knows when a stone would slide back', () => expect(holdsTo(0.2)).toBeCloseTo(11.3, 1));
});
describe('the plan', () => {
  it('runs for about 400 m', () => { expect(length(PATH)).toBeGreaterThan(350); expect(length(PATH)).toBeLessThan(420); });
  it('has twenty teeth, each a step out towards the plaza', () => { const t = teeth(20, 0, 5.5, rng(1)); expect(t).toHaveLength(41); for (let i = 1; i < 40; i += 2) expect(behind(...t[i]!).d).toBeLessThan(behind(...t[i - 1]!).d); });
  it('knows the plaza from the hill', () => { expect(behind(-20, 0).d).toBeLessThan(-40); expect(behind(-20, 100).d).toBeGreaterThan(30); expect(behind(...along(150, 10)).d).toBeCloseTo(10, 0); expect(behind(-190, 160).beyond).toBeGreaterThan(20); });
  it('has a ramp that is as steep as it says', () => { expect((rampHeight(20, 8) - rampHeight(10, 8)) / 10).toBeCloseTo(Math.tan((8 * Math.PI) / 180)); expect(rampHeight(-20, 8)).toBe(0); expect(rampHeight(90, 8)).toBe(0); });
});
