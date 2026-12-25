import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BENDS, EARTH, EGG_AXIS, GAZE, LENGTH, NEWARK_AXIS, PATTERNS, along, bestLay, chart, layOver, marks, northMoon, spinTest, sunset, work } from '../src/core/serpent-mound';
import { decodeStars } from '../src/core/stars';
import { tilt } from '../src/core/sky';

const raw = (f: string) => new Uint8Array(readFileSync(f)).buffer;
describe('Serpent Mound', () => {
  it('is as long as the published surveys say', () => { expect(LENGTH).toBeGreaterThan(405); expect(LENGTH).toBeLessThan(418); }); // 411 m; Burks's survey about 415 m
  it('has seven bends, by turns to either side', () => { expect(BENDS.length).toBe(7); BENDS.forEach((b, i) => expect(b.az < 180).toBe(i % 2 === 0)); });
  it('looks where Cook and Lepper measured, 300 degrees 5 minutes, give or take', () => { expect(Math.abs(GAZE - 300.08)).toBeLessThan(1.5); expect(EGG_AXIS).toBeGreaterThan(294); expect(EGG_AXIS).toBeLessThan(307); });
  it('faces a midsummer sunset that hardly moves in 13,000 years', () => { const az = [-10999, -300, 1070, 2026].map((y) => sunset(tilt(y), () => 0.7).az); expect(Math.max(...az) - Math.min(...az)).toBeLessThan(1.2); expect(Math.abs(az[1]! - GAZE)).toBeLessThan(1); });
  it('adds up the work', () => { const w = work(1, 50); expect(w.days).toBeGreaterThan(20); expect(w.days).toBeLessThan(22); expect(work(0.5, 50).days).toBeCloseTo(w.days / 2, 6); });
  it('agrees with the grid it was summed from', () => { const b = new Uint8Array(raw('public/data/places/serpent-mound/serpent.bin')), n = b.length / 2; let s = 0; for (let i = 0; i < n; i++) s += b[i]!; expect((s / 100) * 0.25).toBeGreaterThan(EARTH * 0.98); expect((s / 100) * 0.25).toBeLessThan(EARTH * 1.02); });
  it('spins fairly', () => { expect(marks('both', -300).length).toBe(14); const t = spinTest('both', 5, -300); expect(t.count).toBe(4); expect(t.asGood).toBeGreaterThan(0.15); expect(t.asGood).toBeLessThan(0.3); expect(spinTest('both', 180, -300).count).toBe(7); expect(spinTest('both', 180, -300).asGood).toBe(1); });
});
it('Newark’s Octagon looks at the Moon’s farthest north rising', () => { expect(Math.abs(NEWARK_AXIS - northMoon(0, 100))).toBeLessThan(0.6); expect(northMoon(9.305, 100) - northMoon(0, 100)).toBeGreaterThan(13); });
describe('laying stars on the ground', () => {
  it('finds a turned and stretched copy again', () => { const p: [number, number][] = [[0, 0], [1, 0], [1, 2], [4, 2]], q = p.map(([x, z]): [number, number] => [3 - 2 * z, 5 + 2 * x]); const f = layOver(p, q); expect(f.miss).toBeLessThan(1e-9); expect(f.scale).toBeCloseTo(2, 9); });
  it('spaces points evenly', () => { expect(along([[0, 0], [2, 0], [2, 2]], 5)).toEqual([[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]]); });
  it('ranks Draco among all the constellations', () => {
    const st = decodeStars(raw('public/data/stars.bin')), figs = (JSON.parse(readFileSync('public/data/figures.json', 'utf8')) as { figures: { id: string; lines: number[][] }[] }).figures;
    const misses = figs.flatMap((f) => { const l = f.id === 'Dra' ? [1382, 377, 190, 435, 867, 308, 206, 120, 528, 232, 350, 440, 420] : f.lines.reduce((a, b) => (b.length > a.length ? b : a), []); if (l.length < 5) return []; const p = chart(l.map((i) => [st.dir[i * 3]!, st.dir[i * 3 + 1]!, st.dir[i * 3 + 2]!] as const)), mine = PATTERNS[f.id as keyof typeof PATTERNS]; if (mine) { expect(mine.length, f.id + JSON.stringify(p.map((v) => v.map((x) => +x.toFixed(4))))).toBe(p.length); p.forEach((q, i) => { expect(q[0]).toBeCloseTo(mine[i]![0], 3); expect(q[1]).toBeCloseTo(mine[i]![1], 3); }); } return [{ id: f.id, miss: bestLay(p).miss }]; });
    const dra = misses.find((m) => m.id === 'Dra')!.miss; expect(misses.length).toBe(53); expect(dra).toBeGreaterThan(26); expect(dra).toBeLessThan(28); expect(misses.filter((m) => m.miss < dra).length).toBe(33);
  });
});
