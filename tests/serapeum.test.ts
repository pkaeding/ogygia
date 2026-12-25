import { describe, expect, it } from 'vitest';
import { air, baskets, BERTHS, BOX, bow, EDGE, GALLERY, glimmer, hands, hewn, lean, line, longest, nearest, OPEN, outline, pose, ROOM, roomAhead, SAND, swing, VIEWS, volume, winch, within, years } from '../src/core/serapeum';
import { free } from '../src/core/walk';

describe('the boxes', () => {
  it('weigh what Linant de Bellefonds said, if the stone is as heavy as diorite', () => { for (const [t, v] of [[BOX.tonnes, volume.body], [BOX.lidTonnes, volume.lid]] as const) { expect(t / v).toBeGreaterThan(2.9); expect(t / v).toBeLessThan(3.05); } expect(BOX.tonnes + BOX.lidTonnes).toBeCloseTo(62, 5); });
  it('come to under sixty tonnes in ordinary granite, and nowhere near a hundred', () => { const t = 2.68 * (volume.body + volume.lid); expect(t).toBeGreaterThan(54); expect(t).toBeLessThan(58); });
  it('number twenty-four in twenty-eight rooms, three with kings’ names', () => { expect(BERTHS.length).toBe(28); expect(BERTHS.filter((b) => b.box).length).toBe(24); expect(BERTHS.filter((b) => b.name === 'king').length).toBe(3); for (const b of BERTHS) if (b.name) expect(b.box).toBe(true); });
});
describe('the hollow', () => {
  it('has the published gallery, 198 m long and 3 wide', () => { expect(GALLERY.to - GALLERY.from).toBe(198); expect(hewn(-75, 1, 0)).toBeCloseTo(-1, 5); expect(hewn(-75, 1, 1.6)).toBeGreaterThan(0); expect(hewn(-75, 4.4, 0)).toBeLessThan(0); expect(hewn(-75, 4.6, 0)).toBeGreaterThan(0); });
  it('has a room by every berth, sunk below the gallery', () => { for (const b of BERTHS) { expect(hewn(b.x + 1.6, -ROOM.down + 0.3, b.side * 8), String(b.x)).toBeLessThan(0); expect(hewn(b.x, 1, -b.side * 5), String(b.x)).toBeGreaterThan(0); } });
  it('lets the visitor stand at each stop', () => { for (const [id, v] of Object.entries(VIEWS)) expect(free(id === 'edge' ? within : air, ...v.eye), id).toBe(true); });
  it('keeps boxes solid', () => { expect(air(0, -1, -6.1)).toBeGreaterThan(0); expect(within(OPEN.x, -1, 5.2)).toBeLessThan(0); });
});
describe('flatness', () => {
  it('a short edge hides a long curve', () => { expect(EDGE).toBeCloseTo(6 * 0.0254, 6); expect(bow(0.00508)).toBeGreaterThan(2); expect(bow(0.00508)).toBeLessThan(2.4); });
  it('a curve is a circle: the sum agrees with the true sagitta', () => { const R = 600, sag = (c: number) => R - Math.sqrt(R * R - (c / 2) ** 2); expect(bow(sag(EDGE)) / sag(BOX.inner.long)).toBeCloseTo(1, 2); });
  it('turns an error into an angle', () => { expect(lean(EDGE * 1000 * Math.tan(Math.PI / 180))).toBeCloseTo(1, 6); });
  it('names the nearest thing, and shows no light under the limit', () => { expect(nearest(0.06).what).toMatch(/hair/); expect(nearest(0.3).what).toMatch(/string/); expect(glimmer(0.002)).toBe(0); expect(glimmer(0.5)).toBe(1); });
});
describe('moving a box', () => {
  it('never passes through the rock', () => { for (let i = 0; i <= 200; i++) { const p = pose(i / 200); for (const [x, z] of outline(p)) expect(Math.min(...[0.4, 1.6].map((y) => -hewn(x, y, z))), `${i} ${x} ${z}`).toBeGreaterThan(0); } });
  it('starts in the gallery and ends on the floor of its room', () => { expect(pose(0).x).toBeLessThan(-10); expect(pose(1)).toMatchObject({ y: -ROOM.down, turn: 90, x: 0 }); });
  it('cannot spin in the gallery, but can go round the corner', () => { expect(swing).toBeGreaterThan(GALLERY.half * 2); expect(longest(3, 5.2, BOX.wide)).toBeGreaterThan(BOX.long); });
  it('the bend sum gives the known best for a rod of no width', () => expect(longest(1, 1, 0)).toBeCloseTo(2 * Math.SQRT2, 3));
  it('counts hands by real trials', () => { expect(hands('timber')).toBe(123); expect(hands('levers')).toBe(36); expect(line(123)).toBeCloseTo(36.9, 5); });
  it('runs out of room to pull', () => { expect(roomAhead(pose(0.62))).toBeGreaterThan(10); expect(roomAhead(pose(0.8))).toBeLessThan(10); });
  it('moves more sand than stone', () => { expect(SAND.tonnes).toBeGreaterThan(BOX.tonnes + BOX.lidTonnes); expect(baskets(0)).toBe(0); });
  it('two winches with eight levers each could draw a box on rollers', () => expect(winch(16) / BOX.tonnes).toBeGreaterThan(0.05));
});
it('grinding out the hollow is slow but not beyond a reign', () => { expect(years(20)).toBeGreaterThan(3); expect(years(20)).toBeLessThan(6); });
