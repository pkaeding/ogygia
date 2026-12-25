/** Two halls side by side, lifted out of the hill with their roofs off, so that the wall between them can be seen. */
import * as THREE from 'three';
import { wallLeft } from '../../core/longyou';
import { rng } from '../../core/rng';
import { stone, dress } from '../../engine/dress';
import { many } from '../../engine/scatter';
import { merge, solid, tint } from '../../engine/stones';
import { body } from './folk';

export const LONG = 35, START = 1.3; const W = 16, HIGH = 9, EDGE = 5, BASE = 1.6;
type P = readonly [number, number];
export interface Slab { group: THREE.Group; set: (degrees: number) => void }
/** Halls run from the near end (z = 0) to the far end (z = -35). The first is on the left and straight; the second, on the right, may drift. */
export function slabOf(): Slab {
  const group = new THREE.Group(), red = stone({ colour: '#b07a5e', contrast: 0.4, size: 2.6, bump: 0.05, beds: 0.7, streaks: 0.2 }), hot = dress(new THREE.MeshStandardMaterial({ color: '#d98a3a', roughness: 0.9, emissive: '#7a3208', emissiveIntensity: 0.55, vertexColors: true })), prism = (pts: P[], h: number, y = 0) => { const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))); return tint(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, y, 0)); };
  const x0 = -START / 2 - W, x1 = START / 2 + W, still = merge([prism([[x0 - EDGE, EDGE], [x1 + EDGE + 3, EDGE], [x1 + EDGE + 3, -LONG - EDGE], [x0 - EDGE, -LONG - EDGE]], BASE, -BASE), prism([[x0 - EDGE, EDGE], [x0, EDGE], [x0, -LONG - EDGE], [x0 - EDGE, -LONG - EDGE]], HIGH), prism([[x0, EDGE], [x1 + EDGE + 3, EDGE], [x1 + EDGE + 3, 0], [x0, 0]], HIGH), prism([[x0, -LONG], [x1 + EDGE + 3, -LONG], [x1 + EDGE + 3, -LONG - EDGE], [x0, -LONG - EDGE]], HIGH)]); group.add(solid(still, red));
  const tri = (x: number, z: number, k = 1.5) => prism([[x, z - 1.25 * k], [x + 0.92 * k, z + 0.78 * k], [x - 0.92 * k, z + 0.78 * k]], HIGH), wall = solid(new THREE.BufferGeometry(), hot), east = solid(new THREE.BufferGeometry(), red), second = new THREE.Group(); group.add(wall, east, solid(merge([tri(-6, -9), tri(-12, -13), tri(-6.5, -22), tri(-12, -27)]), red), second); second.add(solid(merge([tri(5, -9), tri(11, -13), tri(6, -22), tri(11.5, -27)]), red)); second.position.x = START / 2 + 0.6;
  const cloth = dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), r = rng('slab'); group.add(many(body('pick', { shirt: '#c2ab7f', legs: '#6b5b43', hat: 'cloth' }), cloth, [[-3.4, -30, 95], [-3.2, -20, 85], [4.8, -33.6, 0], [8, -33.8, 10], [6.2, -32.4, 340]].map(([x, z, turn]) => ({ x: x!, z: z!, turn: turn!, y: 0, size: 1 + 0 * r() }))), many(body('carry', { shirt: '#a98d62', legs: '#5d5140', hat: 'cloth' }), cloth, [[-9, -5, 180], [9, -6, 180], [9.6, -18, 175]].map(([x, z, turn]) => ({ x: x!, z: z!, turn: turn!, y: 0 }))));
  return { group, set(deg) {
    const a = -START / 2, t = Math.tan((deg * Math.PI) / 180), far = wallLeft(START, deg, LONG), end = far > 0 ? LONG : START / Math.max(t, 1e-6); wall.geometry.dispose(); east.geometry.dispose(); wall.geometry = prism([[a, 0], [a + START, 0], [a + Math.max(far, 0.01), -end], [a, -end]], HIGH - 0.02);
    const shift = t * LONG; east.geometry = prism([[x1, 0], [x1 + EDGE + 3, 0], [x1 + EDGE + 3, -LONG], [x1 - shift, -LONG]], HIGH - 0.02); second.rotation.y = (deg * Math.PI) / 180; } };
}
