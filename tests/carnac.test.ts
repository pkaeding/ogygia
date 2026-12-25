import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EVENTS, GAVRINIS, KERMARIO, LANNIC, SHORE, STONE, TOMB, backsight, field, gavrinisAt, hits, lannicAt, lannicRings, luck, marks, moonDec, moonSets, rock, rows, seaAt, stake, tallAt, tombAir } from '../src/core/carnac';
import { sample, type Grid } from '../src/core/height';

describe('the rows of Kermario', () => {
  const all = rows();
  it('has the published count, length and number of rows', () => { expect(all).toHaveLength(1029); expect(new Set(all.map((s) => s.row)).size).toBe(10); expect(Math.max(...all.map((s) => s.along))).toBeGreaterThan(1080); expect(Math.max(...all.map((s) => s.along))).toBeLessThan(1130); });
  it('is tall in the west and low in the middle', () => { expect(tallAt(0)).toBeGreaterThan(3); expect(tallAt(0.5)).toBeLessThan(1); expect(Math.max(...all.map((s) => s.high))).toBeLessThan(4.2); });
  it('turns about its west end', () => { const [x, z] = field(100, 0, 90); expect(x).toBeCloseTo(100); expect(z).toBeCloseTo(0); });
});
describe('pointing at the sky', () => {
  const all = marks(-4599);
  it('has fourteen marks, the midsummer Sun near 52 degrees', () => { expect(all).toHaveLength(14); expect(all[0]!.az).toBeGreaterThan(51); expect(all[0]!.az).toBeLessThan(53); });
  it('misses the midsummer sunrise by about five degrees', () => { expect(KERMARIO.bearing - all[0]!.az).toBeCloseTo(5.3, 0); expect(hits(KERMARIO.bearing, 2, all)).toHaveLength(0); });
  it('makes luck grow with a looser rule', () => { const l = [0.5, 1, 2, 5].map((n) => luck(n, all)); expect(l[0]).toBeLessThan(0.1); expect(l[3]).toBeGreaterThan(0.35); expect([...l].sort((a, b) => a - b)).toEqual(l); });
});
describe('the sea', () => {
  const info = JSON.parse(readFileSync('public/data/places/carnac/gulf.json', 'utf8')) as Omit<Grid, 'data'> & { x: number; z: number }, b = readFileSync('public/data/places/carnac/gulf.bin'), g: Grid = { ...info, data: new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)) };
  const at = (x: number, z: number) => Math.max(sample(g, x - info.x, z - info.z), gavrinisAt(x, z), lannicAt(x, z));
  /** Can you walk from one spot to the other with the sea at this height? */
  const walk = (a: { x: number; z: number }, to: { x: number; z: number }, sea: number) => { const n = 320, s = 8000 / n, id = (x: number, z: number) => Math.round((z - info.z + 4000) / s) * (n + 1) + Math.round((x - info.x + 4000) / s), end = id(to.x, to.z), seen = new Set([id(a.x, a.z)]), todo = [...seen]; while (todo.length) { const k = todo.pop()!; if (k === end) return true; const i = k % (n + 1), j = Math.floor(k / (n + 1)); for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) { const u = i + p, v = j + q, m = v * (n + 1) + u; if (u < 0 || v < 0 || u > n || v > n || seen.has(m)) continue; if (at(u * s - 4000 + info.x, v * s - 4000 + info.z) > sea) { seen.add(m); todo.push(m); } } } return false; };
  it('only rises, and stood 5 to 8 metres lower when the monuments went up', () => { let last = -99; for (let y = -7999; y <= 2026; y += 100) { const v = seaAt(y); expect(v).toBeGreaterThanOrEqual(last); last = v; } for (const e of EVENTS.slice(0, 4)) { expect(seaAt(e.year)).toBeLessThan(-5); expect(seaAt(e.year)).toBeGreaterThan(-8); } expect(seaAt(2026)).toBe(0); });
  it('makes Gavrinis an island today, and a hill when it was built', () => { expect(walk(GAVRINIS, STONE, 0)).toBe(false); expect(walk(GAVRINIS, STONE, seaAt(-4099)) || walk(GAVRINIS, { x: 11000, z: -500 }, seaAt(-4099))).toBe(true); });
  it('drowns the south ring of Er Lannic today, and leaves it dry when it was built', () => { const s = lannicRings(); expect(s).toHaveLength(60); const wet = (y: number) => s.filter((m) => m.south && lannicAt(m.x, m.z) < seaAt(y)).length; expect(wet(2026)).toBeGreaterThan(15); expect(wet(-4299)).toBe(0); expect(LANNIC.x).toBe(11085); });
});
describe('the Moon behind the great stone', () => {
  it('sets there on the turning night, 5.2 km from the watcher', () => { const az = moonSets(moonDec(0, -4699)), [x, z] = backsight(az); expect(az).toBeGreaterThan(314); expect(az).toBeLessThan(319); expect(Math.hypot(x - STONE.x, z - STONE.z)).toBeCloseTo(SHORE, 3); });
  it('needs a stake some 140 metres to the right a night later', () => { expect(stake(0, -4699)).toBeCloseTo(0); expect(stake(1, -4699)).toBeGreaterThan(120); expect(stake(1, -4699)).toBeLessThan(160); });
});
it('the tomb has air where you walk, and stone where you do not', () => { expect(tombAir(0, 1.2, -7)).toBeLessThan(0); expect(tombAir(0.6, 1.2, -7)).toBeGreaterThan(0); expect(tombAir(0, 1.7, -7)).toBeGreaterThan(0); expect(tombAir(0.7, 1.2, -TOMB.long - 1.4)).toBeLessThan(0); expect(tombAir(0, 1.2, -TOMB.long - 3)).toBeGreaterThan(0); });
it('a tremor passes and dies away', () => { expect(rock(260, 1, 3)).toBe(0); expect(Math.abs(rock(10, 9, 3))).toBeLessThan(0.01); });
