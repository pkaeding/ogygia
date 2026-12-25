import { describe, expect, it } from 'vitest';
import { again, cleared, CRYPT, evening, FIRST, firstAt, gregorian, hollow, longCount, longDays, PAKAL, PIPE, ROUND, roundName, secondAt, SECOND, squeeze, STAIR, toCity, TOMB, toWorld, TOP } from '../src/core/palenque';
import { Walker } from '../src/core/walk';

describe('Palenque: the calendar', () => {
  it('names the days as the stones do', () => { expect(roundName(0)).toBe('4 Ajaw 8 Kumk’u'); expect(roundName(PAKAL.born)).toBe('8 Ajaw 13 Pop'); expect(roundName(PAKAL.crowned)).toBe('5 Lamat 1 Mol'); expect(roundName(PAKAL.died)).toBe('6 Etz’nab 11 Yax'); expect(roundName(longDays([13, 0, 0, 0, 0]))).toBe('4 Ajaw 3 K’ank’in'); });
  it('puts 13.0.0.0.0 on 21 December 2012, and Pakal in the seventh century', () => { expect(gregorian(longDays([13, 0, 0, 0, 0]))).toEqual({ year: 2012, month: 12, day: 21 }); expect(gregorian(PAKAL.born).year).toBe(603); expect(gregorian(PAKAL.crowned).year).toBe(615); expect(gregorian(PAKAL.died).year).toBe(683); expect(Math.floor((PAKAL.died - PAKAL.born) / 365.2422)).toBe(80); });
  it('brings his crowning round for the 80th time eight days after a piktun turns, in AD 4772', () => { expect(longCount(again(80))).toEqual([1, 0, 0, 0, 0, 8]); expect(gregorian(again(80))).toEqual({ year: 4772, month: 10, day: 21 }); expect(roundName(again(80))).toBe(roundName(PAKAL.crowned)); expect(ROUND).toBe(52 * 365); });
});
describe('Palenque: water', () => { it('leaps higher from a smaller mouth, up to the published limit of about 6 m', () => { expect(squeeze(0.9).jet).toBeLessThan(0.1); expect(squeeze(0.2).jet).toBeGreaterThan(squeeze(0.3).jet); expect(squeeze(0.1).head).toBe(PIPE.fall); expect(squeeze(0.1).spills).toBe(true); }); });
describe('Palenque: ground plan and evening', () => {
  it('turns there and back', () => { const [x, z] = toWorld(TOMB.e, TOMB.s), [e, s] = toCity(x, z); expect(e).toBeCloseTo(TOMB.e); expect(s).toBeCloseTo(TOMB.s); });
  it('sends the midwinter Sun down to the south-west', () => { const low = evening(17.3, 0, 690); expect(low.az).toBeGreaterThan(238); expect(low.az).toBeLessThan(248); expect(low.alt).toBeLessThan(5); });
});
describe('Palenque: the hidden stair', () => {
  it('goes down 45 steps, turns, and goes down 21 more to below the plaza', () => { expect(firstAt(STAIR.top)).toBe(TOP); expect(secondAt(STAIR.foot)).toBeCloseTo(STAIR.footY); expect(STAIR.footY).toBeLessThan(0); expect(cleared(2)).toBe(FIRST); expect(cleared(4)).toBe(FIRST + SECOND); });
  it('can be walked from the temple floor to the king, once the door is open', () => {
    let open = false; const air = hollow(() => open), at = { x: 0.6, y: TOP + 1.5, z: 3 }, w = new Walker(air, at), go = (x: number, z: number) => { for (let i = 0; i < 600; i++) { const dx = x - at.x, dz = z - at.z, l = Math.hypot(dx, dz); if (l < 0.12) return true; w.move((dx / l) * 0.06, 0, (dz / l) * 0.06); expect(air(at.x, at.y, at.z)).toBeLessThan(0); } return false; };
    expect(go(-13.2, 3)).toBe(true); expect(go(-13.2, 1)).toBe(true); expect(go(-4, 1)).toBe(true); expect(at.y).toBeLessThan(1); expect(go(-1, 1)).toBe(false); open = true; go(-4, 1); expect(go(-1, 1)).toBe(true); expect(go(0, 1.4)).toBe(true); expect(at.y).toBeGreaterThan(CRYPT.floor + 0.4);
  });
});
