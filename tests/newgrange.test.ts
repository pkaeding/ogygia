import { describe, expect, it } from 'vitest';
import { HALF, HILL, MIDWINTER, TOMB, dawnSun, drift, firstEdge, floorAt, lift, read, seen, visit } from '../src/core/newgrange';
import { bc } from '../src/core/time';

const THEN = bc(3200);
describe('the midwinter light at Newgrange', () => {
  it('comes today about 4½ minutes after sunrise and lasts about 17, as O’Kelly timed it: 8.54, 8.58 and 9.15', () => {
    const [a, b] = visit(0, 1967)!; expect(a).toBeGreaterThan(3.5); expect(a).toBeLessThan(5.5); expect(b - a).toBeGreaterThan(15); expect(b - a).toBeLessThan(19);
  });
  it('is 17 cm wide on the chamber floor, and about 40 once the stones stand straight', () => { expect(read(dawnSun(13, 0, 1967)).wide).toBeCloseTo(0.17, 2); expect(read(dawnSun(8, 0, THEN), true).wide).toBeCloseTo(0.4, 1); });
  it('came at the moment of sunrise in 3200 BC, and touched the back stone (Ray 1989)', () => {
    expect(visit(0, THEN)![0]).toBeLessThan(1.1); let back = 0; for (let m = 0; m < 8; m += 0.5) back = Math.max(back, read(dawnSun(m, 0, THEN), true).back); expect(back).toBeGreaterThan(0.001);
    for (let m = 0; m < 25; m += 1) expect(read(dawnSun(m, 0, 2026)).back, `${m} min today`).toBeLessThan(0.0001);
  });
  it('misses by five weeks', () => { for (const off of [-35, 35]) for (const y of [2026, THEN]) expect(visit(off, y, true)).toBeNull(); });
  it('starts far in and draws back towards the door as the Sun climbs, moving to the right', () => { const a = read(dawnSun(6, 0, 2026)), b = read(dawnSun(16, 0, 2026)); expect(a.far).toBeGreaterThan(b.far); expect(a.at[1]).toBeLessThan(b.at[1]); });
  it('needs nothing but the Sun: no light before the first edge shows', () => expect(read(dawnSun(-1, 0, THEN), true).glow).toBe(0));
});
describe('its parts', () => {
  it('climb two metres from the door to the chamber', () => { expect(floorAt(TOMB.chamber) - floorAt(TOMB.door)).toBeCloseTo(2, 6); expect(floorAt(TOMB.chamber - 1e-6)).toBeCloseTo(floorAt(TOMB.chamber), 5); });
  it('let a point see the whole Sun in the middle of the beam and none beside it', () => { const sun = { az: TOMB.out, alt: 1.6 }; expect(seen(16, 0, 0.11 - 16 * Math.tan((1.6 * Math.PI) / 180), sun, true)).toBeGreaterThan(0.7); expect(seen(16, 0.6, -0.4, sun)).toBe(0); });
  it('meet a Sun that has moved about two of its own widths (Prendergast)', () => { expect(drift(THEN)).toBeGreaterThan(1.8); expect(drift(THEN)).toBeLessThan(2.8); });
  it('agree with the hill', () => { const h = firstEdge(MIDWINTER, 2026); expect(h).toBeGreaterThan(8.2); expect(h).toBeLessThan(8.7); expect(dawnSun(0, 0, 2026).alt + HALF).toBeCloseTo(HILL, 4); expect(lift(0)).toBeCloseTo(0.48, 1); });
});
