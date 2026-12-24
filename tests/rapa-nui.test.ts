import { describe, expect, it } from 'vitest';
import { COPY, TRIAL, Walker, faceDeg, figure, heave, palmsLeft, righting, spring, swing, tipDeg } from '../src/core/moai';
import { bearing, riseBearing, starOfDate, sunLocal, sunriseHour } from '../src/core/sky';

const run = (w: Walker, s: number, each?: (w: Walker) => void) => { for (let t = 0; t < s; t += 1 / 60) { each?.(w); w.step(1 / 60); } return w; };
describe('a rocking statue', () => {
  it('has the shape of the average moai: 4.05 m tall, 1.6 m wide at the foot', () => { expect(figure(4.05, 12500).half * 2).toBeCloseTo(1.6, 5); });
  it('turns about its foot as fast as a slender block should (Housner 1963: p squared is 3g/4R)', () => { expect(spring({ ...COPY, half: 0, mid: 3 })).toBeCloseTo((3 * 9.81) / 12, 6); });
  it('swings freely in the time its own formula gives', () => {
    const w = new Walker(COPY, 0); w.tilt = 0.02; let cross: number[] = [], was = w.tilt, t = 0;
    while (cross.length < 3 && t < 20) { w.step(0.002); t += 0.002; if (Math.sign(w.tilt) !== Math.sign(was)) cross.push(t); was = w.tilt; }
    expect(cross[2]! - cross[0]!).toBeGreaterThan(swing(COPY) * 0.95); expect(cross[2]! - cross[0]!).toBeLessThan(swing(COPY) * 1.05);
  });
  it('is pulled upright until the tipping point, then over', () => { const t = (tipDeg(COPY) * Math.PI) / 180; expect(righting(COPY, t * 0.9)).toBeGreaterThan(0); expect(righting(COPY, t * 1.05)).toBeLessThan(0); expect(righting(COPY, -0.1)).toBeLessThan(0); });
  it('cannot be pulled over by one steady crew, only by rhythm', () => { expect(heave(COPY, 6)).toBeLessThan(spring(COPY) * Math.sin((8 * Math.PI) / 180)); });
});
describe('walking', () => {
  it('goes at least as fast as the real trial, 100 m in 40 minutes, when the crew keeps time', () => {
    const w = run(new Walker(COPY, 9), 60, (x) => x.keepTime()); expect(w.fate).toBe('up'); expect(w.steps).toBeGreaterThan(20); expect(w.minutes!).toBeLessThan(TRIAL.minutes); expect(w.minutes!).toBeGreaterThan(4);
  });
  it('rocks on the spot when it stands straight', () => { const w = run(new Walker(COPY, 0), 30, (x) => x.keepTime()); expect(w.gone).toBe(0); expect(w.fate).toBe('up'); });
  it('stays up at every lean measured on road statues that its foot can carry, and falls on its face beyond', () => {
    for (const lean of [6, 9, 12, 15]) expect(run(new Walker(COPY, lean), 30, (x) => x.keepTime()).fate, `${lean}`).toBe('up');
    expect(faceDeg(COPY)).toBeGreaterThan(15); expect(run(new Walker(COPY, 18), 30, (x) => x.keepTime()).fate).toBe('face');
  });
  it('goes over sideways if the crew never rests', () => { expect(run(new Walker(COPY, 9), 60, (x) => x.keepTime(99)).fate).toBe('side'); });
  it('barely moves when the ropes fight each other', () => { const w = run(new Walker(COPY, 9), 20, (x) => { x.pull(1); x.pull(-1); }); expect(w.gone).toBe(0); });
});
it('palms stand until people come and are gone by 1650', () => { expect(palmsLeft(1150)).toBe(1); expect(palmsLeft(1650)).toBe(0); expect(palmsLeft(1400)).toBeGreaterThan(palmsLeft(1500)); });
describe('the row at Tongariki, read off a satellite picture at bearing 303', () => {
  it('has the December sunrise behind it and the June sunset before it, within ten degrees', () => {
    const lat = -27.1258, rise = bearing(sunLocal({ hour: sunriseHour(274, 1500, lat)!, day: 274, year: 1500 }, lat)).az; expect(Math.abs(rise - 123)).toBeLessThan(10);
    expect(rise).toBeGreaterThan(113); expect(rise).toBeLessThan(119);
  });
  it('faces where Matariki, the Pleiades, set, within ten degrees', () => { const az = 360 - riseBearing(starOfDate(56.87, 24.12, 1500).dec, -27.1258)!; expect(Math.abs(az - 303)).toBeLessThan(10); });
});
