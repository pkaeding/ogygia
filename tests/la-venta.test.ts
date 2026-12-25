import { describe, expect, it } from 'vitest';
import { BEDS, HEADS, PIT, PYRAMID, TILT, back, depth, dug, haulers, logsFor, most, out, packed, sunk } from '../src/core/la-venta';

describe('La Venta', () => {
  it('lies along a line 8 degrees west of north', () => { const [x0, z0] = out(0, 0), [x, z] = out(0, -100); expect((Math.atan2(x0 - x, z0 - z) * 180) / Math.PI).toBeCloseTo(TILT, 6); const [u, w] = back(...out(12, -34)); expect(u).toBeCloseTo(12, 6); expect(w).toBeCloseTo(-34, 6); });
  it('gives the pyramid about the published 100,000 cubic metres', () => { const s = Array.from({ length: PYRAMID.steps }, (_, k) => (1 - (k / PYRAMID.steps) * 0.74) ** 2).reduce((a, b) => a + b, 0), v = 4 * PYRAMID.a * PYRAMID.b * 0.9 * (PYRAMID.high / PYRAMID.steps) * s; expect(v).toBeGreaterThan(80_000); expect(v).toBeLessThan(260_000); });
  it('lets Heads 1 and 4 weigh what is published, and shows that Heads 2 and 3 hardly can', () => { const [a, b, c, d] = HEADS; expect(a.tonnes).toBeLessThan(most(a)); expect(d.tonnes).toBeLessThan(most(d)); expect(b.tonnes).toBeGreaterThan(most(b)); expect(c.tonnes).toBeGreaterThan(most(c)); });
  it('digs through every bed, always down, and takes out all the stone', () => { for (let i = 1; i <= BEDS.length; i++) expect(depth(i)).toBeGreaterThan(depth(i - 1)); expect(depth(BEDS.length)).toBe(PIT.deep); expect(dug(6)).toBe(0); expect(dug(BEDS.length)).toBe(PIT.tonnes); expect(BEDS.filter((b) => b.id.startsWith('green'))).toHaveLength(28); });
  it('has room for a thousand tonnes in its 28 layers', () => { expect(packed()).toBeGreaterThan(0.2); expect(packed()).toBeLessThan(0.8); });
  it('floats a head on enough logs and sinks it on too few', () => { for (const t of [11.8, 24, 40]) { expect(sunk(logsFor(t), t)).toBeLessThanOrEqual(0.9); expect(sunk(logsFor(t) - 1, t)).toBeGreaterThan(0.9); } expect(sunk(8, 24)).toBeGreaterThan(1); expect(haulers(40)).toBeGreaterThan(haulers(24)); });
});
