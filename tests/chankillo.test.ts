import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EYE, EAST, ROW_LONG, TOWERS, WEST, corners, daysApart, goingNorth, moonReach, randomRow, randomWatcher, riseOf, share, skyline, sunrise, toothAt, twinDay, TOOTH, dailyStep, YEAR } from '../src/core/chankillo';
import { sample, type Grid, type GroundInfo } from '../src/core/height';
import { rng } from '../src/core/rng';
import { tilt } from '../src/core/sky';

const dir = 'public/data/places/chankillo/', info = JSON.parse(readFileSync(`${dir}ground.json`, 'utf8')) as GroundInfo;
const grid = (k: 'near' | 'far'): Grid => { const b = readFileSync(`${dir}${k}.bin`); return { ...info[k], data: new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)) }; };
const near = grid('near'), far = grid('far'), height = (x: number, z: number) => sample(Math.max(Math.abs(x), Math.abs(z)) < 2900 ? near : far, x, z) - info.elevation;
const line = skyline(height, EYE, 50, 130), JUNE = 91.3, DECEMBER = 273.9;

describe('the row', () => {
  it('has the published sizes', () => {
    expect(TOWERS).toHaveLength(13);
    TOWERS.forEach((t, i) => { expect(t.w * t.d).toBeGreaterThan(75); expect(t.w * t.d).toBeLessThan(125); expect(t.h).toBeGreaterThanOrEqual(2); expect(t.h).toBeLessThanOrEqual(6);
      if (i) { const p = TOWERS[i - 1]!, g = Math.hypot(t.x - p.x, t.z - p.z) - (t.d + p.d) / 2; expect(g).toBeGreaterThan(4.69); expect(g).toBeLessThan(5.11); } });
  });
  it('stands on the crest where two published positions put it', () => { // KML of the ends: 9.560337 S 78.227511 W, 9.562056 S 78.227585 W
    expect(Math.hypot(TOWERS[0]!.x - 438, TOWERS[0]!.z - 148)).toBeLessThan(15); expect(Math.hypot(TOWERS[12]!.x - 430, TOWERS[12]!.z - 338)).toBeLessThan(15);
    for (const t of TOWERS.slice(0, 10)) expect(height(t.x, t.z)).toBeGreaterThan(Math.max(height(t.x - 25, t.z), height(t.x + 25, t.z)));
    expect(ROW_LONG).toBeGreaterThan(180); expect(ROW_LONG).toBeLessThan(200);
  });
  it('is about 200 m from each observing point', () => { for (const p of [WEST, EAST]) { const d = Math.abs(p.x - TOWERS[6]!.x); expect(d).toBeGreaterThan(195); expect(d).toBeLessThan(240); } });
});
describe('the calendar, over the real ground', () => {
  it('puts the June Sun just left of Tower 1, the December Sun on Tower 13, and the equinox between 6 and 7', () => {
    const j = sunrise(JUNE, line), d = sunrise(DECEMBER, line), e = sunrise(0, line);
    expect(toothAt(j.az)).toBe(0.5); expect(toothAt(j.az + 3)).toBe(1); expect(toothAt(d.az)).toBe(13); expect(toothAt(e.az)).toBe(6.5);
  });
  it('lets the slope of the mountain meet the ridge just left of Tower 1', () => { const j = sunrise(JUNE, line); expect(line.at(j.az - 6)).toBeGreaterThan(line.at(j.az) + 1.2); });
  it('takes about ten days from gap to gap in the middle', () => {
    const at: number[] = []; for (let n = 4; n <= 9; n++) { let best = 0, miss = 9; for (let day = -70; day < 70; day += 0.5) { const s = sunrise(day, line).az, a = corners(TOWERS[n - 1]!), b = corners(TOWERS[n]!), mid = [...a, ...b].reduce((q, [x, z]) => q + Math.atan2(x - EYE.x, EYE.z - z) * (180 / Math.PI), 0) / 8, off = Math.abs(s - mid); if (off < miss) { miss = off; best = day; } } at.push(best); }
    for (let i = 1; i < at.length; i++) { const gap = Math.abs(at[i]! - at[i - 1]!); expect(gap).toBeGreaterThan(8); expect(gap).toBeLessThan(12.5); }
  });
  it('moves by most of a Sun’s width a day at the equinox, and hardly at all at the solstice', () => { expect(Math.abs(dailyStep(0, line))).toBeGreaterThan(0.35); expect(Math.abs(dailyStep(JUNE, line))).toBeLessThan(0.06); });
  it('gives each spot two days a year', () => { for (const d of [10, 60, 150, 220, 330]) expect(Math.abs(sunrise(d, line).az - sunrise(twinDay(d), line).az)).toBeLessThan(0.25); expect(goingNorth(0)).toBe(true); expect(goingNorth(180)).toBe(false); expect(daysApart(360, 5)).toBeCloseTo(10.24, 1); });
  it('uses the tilt of the time', () => { expect(tilt(YEAR)).toBeCloseTo(23.73, 1); });
});
it('the Moon overshoots the row in some years and falls short of it in others', () => {
  expect(moonReach(0)).toBeCloseTo(28.9, 0); expect(moonReach(9.3)).toBeCloseTo(18.6, 0);
  const wide = [riseOf(moonReach(0), line).az, riseOf(-moonReach(0), line).az], small = [riseOf(moonReach(9.3), line).az, riseOf(-moonReach(9.3), line).az];
  expect(toothAt(wide[0]!)).toBe(0.5); expect(toothAt(wide[1]!)).toBe(13.5); expect(toothAt(small[0]!)).toBeGreaterThan(1); expect(toothAt(small[1]!)).toBeLessThan(13);
});
it('chance alone seldom does it', () => {
  const a = share(randomRow, rng(1), 200_000), b = share(randomWatcher, rng(2), 200_000);
  expect(a).toBeGreaterThan(0.0005); expect(a).toBeLessThan(0.02); expect(b).toBeGreaterThan(a); expect(b).toBeLessThan(0.1); expect(TOOTH).toBeLessThan(5);
});
