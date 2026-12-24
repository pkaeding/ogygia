import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DIP, LAT, SAGITTARIUS, airLift, airMass, chart, daysOver, dropThree, evenByChance, fit, handsNeeded, lay, ordersAsGood, patchesAsGood, sides, siriusAtBest, siriusClears, siriusDir, siriusOfDate, siriusShows, siriusSouth, solsticeYears, tVolume, uneven, type P2 } from '../src/core/gobekli-tepe';
import { rng } from '../src/core/rng';
import { bearing, apply, skyTurn } from '../src/core/sky';
import { decodeStars, starDir } from '../src/core/stars';
import { angleDeg } from '../src/core/vec';

describe('Sirius over Göbekli Tepe', () => {
  it('stands where the catalogue says today', () => { const s = siriusOfDate(2000); expect(s.ra).toBeCloseTo(101.287, 2); expect(s.dec).toBeCloseTo(-16.716, 2); });
  it('drifts as the star data on the globe does', () => {
    const b = readFileSync('public/data/stars.bin'), st = decodeStars(b.buffer.slice(b.byteOffset, b.byteOffset + b.length) as ArrayBuffer); let i = 0; for (let k = 1; k < st.count; k++) if (st.mag[k]! < st.mag[i]!) i = k;
    expect(angleDeg(starDir(st, i, -9299), siriusDir(-9299))).toBeLessThan(0.1); expect(angleDeg(siriusDir(2000), siriusDir(-9299))).toBeGreaterThan(3.8);
  });
  it('comes into view about when Magli says, near 9300 BC', () => { const y = siriusClears(); expect(y).toBeGreaterThan(-9500); expect(y).toBeLessThan(-9200); expect(siriusShows()).toBeGreaterThan(y); expect(siriusShows()).toBeLessThan(-9150); });
  it('is seen a little sooner over the low plain', () => { expect(DIP).toBeCloseTo(0.634, 2); const y = siriusClears(LAT, DIP); expect(y).toBeLessThan(-9500); expect(y).toBeGreaterThan(-9600); });
  it('is hidden in 10,950 BC and climbs from then on', () => { expect(siriusAtBest(-10949).mag).toBeNull(); expect(siriusAtBest(-10949).rise).toBeNull(); let last = -99; for (let y = -10900; y < -7000; y += 200) { const g = siriusAtBest(y).geometric; expect(g).toBeGreaterThan(last); last = g; } });
  it('rises on bearings near those of rings D, C and B on Magli’s dates', () => { for (const [y, az] of [[-9099, 172], [-8749, 165], [-8299, 159]] as const) expect(Math.abs(siriusAtBest(y).rise! - az), String(y)).toBeLessThan(3); });
  it('is due south when siriusSouth says so', () => { const b = bearing(apply(skyTurn({ year: -8299, day: 160, hour: siriusSouth(-8299, 160) }, LAT), siriusDir(-8299))); expect(b.az).toBeCloseTo(180, 1); });
  it('knows the air: 34 minutes of lift and some 38 thicknesses at the horizon', () => { expect(airLift(-0.57) * 60).toBeGreaterThan(30); expect(airLift(-0.57) * 60).toBeLessThan(40); expect(airMass(0)).toBeGreaterThan(36); expect(airMass(0)).toBeLessThan(40); expect(airMass(90)).toBeCloseTo(1, 2); });
});
describe('the Vulture Stone', () => {
  it('has the solstice Sun in Sagittarius until about 10,900 BC', () => { const [a, b] = solsticeYears(...SAGITTARIUS); expect(b).toBeGreaterThan(-10949); expect(b).toBeLessThan(-10700); expect(b - a).toBeGreaterThan(2200); expect(b - a).toBeLessThan(2600); });
  it('leaves eleven days after twelve moons', () => expect(daysOver()).toBeCloseTo(10.88, 1));
  it('finds a known turn, stretch and shift', () => { const p: P2[] = [[0, 0], [1, 0], [0, 2], [3, 1]], k = { a: 0.6, b: -0.3, x: 2, y: 5 }, f = fit(p, p.map((q) => lay(k, q))); expect(f.a).toBeCloseTo(0.6); expect(f.b).toBeCloseTo(-0.3); expect(f.x).toBeCloseTo(2); expect(f.miss).toBeLessThan(1e-9); expect(ordersAsGood(p, p.map((q) => lay(k, q)))).toEqual({ asGood: 1, of: 24 }); });
  it('puts west to the right and north up on a chart', () => { const mid = { ra: 250, dec: -28 }, s = (ra: number, dec: number) => chart([Math.cos((dec * Math.PI) / 180) * Math.cos((ra * Math.PI) / 180), Math.cos((dec * Math.PI) / 180) * Math.sin((ra * Math.PI) / 180), Math.sin((dec * Math.PI) / 180)], mid); expect(s(245, -28)[0]).toBeGreaterThan(0); expect(s(250, -20)[1]).toBeCloseTo(8, 0); });
  it('counts patches of sky fairly', () => { const sky = Array.from({ length: 9 }, (_, i) => ({ id: String(i), at: siriusDir(2000 + i * 40000) })); expect(patchesAsGood(sky, [[0, 0], [1, 0], [0, 1]], 99, 4)).toBe(1); expect(patchesAsGood(sky, [[0, 0], [1, 0], [0, 1]], 1e-6, 4)).toBe(0); });
});
describe('stones and rings', () => {
  it('weighs a twin at 8 to 10 tonnes, as the excavators do', () => { const t = tVolume(5.5, 1.3, 2.15, 1.1, 0.56) * 2.2; expect(t).toBeGreaterThan(8); expect(t).toBeLessThan(10.5); });
  it('needs fewer hands as the pillar comes up', () => { expect(handsNeeded(0)).toBe(167); expect(handsNeeded(60)).toBe(84); expect(handsNeeded(90)).toBe(0); });
  it('calls an even triangle even', () => { const t: [P2, P2, P2] = [[0, 0], [19.2, 0], [9.6, 9.6 * Math.sqrt(3)]]; expect(uneven(t)).toBeLessThan(1e-9); expect(sides(t)[1]).toBeCloseTo(19.2); });
  it('finds that chance seldom makes one', () => { const r = rng(5); expect(Math.min(...sides(dropThree(r)))).toBeGreaterThanOrEqual(15); const p = evenByChance(r, 0.25 / 19.2, 60000); expect(p).toBeGreaterThan(0.0002); expect(p).toBeLessThan(0.0015); });
});
