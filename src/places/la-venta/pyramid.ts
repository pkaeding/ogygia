/** The great clay pyramid, in its own axes (x across, z down the axis). It can be new, or as worn as it is today. */
import * as THREE from 'three';
import { clamp, lerp, smooth } from '../../core/vec';
import { PYRAMID as P } from '../../core/la-venta';
import { stone } from '../../engine/dress';
import { merge, solid, tint } from '../../engine/stones';

const ray = (a: number, b: number, c: number, s: number) => Math.min(a / Math.max(1e-6, Math.abs(s)), b / Math.max(1e-6, Math.abs(c)));
/** A rectangle with stepped-in corners. */
const outline = (t: number): number => { const s = Math.sin(t), c = Math.cos(t); return Math.max(ray(P.a, P.b * 0.84, c, s), ray(P.a * 0.82, P.b, c, s)); };
const angles = (() => { const list = Array.from({ length: 168 }, (_, i) => (i / 168) * Math.PI * 2); for (const [x, z] of [[1, 0.84], [0.82, 0.84], [0.82, 1]] as const) { const t = Math.atan2(x * P.a, z * P.b); for (const q of [t, Math.PI - t, Math.PI + t, 2 * Math.PI - t]) list.push(q - 0.0012, q + 0.0012); } return list.sort((a, b) => a - b); })();
export interface Pyramid { group: THREE.Group; /** 0 new, 1 today. */ wear: (k: number) => void }
export function pyramid(): Pyramid {
  // Each step: foot of the rise, then its top edge.
  const prof: [number, number][] = []; for (let k = 0; k < P.steps; k++) { const s = 1 - (k / P.steps) * 0.74; prof.push([s, (k * P.high) / P.steps], [s - 0.034, ((k + 0.9) * P.high) / P.steps], [s - 0.035, ((k + 1) * P.high) / P.steps]); } prof.push([0, P.high]);
  const n = angles.length, m = prof.length, pos = new Float32Array(n * (m - 1) * 18), col = new Float32Array(pos.length), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const clay = new THREE.Color('#a4583a'), pale = new THREE.Color('#c79a72'), slab = new THREE.Color('#cbbfa2'), turf = new THREE.Color('#6f7f3c'), bare = new THREE.Color('#94784f'), c = new THREE.Color(), q = new THREE.Color();
  const at = (i: number, j: number, k: number): [number, number, number] => {
    const t = angles[i % n]!, [s, y] = prof[j]!, r0 = outline(t) * s, up = y / P.high, flute = 0.075 * Math.cos(t * 10 + 0.6 * Math.sin(t * 3)) * smooth(0, 0.25, up) * (1 - up) * 2, r1 = 61 * (1 - up * 0.96) ** 0.86 * (1 + flute) * (j === m - 1 ? 0 : 1);
    const r = lerp(r0, r1, k), h = lerp(y, y * 0.965 + Math.sin(t * 7 + y) * 0.25 * (1 - up), k); return [Math.sin(t) * r, h, Math.cos(t) * r];
  };
  const wear = (k: number) => {
    let o = 0; for (let j = 0; j < m - 1; j++) for (let i = 0; i < n; i++) {
      const a = at(i, j, k), b = at(i + 1, j, k), d = at(i, j + 1, k), e = at(i + 1, j + 1, k), kind = j % 3, z = Math.sin(i * 1.7 + j * 4.1) * 0.05;
      c.copy(kind === 0 ? clay : kind === 1 ? slab : pale).multiplyScalar(1 + z); if (j === m - 2) c.copy(pale); q.copy(turf).lerp(bare, clamp(0.35 + 0.5 * Math.sin(i * 0.41) * Math.sin(j * 0.9 + i * 0.13), 0, 1)); c.lerp(q, smooth(0.05, 0.8, k));
      for (const v of [a, b, e, a, e, d]) { pos.set(v, o); c.toArray(col, o); o += 3; }
    }
    g.getAttribute('position').needsUpdate = g.getAttribute('color').needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); steps.visible = k < 0.35; steps.position.y = -k * 2;
  };
  const body = solid(g, stone({ colour: '#ffffff', contrast: 0.4, size: 4, bump: 0.05, streaks: 0.45 }));
  // A broad stair up the south side. Its place is our guess.
  const flight: THREE.BufferGeometry[] = [], N = 90; for (let i = 0; i < N; i++) { const y = ((i + 1) / N) * P.high, z = lerp(P.b + 3.5, P.b * 0.26 - 2, i / N); flight.push(tint(new THREE.BoxGeometry(9, 0.42, 1.5).translate(0, y - 0.2, z).toNonIndexed(), 0.9 + (i % 3) * 0.07)); }
  for (const s of [-1, 1]) { const len = Math.hypot(P.high, P.b * 0.74 + 5.5), b = new THREE.BoxGeometry(1.1, 5, len).toNonIndexed(); b.rotateX(Math.atan2(P.high, P.b * 0.74 + 5.5)).translate(s * 5.1, P.high / 2 - 2, (P.b * 1.26 + 1.5) / 2); flight.push(tint(b, 0.82)); }
  const steps = solid(merge(flight), stone({ colour: '#b8795a', contrast: 0.35, size: 2, bump: 0.02 })), group = new THREE.Group(); group.add(body, steps); wear(0); return { group, wear };
}
