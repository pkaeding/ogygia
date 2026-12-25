import { describe, expect, it } from 'vitest';
import { PLACES } from '../src/content';
import { clockwork, count, dice, fromWords, labels, order, practice, PUBLISHED, shuffled } from '../src/core/indus-script';
import { SCORES } from '../src/core/indus-script';
import { along, DRAIN, flattened, HERO, LENGTH, plan, STREET, topOf, SLICE, TOWN, toRiver, WAY } from '../src/core/mohenjo-daro';

describe('the plan', () => {
  const p = plan();
  it('keeps First Street and every lane clear, and has one house whose water we follow', () => {
    for (const q of p) { expect(q.x1 <= -STREET / 2 || q.x0 >= STREET / 2).toBe(true); expect(q.x0).toBeGreaterThanOrEqual(TOWN.x0); expect(q.x1).toBeLessThanOrEqual(TOWN.x1); }
    const h = p.filter((q) => q.hero); expect(h).toHaveLength(1); expect(h[0]).toMatchObject(HERO);
    for (const a of p) for (const b of p) if (a.id < b.id) expect(a.x0 < b.x1 - 1e-6 && b.x0 < a.x1 - 1e-6 && a.z0 < b.z1 - 1e-6 && b.z0 < a.z1 - 1e-6).toBe(false);
  });
  it('has a street as wide as Mackay measured: 30 ft 3 in to 32 ft', () => { expect(STREET).toBeGreaterThan(9.2); expect(STREET).toBeLessThan(9.8); });
});
describe('the way of the water', () => {
  it('only ever runs down hill, from upstairs to the river', () => { for (let i = 1; i < WAY.length; i++) expect(WAY[i]!.at[1]).toBeLessThan(WAY[i - 1]!.at[1]); expect(toRiver(WAY.at(-1)!.at[0], WAY.at(-1)!.at[2])).toBeLessThan(100); });
  it('can be found at any point', () => { expect(along(0).where).toBe('bath'); expect(along(LENGTH).where).toBe('out'); expect(LENGTH).toBeGreaterThan(150); const m = along(60); expect(m.at[0]).toBeCloseTo(DRAIN.x); });
});
it('the slice is raised a step at a time', () => expect(topOf(SLICE.times) - topOf(0)).toBeCloseTo(5.25));
it('a 15 kiloton burst brings houses down out to about 1.7 km', () => { expect(flattened(15)).toBeGreaterThan(1600); expect(flattened(15)).toBeLessThan(1760); });

describe('the ruler for signs', () => {
  const seals = practice(), c = count(seals), o = order(seals);
  it('practice seals meet the published counts', () => {
    expect(c.mean).toBeCloseTo(PUBLISHED.mean, 1); expect(c.longest).toBeLessThanOrEqual(PUBLISHED.longest); expect(Math.abs(c.first - PUBLISHED.first)).toBeLessThan(0.01); expect(Math.abs(c.commonShare - PUBLISHED.commonShare)).toBeLessThan(0.05);
    expect(Math.abs(o.alone - PUBLISHED.alone)).toBeLessThan(1.5); expect(Math.abs(o.told - PUBLISHED.told)).toBeLessThan(1); expect(c.openers).toBeGreaterThan(c.closers * 1.8);
  });
  it('calls chance chance, and clockwork clockwork', () => {
    const d = order(dice()); expect(d.alone).toBeGreaterThan(400); expect(d.told / d.alone).toBeCloseTo(1, 1); expect(order(clockwork()).told).toBeLessThan(1.1);
    const s = order(shuffled(seals)); expect(s.told / s.alone).toBeGreaterThan(0.95);
  });
  it('is fooled by labels that hold no language: they score like the seals', () => { const l = order(labels()); expect(Math.abs(l.told - o.told)).toBeLessThan(3); expect(Math.abs(l.alone - o.alone)).toBeLessThan(8); });
  it('gives the scores shown on the page', () => {
    const now = { dice: order(dice()), shuffled: order(shuffled(seals)), seals: o, labels: order(labels()), clockwork: order(clockwork()) };
    for (const [k, v] of Object.entries(now)) { expect(Math.round(v.told), k).toBe(SCORES[k as keyof typeof now].told); expect(Math.round(v.alone), k).toBe(SCORES[k as keyof typeof now].alone); }
    // Our own words change as the site grows, so this one may drift a little.
    const words = order(fromWords(PLACES.flatMap((p) => p.stops.flatMap((s) => s.text)).join(' ').split(/[.?!]/))); expect(Math.abs(words.told / SCORES.english.told - 1)).toBeLessThan(0.15);
  });
});
