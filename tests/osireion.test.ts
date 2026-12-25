import { describe, expect, it } from 'vitest';
import { CELLS, columns, flower, fromWorld, hallAir, HALL, islandAir, ISLAND, listAir, MISSING, pillarTonnes, porchAir, toWorld, VIEWS } from '../src/core/osireion';
import { GAP } from '../src/core/walk';
describe('the Osireion', () => {
  it('has the published hall, ten pillars of about 55 tonnes and seventeen cells', () => { expect(HALL.long).toBeCloseTo(100 * 0.3048, 1); expect(HALL.wide).toBeCloseTo(65 * 0.3048, 0); expect(pillarTonnes).toBeGreaterThan(50); expect(pillarTonnes).toBeLessThan(60); expect(CELLS.length).toBe(17); expect(ISLAND.long).toBeCloseTo(24.5); });
  it('turns the frame there and back, with the axis pointing north-east', () => { const p = fromWorld(toWorld([12, 3, -7])); [12, 3, -7].forEach((v, i) => expect(p[i]).toBeCloseTo(v)); const a = toWorld([0, 0, 0]), b = toWorld([10, 0, 0]); expect(b[0]).toBeGreaterThan(a[0]); expect(b[2]).toBeLessThan(a[2]); expect((Math.atan2(b[0] - a[0], a[2] - b[2]) * 180) / Math.PI).toBeCloseTo(40); });
  it('starts every indoor view in the open', () => { for (const [id, f] of [['colour', hallAir], ['dark', hallAir], ['kings', listAir], ['lintel', porchAir], ['mound', islandAir]] as const) for (const e of [VIEWS[id]!.eye, VIEWS[id]!.tall?.[0] ?? VIEWS[id]!.eye]) expect(f(...e), id).toBeLessThan(-GAP); });
  it('has 36 columns, and rock where a column stands', () => { expect(columns.length).toBe(36); for (const [u, v] of columns) expect(hallAir(u, 9.6, v)).toBeGreaterThan(0); });
  it('draws a flower of equal circles, each through the middle of its neighbours', () => { const f = flower(); expect(f.length).toBe(19); for (const a of f.slice(1)) expect(Math.min(...f.filter((b) => b !== a).map((b) => Math.hypot(a[0] - b[0], a[1] - b[1])))).toBeCloseTo(1); });
  it('puts the missing between their neighbours', () => { expect(MISSING.flatMap((m) => m.names).length).toBe(5); for (const m of MISSING) expect(m.after).toBeLessThan(76); });
});
