/** Gavrinis: a mound of dry stone, and in it a passage where the slabs are carved like fingerprints. Tomb axes: x right, y up, z = -(metres in). */
import * as THREE from 'three';
import { GAVRINIS, TOMB, ceilAt } from '../../core/carnac';
import { between, rng, type Rng } from '../../core/rng';
import { DEG, smooth } from '../../core/vec';
import { noise, stone } from '../../engine/dress';
import type { Quality } from '../../engine/quality';
import { block, merge, put, solid, tint } from '../../engine/stones';
import { granite } from './stones';

/** Light inside: three small lamps (place and strength), one in the visitor's hand, daylight at the door. */
export const GLIM = { uInv: { value: new THREE.Matrix4() }, uLamps: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] }, uHand: { value: new THREE.Vector4() }, uAmb: { value: 0.05 }, uDay: { value: 1 } };
const LIGHT = /* glsl */ `uniform mat4 uInv; uniform vec4 uLamps[3], uHand; uniform float uAmb, uDay;
vec3 glim(vec3 p, vec3 n) { vec3 l = vec3(uAmb) * vec3(.95, .85, .75) * (.6 + .4 * n.y);
  for (int i = 0; i < 4; i++) { vec4 a = i < 3 ? uLamps[i] : uHand; vec3 d = a.xyz - p; float r2 = dot(d, d) + 1e-4; l += vec3(1., .63, .33) * a.w * max(dot(n, d) / sqrt(r2) * .94 + .06, 0.) / (.12 + r2); }
  vec3 d = vec3(0., 1., 1.) - p; float r = length(d); l += vec3(.62, .74, .9) * uDay * 2.4 * max(dot(n, d / r) * .7 + .3, 0.) / (1. + r * r * .4); return l; }`;
/** Lights a dressed material by the lamps instead of the Sun. */
export function within<M extends THREE.MeshStandardMaterial>(m: M): M {
  const before = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); Object.assign(s.uniforms, GLIM); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${LIGHT}`).replace('#include <opaque_fragment>', `outgoingLight = diffuseColor.rgb * glim((uInv * vec4(vWorld, 1.)).xyz, normalize(mat3(uInv) * inverseTransformDirection(normal, viewMatrix)));\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => `${key}in`; return m;
}

