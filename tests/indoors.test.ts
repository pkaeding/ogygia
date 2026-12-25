import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { indoors } from '../src/engine/rig';
import { water } from '../src/engine/ground';

describe('indoors', () => {
  it('knows where a room is when the group that holds it has only just been moved', () => {
    const hill = new THREE.Group(), room = new THREE.Group(); hill.add(room); hill.position.set(100, -14, 0); room.position.set(0, 0, 5);
    const seen: number[][] = []; indoors(room, (x, y, z) => { seen.push([x, y, z]); return 0; })(101, -12, 8);
    seen[0]!.forEach((v, i) => expect(v).toBeCloseTo([1, 2, 3][i]!, 6));
  });
});
describe('water', () => {
  it('cuts a wide sea into cells, and leaves a pool plain', () => {
    const n = (size: number) => water(0, { size }).geometry.getAttribute('position').count; expect(n(48000)).toBe(61 * 61); expect(n(10)).toBe(4);
  });
});
