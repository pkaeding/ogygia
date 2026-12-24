import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { place } from '../src/content';
import { PHOTOS } from '../src/content/photos';
import { licence } from '../src/core/licence';
describe('photographs', () => {
  it('belong to a real stop, once each', () => { expect(new Set(PHOTOS.map((p) => p.file)).size).toBe(PHOTOS.length); for (const p of PHOTOS) expect(place(p.place)?.stops.some((s) => s.id === p.stop), p.id).toBe(true); });
  it('are free to use, and say who took them', () => { for (const p of PHOTOS) { const l = licence(p.licence); expect(l.ok, `${p.id}: ${p.licence}`).toBe(true); if (l.credit) { expect(p.by, p.id).not.toBe(''); expect(p.licenceUrl, p.id).toMatch(/^https?:/); } expect(p.page, p.id).toMatch(/^https:\/\/commons\.wikimedia\.org\//); } });
  it('are there, and described', () => { for (const p of PHOTOS) { expect(existsSync(`public/${p.file}`), p.file).toBe(true); expect(p.alt.length, p.id).toBeGreaterThan(15); expect(p.caption.length, p.id).toBeGreaterThan(10); } });
});
