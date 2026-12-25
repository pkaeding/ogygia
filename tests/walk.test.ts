import { describe, expect, it } from 'vitest';
import { box } from '../src/core/nets';
import { floorUnder, free, GAP, sight, Walker, type Hollow } from '../src/core/walk';
const hall: Hollow = (x, y, z) => box(x, y - 1.2, z, 2, 1.2, 3);
/** A hall, then twelve steps down to a lower room. */
const drop = (z: number) => (z > -3 ? 0 : -Math.min(2.64, Math.ceil((-3 - z) / 0.42) * 0.22));
const stairs: Hollow = (x, y, z) => Math.min(hall(x, y, z), Math.max(box(x, y - drop(z) - 0.95, 0, 0.6, 0.95, 9), Math.abs(z + 5.8) - 3.2), box(x, y + 2.64 - 1.1, z + 10, 2, 1.1, 1.6));
const near = (a: number, b: number, e = 0.05) => expect(Math.abs(a - b)).toBeLessThan(e);
describe('walking inside the rock', () => {
  it('finds the floor, and knows when there is none near', () => { near(floorUnder(hall, 0, 1.5, 0)!, 0, 0.03); expect(floorUnder((x) => Math.abs(x) - 1, 0, 0, 0)).toBeNull(); expect(floorUnder(hall, 9, 1, 0)).toBeNull(); });
  it('never lets you out, whichever way you push', () => {
    for (let k = 0; k < 24; k++) { const at = { x: 0.3, y: 1.5, z: 0.4 }, w = new Walker(hall, at), a = (k * Math.PI) / 12; for (let i = 0; i < 80; i++) { w.move(Math.cos(a) * 0.1, i % 3 ? 0 : 0.05 * (k % 2 ? 1 : -1), Math.sin(a) * 0.1); expect(hall(at.x, at.y, at.z)).toBeLessThan(0); expect(free(hall, at.x, at.y, at.z)).toBe(true); } }
  });
  it('slides along a wall instead of stopping dead', () => { const at = { x: 0, y: 1.5, z: 2 }, w = new Walker(hall, at); for (let i = 0; i < 40; i++) w.move(0.1, 0, -0.06); near(at.x, 2 - GAP); expect(at.z).toBeLessThan(0.3); });
  it('goes down the steps at head height, and back up', () => {
    const at = { x: 0, y: 1.5, z: 0 }, w = new Walker(stairs, at); for (let i = 0; i < 100; i++) w.move(0, 0, -0.1); expect(at.z).toBeLessThan(-9); near(at.y, 1.5 - 2.64, 0.08);
    for (let i = 0; i < 95; i++) w.move(0, 0, 0.1); near(at.y, 1.5, 0.08); expect(at.z).toBeGreaterThan(-1);
  });
  it('ducks through a low gap, then stands up again', () => {
    const low: Hollow = (x, y, z) => Math.max(hall(x, y, z), Math.min(0.2 - Math.abs(z), box(x, y - 0.55, 0, 0.5, 0.6, 9))), at = { x: 0, y: 1.6, z: 1.5 }, w = new Walker(low, at); let least = 9;
    for (let i = 0; i < 32; i++) { w.move(0, 0, -0.1); least = Math.min(least, at.y); expect(low(at.x, at.y, at.z)).toBeLessThan(0); } expect(at.z).toBeLessThan(-1); expect(least).toBeLessThan(1); near(at.y, 1.6);
  });
  it('finds a gap that is a little to one side', () => { const gap: Hollow = (x, y, z) => Math.max(hall(x, y, z), Math.min(0.2 - Math.abs(z), box(x, y - 1, 0, 0.5, 1.1, 9))), at = { x: 0.8, y: 1.5, z: 1.5 }, w = new Walker(gap, at); for (let i = 0; i < 40; i++) w.move(0, 0, -0.1); expect(at.z).toBeLessThan(-1); const far = { x: 1.7, y: 1.5, z: 1.5 }, v = new Walker(gap, far); for (let i = 0; i < 40; i++) v.move(0, 0, -0.1); expect(far.z).toBeGreaterThan(0); });
  it('climbs and sinks in a shaft, where there is no floor to stand on', () => { const shaft: Hollow = (x, y, z) => Math.max(Math.abs(x), Math.abs(z)) - 0.8 + (y < 1 ? 9 : 0), at = { x: 0, y: 30, z: 0 }, w = new Walker(shaft, at); w.move(0, -20, 0); near(at.y, 10); w.move(3, 0, 0); near(at.x, 0.8 - GAP); near(at.y, 10); w.move(0, 5, 0); near(at.y, 15); });
  it('keeps the height you chose', () => { const at = { x: 0, y: 1.5, z: 0 }, w = new Walker(hall, at); w.move(0, 0.4, 0); w.move(0, 0, -1); near(at.y, 1.9); w.move(0, -5, 0); expect(at.y).toBeLessThan(0.6); w.move(0, 0, 1); expect(at.y).toBeLessThan(0.6); });
  it('sees how far the rock is', () => near(sight(hall, { x: 0, y: 1, z: 0 }, { x: 0, y: 0, z: -1 }), 3));
});
