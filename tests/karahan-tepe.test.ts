import { describe, expect, it } from 'vitest';
import { ELEVENTH, HILL, LAT, MIDWINTER, PILLARS, PIT, RING, arc, byLuck, dawnSun, hands, litres, onHead, pillarTonnes, season, seen, sunrise, sunAt, toPit, toWorld, visit } from '../src/core/karahan-tepe';
import { bearing, skyTurn, apply, raDecToVec } from '../src/core/sky';
import { pitAir, solid, walk } from '../src/places/karahan-tepe/rock';

const THEN = -9399;
describe('the winter Sun at Karahan Tepe', () => {
  it('rises where Newman and Ainsworth say it did in 9000 BC, 121 degrees, and about one degree north of that now', () => { const then = dawnSun(0, 0, -8999).az, now = dawnSun(0, 0, 2021).az; expect(then).toBeGreaterThan(120.5); expect(then).toBeLessThan(121.9); expect(then - now).toBeGreaterThan(0.7); expect(then - now).toBeLessThan(1.4); });
  it('reaches the head about ten minutes after sunrise in 2021, and stays about 45 to 55 minutes', () => { const [a, b] = visit(0, 2021, 'open', 0.1)!; expect(a).toBeGreaterThan(4); expect(a).toBeLessThan(13); expect(b - a).toBeGreaterThan(42); expect(b - a).toBeLessThan(58); });
  it('still fits in 9400 BC, a little sooner', () => { const now = visit(0, 2021, 'open', 0.1)!, then = visit(0, THEN, 'open', 0.1)!; expect(then[0]).toBeLessThan(now[0]); expect(then[0]).toBeGreaterThan(0); });
  it('touches the right cheek first', () => { expect(onHead(dawnSun(8, 0, 2021)).side).toBeGreaterThan(0.5); expect(onHead(dawnSun(8, 0, 2021)).side).toBeGreaterThan(onHead(dawnSun(50, 0, 2021)).side); });
  it('marks a season, not a day: weeks either side, and nothing at the equinox or midsummer', () => { const d = season(THEN); expect(d).toBeGreaterThan(35); expect(d).toBeLessThan(49); expect(visit(91, THEN)).toBeNull(); expect(visit(-182, THEN)).toBeNull(); });
  it('is shut out by a roof, delayed by a whole wall, and let in by a window', () => { expect(visit(0, THEN, 'roof')).toBeNull(); expect(visit(0, THEN, 'wall', 0.1)![0]).toBeGreaterThan(visit(0, THEN, 'open', 0.1)![0] + 5); const g = visit(0, THEN, 'gap', 0.1)!; expect(g[1] - g[0]).toBeGreaterThan(3); });
  it('needs the hole', () => { const sun = dawnSun(28, 0, THEN); expect(seen(0, 1.36, 1.8, sun)).toBeGreaterThan(0.9); expect(seen(1.5, 1.36, 1.8, sun)).toBe(0); expect(seen(0, 0.2, 1.8, sun)).toBe(0); expect(seen(0, 1.7, -4, sun)).toBe(0); });
  it('starts with the first edge over the ridge', () => { const h = sunrise(MIDWINTER, THEN); expect(sunAt(h, MIDWINTER, THEN).alt + 0.2664).toBeCloseTo(HILL, 3); });
  it('and one random line in eleven would do as well', () => { expect(arc()).toBeGreaterThan(7); expect(arc()).toBeLessThan(9); expect(1 / byLuck(arc())).toBeGreaterThan(10); expect(1 / byLuck(arc())).toBeLessThan(12.5); });
  it('rises as the middle of the Milky Way sets, in the west-north-west', () => { const d = bearing(apply(skyTurn({ hour: sunrise(MIDWINTER, THEN), day: MIDWINTER, year: THEN }, LAT), raDecToVec(266.405, -28.936))); expect(d.az).toBeGreaterThan(280); expect(d.az).toBeLessThan(300); expect(d.alt).toBeLessThan(15); expect(d.alt).toBeGreaterThan(0); });
});
describe('its parts', () => {
  it('turn between pit and world and back', () => { const [x, z] = toPit(...toWorld(1.2, -3)); expect(x).toBeCloseTo(1.2, 9); expect(z).toBeCloseTo(-3, 9); expect(toWorld(0, -1)[0]).toBeCloseTo(Math.sin((PIT.out * Math.PI) / 180), 9); });
  it('keep the published sizes: 7 by 6 by 3.5 metres, 23 across, ten pillars and one', () => { expect([PIT.across * 2, PIT.along * 2, PIT.deep, RING.r * 2]).toEqual([7, 6, 3.5, 23]); expect(PILLARS.length).toBe(10); for (const p of [...PILLARS, ELEVENTH]) { expect(Math.hypot(p.x / PIT.across, p.z / PIT.along)).toBeLessThan(0.95); expect(solid(p.x, p.h * 0.5, p.z) < 0 || p === ELEVENTH).toBe(true); } });
  it('leave the light a clear way from hole to head', () => { for (let t = 0.02; t < 0.93; t += 0.02) { const z = PIT.hole.from + t * (PIT.head.z - PIT.hole.from - 0.3), y = 1.84 + (PIT.head.y - 1.84) * t; for (const x of [-0.12, 0, 0.12]) expect(pitAir(x, y, z), `at ${z.toFixed(2)}`).toBeLessThan(0.02); } });
  it('let a visitor in by the steps, but not out through the rock', () => { expect(walk(-3, 2, -0.35)).toBeLessThan(0); expect(walk(0, 1.4, 0.4)).toBeLessThan(0); expect(walk(0, 1.4, 4)).toBeGreaterThan(0); expect(walk(-7, 4, -0.35)).toBeGreaterThan(0); });
  it('weigh and hold what the page says', () => { expect(pillarTonnes()).toBeGreaterThan(9); expect(pillarTonnes()).toBeLessThan(11); expect(hands(10, 25)).toBeGreaterThan(hands(10, 25, 0.25)); expect(litres(1)).toBeGreaterThan(20000); expect(litres(1)).toBeLessThan(30000); });
});
