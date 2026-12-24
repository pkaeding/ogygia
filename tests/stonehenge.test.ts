import { describe, expect, it } from 'vitest';
import { bearing, sunLocal } from '../src/core/sky';
import { AXIS, DRAG, HOLES, RING, STATIONS, TRILITHONS, fullMoon, haulers, holesApart, levermen, midsummer, nodePlace, onAxis, raisers, runMachine, score, sunMoonAngle, sunPlace, uprightBearing } from '../src/core/stonehenge';
import { turnDiff } from '../src/core/vec';

const jd = (y: number, m: number, d: number) => Date.UTC(y, m - 1, d) / 86400000 + 2440587.5;
const moonNear = (day: number) => fullMoon(Math.round((day - 2451550.1) / 29.530589 - 0.5));

describe('the plan', () => {
  it('has thirty uprights, with the axis passing between 30 and 1', () => { expect(turnDiff(uprightBearing(1), AXIS)).toBeCloseTo(6); expect(turnDiff(uprightBearing(30), AXIS)).toBeCloseTo(-6); });
  it('leaves room to walk between uprights', () => { const gap = 2 * RING.radius * Math.sin(Math.PI / 30) - RING.width; expect(gap).toBeGreaterThan(0.9); expect(gap).toBeLessThan(1.4); });
  it('grows to 7.3 metres at the back of the horseshoe, inside the ring', () => { expect(Math.max(...TRILITHONS.map((t) => t.height))).toBe(7.3); expect(TRILITHONS.map((t) => t.height)).toEqual([6, 6.5, 7.3, 6.5, 6]); for (const t of TRILITHONS) expect(Math.hypot(t.u, t.v)).toBeLessThan(RING.radius - 3); });
  it('sets the station stones in a rectangle on the ring of pits', () => { for (const s of STATIONS) expect(Math.abs(Math.hypot(s.u, s.v) - HOLES.radius)).toBeLessThan(0.2); });
  it('runs the axis to the north-east', () => { const [x, z] = onAxis(10, 0); expect(bearing([x, 0, z]).az).toBeCloseTo(AXIS); });
  it('meets midsummer sunrise and midwinter sunset of 2500 BC to within three degrees', () => {
    const rise = bearing(sunLocal({ hour: 3.92, day: 91.3, year: -2499 }, 51.1789)), set = bearing(sunLocal({ hour: 15.64, day: 273.9, year: -2499 }, 51.1789));
    expect(rise.alt).toBeGreaterThan(0); expect(rise.alt).toBeLessThan(1.5); expect(Math.abs(turnDiff(rise.az, AXIS))).toBeLessThan(3); expect(Math.abs(turnDiff(set.az, AXIS + 180))).toBeLessThan(3);
  });
});
describe('eclipses of the Moon', () => {
  // Greatest eclipse and umbral magnitude as published in NASA's catalogue (F. Espenak).
  it.each([[2018, 7, 27, 1.609], [2019, 7, 16, 0.653], [2021, 5, 26, 1.009], [2022, 11, 8, 1.359], [2025, 3, 14, 1.178], [2025, 9, 7, 1.362], [2026, 3, 3, 1.151], [2026, 8, 28, 0.93]])('gets %i-%i-%i right', (y, m, d, size) => { const f = moonNear(jd(y, m, d) + 0.5); expect(Math.abs(f.jd - jd(y, m, d) - 0.5)).toBeLessThan(0.6); expect(Math.abs(f.dark - size)).toBeLessThan(0.03); });
  it('knows an ordinary full moon', () => { expect(moonNear(jd(2025, 6, 11)).dark).toBeLessThan(0); });
  it('swings the crossing point round in 18.6 years', () => { const t = 2451545; expect(Math.abs(turnDiff(nodePlace(t), nodePlace(t + 18.61 * 365.25)))).toBeLessThan(0.3); });
  it('finds midsummer', () => { expect(Math.abs(midsummer(2000) - 2451716.57)).toBeLessThan(0.05); expect(sunPlace(midsummer(-2499))).toBeCloseTo(90, 3); });
});
describe('Hoyle’s machine', () => {
  const run = runMachine(56), s = score(run);
  it('watches every full moon for 56 years', () => { expect(run.length).toBeGreaterThan(690); expect(run.length).toBeLessThan(694); });
  it('starts on time and never leaves the ring', () => { for (const w of run) for (const h of Object.values(w.at)) { expect(h).toBeGreaterThanOrEqual(0); expect(h).toBeLessThan(56); } });
  it('puts the Moon across from the Sun at every full moon', () => { for (const w of run) expect(holesApart(w.at.sun, w.at.moon)).toBe(28); });
  it('is right far more often than chance', () => { expect(s).toEqual({ warnings: 72, right: 63, quiet: 9, missed: 25 }); });
  it('catches 85 of 88 when two holes count, as we say on the page', () => { const t = score(runMachine(56, { near: 2 })); expect(t.right).toBe(85); expect(t.missed).toBe(3); expect(t.quiet).toBe(40); });
  it('falls apart when nobody puts the Sun’s marker right', () => { expect(score(runMachine(56, { care: false })).right).toBeLessThan(20); });
});
describe('the right angle', () => {
  it('is 93 degrees at Stonehenge and 90 near 50 north, as we say on the page', () => { expect(sunMoonAngle(51.18, -2499)).toBeCloseTo(93, 0); expect(Math.abs(sunMoonAngle(50, -2499)! - 90)).toBeLessThan(0.3); });
  it('opens as you go north, until the Moon no longer rises', () => { expect(sunMoonAngle(57, -2499)!).toBeGreaterThan(sunMoonAngle(45, -2499)! + 25); expect(sunMoonAngle(64, -2499)).toBeNull(); });
});
describe('people and stones', () => {
  it('agrees with the 1990s pull: 130 people, 40 tonnes, 1 in 20, greased rails', () => { expect(Math.abs(haulers(40, DRAG.greased, 20) - 130)).toBeLessThan(5); });
  it('agrees with the 2016 pull: ten people and a one-tonne stone', () => expect(haulers(1, DRAG.dry)).toBe(10));
  it('needs fewer hands as the stone comes upright', () => { expect(raisers(40, 20)).toBeGreaterThan(raisers(40, 8)); expect(raisers(40, 0)).toBe(0); expect(levermen(10)).toBeLessThan(20); });
});
