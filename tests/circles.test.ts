import { describe, expect, it } from 'vitest';
import { ALISON_AXIS, SITES } from '../src/content/sites';
import { along, band, bestLine, blindShare, countOn, expected, fixes, nudged, oneIn } from '../src/core/circles';
import { bestCircle } from '../src/core/chance';
import { angleDeg, dot } from '../src/core/vec';
import { circleThrough, distanceKm, EARTH_KM, offCircleKm, toLatLon, toVec } from '../src/core/geo';
import { rng } from '../src/core/rng';

const dirs = SITES.map(toVec), axis = toVec(ALISON_AXIS), site = (id: string) => SITES.find((s) => s.id === id)!;
describe('the list of places', () => {
  it('has forty or more, all different, all on Earth', () => { expect(SITES.length).toBeGreaterThanOrEqual(40); expect(new Set(SITES.map((s) => s.id)).size).toBe(SITES.length); for (const s of SITES) { expect(Math.abs(s.lat)).toBeLessThan(90); expect(Math.abs(s.lon)).toBeLessThanOrEqual(180); expect(s.list).toBeGreaterThan(0); } });
  it('counts no neighbourhood twice', () => { for (let i = 0; i < SITES.length; i++) for (let j = 0; j < i; j++) expect(distanceKm(SITES[i]!, SITES[j]!), `${SITES[i]!.name} and ${SITES[j]!.name}`).toBeGreaterThan(100); });
  it('reaches every inhabited continent', () => { const near = (lat: number, lon: number, km: number) => SITES.some((s) => distanceKm(s, { lat, lon }) < km); for (const [lat, lon] of [[25, 32], [-20, 31], [50, -2], [25, 78], [35, 110], [-37, 142], [20, -99], [-13, -74], [39, -88]] as const) expect(near(lat, lon, 900)).toBe(true); });
});
describe('Alison’s circle', () => {
  it('passes where he says', () => { for (const [id, km] of [['giza', 40], ['nazca', 30], ['machu-picchu', 20], ['rapa-nui', 40], ['mohenjo-daro', 12], ['persepolis', 45], ['petra', 45]] as const) expect(offCircleKm(axis, site(id)), id).toBeLessThan(km); });
  it('catches nine of ours within 50 km, all of them his own', () => { const on = SITES.filter((s) => offCircleKm(axis, s) <= 50); expect(on.length).toBe(9); expect(countOn(axis, dirs, 50)).toBe(9); expect(on.every((s) => s.alison)).toBe(true); });
  it('is very rare for a blindfold throw, and not rare for a search', () => {
    expect(blindShare(dirs, 50, 9, 60000, rng(1))).toBeLessThan(0.001);
    const r = rng(2), n = 150, better = Array.from({ length: n }, () => bestLine(nudged(dirs, 1500, r), 50).count).filter((c) => c >= 9).length / n; expect(better).toBeGreaterThan(0.05); expect(better).toBeLessThan(0.3);
  }, 30000);
});
describe('the sums', () => {
  it('agree with the slow way', () => { for (const km of [30, 120]) expect(bestLine(dirs.slice(0, 25), km).count).toBe(bestCircle(SITES.slice(0, 25), km).count); const p = circleThrough(site('giza'), site('nazca')); expect(countOn(p, dirs, 80)).toBe(SITES.filter((s) => offCircleKm(p, s) <= 80).length); });
  it('nudge evenly, and never too far', () => { const all: number[] = []; const r = rng(4); for (let i = 0; i < 40; i++) nudged(dirs, 1000, r).forEach((v, k) => { expect(Math.hypot(...v)).toBeCloseTo(1, 9); all.push((angleDeg(v, dirs[k]!) * Math.PI * EARTH_KM) / 180); }); expect(Math.max(...all)).toBeLessThanOrEqual(1000.01); expect(all.filter((d) => d < 500).length / all.length).toBeCloseTo(0.25, 1); });
  it('match the area of a band', () => { const r = rng(9); let n = 0; for (let i = 0; i < 3000; i++) n += countOn(nudged([[0, 1, 0]], 20015, r)[0]!, dirs, 300); expect(expected(1, 300)).toBeCloseTo(Math.sin(300 / EARTH_KM)); expect(blindShare([[1, 0, 0]], 637, 1, 40000, rng(5))).toBeCloseTo(0.1, 2); expect(n).toBeGreaterThan(0); });
  it('unroll the circle', () => { const a = site('giza'), b = site('nazca'), p = circleThrough(a, b), u = along(p, a, b); expect(along(p, a, a).km % 40030).toBeCloseTo(0, 1); expect(u.off).toBeCloseTo(0, 3); expect(Math.min(u.km, 2 * Math.PI * EARTH_KM - u.km)).toBeCloseTo(distanceKm(a, b), 0); });
  it('draw both edges of the band at the right width', () => { const pts = band(axis, 200, 12, 1); expect(pts.length).toBe(13 * 6); for (let i = 0; i < pts.length; i += 3) { const v = [pts[i]!, pts[i + 1]!, pts[i + 2]!] as [number, number, number]; expect(Math.abs(Math.asin(dot(v, axis))) * EARTH_KM).toBeCloseTo(200, 3); expect(Number.isFinite(toLatLon(v).lat)).toBe(true); } });
  it('knows when two places fix a line', () => { expect(fixes(site('giza'), site('giza'))).toBe(false); expect(fixes({ lat: 10, lon: 20 }, { lat: -10, lon: -160 })).toBe(false); expect(fixes(site('giza'), site('petra'))).toBe(true); });
  it('says odds in words', () => { expect(oneIn(0, 1000)).toBe('fewer than 1 in 1,000'); expect(oneIn(0.16, 1000)).toBe('about 1 in 6'); expect(oneIn(0.00003, 100000)).toMatch(/^about 1 in 3\d,000$/); expect(oneIn(0.95, 100)).toBe('nearly always'); expect(oneIn(0.6, 100)).toBe('6 times in 10'); });
});
