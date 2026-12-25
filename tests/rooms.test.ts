import { describe, expect, it } from 'vitest';
import { BAND, curve, field, LOW, MOUTH, notes, ROOMS, share, throwRooms } from '../src/core/rooms';
const room = (id: string) => ROOMS.find((r) => r.id === id)!;
describe('rooms that answer', () => {
  it('give the lowest note of a box: half a wave along its longest side', () => { for (const r of ROOMS) expect(notes(r)[0]!.hz).toBeCloseTo(343 / 2 / Math.max(r.along, r.across, r.up), 6); });
  it('answer loudest at a note of the room, and never above 1', () => { for (const r of ROOMS) { const c = curve(notes(r)), hz = c.indexOf(1) + LOW; expect(Math.max(...c)).toBe(1); expect(Math.min(...notes(r).map((m) => Math.abs(m.hz - hz))), r.id).toBeLessThan(1.6); } });
  it('squeeze the two ends of a room by opposite amounts on its lowest note', () => { const f = field(34, notes(room('oracle'))); expect(Math.abs(f([0.5, 0.5, 0]))).toBeGreaterThan(0.7); expect(f([0.5, 0.5, 0]) * f([0.5, 0.5, 1])).toBeLessThan(0); expect(Math.abs(f([0.5, 0.5, 0.5]))).toBeLessThan(0.15); });
  it('keep the mouth off every quiet plane of the first few notes', () => { for (const m of MOUTH) for (const n of [1, 2, 3]) expect(Math.abs(Math.cos(Math.PI * n * m))).toBeGreaterThan(0.2); });
  it('find a note in the famous band in every one of our rooms but the large ones too', () => { for (const r of ROOMS) expect(notes(r).some((m) => m.hz >= BAND[0] && m.hz <= BAND[1]), r.id).toBe(true); });
  it('show that chance gives nearly every room such a note, and few rooms their loudest one', () => { const d = throwRooms(400, 'dice'); expect(share(d, 'note')).toBeGreaterThan(0.95); expect(share(d, 'loudest')).toBeGreaterThan(0.03); expect(share(d, 'loudest')).toBeLessThan(0.16); expect(throwRooms(3, 'a')).toEqual(throwRooms(3, 'a')); });
});
