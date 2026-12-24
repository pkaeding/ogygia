import { describe, expect, it } from 'vitest';
import { ADAM, HIBLA, QUARRY, SECOND, TEMPLE, THIRD, TRILITHON, WALL, at, density, howMany, pull, ropeHolds } from '../src/core/baalbek';

describe('Adam’s capstans', () => {
  it('give his 78,336 kg from 144 people, just enough for 800 tonnes on rollers', () => {
    const p = pull(ADAM); expect(p.people).toBe(144); expect(p.have * 1000).toBeCloseTo(78336, 6); expect(p.result).toBe('creep');
    expect(pull({ ...ADAM, capstans: 5 }).result).toBe('stuck');
  });
  it('need twice the crew on greased beams, and far more on dry ones', () => { expect(pull({ ...ADAM, bed: 'grease' }).result).toBe('stuck'); expect(pull({ ...ADAM, bed: 'grease', capstans: 12, men: 32 }).result).toBe('creep'); expect(pull({ ...ADAM, bed: 'wood', capstans: 12, men: 32 }).result).toBe('stuck'); });
  it('break thin ropes, unless more capstans or more falls share the load', () => {
    expect(pull({ ...ADAM, rope: 24 }).result).toBe('snap'); expect(pull({ ...ADAM, rope: 24, capstans: 12 }).result).toBe('creep'); expect(pull({ ...ADAM, rope: 24, falls: 8 }).result).toBe('creep');
  });
  it('trade speed for pull', () => { const a = pull(ADAM), b = pull({ ...ADAM, falls: 8 }); expect(b.have).toBeCloseTo(a.have * 2, 9); expect(b.speed).toBeCloseTo(a.speed / 2, 9); expect(a.speed).toBeCloseTo(67.5, 6); });
  it('count a hand-laid rope at half the strength of a new 48 mm manila one: 162 kN', () => expect(ropeHolds(48) * 9.81 * 2).toBeCloseTo(162, 6));
});
describe('the stones', () => {
  it('weigh what limestone of their size should', () => { for (const m of [HIBLA, SECOND, THIRD]) { expect(density(m), m.id).toBeGreaterThan(2.4); expect(density(m), m.id).toBeLessThan(3.2); } });
  it('stretch across the whole back of the temple', () => { const l = TRILITHON.reduce((a, b) => a + b, 0); expect(l).toBeCloseTo(WALL.half * 2, 6); expect(l).toBeGreaterThan(TEMPLE.d); });
  it('weigh as much as a herd: 275 elephants', () => expect(howMany(THIRD.tonnes, 'elephants')).toBe(275));
});
describe('the plan', () => {
  it('faces a little north of east, with the great wall at the back', () => { const [x0, z0] = at(0, 0), [x1, z1] = at(10, 0); expect((Math.atan2(x1 - x0, z0 - z1) * 180) / Math.PI).toBeCloseTo(75.5, 6); expect(at(WALL.u, 0)[0]).toBeLessThan(x0); expect(at(0, 10)[1]).toBeGreaterThan(z0); });
  it('has the quarry 800 to 900 m away', () => { const d = Math.hypot(QUARRY.x - TEMPLE.x, QUARRY.z - TEMPLE.z); expect(d).toBeGreaterThan(800); expect(d).toBeLessThan(900); });
});
