import { describe, expect, it } from 'vitest';
import { airAt } from '../src/core/air';
import { contours, levelled, outside, sample, type Grid } from '../src/core/height';
import { Logbook } from '../src/ui/logbook';
import { link, parse } from '../src/ui/route';
describe('addresses', () => {
  it('go there and back', () => { for (const a of ['#/', '#/place/giza', '#/place/giza/sphinx', '#/thread/serpents', '#/workshop/circles', '#/about']) expect(link(parse(a))).toBe(a); });
  it('fall back to the globe', () => { for (const a of ['', '#', '#/nonsense', '#/place/', '#/place/<b>', '#/place/%E0%A4%A']) expect(parse(a).kind).toBe('globe'); expect(parse('#/place/giza/<x>').stop).toBeUndefined(); });
});
describe('the logbook', () => {
  const store = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
  it('remembers', () => { const s = store(), a = new Logbook(s); a.see('giza', 'one'); a.see('giza', 'one'); a.setHunch('giza', 140); a.setNote('giza', 'hm'); const b = new Logbook(s); expect(b.seen('giza')).toEqual(['one']); expect(b.hunch('giza')).toBe(100); expect(b.note('giza')).toBe('hm'); b.clear(); expect(new Logbook(s).visited).toEqual([]); });
  it('survives a broken or missing store', () => { const s = store(); s.setItem('ogygia-log', '{"seen":[1'); expect(new Logbook(s).visited).toEqual([]); s.setItem('ogygia-log', '{"seen":{"a":3},"hunches":7}'); expect(new Logbook(s).visited).toEqual([]); const n = new Logbook(null); n.see('a', 'b'); expect(n.seen('a')).toEqual(['b']); });
});
describe('the ground', () => {
  const g: Grid = { size: 100, n: 5, min: 10, step: 0.5, data: Uint16Array.from({ length: 25 }, (_, i) => (i % 5) * 10) };
  it('reads a slope smoothly', () => { expect(sample(g, -50, 0)).toBeCloseTo(10); expect(sample(g, 0, 10)).toBeCloseTo(20); expect(sample(g, 12.5, 0)).toBeCloseTo(22.5); expect(sample(g, 999, 0)).toBeCloseTo(30, 0); });
  it('levels a patch and blends its edge', () => { const l = { x: 0, z: 0, w: 20, d: 10, turn: 90, y: 5, soft: 10 }; expect(outside(l, 4, 9)).toBe(0); expect(outside(l, 9, 0)).toBeCloseTo(4); expect(levelled(0, 0, 9, [l])).toBe(5); expect(levelled(0, 40, 0, [l])).toBe(0); const mid = levelled(0, 10, 0, [l]); expect(mid).toBeGreaterThan(0); expect(mid).toBeLessThan(5); });
  it('traces terraces facing downhill', () => { const c = contours((x) => -x, [0, 0, 20, 10], 2, 5, -0.5); expect(c.length).toBeGreaterThan(10); for (const r of c) { expect(Math.abs(r.x % 5 - 0.5)).toBeLessThan(0.01); expect(r.turn).toBeCloseTo(-90); } });
});
it('the air darkens as the Sun sinks', () => { expect(airAt(40).stars).toBe(0); expect(airAt(-30).stars).toBe(1); expect(airAt(30).light[0]).toBeGreaterThan(airAt(3).light[0]); expect(airAt(-3).light[0]).toBe(0); });
