import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { agree, cryptAir, cryptOpen, cut, dateOf, deckAir, flat, fromWorld, hallAir, julianDay, lay, onRing, ORDER, perFoot, planetAt, RING, stageAt, STAIR, stairAir, SUMMER, toWorld, VIEWS, worn, chapelAir, chapelDeep, PLACED, type P3, type Sign } from '../src/core/dendera';
import { decodeStars, starDir, type Figures } from '../src/core/stars';
import { equinoxLongitude } from '../src/core/sky';
import { norm, turnDiff, type Vec3 } from '../src/core/vec';

const b = readFileSync('public/data/stars.bin'), stars = decodeStars(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer), figures = (JSON.parse(readFileSync('public/data/figures.json', 'utf8')) as Figures).figures;
const middle = (id: Sign, year: number): Vec3 => norm(figures.find((f) => f.id === id)!.lines.flat().map((i) => starDir(stars, i, year)).reduce((s, d) => [s[0] + d[0], s[1] + d[1], s[2] + d[2]] as Vec3, [0, 0, 0] as Vec3));
const miss = (year: number): number => lay(ORDER.map((s) => flat(middle(s, year), year)), ORDER.map((s) => RING[s])).miss;

describe('dendera', () => {
  it('goes to the world and back', () => { const p: P3 = [7, 3, -50], q = fromWorld(toWorld(p)); p.forEach((v, i) => expect(q[i]).toBeCloseTo(v, 9)); });
  it('knows where the planets are', () => {
    // Jupiter and Saturn met on 21 December 2020, about a third of a degree into Aquarius.
    expect(turnDiff(planetAt('Jupiter', 2459205.2), planetAt('Saturn', 2459205.2))).toBeCloseTo(0, 0); expect(planetAt('Jupiter', 2459205.2)).toBeCloseTo(300.2, 0);
    // Against PyEphem for 1 August 50 BC, in signs of that date: Mars 288.8, Jupiter 123.3, Saturn 186.9.
    const jd = julianDay(-49, 8, 1), of = (p: 'Mars' | 'Jupiter' | 'Saturn') => (planetAt(p, jd) - equinoxLongitude(-49) + 360) % 360; expect(Math.abs(of('Mars') - 288.8)).toBeLessThan(1); expect(Math.abs(of('Jupiter') - 123.3)).toBeLessThan(1); expect(Math.abs(of('Saturn') - 186.9)).toBeLessThan(1);
  });
  it('finds that the summer of 50 BC fits most of the ceiling, but never all of it', () => {
    const days = Array.from({ length: SUMMER.days + 1 }, (_, d) => agree(d)), best = Math.max(...days.map((l) => l.length)), ever = new Set(days.flat());
    expect(best).toBe(3); expect([...ever].sort()).toEqual(['Jupiter', 'Mars', 'Mercury', 'Saturn']); expect(ever.has('Venus')).toBe(false); expect(dateOf(0)).toBe('15 June'); expect(dateOf(61)).toBe('15 August');
  });
  it('lays the sky on the carving about equally well for any age in 5,000 years', () => { const now = miss(-50); expect(now).toBeGreaterThan(14); expect(now).toBeLessThan(23); for (const y of [-4000, -2000, 1000]) expect(Math.abs(miss(y) - now)).toBeLessThan(2.5); expect(miss(-12000)).toBeGreaterThan(now + 5); });
  it('moves the spring point backwards round the ring', () => { const a = onRing(41); expect(a[0]).toBeCloseTo(RING.Ari[0], 0); expect(a[1]).toBeCloseTo(RING.Ari[1], 0); for (let l = 0; l < 360; l += 7) { const p = onRing(l); expect(Math.hypot(...p)).toBeLessThan(800); } });
  it('wears the middle and leaves the edges', () => { const z = -STAIR.tread * 5.03; expect(cut(z)).toBeCloseTo(STAIR.rise * 6, 6); expect(worn(0, z, 0)).toBeCloseTo(cut(z), 2); expect(cut(z) - worn(0, z, 1)).toBeGreaterThan(0.09); expect(cut(z) - worn(0.78, z + -0.15, 1)).toBeLessThan(0.05); expect(perFoot(0.1, 100, 2000) * 1e9).toBeCloseTo(1.37, 1); });
  it('puts every indoor eye in the air', () => {
    const rel = (o: P3, p: P3): P3 => [p[0] - o[0], p[1] - o[1], p[2] - o[2]], V = VIEWS, ok = (f: (x: number, y: number, z: number) => number, p: P3) => expect(f(...p)).toBeLessThan(-0.1);
    for (const p of [V.sistrum!.eye, V.sistrum!.tall![0]]) ok(hallAir, p); ok(deckAir, V.ceiling!.eye); ok(cryptAir, rel(PLACED.crypt, V.crypt!.eye)); ok(cryptOpen, rel(PLACED.crypt, V.crypt!.tall![0])); ok(stairAir, rel(PLACED.stair, V.stairs!.eye)); for (const s of ['zodiac', 'paris', 'saw']) { ok(chapelAir, rel(PLACED.chapel, V[s]!.eye)); ok(chapelDeep, rel(PLACED.chapel, V[s]!.tall![0])); }
  });
  it('takes the house apart in order', () => { expect(stageAt(100).id).toBe('gate'); expect(stageAt(50).id).toBe('hall'); expect(stageAt(-49).id).toBe('house'); expect(stageAt(-1450).id).toBe('thutmose'); expect(stageAt(-5000).id).toBe('before'); });
});