// ---- the carving ----
export type Kind = 'arches' | 'axes' | 'snakes' | 'plain';
interface Nest { x: number; y: number; r: number; k: number }
/** Heights 0..1 of a carved slab, and when each line was cut, 0..1. Rows from the foot up. */
export function fingerprint(seed: string, kind: Kind, wide: number, high: number, px: number): { w: number; h: number; data: Uint8Array } {
  const r = rng(seed), w = Math.round(wide * px), h = Math.round(high * px), data = new Uint8Array(w * h * 4), nests: Nest[] = [], gap = between(r, 0.034, 0.041);
  // Nests of arches, the lowest in front, each climbing over the shoulders of the last.
  const floors = kind === 'axes' ? 3 : 4 + Math.floor(r() * 2); for (let f = 0; f < floors; f++) { const two = r() < 0.45, y = 0.1 + (f / floors) * high * 0.92; for (let i = 0; i < (two ? 2 : 1); i++) nests.push({ x: wide * (two ? 0.27 + 0.47 * i : 0.5) + between(r, -0.06, 0.06), y: y + between(r, -0.04, 0.06), r: (two ? 0.25 : 0.46) * wide * between(r, 0.85, 1.12), k: between(r, 0.85, 1.2) }); }
  const axes: { x: number; y: number; w: number; h: number }[] = []; if (kind === 'axes') for (let i = 0, y = high * 0.3; i < 3; i++, y += high * 0.2) for (let j = 0; j < 2 + (i % 2); j++) axes.push({ x: wide * (0.24 + (j * 0.52) / (1 + (i % 2))), y: y + between(r, -0.02, 0.02), w: 0.085 * between(r, 0.85, 1.15), h: 0.27 * between(r, 0.85, 1.1) });
  const a = [r() * 9, r() * 9, r() * 9, r() * 9] as const;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x0 = i / px, y0 = j / px, x = x0 + 0.014 * Math.sin(y0 * 9 + a[0]) + 0.006 * Math.sin(y0 * 27 + x0 * 11 + a[1]), y = y0 + 0.014 * Math.sin(x0 * 8 + a[2]) + 0.006 * Math.sin(x0 * 23 + a[3]); let v = 0.8, order = 1;
    if (kind !== 'plain') {
      let out = 9, who = -1, in_ = 0; for (let n = 0; n < nests.length; n++) { const c = nests[n]!, dx = x - c.x, dy = y - c.y, d = (dy > 0 ? Math.hypot(dx, dy * c.k) : Math.abs(dx) - dy * 0.12) - c.r; if (d < 0) { who = n; in_ = d + c.r; break; } if (d < out) { out = d; in_ = d + c.r; } }
      if (kind === 'snakes' && y0 < high * 0.24) { in_ = y0 + 0.03 * Math.sin(x0 * 21 + a[1]); who = 0; }
      const p = in_ / gap; v = 0.5 + 0.5 * Math.cos(p * 6.28318); v = v * v * (3 - 2 * v); order = who >= 0 ? (who + 0.92 * Math.min(1, in_ / nests[who]!.r)) / (nests.length + 1) : (nests.length + Math.min(0.98, out * 3)) / (nests.length + 1);
      for (const [n, c] of axes.entries()) { const u = (y0 - c.y) / c.h, half = c.w * (1 - Math.max(0, u)) ** 0.75; if (u > -0.12 && u < 1) { const low = -0.12 * (1 - ((x0 - c.x) / c.w) ** 2), e = Math.min(half - Math.abs(x0 - c.x), (u - low) * c.h); if (e > -0.022) { v = e > 0 ? 1 : 0.05; order = ((n + 0.5) / axes.length) * 0.5; } } }
      if (kind === 'axes' && !axes.some((c) => Math.abs(x0 - c.x) < c.w + 0.03 && y0 > c.y - 0.08 && y0 < c.y + c.h + 0.02) && y0 > high * 0.26 && y0 < high * 0.93) v = 0.35 + 0.65 * v;
    }
    const edge = Math.min(x0, wide - x0, y0, high - y0), fade = smooth(0.01, 0.06, edge); v = 0.8 + (v - 0.8) * fade; const q = (j * w + i) * 4; data[q] = v * 255; data[q + 1] = order * 255; data[q + 3] = 255;
  }
  return { w, h, data };
}
const CUT = 0.011;
export interface Slab { mesh: THREE.Mesh; /** Share of the lines that have been cut. */ shown: { value: number } }
export function slab(seed: string, kind: Kind, wide: number, high: number, px: number, fine: boolean): Slab {
  const art = fingerprint(seed, kind, wide, high, px), t = new THREE.DataTexture(art.data as Uint8Array<ArrayBuffer>, art.w, art.h); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 8; t.needsUpdate = true;
  const r = rng(`${seed} shape`), shown = { value: 1 }, warm = r(), m = stone({ colour: new THREE.Color('#a08d74').lerp(new THREE.Color('#9b8f82'), warm), contrast: 0.55, size: 0.5, bump: 0.0025, growth: '#7d5a3a', grown: 0.12 }), before = m.onBeforeCompile;
  m.onBeforeCompile = (s, q) => {
    before.call(m, s, q); s.uniforms.uArt = { value: t }; s.uniforms.uShown = shown; s.uniforms.uSize = { value: new THREE.Vector2(wide, high) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vArt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvArt = uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vArt; uniform sampler2D uArt; uniform vec2 uSize; uniform float uShown; uniform mat3 normalMatrix;
float cutAt(vec2 u) { vec2 a = texture2D(uArt, u).rg; return mix(.86, a.r, 1.0 - smoothstep(uShown - .012, uShown + .004, a.g * .98)); }`)
      .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
{ float e = .0035, h0 = cutAt(vArt); vec2 g = vec2(cutAt(vArt + vec2(e / uSize.x, 0.)) - cutAt(vArt - vec2(e / uSize.x, 0.)), cutAt(vArt + vec2(0., e / uSize.y)) - cutAt(vArt - vec2(0., e / uSize.y))) * ${CUT.toFixed(4)} / (2. * e);
  normal = normalize(normal - normalMatrix * vec3(g, 0.0)); diffuseColor.rgb *= mix(.42, 1.12, smoothstep(.0, .75, h0));
  float now = 1.0 - smoothstep(.0, .02, abs(texture2D(uArt, vArt).g * .98 - uShown)); if (uShown < .985) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, .82, .55), now * .7); }`);
  };
  m.customProgramCacheKey = () => 'fingerprint'; within(m);
  const nx = fine ? 34 : 12, ny = fine ? 60 : 24, pos: number[] = [], uv: number[] = [], idx: number[] = [], f = [r() * 9, r() * 9, r() * 9], side = (v: number, k: number) => 0.025 * Math.sin(v * 5 + f[k]!) + 0.018 * Math.sin(v * 11 + f[2]!);
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny, l = side(v * high, 0), g = wide - Math.abs(side(v * high, 1)) - Math.max(0, l), x = Math.max(0, l) + g * u, y = v * high, rim = Math.min(i, nx - i) === 0 ? -0.09 : Math.min(i, nx - i) === 1 ? -0.012 : 0; pos.push(x - wide / 2, y, rim + 0.016 * Math.sin(x * 4 + f[1]!) * Math.sin(y * 3 + f[0]!) + 0.006 * Math.sin(x * 13 + y * 9)); uv.push(x / wide, v); if (i < nx && j < ny) { const p = j * (nx + 1) + i, n = p + nx + 1; idx.push(p, p + 1, n, p + 1, n + 1, n); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(pos.length).fill(1), 3)); g.setIndex(idx); g.computeVertexNormals(); return { mesh: new THREE.Mesh(g, m), shown };
}
export interface Tomb { inside: THREE.Group; outside: THREE.Group; hero: { value: number }; flames: THREE.Object3D[] }
/** Metres in from the door to the middle of the slab that carves itself: on the left of the chamber. */
export const HERO = TOMB.long + 0.1 + TOMB.room / 2;
export function tomb(q: Quality): Tomb {
  const low = q.tier === 'low', inside = new THREE.Group(), r = rng('gavrinis'), dark = within(stone({ colour: '#8f8069', contrast: 0.6, size: 0.6, bump: 0.008 })), px = low ? 150 : 230, T = TOMB;
  // Twenty-nine uprights: twelve on the left of the passage, eleven on the right, six round the chamber. Six are left plain.
  const kinds: Kind[] = ['plain', 'arches', 'arches', 'snakes', 'arches', 'plain', 'arches', 'arches', 'arches', 'arches', 'snakes', 'arches', 'plain', 'arches', 'arches', 'arches', 'plain', 'axes', 'arches', 'arches', 'snakes', 'axes', 'plain', 'arches', 'arches', 'arches', 'axes', 'arches', 'plain']; let n = 0;
  const place = (wide: number, high: number, x: number, s: number, face: number, p = px, fine = !low, kind: Kind = kinds[n]!) => { const o = slab(`gavrinis ${n}`, kind, wide, high, p, fine); n++; o.mesh.position.set(x, -0.02, -s); o.mesh.rotation.y = face * DEG; inside.add(o.mesh); return o; };
  for (const [e, count] of [[-1, 12], [1, 11]] as const) { let s = 0.15; const step = (T.long + 0.1 - s) / count; for (let i = 0; i < count; i++) { place(step * between(r, 1.0, 1.05), ceilAt(s) + 0.1, e * (T.wide / 2 + between(r, -0.012, 0.02)), s + step / 2, -e * 90 + between(r, -2.2, 2.2)); s += step; } }
  const mid = T.long + 0.06 + T.room / 2, half = T.room / 2, hero = place(1.32, T.roomHigh + 0.05, -half, mid + 0.04, 90, low ? 300 : 420, true, 'arches'); place(1.24, T.roomHigh + 0.05, -half + 0.62, mid + half, 0, low ? 210 : 300, true, 'axes'); place(1.26, T.roomHigh + 0.05, half - 0.62, mid + half, 0, low ? 210 : 300, true, 'arches'); place(1.3, T.roomHigh + 0.05, half, mid - 0.58, -90, px, true); place(1.24, T.roomHigh + 0.05, half, mid + 0.66, -90, px, true); place(0.95, T.roomHigh + 0.05, half - 0.42, T.long + 0.05, 180);
  // Dry stone fills what the slabs leave open.
  const fill: THREE.BufferGeometry[] = [], rub = rng('fill'), wall = (x: number, s: number, wide: number, high: number, face: number, y = 0) => { for (let v = y; v < high; v += 0.115) for (let u = 0; u < wide; ) { const l = between(rub, 0.18, 0.4), g = block(l, 0.112, 0.26, rub, { round: 0.4, rough: 0.012, parts: 2, shade: between(rub, 0.42, 0.75) }), a = face * DEG, c = u + l / 2 - wide / 2; fill.push(put(g, x + Math.cos(a) * c, v, -s - Math.sin(a) * c, -face)); u += l; } };
  wall(-half - 0.14, mid - 0.92, 0.72, 2.0, 90); wall(-half - 0.14, mid + 1.0, 0.7, 2.0, 90); wall(-half + 0.4, T.long - 0.06, 0.95, 2.0, 180); wall(half - 0.42, T.long - 0.12, 0.95, 2.0, 180);
  for (const e of [-1, 1]) { const g = block(0.34, 2, T.long, rub, { round: 0.05, rough: 0, parts: 1, shade: 0.5 }); fill.push(put(g, e * (T.wide / 2 + 0.3), -0.1, -T.long / 2)); } for (const g of [put(block(0.3, 2.2, 3.2, rub, { parts: 1, shade: 0.5 }), -half - 0.42, -0.1, -mid), put(block(0.3, 2.2, 3.2, rub, { parts: 1, shade: 0.5 }), half + 0.32, -0.1, -mid), put(block(3.2, 2.2, 0.3, rub, { parts: 1, shade: 0.5 }), 0, -0.1, -mid - half - 0.32)]) fill.push(g);
  // Roof slabs over the passage, the one great slab over the chamber, and a paved floor with sills across it.
  for (let s = 0.1; s < T.long + 0.1; ) { const d = between(rub, 0.9, 1.5); fill.push(put(block(1.7, 0.42, d, rub, { round: 0.3, rough: 0.03, parts: 6, shade: between(rub, 0.8, 1.1) }), 0, ceilAt(s + d / 2) + 0.02, -s - d / 2, between(rub, -3, 3))); s += d * 0.99; }
  fill.push(put(block(3.7, 0.8, 3.5, rub, { round: 0.2, rough: 0.035, parts: 12, shade: 1.05 }), 0, T.roomHigh + 0.02, -mid)); for (let s = 0; s < T.long + T.room; ) { const d = between(rub, 0.7, 1.3), sill = Math.abs(s - T.long) < 0.7 || Math.abs(s - 6) < 0.6; fill.push(put(block(s > T.long - 0.6 ? 2.9 : 1.1, 0.2, d, rub, { round: 0.25, rough: 0.012, parts: 5, shade: between(rub, 0.75, 1.05) }), 0, sill ? -0.17 : -0.2, -s - d / 2)); s += d * 0.985; }
  inside.add(new THREE.Mesh(merge(fill), dark));
  const fire = new THREE.MeshBasicMaterial({ color: '#ffd38a' }); fire.userData.plain = true; const flames = [0, 1, 2].map(() => { const g = new THREE.Group(), cup = new THREE.Mesh(tint(new THREE.CylinderGeometry(0.055, 0.035, 0.035, 12).toNonIndexed(), 0.9), dark), f = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8).scale(1, 2.2, 1).translate(0, 0.045, 0), fire); g.add(cup, f); inside.add(g); return g; });
  return { inside, outside: cairn(q, r), hero: hero.shown, flames };
}
/** The mound in its own axes: x right, z towards you, the door at the middle of the flat front. */
const FRONT = 17, STEPS: [inset: number, y: number][] = [[0, 0], [0.45, 2.75], [1.7, 2.95], [2.05, 4.1], [6, 4.9], [11, 5.8], [99, GAVRINIS.high]];
export const DOOR = FRONT;
const edgeAt = (a: number): number => { const c = Math.cos(a), flat = c > 0 ? FRONT / c : 99, R = GAVRINIS.r; return -Math.log(Math.exp(-flat * 1.2) + Math.exp(-R * 1.2)) / 1.2; };
function cairn(q: Quality, r: Rng): THREE.Group {
  const g = new THREE.Group(), low = q.tier === 'low', skin = granite({ colour: '#96897a', contrast: 0.9, size: 1.1, bump: 0.014, grown: 0.3, growth: '#6b7340' }), turns = 120, pos: number[] = [], idx: number[] = [];
  const at = (a: number, k: number): [number, number, number] => { const [inset, y] = STEPS[k]!, d = Math.max(0, edgeAt(a) - inset); return [Math.sin(a) * d, y, Math.cos(a) * d]; };
  for (let i = 0; i <= turns; i++) for (let k = 0; k < STEPS.length; k++) { const a = -Math.PI + (i / turns) * 6.28318, p = at(a, k); pos.push(p[0], p[1] - 0.1, p[2]); if (i < turns && k < STEPS.length - 1) { const u = i * STEPS.length + k, v = u + STEPS.length, mid = -Math.PI + ((i + 0.5) / turns) * 6.28318; if (k === 0 && Math.abs(Math.sin(mid) * edgeAt(mid)) < 0.75 && Math.cos(mid) > 0) continue; idx.push(u, v, u + 1, v, v + 1, u + 1); } }
  const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); b.setIndex(idx); const flat = b.toNonIndexed(); flat.computeVertexNormals(); const under = granite({ colour: '#4d463b', contrast: 0.9, size: 0.9, bump: 0.08, grown: 0.4 }); under.side = THREE.DoubleSide; g.add(solid(tint(flat, 1), under));
  // The stones themselves, in courses on the two walls, tumbled on the slopes.
  const near: THREE.Matrix4[] = [], far: THREE.Matrix4[] = [], o = new THREE.Object3D(); o.rotation.order = 'YXZ';
  const course = (k: number, reach: number) => { const [i0, y0] = STEPS[k]!, [i1, y1] = STEPS[k + 1]!; let row = 0; for (let y = y0; y < y1 - 0.04; row++) { const h = between(r, 0.09, 0.27), t = (y - y0) / (y1 - y0); for (let a = -reach + r() * 0.01; a < reach; ) { const d = edgeAt(a) - i0 - (i1 - i0) * t, l = between(r, 0.24, 0.66), nx = Math.sin(a + 0.01) * (edgeAt(a + 0.01) - i0 - (i1 - i0) * t) - Math.sin(a) * d, nz = Math.cos(a + 0.01) * (edgeAt(a + 0.01) - i0 - (i1 - i0) * t) - Math.cos(a) * d, step = l / Math.hypot(nx, nz) / 100, x = Math.sin(a + step / 2) * edgeAt(a + step / 2), m = a + step / 2; if (!(k === 0 && y < 2.12 && Math.abs(x) < 1.25)) { const dd = edgeAt(m) - i0 - (i1 - i0) * t; o.position.set(Math.sin(m) * dd, y + h / 2 - 0.08, Math.cos(m) * dd - 0.05); o.rotation.set(between(r, -0.07, 0.07), Math.atan2(-nz, nx) + between(r, -0.05, 0.05), between(r, -0.05, 0.05)); o.scale.set(l * 1.03, h * 1.12, between(r, 0.4, 0.56)); o.updateMatrix(); (Math.abs(x) < 7 && Math.cos(m) > 0 ? near : far).push(o.matrix.clone()); } a += step; } y += h; } };
  course(0, 1.75); course(2, 1.6);
  const slope = low ? 2600 : 6500; for (let i = 0; i < slope; i++) { const a = between(r, -2.4, 2.4), e = edgeAt(a), inset = r() < 0.28 ? between(r, 0.5, 1.7) : 2.1 + r() ** 1.2 * (e - 3), k = STEPS.findIndex(([v]) => v > inset), [p, y0] = STEPS[k - 1]!, [n, y1] = STEPS[k]!, y = y0 + ((y1 - y0) * (inset - p)) / (Math.min(n, e) - p), s = between(r, 0.25, 0.7); o.position.set(Math.sin(a) * (e - inset), y - 0.02, Math.cos(a) * (e - inset)); o.rotation.set(between(r, -0.2, 0.3), r() * 6.28, between(r, -0.2, 0.2)); o.scale.set(s, s * between(r, 0.3, 0.6), s * between(r, 0.6, 1)); o.updateMatrix(); far.push(o.matrix.clone()); }
  const lay = (list: THREE.Matrix4[], parts: number) => { for (let k = 0; k < 3; k++) { const mine = list.filter((_, i) => i % 3 === k), m = new THREE.InstancedMesh(block(1, 1, 1, r, { round: 0.2, rough: 0.09, parts }).translate(0, -0.5, 0), skin, mine.length), c = new THREE.Color(); mine.forEach((x, i) => { m.setMatrixAt(i, x); const t = between(r, 0.6, 1.3); m.setColorAt(i, c.setRGB(t, t * between(r, 0.93, 1), t * between(r, 0.82, 1))); }); m.castShadow = parts > 1; m.receiveShadow = true; m.computeBoundingSphere(); g.add(m); } }; lay(near, low ? 2 : 4); lay(far, low ? 1 : 2);
  // The door: two leaning uprights and a long lintel.
  const post = granite({ colour: '#b09a7c', size: 0.9, bump: 0.012 }); g.add(solid(merge([put(block(0.62, 1.95, 0.72, r, { round: 0.5, rough: 0.05, parts: 7, taper: 0.8 }), -0.8, -0.1, FRONT + 0.12, 8, 0, 3), put(block(0.7, 1.85, 0.66, r, { round: 0.5, rough: 0.06, parts: 7, taper: 0.72 }), 0.84, -0.1, FRONT + 0.16, -14, 0, -4), put(block(3, 0.5, 1.15, r, { round: 0.5, rough: 0.05, parts: 8 }), 0.05, 1.72, FRONT + 0.05, 1)]), post));
  noise(); return g;
}
