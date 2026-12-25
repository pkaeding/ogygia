import { describe, expect, it } from 'vitest';
import { crew, each, holds, lineLength, LOUDEST, MONKS, needs, push, STONES, together, watts, WAYS } from '../src/core/stones';
const way = (id: string) => WAYS.find((w) => w.id === id)!;
describe('stones and people', () => {
  it('give each trial its own number back', () => { for (const w of WAYS) expect(crew(w.tonnes, w)).toBe(w.people); });
  it('need more people for more stone, and never none', () => { for (const w of WAYS) { let was = 0; for (const s of STONES) { const n = crew(s.tonnes, w); expect(n).toBeGreaterThanOrEqual(Math.max(1, was)); was = n; } } });
  it('show skill beating numbers more than fifty-fold', () => { const all = WAYS.map(each); expect(Math.max(...all) / Math.min(...all)).toBeGreaterThan(50); });
  it('make a line over a kilometre long for the trilithon on rollers, or a yard of capstans', () => { const p = way('rollers'), n = crew(800, p); expect(n).toBe(6250); expect(lineLength(n)).toBeCloseTo(703.8, 1); expect(lineLength(crew(800, way('balls')), true)).toBeLessThan(60); });
  it('list stones from light to heavy, none denser than rock can be', () => { for (const [i, s] of STONES.entries()) { if (i) expect(s.tonnes).toBeGreaterThan(STONES[i - 1]!.tonnes); expect(s.tonnes / (s.long * s.high)).toBeLessThan(2.8 * 7); } });
});
describe('sound', () => {
  it('goes there and back', () => { for (const t of [0.01, 0.5, 1, 2.5]) expect(holds(needs(t))).toBeCloseTo(t, 9); });
  it('carries ten times the push for ten more decibels', () => expect(push(130) / push(120)).toBeCloseTo(10, 9));
  it('matches the energy in the wave', () => { const p = 20e-6 * 10 ** (needs(1) / 20); expect(watts(1)).toBeCloseTo((p * p) / (1.204 * 343), 0); expect(needs(1)).toBeCloseTo(186.4, 0); expect(watts(1) / 1e6).toBeCloseTo(4.2, 1); });
  it('runs out of air at about 191 decibels, under a stone about three metres thick', () => { expect(LOUDEST).toBeCloseTo(191.1, 1); expect(holds(LOUDEST)).toBeGreaterThan(2.7); expect(holds(LOUDEST)).toBeLessThan(3.1); });
  it('leaves the monks thousands of millions of times too quiet', () => { const db = together(MONKS.one, MONKS.n, MONKS.metres); expect(db).toBeCloseTo(86.8, 1); expect(1 / holds(db)).toBeGreaterThan(5e9); expect(1 / holds(db)).toBeLessThan(2e10); });
});
