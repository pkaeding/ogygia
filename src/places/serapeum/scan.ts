/** What a survey would look like: the whole model as points of light, swept from end to end. The points come from our model, not from a real scan. */
import * as THREE from 'three';
import { rng } from '../../core/rng';
import { BERTHS, BOX, BOX_Z, GALLERY, ROOM, STUCK, WALL } from '../../core/serapeum';
import { surfaceNet } from '../../core/nets';
import { hewn } from '../../core/serapeum';

export type By = 'stone' | 'name';
export interface Scan { group: THREE.Group; sweep: (v: number) => void; by: (b: By) => void; uT: { value: number } }
export function scan(low: boolean): Scan {
  const r = rng('scan'), pos: number[] = [], a: number[] = [], b: number[] = [], put = (x: number, y: number, z: number, c: THREE.Color, d: THREE.Color) => { pos.push(x, y, z); a.push(c.r, c.g, c.b); b.push(d.r, d.g, d.b); }, dim = new THREE.Color('#3d86ad'), faint = new THREE.Color('#35617a');
  const cell = (lo: [number, number, number], hi: [number, number, number], step: number, dx: number[]) => { const n = surfaceNet(hewn, lo, hi, step).pos; for (const x of dx) for (let i = 0; i < n.length; i += 3) { if (r() < 0.14) continue; const j = () => (r() - 0.5) * step * 0.8; put(n[i]! + x + j(), n[i + 1]! + j() * 0.3, n[i + 2]! + j() * 0.3, dim, faint); } };
  const s = low ? 0.34 : 0.22; cell([-5, -2.7, -10.1], [5, 5, 10.1], s, Array.from({ length: 14 }, (_, i) => -60 + i * 10)); cell([WALL.x - 18.4, -0.4, -5.6], [-65, 5, 2.2], s, [0]);
  const K = ['#8fb7c9', '#d8e2e4', '#ff8f6a'].map((c) => new THREE.Color(c)), say = new THREE.Color('#ffc24d'), blank = new THREE.Color('#ff5b8a'), quiet = new THREE.Color('#4d8aa8');
  const box = (x: number, y: number, z: number, along: boolean, stone: THREE.Color, name: THREE.Color, n: number) => { const [w, l, h] = [BOX.wide, BOX.long, BOX.high + BOX.lid]; for (let i = 0; i < n; i++) { const k = r() * (2 * (w + l) * h + w * l), u = r() - 0.5, v = r(); let p: [number, number, number]; if (k < w * l) p = [u * w, h, (v - 0.5) * l]; else if (k < w * l + 2 * w * h) p = [u * w, v * h, (r() < 0.5 ? 0.5 : -0.5) * l]; else p = [(r() < 0.5 ? 0.5 : -0.5) * w, v * h, u * l]; if (Math.abs(p[1] - BOX.high) < 0.05 && r() < 0.8) continue; const [X, Z] = along ? [p[2], p[0]] : [p[0], p[2]]; put(x + X, y + p[1], z + Z, stone, name); } }, n = low ? 1500 : 3200;
  for (const q of BERTHS) if (q.box) box(q.x, -ROOM.down, q.side * BOX_Z, false, K[q.kind]!, q.name === 'king' ? say : quiet, n); box(STUCK.x, 0, STUCK.boxZ, true, K[0]!, blank, n);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aStone', new THREE.Float32BufferAttribute(a, 3)); g.setAttribute('aName', new THREE.Float32BufferAttribute(b, 3));
  const u = { uT: { value: 0 }, uX: { value: GALLERY.to as number }, uBy: { value: 1 } }, m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: u, vertexShader: 'attribute vec3 aStone, aName; uniform float uX, uBy, uT; varying vec3 vC; void main(){ float d = uX - position.x; vC = mix(aStone, aName, uBy) * step(0., d) * (.85 + .15 * sin(uT * 2. + position.x * 3. + position.z * 5.)) + vec3(.4, 1.5, 1.) * exp(-abs(d) * 1.6) * step(-.4, d); vec4 v = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = clamp(90. / -v.z, 1.2, 5.); vC *= clamp(110. / -v.z, .3, 1.); }', fragmentShader: 'varying vec3 vC; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; gl_FragColor = vec4(vC * (1. - r * .7), 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  const cloud = new THREE.Points(g, m); cloud.frustumCulled = false; const group = new THREE.Group(); group.add(cloud);
  return { group, uT: u.uT, sweep: (v) => { u.uX.value = GALLERY.from - 1 + v * (GALLERY.to - GALLERY.from + 2); }, by: (k) => { u.uBy.value = k === 'name' ? 1 : 0; } };
}
