import { describe, expect, it } from 'vitest';
import { AIR, airAfter, CITY, draught, GIVES, hoursLeft, inside, sealedFor, splash, volume, type Stay } from '../src/core/derinkuyu';
const s = (o: Partial<Stay> = {}): Stay => ({ people: 20000, oxen: 0, shafts: true, doors: true, outside: 0, ...o });
describe('the air of Derinkuyu', () => {
  it('gives each person the published 0.0048 litres a second', () => expect(GIVES.person).toBeCloseTo(17.3, 1));
  it('counts an ox as about five people, and a lamp as nearly one', () => { expect(GIVES.ox / GIVES.person).toBeGreaterThan(4.5); expect(GIVES.ox / GIVES.person).toBeLessThan(6); expect(GIVES.lamp / GIVES.person).toBeCloseTo(0.9, 1); });
  it('uses the limit of 40,000 parts in a million', () => expect(AIR.danger).toBe(0.04));
  it('loses no gas: a shut city holds what was breathed out', () => {
    const c = airAfter(s({ shafts: false, doors: false, outside: 13 }), 6), held = c.reduce((a, x) => a + (x - AIR.fresh) * CITY.floor * CITY.high * 1000, 0), out = 20000 * (GIVES.person + GIVES.lamp / 10) * 6;
    expect(held / out).toBeGreaterThan(0.985); expect(held / out).toBeLessThanOrEqual(1.0001);
  });
  it('shut tight, 20,000 people have less than a night', () => { const h = hoursLeft(s({ shafts: false, doors: false })); expect(h).toBeGreaterThan(5); expect(h).toBeLessThan(10); expect(sealedFor(volume(), 20000)).toBeCloseTo(9.1, 0); });
  it('with the shafts open they can stay', () => { for (const outside of [-10, 0, 30]) expect(hoursLeft(s({ outside }))).toBe(Infinity); });
  it('stands still only when it is as warm outside as in', () => { const q = s(); expect(draught(s({ outside: inside(q) }))).toBeLessThan(1); expect(draught(q)).toBeGreaterThan(20000); expect(inside(q)).toBeLessThan(20); });
  it('oxen cost air', () => expect(hoursLeft(s({ people: 5000, oxen: 1500, shafts: false }))).toBeLessThan(hoursLeft(s({ people: 5000, shafts: false }))));
  it('a pebble down 55 metres takes about three and a half seconds', () => expect(splash(55)).toBeCloseTo(3.51, 1));
});
