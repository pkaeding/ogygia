/** What is above ground: cones of tuff, a village on the plain, snow, breath from the shafts, and a volcano beyond the edge of our map. */
import * as THREE from 'three';
import { blend, box, surfaceNet } from '../../core/nets';
import { between, rng, type Rng } from '../../core/rng';
import { smooth } from '../../core/vec';
import { AIR, dress, noise, stone } from '../../engine/dress';
import { many, type Spot } from '../../engine/scatter';
import { block, merge, put, tint } from '../../engine/stones';
import { extend } from './cave';

export const SNOW = { uSnow: { value: 0 } };
/** Lets snow lie on whatever faces up. */
export const snowy = <M extends THREE.Material>(m: M): M => m.userData.snowy ? m : extend(Object.assign(m, { userData: { ...m.userData, snowy: true } }), 'snow', SNOW, (s) => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSnow;').replace('#include <roughnessmap_fragment>', `if (uSnow > 0.) { float sn = smoothstep(.35, .7, normalize(vWorldN).y + (texture2D(uNoise, vWorld.xz * .13).g - .5) * .5) * uSnow; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .84, .92) * (.86 + .2 * texture2D(uNoise, vWorld.xz * .012).r), sn * .94); }\n#include <roughnessmap_fragment>`); });
export function snowOn(o: THREE.Object3D): void { const seen = new Set<THREE.Material>(); o.traverse((c) => { const m = (c as THREE.Mesh).material as THREE.Material | undefined; if (m && !seen.has(m)) { seen.add(m); snowy(m); } }); }

/** Middle of the cones: high ground north-east of the city, looking over it to Hasan. The cones are borrowed. */
export const CONES = { x: 2600, z: -2600, look: 241.5 };
const a = (CONES.look * Math.PI) / 180, F = [Math.sin(a), -Math.cos(a)] as const;
/** Metres ahead and to the right of the visitor among the cones. */
export const ahead = (f: number, right: number): [number, number] => [CONES.x + F[0] * f - F[1] * right, CONES.z + F[1] * f + F[0] * right];
export interface ConeLook { h: number; r: number; cap: number; seed: number; doors?: [turn: number, y: number, w: number, h: number][] }
/** A cone of soft tuff under a hat of harder rock, with rooms cut in it. */
export function cone({ h, r: R, cap, seed, doors = [] }: ConeLook, step: number): THREE.BufferGeometry {
  const q = rng(`cone ${seed}`), f = Array.from({ length: 6 }, () => between(q, 0, 6.28)), lean = [between(q, -0.05, 0.05), between(q, -0.05, 0.05)] as const;
  const body = (x0: number, y: number, z0: number) => { const x = x0 - lean[0] * y, z = z0 - lean[1] * y, t = Math.atan2(z, x), d = Math.hypot(x, z), k = Math.max(0, 1 - y / h);
    const rr = R * (0.13 + 0.87 * k ** 1.15) * (1 + 0.1 * Math.sin(t * 3 + f[0]!) + 0.055 * Math.sin(t * 7 + f[1]! + y * 0.25) + 0.028 * Math.sin(t * 13 + f[2]!)) + 0.16 * Math.sin(y * 1.15 + f[3]! + Math.sin(t * 2) * 0.6) + 0.1 * Math.sin(y * 2.9 + f[4]!); let b = Math.max((d - rr) * 0.8, y - h, -y - 3);
    if (cap) { const c = Math.hypot(x / (cap * 1.1), (y - h - cap * 0.22) / (cap * 0.78), z / cap) - 1; b = blend(b, c * cap * 0.7 + 0.12 * Math.sin(t * 5 + f[5]!) + 0.08 * Math.sin(y * 5), 0.35); } return b; };
  const solid = (x: number, y: number, z: number) => { let b = body(x, y, z); for (const [turn, yy, w, hh] of doors) { const t = ((turn + 180) * Math.PI) / 180, px = x * Math.cos(t) - z * Math.sin(t), pz = x * Math.sin(t) + z * Math.cos(t), k = Math.max(0, 1 - yy / h), out = R * (0.13 + 0.87 * k ** 1.15); b = Math.max(b, -box(px, y - yy - hh / 2, pz - out, w / 2, hh / 2, 1.7, Math.min(w, hh) * 0.3)); } return b; };
  const top = h + cap * 1.1 + 0.5, w = R * 1.35, n = surfaceNet(solid, [-w, -2, -w], [w, top, w], step), g = new THREE.BufferGeometry(), nor = new Float32Array(n.pos.length), col = new Float32Array(n.pos.length), e = 0.12, c = new THREE.Color(), cream = new THREE.Color('#e9d8b6'), rose = new THREE.Color('#d9ac8c'), pale = new THREE.Color('#f1e6cf'), dark = new THREE.Color('#7e6a5b');
  for (let i = 0; i < n.pos.length; i += 3) { const [x, y, z] = [n.pos[i]!, n.pos[i + 1]!, n.pos[i + 2]!], v = new THREE.Vector3(solid(x + e, y, z) - solid(x - e, y, z), solid(x, y + e, z) - solid(x, y - e, z), solid(x, y, z + e) - solid(x, y, z - e)).normalize(); nor.set([v.x, v.y, v.z], i);
    const b = Math.sin(y * 0.55 + f[1]!) * 0.5 + Math.sin(y * 1.7 + f[2]!) * 0.3; c.copy(cream).lerp(b > 0 ? pale : rose, Math.min(1, Math.abs(b) * 0.95)); if (cap && y > h - cap * 0.45) c.lerp(dark, smooth(h - cap * 0.45, h - cap * 0.2, y)); const inside = -body(x, y, z); c.multiplyScalar(1 - 0.94 * smooth(0.12, 0.8, inside)); col.set([c.r, c.g, c.b], i); }
  g.setAttribute('position', new THREE.BufferAttribute(n.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(new THREE.BufferAttribute(n.index, 1)); return g;
}
/** A mountain from its measured heights, sunk by the curve of the Earth. */
export function mountain(heights: Uint16Array, east: number, north: number, base: number): THREE.Mesh {
  const n = 97, size = 34000, g = new THREE.PlaneGeometry(size, size, n - 1, n - 1).rotateX(-Math.PI / 2).translate(east, 0, -north), p = g.getAttribute('position'), c = new Float32Array(p.count * 3), k = new THREE.Color(), rockC = new THREE.Color('#8c7a66'), snow = new THREE.Color('#e8edf5'); let i = 0;
  for (; i < p.count; i++) { const h = heights[i]!, x = p.getX(i), z = p.getZ(i), d2 = x * x + z * z, ex = Math.max(Math.abs(x - east), Math.abs(z + north)) / (size / 2); p.setY(i, h - base - d2 * 6.8e-8 - 900 * smooth(0.8, 1, ex) - (Math.max(Math.abs(x), Math.abs(z)) < 24500 ? 700 : 0)); }
  g.computeVertexNormals(); const nn = g.getAttribute('normal'); for (i = 0; i < p.count; i++) { k.copy(rockC).lerp(snow, smooth(2350, 2900, heights[i]! + 500 * (nn.getY(i) - 0.85))); c.set([k.r, k.g, k.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const m = new THREE.Mesh(g, dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true }))); m.name = 'mountain'; return m;
}
/** Flat-roofed houses of cut tuff, three kinds. */
export function houses(at: Spot[], r: Rng): THREE.InstancedMesh[] {
  const m = snowy(stone({ colour: '#cdb592', contrast: 0.35, size: 1.4, bump: 0.02, streaks: 0.25 })), dark = new THREE.Color('#2a211a'), lit = new THREE.Color('#ffd9a0');
  const one = (w: number, d: number, h: number, wing: boolean) => { const b = (x: number, y: number, z: number, a_: number, h_: number, c: number, s: number | THREE.Color = 1) => tint(new THREE.BoxGeometry(a_, h_, c).translate(x, y + h_ / 2, z).toNonIndexed(), s), out = [b(0, -1, 0, w, h + 1, d), b(0, h, 0, w + 0.3, 0.22, d + 0.3, 0.86), b(0, h + 0.22, d / 2, w + 0.3, 0.35, 0.22), b(0, h + 0.22, -d / 2, w + 0.3, 0.35, 0.22), b(w / 2, h + 0.22, 0, 0.22, 0.35, d), b(-w / 2, h + 0.22, 0, 0.22, 0.35, d)]; for (const s of [1, -1]) { out.push(b(-w * 0.18, 0, (s * d) / 2, 1, 1.9, 0.14, dark), b(w * 0.22, 1, (s * d) / 2, 0.7, 0.8, 0.14, s > 0 ? dark : lit.clone().multiplyScalar(0.5))); } if (wing) out.push(b(w * 0.62, -1, 0.8, w * 0.5, h * 0.72 + 1, d * 0.7, 0.93), b(w * 0.62, h * 0.72, 0.8, w * 0.5 + 0.2, 0.25, d * 0.7 + 0.2, 0.8)); return merge(out); };
  const kinds = [one(8, 6.5, 3.1, true), one(6, 6, 2.9, false), one(7, 6.5, 5.4, true)]; return kinds.map((g, k) => many(g, m, at.filter((_, i) => i % 3 === k), { shade: 0.16, seed: 11 + k })); void r;
}
/** The mouth of an air shaft: a ring of rough stones. */
export const mouth = (r: Rng, wide: number): THREE.BufferGeometry => merge(Array.from({ length: 10 }, (_, i) => { const t = (i / 10) * 360, x = Math.sin((t * Math.PI) / 180) * wide, z = -Math.cos((t * Math.PI) / 180) * wide; return put(block(wide * 0.72, between(r, 0.55, 0.75), 0.4, r, { round: 0.4, rough: 0.03, parts: 3 }), x, -0.1, z, t); }));
export interface Breath extends THREE.InstancedMesh { strength: { value: number } }
/** Warm damp air coming up into the frost. */
export function breath(at: readonly { x: number; y: number; z: number; size: number }[]): Breath {
  const uK = { value: 1 }, m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...AIR, uK, uNoise: { value: noise() } }, vertexShader: /* glsl */ `varying vec2 v; varying float vS; uniform float uTime; void main(){ vec3 at = instanceMatrix[3].xyz; float s = instanceMatrix[0][0]; v = uv; vS = fract(sin(dot(at.xz, vec2(12.9, 78.2))) * 437.5); vec3 right = normalize(cross(vec3(0., 1., 0.), cameraPosition - at)); float y = uv.y; vec3 p = at + right * position.x * s * (.7 + 4.2 * y) + vec3(0., y * s * 9., 0.) + vec3(.8, 0., .1) * s * 6. * y * y; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: /* glsl */ `varying vec2 v; varying float vS; uniform float uTime, uK; uniform sampler2D uNoise; uniform vec3 uHorizon, uGlow; void main(){ float t = uTime * .06; float n = texture2D(uNoise, vec2(v.x * .3 + vS, v.y * .55 - t)).r * .65 + texture2D(uNoise, vec2(v.x * .9 + vS * 3., v.y * 1.3 - t * 1.7)).r * .35, e = smoothstep(0., .42, v.x) * smoothstep(1., .58, v.x); float a = e * smoothstep(.18, .75, n + .35 * (1. - v.y)) * (1. - v.y) * smoothstep(0., .05, v.y) * uK; vec3 warm = vec3(1., .55, .22) * exp(-v.y * 9.) * .5; gl_FragColor = vec4(vec3(.16, .2, .29) + uHorizon * .7 + warm, a * .85);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
  const q = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1, 1, 10).translate(0, 0.5, 0), m, at.length), o = new THREE.Matrix4(); at.forEach((p, i) => q.setMatrixAt(i, o.makeScale(p.size, p.size, p.size).setPosition(p.x, p.y, p.z))); q.frustumCulled = false; q.renderOrder = 3; return Object.assign(q, { strength: uK });
}
/** Fire from the sky, for those who think it fell: bright heads with long tails, all from one part of the sky. */
export function fireballs(r: Rng, n: number): { mesh: THREE.InstancedMesh; tick: (t: number, still: boolean) => void } {
  const uT = { value: 0 }, m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT }, vertexShader: /* glsl */ `attribute vec4 aWay; varying vec2 v; varying float vB; uniform float uT; void main(){ v = uv; float k = fract(uT * aWay.w + aWay.z); vB = smoothstep(0., .08, k) * smoothstep(1., .75, k); vec3 from = vec3(-9000. + aWay.x * 17000., 7200. + aWay.y * 1800., -15000. + aWay.y * 3500.), way = normalize(vec3(.62, -.5, .12)); vec3 head = from + way * k * 9500.; vec4 h = viewMatrix * vec4(head, 1.), t = viewMatrix * vec4(head - way * (1700. + 900. * aWay.y), 1.); vec2 d = normalize(h.xy / -h.z - t.xy / -t.z); vec4 p = mix(t, h, uv.y); p.xy += vec2(-d.y, d.x) * (uv.x - .5) * (90. + 130. * uv.y) * (.6 + aWay.y); gl_Position = projectionMatrix * p; }`, fragmentShader: /* glsl */ `varying vec2 v; varying float vB; void main(){ float x = abs(v.x - .5) * 2., a = pow(v.y, 2.6) * smoothstep(1., 0., x) * smoothstep(1., .985, v.y), core = pow(v.y, 14.) * smoothstep(.5, 0., x) * smoothstep(1., .985, v.y); gl_FragColor = vec4((vec3(1., .42, .12) * a * 1.3 + vec3(4., 3., 1.8) * core) * vB, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
  const g = new THREE.PlaneGeometry(1, 1); g.setAttribute('aWay', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n * 4 }, (_, i) => (i % 4 === 3 ? between(r, 0.03, 0.07) : r()))), 4)); const mesh = new THREE.InstancedMesh(g, m, n); mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 2;
  return { mesh, tick: (t, still) => { uT.value = still ? 7.3 : t; } };
}
