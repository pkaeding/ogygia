import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { bestCircle, countNear, hunt, luck, randomPole } from '../src/core/chance';
import { arc, distanceKm, heading, offCircleKm, toLatLon, toVec } from '../src/core/geo';
import { area, clip, coursed, cutOut, polygonal, rubble, type Pt } from '../src/core/masonry';
import { rng } from '../src/core/rng';
import { iceShare, seaLevel, seaRise } from '../src/core/sea';
import { decodeStars, starColour, starDir, type Figures } from '../src/core/stars';
import { aboutYear, bc, dayText, hourText, spanText, yearText } from '../src/core/time';

const GIZA = { lat: 29.9792, lon: 31.1342 }, MACHU = { lat: -13.1631, lon: -72.545 };
describe('time in words', () => {
  it('has no year zero', () => { expect(yearText(0)).toBe('1 BC'); expect(yearText(1)).toBe('AD 1'); expect(yearText(bc(9600))).toBe('9600 BC'); expect(yearText(bc(10500))).toBe('10,500 BC'); expect(yearText(1450)).toBe('1450'); });
  it('rounds and joins', () => { expect(aboutYear(bc(9612))).toBe('9600 BC'); expect(aboutYear(1450)).toBe('1450'); expect(spanText(bc(2600), bc(2500))).toBe('2600 to 2500 BC'); expect(spanText(-10, 20)).toBe('11 BC to AD 20'); });
  it('counts days from the equinox', () => { expect(dayText(0)).toBe('20 March'); expect(dayText(93)).toBe('21 June'); expect(dayText(276)).toBe('21 December'); expect(hourText(5.5)).toBe('05:30'); expect(hourText(-1)).toBe('23:00'); });
});
describe('the globe', () => {
  it('goes there and back', () => { const p = toLatLon(toVec(MACHU)); expect(p.lat).toBeCloseTo(MACHU.lat); expect(p.lon).toBeCloseTo(MACHU.lon); });
  it('measures', () => { expect(distanceKm({ lat: 51.5074, lon: -0.1278 }, { lat: 40.7128, lon: -74.006 })).toBeCloseTo(5570, -1); expect(heading({ lat: 0, lon: 0 }, { lat: 0, lon: 10 })).toBeCloseTo(90); });
  it('draws arcs that start and end on the ground', () => { const a = arc(GIZA, MACHU, 10, 0.2); expect(Math.hypot(...a[0]!)).toBeCloseTo(1); expect(Math.hypot(...a[5]!)).toBeCloseTo(1.2); expect(a).toHaveLength(11); });
});
describe('the sea', () => {
  it('stood 130 m lower at the peak of the ice and is home now', () => { expect(seaLevel(bc(19000))).toBeLessThan(-128); expect(seaLevel(2000)).toBeCloseTo(0, 1); expect(iceShare(bc(20000))).toBe(1); expect(iceShare(2026)).toBeLessThan(0.01); });
  it('never falls again after the peak', () => { let last = -999; for (let y = bc(19000); y < 2000; y += 100) { const s = seaLevel(y); expect(s).toBeGreaterThanOrEqual(last); last = s; } });
  it('jumped in the great melt', () => { expect(seaRise(bc(12400))).toBeGreaterThan(3); expect(seaRise(bc(2000))).toBeLessThan(0.2); });
});
describe('stars', () => {
  const b = readFileSync('public/data/stars.bin'), s = decodeStars(b.buffer.slice(b.byteOffset, b.byteOffset + b.length) as ArrayBuffer);
  const f = JSON.parse(readFileSync('public/data/figures.json', 'utf8')) as Figures;
  it('begin with Sirius, where it should be', () => { expect(f.named[0]).toEqual([0, 'Sirius']); expect(s.mag[0]).toBeCloseTo(-1.44, 1); const d = starDir(s, 0); expect((Math.asin(d[2]) * 180) / Math.PI).toBeCloseTo(-16.72, 1); });
  it('drift: Sirius has moved over four degrees since 10,500 BC', () => { const a = starDir(s, 0), z = starDir(s, 0, bc(10500)); expect((Math.acos(a[0] * z[0] + a[1] * z[1] + a[2] * z[2]) * 180) / Math.PI).toBeCloseTo(4.65, 0); expect(z[2]).toBeGreaterThan(a[2]); });
  it('have figures that point at real stars', () => { for (const g of f.figures) for (const l of g.lines) for (const i of l) expect(i).toBeLessThan(s.count); expect(f.figures).toHaveLength(88); });
  it('have warm and cool colours, and refuse a broken file', () => { expect(starColour(1.6)[2]).toBeLessThan(0.5); expect(starColour(-0.2)[2]).toBe(1); expect(() => decodeStars(new ArrayBuffer(13))).toThrow(); });
});
describe('stones', () => {
  const wall = { width: 10, height: 4, foot: 1, top: 0.4 };
  const total = (s: { poly: Pt[] }[]) => s.reduce((t, x) => t + area(x.poly), 0);
  it('fill the wall with no gaps, whichever way they are cut', () => { for (let k = 0; k < 5; k++) { expect(total(polygonal(wall, rng(k)))).toBeGreaterThan(39); expect(total(polygonal(wall, rng(k)))).toBeLessThan(40.001); expect(total(coursed(wall, rng(k)))).toBeCloseTo(40, 6); } });
  it('are bigger at the foot', () => { const s = polygonal(wall, rng(3)), mean = (f: (y: number) => boolean) => { const g = s.filter((x) => f(x.at[1])); return total(g) / g.length; }; expect(mean((y) => y < 1)).toBeGreaterThan(2 * mean((y) => y > 3)); });
  it('leave gaps when they are only rubble', () => expect(total(rubble(wall, rng(1)))).toBeLessThan(33));
  it('make room for a window', () => { const w = cutOut(coursed(wall, rng(2)), 4, 1, 5, 2); expect(total(w)).toBeCloseTo(39, 5); expect(w.some((s) => s.at[0] > 4.05 && s.at[0] < 4.95 && s.at[1] > 1.05 && s.at[1] < 1.95)).toBe(false); });
  it('clip cleanly', () => expect(area(clip([[0, 0], [2, 0], [2, 2], [0, 2]], [1, 0], 1))).toBeCloseTo(2));
  it('come out the same every time', () => expect(polygonal(wall, rng('a'))).toEqual(polygonal(wall, rng('a'))));
});
describe('chance', () => {
  it('finds the circle through places that share one', () => { const on = [0, 40, 90, 200].map((lon) => ({ lat: 0, lon })), all = [...on, { lat: 50, lon: 10 }]; const b = bestCircle(all, 50); expect(b.count).toBe(4); expect(countNear(b.pole, on, 1)).toBe(4); expect(offCircleKm(b.pole, all[4]!)).toBeGreaterThan(5000); });
  it('spreads random circles evenly', () => { const r = rng(5); let z = 0; for (let i = 0; i < 4000; i++) z += Math.abs(randomPole(r)[1]); expect(z / 4000).toBeCloseTo(0.5, 1); });
  it('gives a share between none and all, the same each time', () => { const p = Array.from({ length: 12 }, (_, i) => ({ lat: i * 9 - 50, lon: i * 31 - 170 })); const a = luck(p, 100, 4, 20); expect(a).toEqual(luck(p, 100, 4, 20)); expect(a.share).toBeGreaterThanOrEqual(0); expect(a.share).toBeLessThanOrEqual(1); });
  it('finds pi in the Great Pyramid', () => { const h = hunt({ side: 230.33, height: 146.6 }, 0.001); expect(h.hits.some((x) => x.name === 'pi')).toBe(true); });
  it('finds wonders in a garden shed too', () => expect(hunt({ width: 2.4, length: 3.05, height: 2.13, door: 0.76, window: 0.61, eaves: 1.83 }, 0.005).hits.length).toBeGreaterThan(5));
});
