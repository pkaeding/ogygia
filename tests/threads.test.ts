import { describe, expect, it } from 'vitest';
import { LANDFALLS } from '../src/content/landfalls';
import type { Thread } from '../src/content/types';
import { bc } from '../src/core/time';

const threads = Object.values(import.meta.glob<Thread>('../src/content/threads/*.ts', { eager: true, import: 'default' }));
const wanted = ['crossings', 'drowned-lands', 'fitted-stones', 'floods', 'great-year', 'handbags', 'pyramids', 'serpents', 'seven-sages', 'seven-sisters', 'sky-watchers', 'underground'];

describe('threads', () => {
  it('has all twelve', () => {
    expect(threads.map((t) => t.id).sort()).toEqual(wanted);
  });
  it.each(threads.map((t) => [t.id, t] as const))('%s is fair and in range', (_, t) => {
    const all = [...t.cases.contact, ...t.cases.inheritance, ...t.cases.coincidence];
    expect(new Set(all.map((c) => c.id)).size).toBe(all.length);
    expect(new Set(all.map((c) => c.label)).size).toBeGreaterThanOrEqual(3);
    expect(all.some((c) => c.label === 'speculative')).toBe(true);
    for (const c of all.filter((c) => c.label === 'against')) expect(c.why.length).toBeGreaterThan(80);
    for (const p of t.ties) { expect(Math.abs(p.lat)).toBeLessThan(80); expect(Math.abs(p.lon)).toBeLessThanOrEqual(180); expect(p.when).not.toBe(''); }
  });
  it('sends people on to the places that have, or will have, a scene', () => {
    const got = new Set(threads.flatMap((t) => t.ties.flatMap((p) => p.place ?? [])));
    for (const id of ['giza', 'gobekli-tepe', 'stonehenge', 'sacsayhuaman', 'puma-punku', 'rapa-nui', 'nazca', 'angkor', 'baalbek', 'teotihuacan', 'chichen-itza', 'newgrange', 'nan-madol', 'gunung-padang', 'poverty-point']) expect(got, id).toContain(id);
  });
  it('says who shaped the white gods story', () => {
    const c = threads.find((t) => t.id === 'seven-sages')!.cases.coincidence.find((c) => c.id === 'not-white')!;
    expect(c.text).toContain('Spanish writers');
  });
});

describe('landfalls', () => {
  it('are 45 to 60, from the ice age to 1500, each with a link', () => {
    expect(LANDFALLS.length).toBeGreaterThanOrEqual(45); expect(LANDFALLS.length).toBeLessThanOrEqual(60);
    for (const l of LANDFALLS) { expect(l.from, l.id).toBeGreaterThanOrEqual(bc(50000)); expect(l.from, l.id).toBeLessThanOrEqual(1500); expect(l.source.url, l.id).toMatch(/^https:\/\//); expect(l.hook.length, l.id).toBeLessThan(300); }
  });
  it('touch every inhabited continent', () => {
    const box: Record<string, [number, number, number, number]> = { africa: [-35, 30, -18, 45], europe: [36, 70, -10, 30], asia: [5, 60, 60, 145], oceania: [-45, 0, 112, 180], north: [8, 70, -170, -55], south: [-55, 5, -82, -35] };
    for (const [name, [s, n, w, e]] of Object.entries(box)) expect(LANDFALLS.filter((l) => l.lat > s && l.lat < n && l.lon > w && l.lon < e).length, name).toBeGreaterThanOrEqual(3);
  });
  it('do not sit on top of each other', () => {
    for (const a of LANDFALLS) for (const b of LANDFALLS) if (a.id < b.id) expect(Math.hypot(a.lat - b.lat, a.lon - b.lon), `${a.id} ${b.id}`).toBeGreaterThan(0.3);
  });
});
