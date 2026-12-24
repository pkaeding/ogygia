import { describe, expect, it } from 'vitest';
import { AT, coverage, FIELDS, areaOf, job, LINES, luckOf, match, NICKELL, skyTest, targets } from '../src/core/nazca';
import { crossings, FIGURES, lengthOf } from '../src/core/nazca-figures';
import { rng } from '../src/core/rng';

describe('the figures', () => {
  it('never cross their own line', () => { for (const f of Object.values(FIGURES)) expect(crossings(f.line, f.closed), f.id).toBe(0); });
  it('have their published lengths', () => {
    for (const [id, long] of [['hummingbird', 93], ['condor', 134], ['spider', 46], ['monkey', 93]] as const) {
      const xs = FIGURES[id].line.map((p) => p[0]), ys = FIGURES[id].line.map((p) => p[1]), most = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
      expect(Math.abs(most - long), `${id} is ${most}`).toBeLessThan(long * 0.06);
    }
  });
  it('lie on the pampa where the map says', () => { expect(AT.condor.x - AT.hummingbird.x).toBeGreaterThan(2300); expect(Math.hypot(AT.spider.x - AT.condor.x, AT.spider.z - AT.condor.z)).toBeLessThan(700); });
});
describe('making one', () => {
  it('gives Nickell his nine hours', () => expect(job(NICKELL.long, 6).stakeHours).toBeCloseTo(9, 5));
  it('stakes any size in the same time, and sweeps in proportion', () => { const a = job(50, 10), b = job(100, 10); expect(b.stakeHours).toBe(a.stakeHours); expect(b.sweepHours / a.sweepHours).toBeCloseTo(2, 6); });
  it('halves the days when the crew doubles', () => expect(job(134, 20).days / job(134, 40).days).toBeCloseTo(2, 6));
  it('uses the length of the condor as drawn', () => expect(Math.abs(lengthOf(FIGURES.condor.line, true) - 1709)).toBeLessThan(15));
  it('finds the largest clearing to be over five hectares', () => expect(Math.max(...FIELDS.map(areaOf))).toBeGreaterThan(50000));
});
describe('lines against the sky', () => {
  it('knows how often a random line hits', () => {
    const r = rng('luck'), list = targets('moon', 500), n = 40000; let hits = 0; for (let i = 0; i < n; i++) if (match(r() * 180, list, 2)) hits++;
    expect(hits / n).toBeCloseTo(coverage(list, 2), 1); expect(Math.abs(hits / n - coverage(list, 2))).toBeLessThan(0.01);
  });
  it('gives the right chance of so many hits', () => { expect(luckOf(10, 0, 0.3)).toBeCloseTo(1, 9); expect(luckOf(2, 2, 0.5)).toBeCloseTo(0.25, 9); expect(luckOf(3, 1, 0.5)).toBeCloseTo(0.875, 9); });
  it('makes luck likelier with every light allowed', () => { const s = (['sun', 'moon', 'ten', 'twenty'] as const).map((k) => skyTest(k, 2, 500).byLuck); expect([...s].sort((a, b) => a - b)).toEqual(s); expect(s[3]!).toBeLessThan(LINES.length); });
});
