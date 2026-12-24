import { describe, expect, it } from 'vitest';
import { CASTILLO, clapSound, COURT, cornerAt, evening, EVENINGS, flutterRate, FULL, glide, LAT, litFrom, returns, SEASONS, serpentAt, STAIR, terraces, toPyramid } from '../src/core/chichen';
import { fromBearing } from '../src/core/sky';
import { longitudeAfter } from '../src/core/teotihuacan';
import { julianDay, setting, venus } from '../src/core/venus';

describe('the serpent of light', () => {
  it('has the shape that was published', () => {
    expect(terraces).toHaveLength(9); expect(terraces[0]!.a0 * 2).toBeCloseTo(55.3); expect(terraces[8]!.y1).toBeCloseTo(24); expect(CASTILLO.steps * 4 + 1).toBe(365);
    const c = cornerAt(10); expect(c).toHaveLength(4); for (const [x, z] of c) { expect(x).toBeLessThanOrEqual(10 + 1e-9); expect(z).toBeLessThanOrEqual(10 + 1e-9); } expect(c[0]![0]).toBeCloseTo(10); expect(c[3]![1]).toBeCloseTo(10);
  });
  it('turns directions into its own axes', () => { expect(toPyramid(fromBearing(21))[2]).toBeCloseTo(1); expect(toPyramid(fromBearing(291))[0]).toBeCloseTo(-1); });
  it('throws plain shadows rightly', () => {
    expect(litFrom([0, 40, 0], [0, 1, 0])).toBe(true); expect(litFrom([0, 10, 0], [0, 1, 0])).toBe(false);
    // Sun low behind it: dark close by, light far off.
    const s = toPyramid(fromBearing(201, 30)); expect(litFrom([0, 0.1, 30], s)).toBe(false); expect(litFrom([0, 0.1, 70], s)).toBe(true);
  });
  it('makes seven triangles near five o’clock at the equinox, for something over half an hour', () => {
    const e = evening(0, 2000); expect(e.best).toBeGreaterThanOrEqual(FULL); expect(e.best).toBeLessThanOrEqual(8); expect(e.minutes).toBeGreaterThan(25); expect(e.minutes).toBeLessThan(60); expect(e.hour).toBeGreaterThan(16.7); expect(e.hour).toBeLessThan(17.7);
  }, 30000);
  it('shows none at midsummer or midwinter', () => { expect(evening(93, 2000).best).toBeLessThan(3); expect(evening(275, 2000).best).toBeLessThan(3); }, 30000);
  it('shows none if the pyramid faces north, or east as the Osario does', () => { expect(evening(0, 2000, 0).best).toBeLessThan(3); expect(evening(0, 2000, 111).minutes).toBe(0); }, 30000);
  it('shows seven for a quarter of an hour on about 54 evenings a year', () => {
    expect(EVENINGS).toBe(54); const long = (d: number) => evening((longitudeAfter(d, 2000) / 360) * 365.2422, 2000).minutes >= 15;
    for (const [a, b] of SEASONS) { expect(long(a), `${a}`).toBe(true); expect(long(b), `${b}`).toBe(true); expect(long(a - 1), `${a - 1}`).toBe(false); expect(long(b + 1), `${b + 1}`).toBe(false); }
  }, 60000);
  it('works from the side wall of the stair', () => { expect(STAIR.foot).toBeGreaterThan(CASTILLO.base / 2); expect(serpentAt({ hour: 12, day: 0, year: 2000 }).lit).toBeLessThan(0.01); });
});
describe('the echo', () => {
  it('falls from 796 to 471 hertz in 177 milliseconds at 10 metres (Declercq and others, 2004)', () => {
    const g = glide(10), r = returns(10); expect(Math.abs(g[0]!.hz / 796 - 1)).toBeLessThan(0.02); expect(Math.abs(g[g.length - 1]!.hz / 471 - 1)).toBeLessThan(0.02); expect((r[r.length - 1]! - r[0]!) * 1000).toBeCloseTo(177, -1);
  });
  it('makes a sound with no faults in it', () => { const w = clapSound(8000, 10); expect(w.every(Number.isFinite)).toBe(true); expect(Math.max(...w)).toBeLessThanOrEqual(1); expect(w.length).toBeGreaterThan(1500); });
  it('flutters between the ball court’s walls a little over four times a second (Lubman)', () => { expect(flutterRate).toBeGreaterThan(4); expect(flutterRate).toBeLessThan(5); expect(COURT.apart).toBe(36); });
});
describe('Venus', () => {
  it('crossed the Sun on 6 June 2012', () => { expect(Math.abs(venus(2456084.56).gap)).toBeLessThan(0.3); });
  it('stood about 46 degrees from the Sun on 24 March 2020, as evening star, and went as far north as 27.8 degrees that May', () => { const v = venus(2458933.4); expect(v.gap).toBeGreaterThan(45.8); expect(v.gap).toBeLessThan(46.4); let top = 0; for (let d = 0; d < 80; d++) top = Math.max(top, venus(2458933 + d).dec); expect(top).toBeCloseTo(27.8, 0); });
  it('knows the season', () => { expect(Math.min(venus(2458928.66).season, 360 - venus(2458928.66).season)).toBeLessThan(0.3); expect(julianDay(2000)).toBe(2451557.5); expect(julianDay(1000)).toBe(2086307.5); });
  it('comes back to the same places every eight years', () => { const j = julianDay(1000); for (const d of [100, 500, 900, 2000]) expect(Math.abs(venus(j + d).dec - venus(j + d + 2920).dec)).toBeLessThan(2.6); });
  it('sets farthest north near the line of the Caracol’s stair', () => { const j = julianDay(1000); let far = 0; for (let d = 0; d < 2920; d++) { const v = venus(j + d); if (v.gap > 8) far = Math.max(far, setting(v.dec, LAT)); } expect(Math.abs(far - 297.5)).toBeLessThan(3); });
});
