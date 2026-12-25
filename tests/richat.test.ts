import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { sample, type Grid, type GridInfo } from '../src/core/height';
import { anyCity, at, bestStade, brim, CANAL, HOLLOWS, lean, misfit, misses, out, PLAIN, pools, profile, RIDGES, turns, WALL, ZONES } from '../src/core/richat';
import { rng } from '../src/core/rng';

const dir = 'public/data/places/richat', json = (f: string) => JSON.parse(readFileSync(`${dir}/${f}`, 'utf8'));
const grid = (info: GridInfo, f: string): Grid => { const b = readFileSync(`${dir}/${f}`); return { ...info, data: new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)) }; };
const far = grid(json('ground.json').far, 'far.bin'), wide = grid(json('wide.json').wide, 'wide.bin'), coast = grid(json('wide.json').coast, 'coast.bin'), metres = (g: Grid) => Float32Array.from(g.data, (v) => g.min + v * g.step);

describe('the real rings', () => {
  it('are where the city toy says they are', () => {
    const p = profile((x, z) => sample(far, x, z), 17000), { top, low } = turns(p, 1.5), near = (list: number[], km: number) => Math.min(...list.map((i) => Math.abs(i / 10 - km)));
    for (const r of RIDGES) expect(near(top, r)).toBeLessThanOrEqual(0.15); for (const h of HOLLOWS) expect(near(low, h)).toBeLessThanOrEqual(0.15);
  });
  it('are measured the same way there and back', () => { for (const a of [0, 1, 2.5, 4]) expect(out(...at(6600, a))).toBeCloseTo(6600, 3); });
});
describe('Plato’s city', () => {
  it('has his numbers', () => { expect(ZONES.map((z) => z.to - z.from)).toEqual([2.5, 1, 2, 2, 3, 3]); expect(ZONES[5].to * 2 * 185).toBe(4995); expect(WALL).toBe(ZONES[5].to + CANAL); expect((WALL * 2 * 185) / 1000).toBeCloseTo(23.5, 1); expect(PLAIN.map((s) => (s * 185) / 1000)).toEqual([555, 370]); });
  it('has a wall close to a real ridge, and rings that are not', () => { expect(Math.abs((WALL * 185) / 1000 - RIDGES[3]!)).toBeLessThan(0.5); expect(misfit(185)).toBeGreaterThan(0.4); });
  it('is under 6 km wide with every known stade', () => expect((27 * 209) / 1000).toBeLessThan(6));
  it('fits when stretched nearly four times', () => { const b = bestStade(185, 185 * 8); expect(b.metres / 185).toBeGreaterThan(3.6); expect(b.metres / 185).toBeLessThan(4); expect(b.misfit).toBeLessThan(0.05); expect(misses(b.metres)).toHaveLength(5); });
  it('fits no better than four in five made-up cities', () => {
    const r = rng('any city'), own = bestStade(185, 185 * 8).misfit; let good = 0; for (let i = 0; i < 2000; i++) { const c = anyCity(r), size = (13.5 * 185) / c[5]!.to; if (bestStade(size, size * 8, c).misfit <= own) good++; }
    expect(good / 2000).toBeGreaterThan(0.75); expect(good / 2000).toBeLessThan(0.85);
  });
});
describe('water', () => {
  it('fills a bowl to its lowest lip', () => { const n = 5, h = new Float32Array(25).fill(9); h[12] = 1; h[13] = 4; h[14] = 6; const W = brim(h, n), p = pools(h, W, n); expect(W[12]).toBe(6); expect(p.list).toHaveLength(1); expect(p.list[0]).toMatchObject({ floor: 1, lip: 6, cells: 2 }); });
  it('leaves a slope dry', () => { const h = Float32Array.from({ length: 36 }, (_, i) => i % 6); expect(pools(h, brim(h, 6), 6).list).toHaveLength(0); });
  it('makes a great lake in the Eye, some 420 metres above the sea', () => { const h = metres(wide), p = pools(h, brim(h, wide.n), wide.n).list, cell = (wide.size / (wide.n - 1) / 1000) ** 2, big = p.filter((q) => q.lip > 400).sort((a, b) => b.cells - a.cells)[0]!; expect(big.lip).toBeGreaterThan(415); expect(big.lip).toBeLessThan(432); expect(big.cells * cell).toBeGreaterThan(1000); expect(big.lip - big.floor).toBeGreaterThan(45); });
  it('lets the sea in only at about 420 metres', () => { const n = coast.n, W = brim(metres(coast), n), m = (n - 1) / 2; let low = Infinity; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) low = Math.min(low, W[(m + j) * n + m + i]!); expect(low).toBeGreaterThan(405); expect(low).toBeLessThan(435); });
});
describe('the dome', () => { it('leans no more than was measured', () => { let most = 0; for (let r = 0; r < 22000; r += 100) most = Math.max(most, lean(r)); expect(most).toBeGreaterThan(10); expect(most).toBeLessThan(20); }); });
