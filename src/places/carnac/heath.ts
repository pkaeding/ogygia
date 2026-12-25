/** Atlantic heath: gorse in yellow flower, heather in purple, bracken, and trees bent by the wind. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { dress } from '../../engine/dress';
import { many, type Spot } from '../../engine/scatter';
import { boulder, merge, tint } from '../../engine/stones';

const leafy = (sway = 0.35) => dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), { sway });
/** Little triangles over a bump: `n` of them, pointing out and up. */
function tuft(seed: string, n: number, wide: number, high: number, size: number, colours: [string, number][]): THREE.BufferGeometry {
  const r = rng(seed), pos: number[] = [], nor: number[] = [], col: number[] = [], c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, e = r() ** 0.7, d = wide * Math.sqrt(1 - e * e * 0.92) * between(r, 0.75, 1.05), x = Math.cos(a) * d, z = Math.sin(a) * d, y = high * e * between(r, 0.8, 1.05), b = r() * 6.283, s = size * between(r, 0.6, 1.4), up = s * 1.6; let k = r(), at = 0; while (at < colours.length - 1 && k > colours[at]![1]) { k -= colours[at]![1]; at++; }
    c.set(colours[at]![0]).multiplyScalar(between(r, 0.7, 1.25) * (0.6 + 0.4 * e)); const yy = at ? y + size * 0.4 : y; pos.push(x - Math.sin(b) * s * 0.5, yy, z + Math.cos(b) * s * 0.5, x + Math.sin(b) * s * 0.5, yy, z - Math.cos(b) * s * 0.5, x + Math.cos(a) * up * 0.5, yy + up, z + Math.sin(a) * up * 0.5); for (let q = 0; q < 3; q++) { nor.push(Math.cos(a) * 0.6, 0.8, Math.sin(a) * 0.6); col.push(c.r, c.g, c.b); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); return g;
}
export function gorse(at: readonly Spot[]): THREE.InstancedMesh {
  const r = rng('gorse'), core = tint(boulder(1.25, r, { detail: 1, flat: 0.72, rough: 0.7 }).translate(0, 0.42, 0), new THREE.Color('#4d6230')); const m = many(merge([core, tuft('gorse', 330, 0.72, 0.95, 0.062, [['#587030', 0.34], ['#f4c41e', 1]])]), leafy(0.15), at, { shade: 0.2 }); return m;
}
export const heather = (at: readonly Spot[]): THREE.InstancedMesh => many(tuft('heather', 96, 0.52, 0.24, 0.04, [['#56602f', 0.3], ['#a8528f', 0.4], ['#cf8dbb', 1]]), leafy(0.5), at, { shade: 0.3, shadow: false });
export const bracken = (at: readonly Spot[]): THREE.InstancedMesh => many(tuft('bracken', 40, 0.5, 0.45, 0.1, [['#55722f', 0.7], ['#7d8240', 1]]), leafy(0.7), at, { shade: 0.3, shadow: false });
/** A tree in few triangles, for woods by the thousand. */
export function wood(at: readonly Spot[], colour = '#46582f', shadow = true): THREE.InstancedMesh {
  const r = rng('carnac wood'), leaf = new THREE.Color(colour), parts = [tint(new THREE.CylinderGeometry(0.16, 0.28, 2.6, 5, 1, true).translate(0, 1.3, 0).toNonIndexed(), new THREE.Color('#5b5040'))];
  for (let i = 0; i < 6; i++) { const a = i * 1.1, d = i ? between(r, 0.8, 1.7) : 0; parts.push(tint(boulder(between(r, 2.6, 3.9), r, { detail: 1, flat: 0.8, rough: 0.9 }).translate(Math.cos(a) * d + 0.4, 1.9 + (i ? between(r, 0, 1.9) : 2.6), Math.sin(a) * d), leaf.clone().multiplyScalar(between(r, 0.75, 1.3)))); }
  return many(merge(parts), dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), { sway: 0.1 }), at, { shade: 0.3, shadow });
}
