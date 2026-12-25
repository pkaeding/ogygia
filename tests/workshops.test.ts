import { describe, expect, it } from 'vitest';
import { LABELS } from '../src/content/types';
import { CIRCLE_CLAIMS, NUMBER_CLAIMS, ROOM_CLAIMS, STONE_CLAIMS, WHEEL_CLAIMS } from '../src/content/workshop-claims';

describe.each([['circles', CIRCLE_CLAIMS], ['numbers', Object.values(NUMBER_CLAIMS).flat()], ['precession', Object.values(WHEEL_CLAIMS).flat()], ['rooms', ROOM_CLAIMS], ['stones', Object.values(STONE_CLAIMS).flat()]] as const)('claims of %s', (_, list) => {
  it('are labelled, sourced and plain', () => { expect(new Set(list.map((c) => c.id)).size).toBe(list.length); for (const c of list) { expect(Object.keys(LABELS)).toContain(c.label); expect(c.text.length, c.id).toBeLessThan(260); expect(c.why.length, c.id).toBeGreaterThan(20); expect(c.sources.length, c.id).toBeGreaterThan(0); for (const s of c.sources) if (s.url) expect(s.url).toMatch(/^https:/); expect(`${c.text} ${c.why}`).not.toMatch(/—|testament|nestled|mind-blowing/i); } });
  it('leave some doors open', () => expect(list.filter((c) => c.label === 'speculative' || c.label === 'debated').length).toBeGreaterThanOrEqual(2));
});
