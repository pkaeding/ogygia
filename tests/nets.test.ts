import { expect, it } from 'vitest';
import { ball, blend, box, carve, surfaceNet } from '../src/core/nets';
it('wraps a ball in a closed skin that faces outwards', () => {
  const { pos, index } = surfaceNet((x, y, z) => ball(x, y, z, 2, 2, 2), [-3, -3, -3], [3, 3, 3], 0.25); let volume = 0; const edges = new Map<string, number>();
  for (let i = 0; i < pos.length; i += 3) expect(Math.hypot(pos[i]!, pos[i + 1]!, pos[i + 2]!)).toBeCloseTo(2, 1);
  for (let t = 0; t < index.length; t += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => { const i = index[t + k]! * 3; return [pos[i]!, pos[i + 1]!, pos[i + 2]!] as const; }) as [readonly [number, number, number], readonly [number, number, number], readonly [number, number, number]];
    volume += (a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6;
    for (let k = 0; k < 3; k++) { const p = index[t + k]!, q = index[t + ((k + 1) % 3)]!, key = p < q ? `${p},${q}` : `${q},${p}`; edges.set(key, (edges.get(key) ?? 0) + (p < q ? 1 : -1)); }
  }
  expect(volume).toBeGreaterThan(32); expect(volume).toBeLessThan(34); for (const n of edges.values()) expect(n).toBe(0);
});
it('joins and carves', () => { expect(blend(1, 1, 0.5)).toBeLessThan(1); expect(blend(1, 5, 0.5)).toBe(1); expect(carve(-1, -1, 0.1)).toBeGreaterThan(0.9); expect(box(0, 0, 0, 1, 2, 3)).toBe(-1); expect(box(3, 0, 0, 1, 2, 3)).toBe(2); });
