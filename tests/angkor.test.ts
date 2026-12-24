import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AGES, bakhengTowers, dayOnTip, figureStars, HAT, ageMetres, ageMiss, lay, onGround, picture, poleStar, rivals, sunAtTip, TEMPLES, tipHeight, type Pt } from '../src/core/angkor';
import { distanceKm } from '../src/core/geo';
import { decodeStars, type Figures } from '../src/core/stars';

describe('the ages of the world', () => {
  it('lengths match the published metres', () => { expect(ageMetres(2)).toBeCloseTo(564.4, 0); expect(ageMetres(1)).toBeCloseTo(377.5, 0); });
  it('miss by what we say: three within half a percent, the moat by nearly two', () => { const m = ageMiss(HAT).map(Math.abs); expect(m[0]).toBeGreaterThan(0.015); expect(m[0]).toBeLessThan(0.02); for (const v of m.slice(1)) expect(v).toBeLessThan(0.005); });
  it('stand as one, two, three, four', () => { const a = AGES[3].hat / 4; AGES.forEach((x, i) => expect(Math.abs(x.hat / a - i - 1)).toBeLessThan(0.02)); });
});
describe('the equinox Sun and the tower', () => {
  it('the tip stands about 7 degrees up from the gate', () => expect(tipHeight(526)).toBeCloseTo(6.86, 1));
  it('falls about two days after the equinox from the gate', () => { const d = dayOnTip(526, 2026); expect(d).toBeGreaterThan(1); expect(d).toBeLessThan(3); expect(Math.abs(sunAtTip(d, 2026, 526).side)).toBeLessThan(0.01); });
  it('hardly changes in nine centuries', () => expect(Math.abs(dayOnTip(526, 1150) - dayOnTip(526, 2026))).toBeLessThan(0.1));
  it('the Sun moves most of its own width in a day', () => { const s = Math.abs(sunAtTip(3, 2026, 526).side - sunAtTip(2, 2026, 526).side) / 0.53; expect(s).toBeGreaterThan(0.6); expect(s).toBeLessThan(1); });
});
it('Bakheng has 108 towers round one', () => { const t = bakhengTowers(), n = (r: string) => t.filter((x) => x.ring === r).length; expect([n('foot'), n('steps'), n('top'), n('middle')]).toEqual([44, 60, 4, 1]); expect(new Set(t.map((x) => `${x.x.toFixed(2)},${x.z.toFixed(2)}`)).size).toBe(109); });
it('puts temples where they are', () => { for (const t of TEMPLES) expect(Math.hypot(...onGround(t)) / 1000).toBeCloseTo(distanceKm(t, TEMPLES[0]!), 1); });
it('the pole passes Thuban, Polaris and Vega', () => { expect(poleStar(-2800)).toMatchObject({ name: 'Thuban' }); expect(poleStar(-2800).off).toBeLessThan(0.5); expect(poleStar(2100).name).toBe('Polaris'); expect(poleStar(2100).off).toBeLessThan(1); expect(poleStar(14000).name).toBe('Vega'); });
describe('the dragon on the ground', () => {
  const b = readFileSync('public/data/stars.bin'), s = decodeStars(b.buffer.slice(b.byteOffset, b.byteOffset + b.length) as ArrayBuffer), f = (JSON.parse(readFileSync('public/data/figures.json', 'utf8')) as Figures).figures, T = TEMPLES.map(onGround), dra = figureStars(f.find((x) => x.id === 'Dra')!);
  const best = (p: Pt[]) => Math.min(lay(p, T).miss, lay(p, T, { flip: true }).miss);
  it('finds a pattern that really is there', () => { const p = T.slice(0, 12).map(([x, z]): Pt => { const a = 1.1, u = x / 200, v = z / 200; return [u * Math.cos(a) - v * Math.sin(a), -(u * Math.sin(a) + v * Math.cos(a))]; }); expect(lay(p, T).miss).toBeLessThan(5); });
  it('gives each star a temple of its own', () => expect(new Set(lay(picture(s, dra, -10499), T).to).size).toBe(dra.length));
  it('misses by more than a kilometre at best', () => { const m = best(picture(s, dra, -10499)); expect(m).toBeGreaterThan(1000); expect(m).toBeLessThan(1200); });
  it('fits worse in 10,500 BC than in 8000 BC, held as seen', () => { const at = (y: number) => lay(picture(s, dra, y), T, { turn: 0 }).miss; expect(at(-10499)).toBeGreaterThan(at(-7999) + 200); });
  it('is beaten by more than half of 300 blind patches', { timeout: 300_000 }, () => { const m = best(picture(s, dra, -10499)), n = rivals(s, dra.length, 56, 300).filter((l) => best(picture(s, l, -10499)) <= m).length; console.log('patches as good as the dragon:', n, 'of 300'); expect(n).toBeGreaterThan(150); });
});
