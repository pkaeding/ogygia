import { describe, expect, it } from 'vitest';
import { air, GOPIKA, LOMAS, mirror, ring, roughAt, SEVEN, sizeOf, smoothBelow, spread, SUDAMA, vault, VIEWS, WIDE } from '../src/core/barabar';

describe('the Barabar rooms', () => {
  it('match the sizes published in metres', () => { const s = SEVEN.find((x) => x.id === 'sudama')!, k = SEVEN.find((x) => x.id === 'karan')!; expect(s.long).toBeCloseTo(9.98, 1); expect(s.wide).toBeCloseTo(5.94, 1); expect(k.long).toBeCloseTo(10.2, 1); expect(k.wide).toBeCloseTo(4.27, 2); });
  it('has a roof that meets its walls', () => { const v = vault(SUDAMA.hall); expect(Math.hypot(SUDAMA.hall.half, SUDAMA.hall.spring - v.y)).toBeCloseTo(v.r, 6); });
  it('has air where people stand, and rock round it', () => { for (const [id, v] of Object.entries(VIEWS)) { const c = v.cave === 'sudama' ? SUDAMA : LOMAS, a = air(c, id === 'names' ? { wide: WIDE } : {}); for (const e of [v.eye, v.tall?.eye]) if (e) expect(a(...e), id).toBeLessThan(-0.24); } const a = air(SUDAMA); expect(a(0, 1.5, -3.2)).toBeGreaterThan(0); expect(a(-5.4, 1.5, 1.2)).toBeGreaterThan(0); expect(a(-5.4, 1, 0)).toBeLessThan(0); expect(a(0, 3.6, 2)).toBeGreaterThan(0); });
});
describe('how long a sound lasts', () => {
  it('follows Sabine for a simple room', () => { const { volume, skin } = sizeOf(SUDAMA); expect(volume).toBeGreaterThan(260); expect(volume).toBeLessThan(330); expect(ring(SUDAMA, 500, { door: false, people: 0 })).toBeCloseTo((0.1611 * volume) / (skin * 0.01 + 4 * 0.0006 * volume), 5); });
  it('is cut short by an open door and by company', () => { const shut = ring(SUDAMA, 250, { door: false, people: 0 }), open = ring(SUDAMA, 250, { people: 0 }), full = ring(SUDAMA, 250, { people: 20 }); expect(shut).toBeGreaterThan(10); expect(open).toBeLessThan(shut * 0.8); expect(full).toBeLessThan(5); expect(ring(SUDAMA, 4000)).toBeLessThan(ring(SUDAMA, 250)); });
});
describe('when a wall becomes a mirror', () => {
  it('needs less polish at a low angle', () => { expect(mirror(0.2)).toBeLessThan(0.01); expect(mirror(0.2, (85 * Math.PI) / 180)).toBeGreaterThan(0.8); expect(mirror(0, 0)).toBe(1); expect(mirror(0.1, 1, 0.61)).toBeGreaterThan(mirror(0.1, 1, 0.465)); });
  it('keeps Rayleigh’s rule', () => { expect(smoothBelow(0)).toBeCloseTo(0.55 / 8, 6); expect(mirror(smoothBelow(0.7), 0.7)).toBeCloseTo(Math.exp(-((Math.PI / 2) ** 2)), 6); });
  it('runs from a millimetre down', () => { expect(roughAt(0)).toBe(1000); expect(roughAt(100)).toBeLessThan(0.03); });
});
it('reads a spread from a share', () => { expect(spread(0.6827, 1)).toBeCloseTo(1, 2); expect(spread(GOPIKA.share, GOPIKA.within)).toBeCloseTo(2.85, 1); });
