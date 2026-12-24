import { describe, expect, it } from 'vitest';
import { bearing, constellationAt, equinoxLongitude, fromBearing, moonExtremes, polePointing, riseBearing, skyTurn, starOfDate, sunHouse, sunLocal, sunOfDate, sunriseHour, tilt, transit, vecToRaDec, zodiacAge, apply, raDecToVec } from '../src/core/sky';
import { angleDeg } from '../src/core/vec';
import { bc } from '../src/core/time';

describe('the slow turn of the sky', () => {
  it('starts from today', () => {
    expect(tilt(2000)).toBeCloseTo(23.439, 2);
    expect(vecToRaDec(polePointing(2000)).dec).toBeGreaterThan(89.99);
  });
  it('matches the published tilt of the axis in the past', () => {
    // Laskar 1986: 24.0 degrees about 3000 BC (24.03), and a peak near 24.24 about 7500 BC.
    expect(tilt(bc(3000))).toBeCloseTo(24.03, 1);
    expect(tilt(bc(7500))).toBeCloseTo(24.23, 1);
    expect(tilt(bc(7500))).toBeGreaterThan(tilt(bc(12000)));
  });
  it('puts Thuban at the pole when the pyramids were young', () => {
    expect(starOfDate(211.097, 64.376, bc(2790)).dec).toBeGreaterThan(89.7);
    expect(starOfDate(211.097, 64.376, bc(2560)).dec).toBeGreaterThan(88);
  });
  it('puts Vega near the pole about 12,000 BC', () => expect(starOfDate(279.234, 38.784, bc(12000)).dec).toBeGreaterThan(84));
  it('swings Orion low in 10,500 BC and high today, as Bauval says', () => {
    const alnilam = (y: number) => transit(starOfDate(84.053, -1.202, y).dec, 29.98).alt;
    expect(alnilam(bc(10500))).toBeLessThan(13);
    expect(alnilam(bc(2500))).toBeGreaterThan(43);
    expect(alnilam(2000)).toBeGreaterThan(alnilam(bc(2500)));
  });
  it('walks the equinox backwards through the zodiac', () => {
    expect(zodiacAge(2000)).toBe('Pisces');
    expect(zodiacAge(bc(1000))).toBe('Aries');
    expect(zodiacAge(bc(3000))).toBe('Taurus');
    expect(zodiacAge(bc(10000))).toBe('Leo');
    expect(equinoxLongitude(1000)).toBeCloseTo(13.95, 0);
    expect(constellationAt(5)).toBe('Pisces');
    expect(sunHouse(91.3, bc(2500))).toBe('Leo');
  });
  it('keeps the turned axes square', () => {
    const m = skyTurn({ hour: 3, day: 40, year: -9000 }, 37);
    expect(angleDeg(m[0], m[1])).toBeCloseTo(90, 6);
    // and right-handed: it moves the pole to due north at the latitude's height
    const pole = bearing(apply(m, polePointing(-9000)));
    expect(pole.alt).toBeCloseTo(37, 4);
    expect(Math.min(pole.az, 360 - pole.az)).toBeLessThan(0.001);
  });
});
describe('the Sun', () => {
  it('rises due east at the equinox and stands south at noon', () => {
    const noon = bearing(sunLocal({ hour: 12, day: 91.31, year: 2000 }, 29.98));
    expect(noon.az).toBeCloseTo(180, 3);
    expect(noon.alt).toBeCloseTo(90 - 29.98 + 23.44, 1);
    expect(riseBearing(0, 30, 0, 0)).toBeCloseTo(90, 6);
    expect(bearing(sunLocal({ hour: 6, day: 0, year: 2000 }, 30)).az).toBeCloseTo(90, 3);
    expect(bearing(sunLocal({ hour: 15, day: 0, year: 2000 }, 30)).az).toBeGreaterThan(180);
  });
  it('rises over Stonehenge at midsummer near 49 to 51 degrees', () => {
    const az = riseBearing(sunOfDate(91.31, bc(2500)).dec, 51.179, 0.6)!;
    expect(az).toBeGreaterThan(48); expect(az).toBeLessThan(51);
    expect(sunriseHour(91.31, 2000, 51.179)).toBeCloseTo(3.7, 0);
    expect(sunriseHour(91.31, 2000, 80)).toBeNull();
  });
  it('turns bearings into directions and back', () => { const b = bearing(fromBearing(123, 20)); expect(b.az).toBeCloseTo(123); expect(b.alt).toBeCloseTo(20); });
  it('lets the Moon outrun the Sun', () => { const m = moonExtremes(2000); expect(m.major).toBeCloseTo(28.6, 1); expect(m.minor).toBeCloseTo(18.3, 1); });
});
it('agrees with a known star of date', () => {
  // Sirius is at RA 101.287 Dec -16.716 (J2000); in AD 1000 near RA 90.3.
  const s = starOfDate(101.287, -16.716, 1000);
  expect(s.ra).toBeGreaterThan(89); expect(s.ra).toBeLessThan(91.5);
  expect(angleDeg(raDecToVec(0, 90), [0, 0, 1])).toBeCloseTo(0);
});
