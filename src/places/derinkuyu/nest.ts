/** The city cut open: a face of rock full of small lit rooms. Its own metres: x along the face, y up, z out of the rock. The plan of the rooms is ours. */
import * as THREE from 'three';
import { CITY, foul } from '../../core/derinkuyu';
import { between, rng, type Rng } from '../../core/rng';
import { AIR, dress, noise, stone } from '../../engine/dress';
import { extend } from './cave';
import { tint } from '../../engine/stones';
import { ox } from './rooms';

/** We look this way at the face, to where the midwinter Sun goes down, and to Mount Hasan. */
export const FACING = 241.5;
const N = CITY.levels;
export const floorOf = (i: number): number => -5 - (i * (CITY.deep - 5)) / (N - 1);
export const PIT = { half: 170, out: 230, deep: -118 };
const MASK = { w: 112, h: 92 };
export const NEST = { uCut: { value: 0 }, uTurn: { value: new THREE.Vector2(Math.sin((FACING * Math.PI) / 180), -Math.cos((FACING * Math.PI) / 180)) }, uFoul: { value: new Float32Array(N) }, uLive: { value: 1 } };
/** Opens the ground in front of the face. Call after the land is built. */
export function openGround(ground: THREE.Object3D): void {
  const seen = new Set<THREE.Material>(); ground.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (!m || seen.has(m)) return; seen.add(m); extend(m, 'pit', { uCut: NEST.uCut, uTurn: NEST.uTurn }, (s) => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCut; uniform vec2 uTurn;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n{ float in_ = dot(vWorld.xz, uTurn), al = dot(vWorld.xz, vec2(-uTurn.y, uTurn.x)); if (uCut > .5 && in_ < .05 && in_ > -${PIT.out.toFixed(1)} && abs(al) < ${PIT.half.toFixed(1)}) discard; }`); }); });
}
interface Cell { x: number; w: number; h: number; y: number; d: number; level: number; stable: boolean }
interface Way { a: [number, number]; b: [number, number]; r: number; level: number }
function plan(r: Rng): { cells: Cell[]; ways: Way[]; doors: { x: number; y: number; s: number; level: number }[] } {
  const cells: Cell[] = [], ways: Way[] = [], doors: { x: number; y: number; s: number; level: number }[] = [];
  for (let i = 0; i < N; i++) {
    const y = floorOf(i), wide = 47 - 24 * (i / (N - 1)) ** 1.35 + between(r, -3, 3);
    for (const s of [-1, 1]) {
      const end = wide * between(r, 0.82, 1.08); let u = 8.2 + r() * 1.5, last = -1, first = true, old = 0;
      while (u < end) { const w = i < 2 ? between(r, 7, 12) : between(r, 3.4, 8), h = i === 7 && s < 0 && first ? 3.9 : between(r, 2.35, 3.5); if (u + w > end + 3) break; const lift = between(r, -0.55, 0.55), c: Cell = { x: s * (u + w / 2), w, h, y: y + lift, d: between(r, 3.5, 7), level: i, stable: i < 2 }; cells.push(c); if (last > 0) ways.push({ a: [s * (last - 0.5), y + 0.85 + old], b: [s * (u + 0.5), y + 0.85 + lift], r: 0.82, level: i }); old = lift; last = u + w; first = false; u += w + between(r, 1.1, 2.6); }
      // Only one side of each level opens on the great shaft.
      if ((i % 2 ? 1 : -1) === s && y > -CITY.well - 1) ways.push({ a: [0, y + 0.85], b: [s * 9.2, y + 0.85], r: 0.75, level: i }); else if (y < -CITY.well - 1 && s > 0) for (let q = 0; q < 4; q++) ways.push({ a: [-9.2 + q * 4.6 - 0.1, y + 0.85], b: [-4.6 + q * 4.6 + 0.1, y + 0.85], r: 0.75, level: i });
    }
    if (i) for (const s of i % 3 ? [i % 2 ? 1 : -1] : [-1, 1]) { const at = between(r, 11, Math.max(13, wide - 14)), t = r() < 0.5 ? 1 : -1, from = s * at, to = from + t * 5.4; ways.push({ a: [from, floorOf(i - 1) + 0.75], b: [to, y + 0.75], r: 0.72, level: i }); doors.push({ x: from + t * 1.7, y: floorOf(i - 1) - 1.5 + 0.75, s: t, level: i }); }
  }
  for (const [x, s] of [[-24, 1], [19, -1]] as const) ways.push({ a: [x, 0.2], b: [x + s * 6, floorOf(0) + 0.8], r: 0.8, level: 0 });
  return { cells, ways, doors };
}
export interface Nest { group: THREE.Group; people: (share: number) => void; oxen: (n: number) => void; doors: (open: boolean) => void; shafts: (open: boolean) => void; air: (c: readonly number[]) => void; board: (on: boolean) => void; tick: (t: number) => void }
const HEAD = /* glsl */ `uniform float uFoul[${N}]; uniform float uTime; uniform sampler2D uNoise; varying vec3 vP, vN, vC; varying vec4 vL; varying float vLevel;
float foulAt() { return uFoul[int(vLevel + .5)]; }
vec3 lampLight(vec3 p, vec3 n) { float bad = foulAt(); vec3 l = vL.xyz - p; float d2 = dot(l, l), k = max(dot(n, l) / sqrt(d2 + 1e-3), 0.) * .7 + .3; float fl = 1. + .08 * sin(uTime * 7. + vL.x * 9.); float live = vL.w * (1. - .8 * smoothstep(.55, 1., bad));
  vec3 warm = mix(vec3(1., .56, .22), vec3(1., .3, .1), bad); return warm * live * fl * k * 5.2 / (1. + d2 * .34) + vec3(.02, .018, .022); }
vec3 murk(vec3 c) { float bad = foulAt(); return mix(c, c * vec3(.8, .5, 1.) * .6 + vec3(.030, .011, .062) * (.35 + 1.1 * texture2D(uNoise, vP.xy * .07 + uTime * .006).r), smoothstep(.02, 1., bad) * .9); }`;
const TAIL = '#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
export function nest(low: boolean, height: (x: number) => number): Nest {
  const r = rng('ant nest'), { cells, ways, doors } = plan(r), group = new THREE.Group(), px = low ? 1024 : 2048, k = px / MASK.w;
  // ---- the outline of every room and passage, as a picture ----
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(MASK.h * k); const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = g.strokeStyle = '#000'; const X = (x: number) => (x + MASK.w / 2) * k, Y = (y: number) => (2 - y) * k;
  const cut = (q: CanvasRenderingContext2D) => {
    for (const a of cells) { q.beginPath(); const x0 = X(a.x - a.w / 2), x1 = X(a.x + a.w / 2), y0 = Y(a.y), h = a.h * k, m = Math.min(a.w * 0.5, a.h * 0.62) * k; q.moveTo(x0, y0); q.lineTo(x0, y0 - h + m); q.quadraticCurveTo(x0, y0 - h, x0 + m, y0 - h); q.lineTo(x1 - m, y0 - h); q.quadraticCurveTo(x1, y0 - h, x1, y0 - h + m); q.lineTo(x1, y0); q.fill(); }
    q.lineCap = 'butt'; for (const w of ways) { q.lineWidth = w.r * 2 * k; q.beginPath(); q.moveTo(X(w.a[0]), Y(w.a[1])); q.lineTo(X(w.b[0]), Y(w.b[1])); q.stroke(); }
    q.fillRect(X(-0.85), Y(2), 1.7 * k, (CITY.well + 4) * k); for (const [x, i] of DUCTS) q.fillRect(X(x - 0.2), Y(2), 0.4 * k, (2 - floorOf(i) - 1.5) * k);
  };
  cut(g); const soft = document.createElement('canvas'); soft.width = 512; soft.height = Math.round((512 * MASK.h) / MASK.w); const sg = soft.getContext('2d')!; sg.filter = 'blur(5px)'; sg.drawImage(c, 0, 0, soft.width, soft.height);
  const tex = (q: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(q); t.anisotropy = 4; return t; }, mask = tex(c), near = tex(soft);
  // ---- the face ----
  const face = dress(stone({ colour: '#cfae86', contrast: 0.45, size: 2.6, bump: 0.05, beds: 0.15 })), P = PIT, top = Array.from({ length: 121 }, (_, i) => -P.half + (i / 120) * P.half * 2);
  extend(face, 'face', { uMask: { value: mask }, uNear: { value: near }, uTurn: NEST.uTurn, uFoul: NEST.uFoul }, (s) => { s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2D uMask, uNear; uniform vec2 uTurn; uniform float uFoul[${N}];`)
    .replace('#include <clipping_planes_fragment>', /* glsl */ `#include <clipping_planes_fragment>
vec2 fq = vec2(dot(vWorld.xz, vec2(-uTurn.y, uTurn.x)) / ${MASK.w.toFixed(1)} + .5, 1. - (2. - vWorld.y) / ${MASK.h.toFixed(1)}); bool fin = fq.x > 0. && fq.x < 1. && fq.y > 0. && fq.y < 1. && abs(dot(vWorld.xz, uTurn)) < .5; float hole = fin ? texture2D(uNear, fq).r : 1.; if (fin && texture2D(uMask, fq).r < .5) discard;`)
    .replace('#include <opaque_fragment>', /* glsl */ `{ float al = dot(vWorld.xz, vec2(-uTurn.y, uTurn.x)), wob = texture2D(uNoise, vec2(al * .004, .3)).r * 9. + texture2D(uNoise, vec2(al * .03, .7)).r * 1.5, y = vWorld.y + wob; float band = texture2D(uNoise, vec2(.13, y * .013)).r, b2 = texture2D(uNoise, vec2(.61, y * .11)).g, b3 = texture2D(uNoise, vec2(.27, y * .031)).r; vec3 t = mix(vec3(1.3, 1.12, .95), vec3(1.0, .80, .74), smoothstep(.42, .58, band)); t *= .55 + .9 * b2; t = mix(t, vec3(1.5, 1.38, 1.2), smoothstep(.68, .74, b3) * .7); t = mix(t, vec3(.52, .42, .33), smoothstep(-3.6, -1.2, vWorld.y + texture2D(uNoise, vec2(al * .05, .1)).r * 2.)); outgoingLight *= t;
  // Lamplight spills on to the lip of each room.
  int lv = int(clamp(floor((-vWorld.y - 5. + 3.6) / ${((CITY.deep - 5) / (N - 1)).toFixed(3)}), 0., ${N - 1}.)); outgoingLight += vec3(1., .5, .2) * (1. - hole) * .10 * (1. - uFoul[lv]); }\n#include <opaque_fragment>`); });
  { const pos: number[] = [], idx: number[] = [], rows = 14; for (let j = 0; j <= rows; j++) for (const x of top) pos.push(x, height(x) + (P.deep - height(x)) * (j / rows), 0); const n = top.length; for (let j = 0; j < rows; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); f.setIndex(idx); f.computeVertexNormals(); const m = new THREE.Mesh(tint(f), face); m.receiveShadow = true; group.add(m);
    for (const s of [-1, 1]) { const w = new THREE.Mesh(tint(new THREE.PlaneGeometry(P.out, -P.deep + 1.5, 20, 8).rotateY(-s * Math.PI / 2).translate(s * P.half, (P.deep + 1.5) / 2, P.out / 2)), face); w.receiveShadow = true; group.add(w); }
    const fl = new THREE.Mesh(tint(new THREE.PlaneGeometry(P.half * 2, P.out).rotateX(-Math.PI / 2).translate(0, P.deep, P.out / 2)), stone({ colour: '#94805f', contrast: 0.6, size: 6, bump: 0.05 })); fl.receiveShadow = true; group.add(fl); }
  // ---- the rooms behind it ----
  const pos: number[] = [], nor: number[] = [], lamp: number[] = [], lev: number[] = [], glow: number[] = [], glev: number[] = [], spots: { x: number; y: number; z: number; l: [number, number, number, number]; level: number; stable: boolean }[] = [];
  const quad = (a: number[], b: number[], q: number[], d: number[], n: number[], l: number[], i: number) => { for (const v of [a, b, q, a, q, d]) { pos.push(...v); nor.push(...n); lamp.push(...l); lev.push(i); } };
  for (const a of cells) {
    const x0 = a.x - a.w / 2 - 0.15, x1 = a.x + a.w / 2 + 0.15, y0 = a.y - 0.02, y1 = a.y + a.h + 0.15, z = -a.d, dim = a.level < 8 ? 1 : 0.72, l: [number, number, number, number] = [a.x + between(r, -0.3, 0.3) * a.w, a.y + 1.35, between(r, 0.25, 0.7) * z, dim * between(r, 0.8, 1.25)];
    quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, 1], l, a.level); quad([x0, y0, 0], [x1, y0, 0], [x1, y0, z], [x0, y0, z], [0, 1, 0], l, a.level); quad([x0, y1, z], [x1, y1, z], [x1, y1, 0], [x0, y1, 0], [0, -1, 0], l, a.level); quad([x0, y0, 0], [x0, y0, z], [x0, y1, z], [x0, y1, 0], [1, 0, 0], l, a.level); quad([x1, y0, z], [x1, y0, 0], [x1, y1, 0], [x1, y1, z], [-1, 0, 0], l, a.level);
    glow.push(l[0], l[1], l[2], l[3]); glev.push(a.level); const n = Math.round(a.w * a.d * 0.55); for (let i = 0; i < n; i++) spots.push({ x: between(r, x0 + 0.5, x1 - 0.5), y: a.y, z: -0.5 - r() ** 1.3 * (a.d - 1), l, level: a.level, stable: a.stable });
  }
  for (const w of ways) { const [ax, ay] = w.a, [bx, by] = w.b, L = Math.hypot(bx - ax, by - ay), nx = (-(by - ay) / L) * (w.r + 0.1), ny = ((bx - ax) / L) * (w.r + 0.1), z = -1.5, l = [(ax + bx) / 2, (ay + by) / 2 + 0.3, -0.7, 0.7]; const s = ny > 0 ? 1 : -1, p = (e: [number, number], t: number, q: number) => [e[0] + nx * s * t, e[1] + ny * s * t, q];
    quad(p(w.a, -1, z), p(w.b, -1, z), p(w.b, 1, z), p(w.a, 1, z), [0, 0, 1], l, w.level); quad(p(w.a, -1, 0), p(w.b, -1, 0), p(w.b, -1, z), p(w.a, -1, z), [0, 1, 0], l, w.level); quad(p(w.a, 1, z), p(w.b, 1, z), p(w.b, 1, 0), p(w.a, 1, 0), [0, -1, 0], l, w.level); if (L > 5 && r() < 0.6) { glow.push(l[0]!, l[1]!, l[2]!, 0.4); glev.push(w.level); } }
  // The great shaft and the narrow ones: daylight at the top, water at the foot.
  const tube = (x: number, w: number, y1: number) => { for (let y = 1; y > y1; y -= 4) { const i = Math.max(0, Math.min(N - 1, Math.round((-y - 5) / 4.7))), b = Math.max(y1, y - 4), l = [x, y - 2, -0.6, 0.16]; quad([x - w, b, -1.6], [x + w, b, -1.6], [x + w, y, -1.6], [x - w, y, -1.6], [0, 0, 1], l, i); quad([x - w, b, 0], [x - w, b, -1.6], [x - w, y, -1.6], [x - w, y, 0], [1, 0, 0], l, i); quad([x + w, b, -1.6], [x + w, b, 0], [x + w, y, 0], [x + w, y, -1.6], [-1, 0, 0], l, i); } }; tube(0, 0.95, -CITY.well - 2); for (const [x, i] of DUCTS) tube(x, 0.3, floorOf(i) + 1);
  const own = { uFoul: NEST.uFoul, uTime: AIR.uTime, uNoise: { value: noise() } }, geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('aLamp', new THREE.Float32BufferAttribute(lamp, 4)); geo.setAttribute('aLevel', new THREE.Float32BufferAttribute(lev, 1));
  group.add(new THREE.Mesh(geo, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: own, vertexShader: 'attribute vec4 aLamp; attribute float aLevel; varying vec3 vP, vN, vC; varying vec4 vL; varying float vLevel; void main(){ vP = position; vN = normal; vC = vec3(1.); vL = aLamp; vLevel = aLevel; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `${HEAD} void main(){ vec2 q = abs(vN.y) > .5 ? vP.xz : abs(vN.x) > .5 ? vP.zy : vP.xy; float a = texture2D(uNoise, q * .09).r, b = texture2D(uNoise, q * .5).g; vec3 c = vec3(.40, .31, .22) * (.55 + .6 * a) * (.65 + .6 * b); gl_FragColor = vec4(murk(c * lampLight(vP, vN)), 1.);\n${TAIL}` })));
  const water = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.6).rotateX(-Math.PI / 2).translate(0, -CITY.well - 1, -0.8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.12, 0.35, 0.5) })); water.material.userData.plain = true; group.add(water); const pool = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1).translate(0, -CITY.well - 1.5, -0.02), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.03, 0.13, 0.2) })); pool.material.userData.plain = true; group.add(pool);
  // ---- lamps ----
  { const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(glow.flatMap((_, i) => (i % 4 === 3 ? [] : [glow[i]!])), 3)); f.setAttribute('aPower', new THREE.Float32BufferAttribute(glow.filter((_, i) => i % 4 === 3), 1)); f.setAttribute('aLevel', new THREE.Float32BufferAttribute(glev, 1));
    const p = new THREE.Points(f, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: own, vertexShader: `attribute float aPower, aLevel; uniform float uFoul[${N}]; uniform float uTime; varying float vA, vBad; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); vBad = uFoul[int(aLevel + .5)]; vA = aPower * (1. - .97 * smoothstep(.5, 1., vBad)) * (1. + .1 * sin(uTime * 8. + position.x * 7.)); gl_Position = projectionMatrix * v; gl_PointSize = clamp(${low ? '1500.' : '2300.'} / -v.z, 3., 90.); }`, fragmentShader: `varying float vA, vBad; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float d = dot(q, q); if (d > 1.) discard; float a = (exp(-d * 34.) * 5. + exp(-d * 5.) * .5 * (1. - d)) * vA; gl_FragColor = vec4(mix(vec3(1., .6, .26), vec3(.9, .24, .1), vBad) * a, 1.);\n${TAIL}` })); p.frustumCulled = false; group.add(p); }
  // ---- everyone who lives here ----
  const shuffled = spots.filter((s) => !s.stable).map((s) => [r(), s] as const).sort((a, b) => a[0] - b[0]).map((q) => q[1]).slice(0, low ? 1500 : 2600), beasts = spots.filter((s) => s.stable && s.z < -1.2).map((s) => [r(), s] as const).sort((a, b) => a[0] - b[0]).map((q) => q[1]).slice(0, 60);
  const folk = (shape: THREE.BufferGeometry, at: typeof spots, paints: string[], turn: boolean) => { const q = new THREE.InstancedBufferGeometry(); q.setAttribute('position', shape.getAttribute('position')); q.setAttribute('normal', shape.getAttribute('normal')); q.setAttribute('color', shape.getAttribute('color')); if (shape.index) q.setIndex(shape.index); const o = new Float32Array(at.length * 4), l = new Float32Array(at.length * 4), t = new Float32Array(at.length * 4), co = new THREE.Color(); at.forEach((s, i) => { o.set([s.x, s.y, s.z, turn ? (r() < 0.5 ? 1.57 : -1.57) + between(r, -0.3, 0.3) : r() * 6.28], i * 4); l.set(s.l, i * 4); co.set(paints[Math.floor(r() * paints.length)]!); t.set([co.r, co.g, co.b, s.level], i * 4); });
    q.setAttribute('aAt', new THREE.InstancedBufferAttribute(o, 4)); q.setAttribute('aLamp', new THREE.InstancedBufferAttribute(l, 4)); q.setAttribute('aPaint', new THREE.InstancedBufferAttribute(t, 4)); q.instanceCount = at.length;
    const m = new THREE.Mesh(q, new THREE.ShaderMaterial({ uniforms: own, vertexShader: 'attribute vec3 color; attribute vec4 aAt, aLamp, aPaint; varying vec3 vP, vN, vC; varying vec4 vL; varying float vLevel; void main(){ float c = cos(aAt.w), s = sin(aAt.w); mat3 R = mat3(c, 0., -s, 0., 1., 0., s, 0., c); vP = R * position + aAt.xyz; vN = R * normal; vC = color * aPaint.rgb; vL = aLamp; vLevel = aPaint.w; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.); }', fragmentShader: `${HEAD} void main(){ gl_FragColor = vec4(murk(vC * (lampLight(vP, normalize(vN)) * 1.5 + .012)), 1.);\n${TAIL}` })); m.frustumCulled = false; group.add(m); return q; };
  const man = new THREE.LatheGeometry([[0, 0], [0.25, 0], [0.2, 0.8], [0.24, 1.2], [0.1, 1.4], [0.13, 1.52], [0.1, 1.66], [0, 1.7]].map(([a, b]) => new THREE.Vector2(a, b)), 6); tint(man); const crowd = folk(man, shuffled, ['#8d5a3a', '#5b6a78', '#a08a66', '#7a3428', '#4d5b45', '#b7a27e', '#6a4a62'], false), herd = folk(ox(0.13), beasts, ['#ffffff', '#c9a98a', '#8f6a55'], true);
  // ---- stone doors at the head of each stair ----
  const disc = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.0, 1.0, 0.45, 20).rotateX(Math.PI / 2), stone({ colour: '#6f6b66', contrast: 0.3, size: 0.8, bump: 0.02 }), doors.length), om = new THREE.Matrix4(); tint(disc.geometry); disc.frustumCulled = false; const doorAt = (open: boolean) => { doors.forEach((d, i) => disc.setMatrixAt(i, om.makeTranslation(d.x, d.y, open ? -40 : 0.12))); disc.instanceMatrix.needsUpdate = true; }; group.add(disc);
  // Lids on the shafts.
  const lids = new THREE.InstancedMesh(tint(new THREE.CylinderGeometry(1, 1.1, 0.7, 14)), stone({ colour: '#5d5650', contrast: 0.3, size: 1, bump: 0.03 }), DUCTS.length + 1); [[0, 1.5] as const, ...DUCTS.map(([x]) => [x, 0.75] as const)].forEach(([x, s], i) => lids.setMatrixAt(i, om.makeScale(s, 1, s).setPosition(x, 0.4, -0.7))); lids.frustumCulled = false; lids.visible = false; group.add(lids);
  // ---- a scale beside the shaft: what the air holds on each level ----
  const slate = document.createElement('canvas'); slate.width = 256; slate.height = 18 * 72; const sc = slate.getContext('2d')!, st = new THREE.CanvasTexture(slate); st.colorSpace = THREE.SRGBColorSpace; st.anisotropy = 4; const gap = floorOf(0) - floorOf(1), sheet = new THREE.Mesh(new THREE.PlaneGeometry(9.4, gap * N).translate(5.6, (floorOf(0) + floorOf(N - 1)) / 2 + 1.1, 0.12), new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false, toneMapped: false })); sheet.material.userData.plain = true; sheet.renderOrder = 5; sheet.visible = false; group.add(sheet);
  let told = '';
  const air = (a: readonly number[]) => { a.forEach((v, i) => { NEST.uFoul.value[i] = foul(v); }); const say = a.map((v) => (v * 100).toFixed(1)).join(); if (say === told) return; told = say; sc.clearRect(0, 0, 256, slate.height); sc.textBaseline = 'middle'; a.forEach((v, i) => { const y = i * 72 + 36, f = foul(v); sc.fillStyle = f > 0.98 ? '#d9a2ff' : f > 0.3 ? '#f0b3dc' : '#ffe2b0'; sc.font = '700 68px "Alegreya Sans", sans-serif'; sc.textAlign = 'center'; sc.strokeStyle = 'rgba(14,9,10,.9)'; sc.lineWidth = 12; sc.lineJoin = 'round'; const w = v > 0.1 ? 'over 10%' : `${(v * 100).toFixed(1)}%`; if (v > 0.1) sc.font = '700 50px "Alegreya Sans", sans-serif'; sc.strokeText(w, 128, y + 2); sc.fillText(w, 128, y + 2); }); st.needsUpdate = true; };
  doorAt(true);
  return { group, people: (s) => { crowd.instanceCount = Math.round(shuffled.length * s); }, oxen: (n) => { herd.instanceCount = Math.min(beasts.length, Math.ceil(n / 33)); }, doors: doorAt, shafts: (open) => { lids.visible = !open; }, air, board: (on) => { sheet.visible = on; }, tick: () => {} };
}
/** Narrow air shafts: place along the face, and the level they reach. */
export const DUCTS: readonly (readonly [number, number])[] = [[-38, 3], [-31, 6], [-17.5, 9], [-11.6, 14], [12.4, 12], [17, 5], [27, 8], [35, 4], [41, 2]];
