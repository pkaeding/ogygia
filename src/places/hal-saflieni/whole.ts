/** The hill cut open: three storeys on one drawing, and the seven thousand. The plan is squeezed on to one line so that all of it shows. */
import * as THREE from 'three';
import { DEAD } from '../../core/hypogeum';
import { ball, blend, box, rod, surfaceNet } from '../../core/nets';
import { between, type Rng } from '../../core/rng';
import { stone, noise } from '../../engine/dress';
import { block, merge, put, solid } from '../../engine/stones';
import { people } from '../../engine/scatter';
import { flames, type P3 } from '../derinkuyu/cave';
import { TAIL } from './skin';

export const CUT = { half: 21, out: 34, deep: -12.6 };
const uCut = { value: 0 };
/** Lets the ground open in front of the cut. */
export function openGround(ground: THREE.Object3D): void {
  const done = new Set<THREE.Material>(); ground.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (!m || done.has(m)) return; done.add(m); const before = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = (s, r) => { before.call(m, s, r); s.uniforms.uCut = uCut; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCut;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\nif (uCut > .5 && abs(vWorld.x) < ${CUT.half.toFixed(1)} && vWorld.z > -8. && vWorld.z < ${CUT.out.toFixed(1)}) discard;`); }; m.customProgramCacheKey = () => `${key}|hypcut`; m.needsUpdate = true; });
}
export const cutGround = (on: boolean): void => { uCut.value = on ? 1 : 0; };
interface Cell { x: number; y: number; z: number; a: number; h: number; c: number; /** Share of the dead. */ dead?: number; lamp?: number; round?: boolean }
/** x along the cut, y of the floor, z of the middle; half-width, height, half-depth. */
const CELLS: Cell[] = [
  { x: -14.6, y: -3.1, z: -1.6, a: 1.5, h: 2.1, c: 2.2, dead: 9, lamp: 1 }, { x: -5.6, y: -3.3, z: -1.7, a: 1.7, h: 2.0, c: 2.2, dead: 10, lamp: 1 }, { x: -2.2, y: -3.0, z: -2.0, a: 1.1, h: 1.7, c: 1.8, dead: 6, lamp: 1 }, { x: 3.0, y: -3.2, z: -1.6, a: 1.5, h: 1.9, c: 2.0, dead: 8, lamp: 1 }, { x: 7.4, y: -3.0, z: -1.6, a: 1.3, h: 1.7, c: 1.7, dead: 6, lamp: 1 },
  { x: 0.4, y: -7.4, z: -2.7, a: 3.05, h: 3.2, c: 3.05, lamp: 2.6, round: true }, { x: 7.0, y: -7.2, z: -1.35, a: 2.5, h: 2.26, c: 1.2, lamp: 1.6 }, { x: -6.0, y: -7.9, z: -2.1, a: 2.1, h: 3.0, c: 2.0, lamp: 2 }, { x: 11.6, y: -7.0, z: -1.7, a: 1.3, h: 1.8, c: 1.6, dead: 9, lamp: 1 }, { x: 14.9, y: -7.2, z: -1.5, a: 1.1, h: 1.6, c: 1.5, dead: 7, lamp: 0.9 }, { x: -10.6, y: -7.3, z: -1.7, a: 1.5, h: 2.0, c: 1.8, dead: 12, lamp: 1.1 }, { x: -14.4, y: -7.0, z: -1.6, a: 1.3, h: 1.8, c: 1.6, dead: 10, lamp: 0.9 },
  { x: 1.6, y: -10.6, z: -1.9, a: 1.6, h: 2.3, c: 2.0, lamp: 1.4 }, { x: 5.0, y: -10.6, z: -1.6, a: 1.2, h: 1.8, c: 1.5, lamp: 0.9 }, { x: -2.4, y: -10.5, z: -1.7, a: 1.3, h: 1.8, c: 1.5, lamp: 0.9 }];
const links: [P3, P3, number][] = [[[-9.6, -2.2, -2], [-5.6, -2.4, -2], 0.7], [[-5.6, -2.5, -2.4], [-2.2, -2.3, -2.4], 0.6], [[-2.2, -2.2, -2.6], [3, -2.4, -2.4], 0.6], [[3, -2.4, -2.2], [7.4, -2.2, -2], 0.6], [[-9.6, -2.3, -2.4], [-14.6, -2.3, -2.2], 0.65], [[-2.2, -2.3, -3], [-0.6, -6.2, -3.6], 0.7], [[-3.6, -6.6, -2.8], [-6, -6.9, -2.6], 0.7], [[3, -6.5, -2.4], [5, -6.4, -1.6], 0.65], [[9, -6.4, -1.7], [14.9, -6.4, -1.8], 0.62], [[-8, -6.9, -2.3], [-14.4, -6.2, -2], 0.65], [[2.9, -7.0, -1.6], [2.5, -8.8, -1.9], 0.62], [[1.6, -9.7, -2.4], [5, -9.8, -2], 0.6], [[1.6, -9.7, -2.4], [-2.4, -9.7, -2.2], 0.6]];
function hollow(x: number, y: number, z: number): number {
  let d = 9; for (const q of CELLS) { if (Math.abs(x - q.x) > q.a + 1.6 || Math.abs(y - q.y - q.h / 2) > q.h / 2 + 1.6) continue; let k = q.round ? Math.max(Math.hypot(x - q.x, z - q.z) - q.a + (y > q.y + 2.6 ? 0.35 : 0), Math.abs(y - q.y - q.h / 2) - q.h / 2) : box(x - q.x, y - q.y - q.h / 2, z - q.z, q.a, q.h / 2, q.c, 0.45); k = Math.max(k, q.y - y);
    // Posts and lintels along the back walls of the finest rooms.
    if (q.a > 1.9 && y < q.y + 2.1) for (let i = -2; i <= 2; i++) { const u = x - q.x - i * q.a * 0.42, back = q.z - (q.round ? Math.sqrt(Math.max(0, q.a ** 2 - (x - q.x) ** 2)) : q.c); if (Math.abs(u) > 0.7) continue; k = Math.max(k, -box(Math.abs(u) - 0.34, y - q.y - 0.7, z - back, 0.1, 0.7, 0.16), -box(u, y - q.y - 1.45, z - back, 0.52, 0.1, 0.2)); k = Math.min(k, box(u, y - q.y - 0.68, z - back + 0.2, 0.24, 0.62, 0.5, 0.05)); }
    d = blend(d, k, 0.12); }
  for (const [a, b, r] of links) d = blend(d, rod([x, y, z], a, b, r), 0.2);
  // The way in: a trench open to the sky, with a trilithon at its head.
  return Math.min(d, Math.max(box(x + 9.9, y + 1.3, z + 1.9, 1.9, 1.75, 1.7, 0.1)), ball(x + 9.9, y + 2.4, z + 3.6, 0.8, 0.8, 0.9));
}
export interface Whole { group: THREE.Group; /** How many of the dead are in, 0 to 7000. */ show: (n: number) => void; uT: { value: number } }
export function whole(r: Rng, low: boolean): Whole {
  const group = new THREE.Group(), uT = { value: 0 }, step = low ? 0.17 : 0.115, W = CUT.half, lamps = CELLS.filter((q) => q.lamp).map((q) => ({ at: [q.x + (r() - 0.5) * q.a * 0.8, q.y + 0.55, q.z - q.c * 0.25] as P3, power: q.lamp! }));
  const wobble = (x: number, y: number) => 0.05 * Math.sin(x * 1.3 + y * 2) + 0.03 * Math.sin(x * 4.1 - y * 3), air = (x: number, y: number, z: number) => Math.min(-z + wobble(x, y), hollow(x, y, z), y + 0.02);
  const net = surfaceNet(air, [-W - 0.4, CUT.deep - 0.4, -6.6], [W + 0.4, 0.4, 0.6], step), n = net.pos.length / 3, nor = new Float32Array(n * 3), lit = new Float32Array(n), e = step * 0.6;
  for (let i = 0; i < n; i++) { const x = net.pos[i * 3]!, y = net.pos[i * 3 + 1]!, z = net.pos[i * 3 + 2]!; let u = air(x - e, y, z) - air(x + e, y, z), v = air(x, y - e, z) - air(x, y + e, z), w = air(x, y, z - e) - air(x, y, z + e); const l = Math.hypot(u, v, w) || 1; u /= l; v /= l; w /= l; nor.set([u, v, w], i * 3); let s = 0;
    for (const q of lamps) { const dx = q.at[0] - x, dy = q.at[1] - y, dz = q.at[2] - z, f = Math.hypot(dx, dy, dz); if (f > 7) continue; let see = 1; for (let t = 0.25; t < f - 0.2; t += 0.22) if (hollow(x + u * 0.15 + (dx * t) / f, y + v * 0.15 + (dy * t) / f, z + w * 0.15 + (dz * t) / f) > 0) { see = 0; break; } s += (q.power * (Math.max(0.12, (u * dx + v * dy + w * dz) / f) * see * 1.5 + 0.05)) / (0.5 + f * f * 0.8); } lit[i] = s; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(net.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('aLit', new THREE.BufferAttribute(lit, 1)); g.setIndex(new THREE.BufferAttribute(net.index, 1));
  const skin = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uNoise: { value: noise() }, uT }, vertexShader: 'attribute float aLit; varying float vL; varying vec3 vP, vN; void main(){ vP = position; vN = normal; vL = aLit; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: /* glsl */ `varying float vL; varying vec3 vP, vN; uniform sampler2D uNoise; uniform float uT; void main(){ vec3 n = normalize(vN), w = pow(abs(n), vec3(4.)) + 1e-5; w /= w.x + w.y + w.z; vec3 a = texture2D(uNoise, vP.zy * .12).rgb * w.x + texture2D(uNoise, vP.xz * .12).rgb * w.y + texture2D(uNoise, vP.xy * .12).rgb * w.z, b = texture2D(uNoise, vP.zy * .7).rgb * w.x + texture2D(uNoise, vP.xz * .7).rgb * w.y + texture2D(uNoise, vP.xy * .7).rgb * w.z;
  float face = smoothstep(-.16, -.02, vP.z); vec3 c = vec3(.80, .64, .42) * (.55 + .5 * a.r) * (.7 + .5 * b.g); c *= 1. - .22 * smoothstep(.42, .62, texture2D(uNoise, vec2(vP.x * .012, vP.y * .23)).r) * face; c = mix(c, vec3(.35, .14, .07) * (.6 + .7 * b.r), smoothstep(-.75, -.25, vP.y + (a.g - .5) * .9) * face); c = mix(c, vec3(.5, .15, .07) * (.6 + b.g), (1. - face) * smoothstep(.5, .75, a.b + .1) * .55);
  vec3 s = c * (vec3(.115, .13, .18) * (.45 + .55 * face) * (.75 + .25 * n.y) + vec3(1., .57, .27) * vL * 1.9 * (1. + .03 * sin(uT * 7. + vP.x))); gl_FragColor = vec4(s, 1.);\n${TAIL}` });
  group.add(new THREE.Mesh(g, skin));
  // The sides and floor of the pit the visitor looks from.
  const wall = stone({ colour: '#a98d62', contrast: 0.4, size: 3, bump: 0.05, beds: 0.5 }), side = (w: number, h: number) => new THREE.PlaneGeometry(w, h, 8, 4), H = -CUT.deep; const out = [side(CUT.out, H).rotateY(Math.PI / 2).translate(-W, -H / 2, CUT.out / 2), side(CUT.out, H).rotateY(-Math.PI / 2).translate(W, -H / 2, CUT.out / 2), side(W * 2, H).rotateY(Math.PI).translate(0, -H / 2, CUT.out), side(W * 2, CUT.out).rotateX(-Math.PI / 2).translate(0, -H, CUT.out / 2)];
  for (const o of out) { const c = new Float32Array(o.getAttribute('position').count * 3).fill(1); o.setAttribute('color', new THREE.BufferAttribute(c, 3)); group.add(new THREE.Mesh(o, wall)); }
  const lid = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, 5.3, 4, 1).rotateX(-Math.PI / 2).translate(0, 0.0, -5.7), stone({ colour: '#7d7048', contrast: 0.5, size: 2 })); lid.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(lid.geometry.getAttribute('position').count * 3).fill(1), 3)); group.add(lid);
  // A guess at the shrine over the way in.
  const shrine = stone({ colour: '#c4ab80', contrast: 0.45, size: 1.4, bump: 0.05 }), up = [[-12.1, -3.9, 1.0, 2.4], [-7.7, -3.9, 1.0, 2.3], [-10.9, -4.2, 0.7, 2.2], [-8.9, -4.2, 0.7, 2.2], [-13.2, -4.4, 0.9, 1.7], [-6.6, -4.4, 0.9, 1.6]].map(([x, z, w, h]) => put(block(w!, h!, 0.6, r, { round: 0.2, rough: 0.04 }), x!, -0.05, z!)); group.add(solid(merge([...up, put(block(3.0, 0.55, 0.7, r, { round: 0.2, rough: 0.04 }), -9.9, 2.1, -4.2)]), shrine));
  const walkers = people([{ x: -8.6, y: 0, z: -3.2, turn: 200 }, { x: -11.2, y: 0, z: -3.2, turn: 160 }, { x: 5, y: 0, z: -3.5, turn: 90 }], '#7a4a35'), within = people([{ x: 1.5, y: -7.4, z: -2.2, turn: 200 }, { x: -0.6, y: -7.4, z: -3.2, turn: 160 }, { x: 5.6, y: -7.2, z: -1.6, turn: 80 }, { x: -5.2, y: -7.9, z: -2.4, turn: 190 }, { x: 1.2, y: -10.6, z: -1.8, turn: 30 }, { x: -9.9, y: -3.05, z: -1.7, turn: 180 }], '#7a4a35'); within.material = new THREE.MeshBasicMaterial({ color: '#5e3a22' }); group.add(walkers, within, flames(lamps.map((l) => l.at), { uT }, 2.1));
  // One spark for each of the dead.
  const total = DEAD.all, p = new Float32Array(total * 3), k = new Float32Array(total), homes = CELLS.filter((q) => q.dead), sum = homes.reduce((s, q) => s + q.dead!, 0);
  for (let i = 0; i < total; i++) { let t = r() * sum, q = homes[0]!; for (const o of homes) { t -= o.dead!; if (t <= 0) { q = o; break; } } const x = between(r, -0.88, 0.88), z = between(r, -0.85, 0.9), fill = i / total; p.set([q.x + x * q.a, q.y + 0.05 + (0.1 + fill * q.h * 0.42 * (1 - x * x * 0.5)) * (0.55 + 0.45 * r()), Math.min(-0.03, q.z + z * q.c)], i * 3); k[i] = i; }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(p, 3)); dg.setAttribute('aN', new THREE.BufferAttribute(k, 1)); const uShown: { value: number } = { value: total };
  const dead = new THREE.Points(dg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uShown, uT }, vertexShader: 'attribute float aN; uniform float uShown, uT; varying float vA; void main(){ float on = step(aN, uShown - .5), young = exp(-(uShown - aN) / 60.); vA = on * (.32 + .12 * sin(uT * .9 + aN) + young * 1.3); vec4 v = modelViewMatrix * vec4(position, 1.); gl_Position = on > .5 ? projectionMatrix * v : vec4(2., 2., 2., 1.); gl_PointSize = clamp((52. + 80. * young) / -v.z, 1.4, 8.); }', fragmentShader: 'varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(1., .74, .42) * vA * (1. - d * 1.8), 1.);\n#include <colorspace_fragment>\n}' })); dead.frustumCulled = false; dead.renderOrder = 6; group.add(dead);
  return { group, uT, show: (m) => { uShown.value = m; } };
}
