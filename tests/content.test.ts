import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PLACES, THREADS } from '../src/content';
import { LANDFALLS } from '../src/content/landfalls';
import { LABELS, type Claim } from '../src/content/types';
import { distanceKm } from '../src/core/geo';
import { NOW } from '../src/core/time';

const slug = /^[a-z0-9]+(-[a-z0-9]+)*$/;
function checkClaim(c: Claim): void {
  expect(c.id).toMatch(slug); expect(Object.keys(LABELS)).toContain(c.label);
  expect(c.text.length, c.id).toBeGreaterThan(15); expect(c.text.length, c.id).toBeLessThan(260); expect(c.why.length, c.id).toBeGreaterThan(20);
  expect(c.sources.length, `${c.id} has a source`).toBeGreaterThan(0);
  for (const s of c.sources) { expect(s.title.length).toBeGreaterThan(3); if (s.url) expect(() => new URL(s.url!)).not.toThrow(); if (s.url) expect(s.url).toMatch(/^https:/); }
}
/** Marks of prose nobody means. */
const TIRED = /—|\bdelve|\btapestry|\btestament to\b|\bnestled\b|mind-blowing|\bboasts\b/i;
const words = (o: unknown): string[] => (typeof o === 'string' ? [o] : Array.isArray(o) ? o.flatMap(words) : o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => (k === 'sources' || k === 'source' || k === 'url' ? [] : words(v))) : []);

describe.each(PLACES.map((p) => [p.id, p] as const))('place %s', (id, p) => {
  it('is where and when it says', () => { expect(id).toMatch(slug); expect(Math.abs(p.lat)).toBeLessThanOrEqual(90); expect(Math.abs(p.lon)).toBeLessThanOrEqual(180); expect(p.from).toBeLessThanOrEqual(p.to); expect(p.to).toBeLessThanOrEqual(NOW); });
  it('has at least four stops, all different', () => { expect(p.stops.length).toBeGreaterThanOrEqual(4); expect(new Set(p.stops.map((s) => s.id)).size).toBe(p.stops.length); for (const s of p.stops) { expect(s.id).toMatch(slug); expect(s.text.length).toBeGreaterThan(0); expect(Math.hypot(...s.eye.map((v, i) => v - s.look[i]!))).toBeGreaterThan(0.5); } });
  it('weighs at least six claims, two of them open', () => { expect(p.claims.length).toBeGreaterThanOrEqual(6); expect(new Set(p.claims.map((c) => c.id)).size).toBe(p.claims.length); p.claims.forEach(checkClaim); expect(p.claims.filter((c) => c.label === 'speculative' || c.label === 'debated').length).toBeGreaterThanOrEqual(2); });
  it('only points at claims it has', () => { const ids = p.claims.map((c) => c.id); for (const c of [...p.stops.flatMap((s) => s.claims ?? []), ...p.idea.claims]) expect(ids).toContain(c); });
  it('gives the bold idea room and says what would settle it', () => { expect(p.idea.text.join(' ').length).toBeGreaterThan(200); expect(p.idea.by.length).toBeGreaterThan(2); expect(p.settle.length).toBeGreaterThanOrEqual(2); expect(p.rebuilt.length).toBeGreaterThan(40); });
  it('has real ground under it, at the same spot', () => { const f = `public/data/places/${id}/ground.json`; expect(existsSync(f)).toBe(true); const g = JSON.parse(readFileSync(f, 'utf8')) as { lat: number; lon: number }; expect(distanceKm(p, g)).toBeLessThan(0.5); });
  it('has a scene', () => expect(existsSync(`src/places/${id}/index.ts`)).toBe(true));
  it('uses plain words', () => { for (const w of words(p)) expect(w).not.toMatch(TIRED); });
});
if (THREADS.length) describe.each(THREADS.map((t) => [t.id, t] as const))('thread %s', (_, t) => {
  it('ties at least three places', () => expect(t.ties.length).toBeGreaterThanOrEqual(3));
  it('makes all three cases', () => { for (const c of [t.cases.contact, t.cases.inheritance, t.cases.coincidence]) { expect(c.length).toBeGreaterThan(0); c.forEach(checkClaim); } });
  it('uses plain words, and says what would settle it', () => { for (const w of words(t)) expect(w).not.toMatch(TIRED); expect(t.settle.length).toBeGreaterThan(0); });
  it('points at places that exist', () => { for (const x of t.ties) if (x.place) expect(x.place).toMatch(slug); });
});
it('landfalls are labelled and sourced', () => { expect(new Set(LANDFALLS.map((l) => l.id)).size).toBe(LANDFALLS.length); for (const l of LANDFALLS) { expect(Object.keys(LABELS)).toContain(l.label); expect(l.source.title.length).toBeGreaterThan(3); expect(l.hook).not.toMatch(TIRED); } });
it('no two lights share an id', () => { const all = [...PLACES, ...LANDFALLS].map((x) => x.id); expect(new Set(all).size).toBe(all.length); });
