import { describe, expect, it } from 'vitest';
import { asEarth, beltHeight, beltLean, beltOnGround, cord, courses, crossing, EARTH, heightFor, KHUFU_TURN, midnightDay, offBy, PASSAGE_X, PHI, PLAN_LEAN, PYRAMIDS, roundOverHeight, seked, sekedText, slantOverHalf, slope, SPACES, stray, UNSEEN, within, BELT } from '../src/core/giza';
import { rng } from '../src/core/rng';
import { starOfDate, starTime, sunHouse } from '../src/core/sky';
const { khufu, khafre, menkaure } = PYRAMIDS;

describe('the shape of the pyramids', () => {
  it('has the published slopes', () => { expect(slope(khufu.base, khufu.height)).toBeCloseTo(51.84, 1); expect(slope(khafre.base, khafre.height)).toBeCloseTo(53.13, 1); });
  it('comes from whole fingers of seked', () => { expect(seked(khufu.base, khufu.height)).toBeCloseTo(5.5, 2); expect(seked(khafre.base, khafre.height)).toBeCloseTo(5.25, 2); expect(sekedText(5.5)).toBe('5 palms 2 fingers'); expect(sekedText(5.25)).toBe('5 palms 1 finger'); expect(sekedText(6)).toBe('6 palms'); expect(heightFor(khufu.base, 5.5)).toBeCloseTo(146.6, 1); });
  it('lands on pi and phi together', () => {
    expect(Math.abs(offBy(roundOverHeight(khufu.base, khufu.height), 2 * Math.PI))).toBeLessThan(0.05); expect(Math.abs(offBy(slantOverHalf(khufu.base, khufu.height), PHI))).toBeLessThan(0.1);
    // One finger either way loses both.
    for (const p of [5.25, 5.75]) expect(Math.abs(offBy(roundOverHeight(khufu.base, heightFor(khufu.base, p)), 2 * Math.PI))).toBeGreaterThan(4);
  });
  it('is a rough model of the Earth at 1 to 43,200', () => { const e = asEarth(khufu.base, khufu.height); expect(offBy(e.round, EARTH.round)).toBeCloseTo(-0.68, 1); expect(offBy(e.pole, EARTH.pole)).toBeCloseTo(-0.37, 1); });
  it('strays about 24 cm over a side', () => expect(Math.abs(stray(khufu.base, KHUFU_TURN))).toBeCloseTo(0.241, 2));
  it('stacks its courses to the full height, biggest at the foot', () => { const c = courses(138.5, 203, rng('c')); expect(c.length).toBe(203); expect(c.reduce((a, b) => a + b, 0)).toBeCloseTo(138.5, 6); expect(c[0]).toBeGreaterThan(1.2); expect(c[0]).toBeLessThan(1.7); expect(Math.min(...c)).toBeGreaterThan(0.4); expect(Math.max(...c.slice(30, 40))).toBeGreaterThan(1.8 * c[25]! * 0.6); });
});
describe('Orion', () => {
  it('leans as critics measured in 10,500 BC, and the pyramids do not', () => { expect(PLAN_LEAN).toBeCloseTo(37.9, 0); expect(beltLean(-10499)).toBeGreaterThan(47); expect(beltLean(-10499)).toBeLessThan(51.5); });
  it('matches the plan best about 12,000 BC', () => { let best = 0, d = 99; for (let y = -13000; y < 2000; y += 50) { const e = Math.abs(beltLean(y) - PLAN_LEAN); if (e < d) { d = e; best = y; } } expect(best).toBeGreaterThan(-12200); expect(best).toBeLessThan(-11800); });
  it('stands at the angle of the southern shaft when the pyramid was built', () => expect(beltHeight(-2559, 29.9792)).toBeCloseTo(45, 0));
  it('is lowest near 10,500 BC', () => { const low = beltHeight(-10599, 29.98); expect(low).toBeCloseTo(10, 0); for (const y of [-12500, -9000, -2500, 2000]) expect(beltHeight(y, 29.98)).toBeGreaterThan(low); });
  it('lands its ends on the end pyramids in the right scale', () => { const [a, , c] = beltOnGround(-12000); expect(a).toEqual([0, 0]); expect(Math.hypot(...c)).toBeCloseTo(Math.hypot(menkaure.x, menkaure.z), 3); expect(Math.hypot(c[0] - menkaure.x, c[1] - menkaure.z)).toBeLessThan(15); expect(beltOnGround(-12000, 'map')[2][1]).toBeLessThan(0); });
  it('misses Khafre by a few tens of metres even at its best', () => { const [, b] = beltOnGround(-12000); const miss = Math.hypot(b[0] - khafre.x, b[1] - khafre.z); expect(miss).toBeLessThan(90); expect(miss).toBeGreaterThan(5); });
  it('finds the night when a star stands south at midnight', () => { for (const y of [-10499, -2499, 2026]) { const ra = starOfDate(BELT.alnilam[0], BELT.alnilam[1], y).ra, day = midnightDay(ra, y), h = crossing(ra, day, y); expect(Math.min(h, 24 - h)).toBeLessThan(0.01); const t = starTime({ hour: h, day, year: y }); expect(Math.abs(((t - ra + 540) % 360) - 180)).toBeLessThan(0.1); } });
});
it('the equinox Sun of 10,500 BC stands inside the modern borders of Leo', () => { expect(sunHouse(0, -10499)).toBe('Leo'); expect(sunHouse(0, -2499)).toBe('Taurus'); });
describe('north by two stars', () => {
  it('is exact about 2467 BC, as Spence found', () => { let y = -2600; while (Math.sign(cord(y).miss) === Math.sign(cord(-2600).miss) && y < -2300) y++; expect(Math.abs(y + 2466)).toBeLessThan(12); });
  it('drifts by about half a degree a century', () => expect(Math.abs(cord(-2400).miss - cord(-2500).miss)).toBeGreaterThan(25));
});
describe('inside Khufu’s', () => {
  const s = (id: string) => SPACES.find((x) => x.id === id)!;
  it('the gallery ends over the middle, at the level of the King’s Chamber', () => { expect(Math.abs(s('gallery').b[0])).toBeLessThan(2); expect(s('gallery').b[1] - 3.9).toBeGreaterThan(41); expect(s('gallery').b[1] - 3.9).toBeLessThan(44); });
  it('the pit is about 30 m down, under the middle', () => { expect(s('pit').a[1]).toBeCloseTo(-29.5, 0); expect(s('pit').a[0]).toBeGreaterThan(0); expect(s('pit').b[0]).toBeLessThan(12); });
  it('shafts from the King’s Chamber reach the outside, and those from the Queen’s do not', () => { const nearFace = ([z, y]: readonly [number, number]) => 1 - y / khufu.height - Math.abs(z) / (khufu.base / 2); for (const id of ['kings-north', 'kings-south']) expect(Math.abs(nearFace(s(id).b)), id).toBeLessThan(0.06); for (const id of ['queens-north', 'queens-south']) { expect(within(s(id).b), id).toBe(true); expect(nearFace(s(id).b), id).toBeGreaterThan(0.08); } });
  it('the voids lie inside, the big one above the gallery and at least 30 m long', () => { const v = UNSEEN.void; expect(within(v.a)).toBe(true); expect(within(v.b)).toBe(true); expect(Math.hypot(v.b[0] - v.a[0], v.b[1] - v.a[1])).toBeGreaterThanOrEqual(30); expect(v.a[1]).toBeGreaterThan(s('gallery').b[1] - 3); expect(PASSAGE_X).toBeCloseTo(7.3); });
});
describe('the long swing of Orion', () => {
  it('has its lowest point within a few centuries of 10,500 BC, as the bold idea says', () => { let low = 0, least = 99; for (let y = -14000; y <= 2000; y += 50) { const a = beltHeight(y, 29.979); if (a < least) { least = a; low = y; } } console.log('lowest', low, least.toFixed(1)); expect(Math.abs(low + 10499)).toBeLessThan(700); });
});
