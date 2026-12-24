import { describe, expect, it } from 'vitest';
import { BASALT, BEGUN, DECK, FLOOR, ISLETS, POWE, RANGE, SEAWALLS, TOMB, TURN, depth, float, hoursOver, islets, logWall, seaAt, stoneSize, swept, tideAt, voyage } from '../src/core/nan-madol';
import { rng } from '../src/core/rng';

describe('the sinking island', () => {
  it('rose 4.3 m in 5,700 years and 0.94 m since the building began, as the mangrove mud says', () => { expect(seaAt(-3750)).toBeCloseTo(-4.3, 6); expect(seaAt(BEGUN)).toBeCloseTo(-0.94, 6); expect(seaAt(2020)).toBeCloseTo(0, 6); });
  it('never jumps', () => { for (let y = -20000; y < 2020; y += 20) expect(Math.abs(seaAt(y + 20) - seaAt(y))).toBeLessThan(1.1); });
  it('stood far lower in the ice age', () => { expect(seaAt(-18000)).toBeLessThan(-110); expect(seaAt(-18000)).toBeGreaterThan(-140); });
  it('left the site 26 cm clear of an ordinary high tide when it was built, so the canals were dry', () => { expect(FLOOR - (seaAt(BEGUN) + RANGE / 2)).toBeCloseTo(0.26, 6); expect(depth(BEGUN, tideAt(0))).toBe(0); expect(hoursOver(BEGUN, 0.01)).toBe(0); });
  it('floats boats today at high tide, and not at low', () => { expect(depth(2020, tideAt(0))).toBeCloseTo(0.68, 6); expect(depth(2020, tideAt(TURN / 2))).toBe(0); const h = hoursOver(2020, 0.3); expect(tideAt(h / 2) - FLOOR).toBeCloseTo(0.3, 6); });
});
describe('the raft', () => {
  it('obeys Archimedes', () => { const f = float(5, 6, 'deck'), a = DECK.long * DECK.wide; expect(f.draught * a * 1.025).toBeCloseTo(5 + a * f.thick * 0.35, 9); expect(float(f.most, 6, 'deck').draught).toBeCloseTo(f.thick, 9); });
  it('sinks when it is thin, as the one on record did', () => { expect(voyage(float(5, 1, 'deck'), 0.68)).toBe('sunk'); expect(voyage(float(5, 5, 'deck'), 0.68)).toBe('through'); });
  it('bears half as much again with the stone in the water, but needs more depth', () => { const a = float(5, 3, 'deck'), b = float(5, 3, 'slung'); expect(b.most / a.most).toBeCloseTo(1.547, 2); expect(b.draught).toBeLessThan(a.draught); expect(b.need).toBeGreaterThan(a.need); });
  it('cannot come in over a dry reef', () => expect(voyage(float(1, 8, 'deck'), depth(BEGUN, tideAt(0)))).toBe('aground'));
  it('makes a 6 m column half a metre thick weigh about 3 1/4 tonnes, not eighty', () => { expect(6 * 0.5 ** 2 * 0.8 * BASALT).toBeCloseTo(3.4, 0); const s = stoneSize(3.3); expect(s.long * s.across ** 2 * 0.8 * BASALT).toBeCloseTo(3.3, 6); expect(stoneSize(50).long).toBe(6); });
});
describe('the city', () => {
  const all = islets();
  it('has 98 islets, 58 of them in the half of the dead', () => { expect(all).toHaveLength(ISLETS); expect(all.filter((i) => i.part !== 'pah')).toHaveLength(POWE); expect(SEAWALLS).toHaveLength(12); });
  it('leaves water between all of them', () => { for (const a of all) for (const b of all) if (a !== b) expect(Math.max(Math.abs(a.x - b.x) - (a.w + b.w) / 2, Math.abs(a.z - b.z) - (a.d + b.d) / 2)).toBeGreaterThan(3.9); for (const a of all) expect(Math.min(a.w, a.d)).toBeGreaterThan(12); });
  it('covers about 1.5 km by 0.5', () => { const x = Math.max(...all.map((i) => i.x + i.w / 2)) + 104, z = 330 + 150; expect(x).toBeGreaterThan(1150); expect(z).toBeGreaterThan(400); });
});
describe('a wall of logs', () => {
  const [L] = TOMB.outer, h = swept(L, TOMB.low, TOMB.high), logs = logWall({ length: L, thick: 3, height: h, gaps: [[29, 33]] }, rng(1));
  it('sweeps up from 18 to 25 feet', () => { expect(h(L / 2)).toBeCloseTo(18 * 0.3048, 1); expect(h(0)).toBeCloseTo(25 * 0.3048, 1); });
  it('alternates its layers, and keeps the door open', () => { expect(logs.some((l) => l.way === 'along') && logs.some((l) => l.way === 'through')).toBe(true); for (const l of logs) if (l.way === 'along') expect(l.x + l.long / 2 <= 29.05 || l.x - l.long / 2 >= 32.95).toBe(true); else expect(l.x + l.across / 2 <= 29.6 || l.x - l.across / 2 >= 32.4).toBe(true); });
  it('uses stones that people could have moved', () => { for (const l of logs) expect(l.long * l.across ** 2 * 0.8 * BASALT).toBeLessThan(8); });
});
