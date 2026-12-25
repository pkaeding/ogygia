import { describe, expect, it } from 'vitest';
import { bend, CHURCHES, CROSS, cross, CUTS, cutsAir, darkAir, darkAt, DARK, dug, fill, openAir, pull, slope, stands, STELA, WAY_LONG, wayAt, wayFloor, YARD } from '../src/core/lalibela';
import { floorUnder, Walker } from '../src/core/walk';

describe('lalibela', () => {
  it('has a church about 12 metres each way, in a pit of about 3,400 cubic metres', () => {
    expect(CROSS.reach * 2).toBeGreaterThan(12); expect(CROSS.reach * 2).toBeLessThan(13); expect(cross(0, 0)).toBeLessThan(0); expect(cross(5, 5)).toBeGreaterThan(0);
    expect(dug()).toBeGreaterThan(3400 * 0.9); expect(dug()).toBeLessThan(3400 * 1.12);
  });
  it('lets you walk down from the grass to the foot of the church', () => {
    expect(WAY_LONG).toBeGreaterThan(35); const air = (x: number, y: number, z: number) => openAir(x, y, z, slope(x, z)), [x, z] = wayAt(WAY_LONG - 5), w = new Walker(air, { x, y: wayFloor(WAY_LONG - 5) + 1.6, z });
    for (let s = WAY_LONG - 5; s > 0; s -= 0.1) { const [a, b] = wayAt(s); w.move(a - w.at.x, 0, b - w.at.z); }
    expect(w.at.y).toBeLessThan(-CROSS.deep + 2); expect(w.at.x).toBeGreaterThan(-11.5); for (let i = 0; i < 200; i++) w.move(0.05, 0, 0); expect(w.at.x, 'the church is solid').toBeLessThan(-5);
  });
  it('leads 35 metres through the dark', () => {
    const w = new Walker(darkAir, { x: 0, y: 1.5, z: bend(0) }); for (let s = 0; s < DARK.long + 0.5; s += 0.05) { const [a, , b] = darkAt(s); expect(floorUnder(darkAir, a, 1, b), `floor at ${s}`).not.toBeNull(); w.move(a - w.at.x, 0, b - w.at.z); }
    expect(w.at.x).toBeGreaterThan(DARK.long - 0.5);
  });
  it('fills the cuts only from the newest back', () => {
    expect(fill(4, 'burrow')).toBeNull(); expect(fill(4, 'stair')).toBeNull(); let open: number | null = 4; for (const c of CUTS) open = fill(open!, c); expect(open).toBe(0); expect(fill(0, 'pool')).toBeNull();
  });
  it('drops the later yard nine metres below the older one, and leaves the stair in the air', () => {
    expect(YARD.high - YARD.low).toBe(9); expect(cutsAir(0, -10, 4, 3)[0]).toBeLessThan(0); expect(cutsAir(0, -10, 4, 2)[0]).toBeGreaterThan(0); expect(cutsAir(0, -4, 4, 2)[0]).toBeLessThan(0); expect(cutsAir(0, -4, 4, 1)[0]).toBeGreaterThan(0);
  });
  it('counts eleven churches and three that Phillipson makes old', () => {
    expect(CHURCHES.length).toBe(11); expect(CHURCHES.filter((c) => c.old).length).toBe(3);
    const n = (k: 'angels' | 'phillipson', y: number) => CHURCHES.filter((c) => stands(c, k, y) >= 1).length; expect(n('angels', 1100)).toBe(0); expect(n('phillipson', 850)).toBe(3); expect(n('angels', 1205)).toBe(11); expect(n('phillipson', 1230)).toBe(11);
  });
  it('knows the great stela', () => { expect(STELA.long).toBe(33); expect(pull(0)).toBe(0.5); expect(pull(90)).toBeCloseTo(0, 6); });
});
