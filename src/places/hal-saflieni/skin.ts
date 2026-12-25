/** Carved limestone under lamplight: tool marks, red ochre, a painted ceiling, a shaft of day, and a standing sound made visible. */
import * as THREE from 'three';
import { ORACLE } from '../../core/hypogeum';
import { HEAD, type Lights } from '../derinkuyu/cave';

export const TAIL = '#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
export const PARTS = 6;
export interface Wave { /** Half-waves across, up, along, for each part. */ uN: { value: THREE.Vector3[] }; /** Its strength, in step and a quarter-turn behind. */ uA: { value: THREE.Vector2[] }; uPhase: { value: number }; uShow: { value: number } }
export const wave = (): Wave => ({ uN: { value: Array.from({ length: PARTS }, () => new THREE.Vector3()) }, uA: { value: Array.from({ length: PARTS }, () => new THREE.Vector2()) }, uPhase: { value: 0 }, uShow: { value: 0 } });
/** `air(p)`: colour of the sound at a spot. Gold where the air is squeezed, blue where it is stretched, dark where it stands still. */
export const FIELD = /* glsl */ `uniform vec3 uN[${PARTS}]; uniform vec2 uA[${PARTS}]; uniform float uPhase, uShow;
vec3 air(vec3 p) { vec3 q = 3.14159265 * vec3(p.x / ${ORACLE.across.toFixed(3)} + .5, p.y / ${ORACLE.up.toFixed(3)}, .5 - p.z / ${ORACLE.along.toFixed(3)}); vec2 s = vec2(0.);
  for (int i = 0; i < ${PARTS}; i++) s += uA[i] * cos(uN[i].x * q.x) * cos(uN[i].y * q.y) * cos(uN[i].z * q.z);
  float now = s.x * cos(uPhase) + s.y * sin(uPhase), big = dot(s, s); float a = uShow * (.25 * big + 1.2 * now * now); return mix(vec3(.1, .42, 1.), vec3(1., .56, .13), smoothstep(-.35, .35, now)) * a / (1. + a * .9); }`;

export interface Limestone { colour?: string; /** Red wash, 0 none to 1 solid. */ red?: number; /** Height where the wash begins. */ from?: number; paint?: THREE.Texture; /** The painted patch of ceiling: x and z, low then high. */ patch?: [number, number, number, number]; wave?: Wave; /** Roof can be cut away above this. */ clip?: { value: number }; /** Red earth on the floor. */ earth?: number; /** Darkens towards the bottom of a pit this deep. */ pit?: number; day?: { value: THREE.Vector4 } }
/** Lamp slot 7 is kept for daylight: its reach is worked out, but its light is cold. */
export function limestone(l: Lights, { colour = '#c29a62', red = 0, from = 0.15, paint, patch = [0, 0, 1, 1], wave: w, clip, earth = 0, pit, day }: Limestone = {}): THREE.ShaderMaterial {
  const f = (n: number) => n.toFixed(4);
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { ...l, uCold: { value: new THREE.Vector4() }, uCol: { value: new THREE.Color(colour) }, ...(paint ? { uPaint: { value: paint } } : {}), ...(w ?? {}), ...(clip ? { uClip: clip } : {}), ...(day ? { uDay: day } : {}) },
    vertexShader: /* glsl */ `varying vec3 vP, vN, vC, vE; varying vec4 vA, vB; varying float vO; attribute vec4 aSeeA, aSeeB; attribute float aOpen; void main(){ vP = position; vN = normal; vC = vec3(1.); vE = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vA = aSeeA; vB = aSeeB; vO = aOpen; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform vec3 uCol; ${paint ? 'uniform sampler2D uPaint;' : ''} ${clip ? 'uniform float uClip;' : ''} ${day ? 'uniform vec4 uDay;' : ''} ${HEAD} ${w ? FIELD : ''}
void main(){ ${clip ? 'if (vP.y > uClip) discard; bool cut = uClip < 5.; if (cut && !gl_FrontFacing && dot(normalize(vN), normalize(vE - vP)) < 0.) { gl_FragColor = vec4(uCol * .035, 1.);\n#include <colorspace_fragment>\nreturn; }' : ''}
  vec3 n = normalize(vN); float far = 1. / (1. + 55. * length(fwidth(vP))); vec3 g = grain(vP * .31, n), k = grain(vP * 1.55 + .3, n), q = grain(vP * 4.7 + .6, n); float floor_ = smoothstep(.75, .95, n.y), roof = smoothstep(.3, .8, -n.y);
  vec3 b = normalize(n + picks(vP * 1.25, n, far * .55 * (1. - floor_)) + (k.rgr - .5) * .34 + (q.rgr - .5) * .3 * far);
  // Globigerina limestone: warm, soft, faintly bedded, darker where hands and damp have been.
  vec3 c = uCol * (.6 + .62 * g.r) * (.74 + .42 * k.g) * (.86 + .28 * q.r); c *= 1. - .16 * smoothstep(.45, .7, texture2D(uNoise, vec2(vP.x * .02 + vP.z * .017, vP.y * .55)).g); c = mix(c, c * vec3(.78, .74, .72), floor_);
  ${red > 0 ? `{ float a = smoothstep(${f(0.66 - red * 0.75)}, ${f(1.0 - red * 0.42)}, g.g * .6 + k.r * .3 + q.g * .12) * (1. - floor_) * smoothstep(${f(from)}, ${f(from + 0.5)}, vP.y + (g.r - .5)); c = mix(c, vec3(.40, .078, .038) * (.55 + .75 * k.r), a * .84); }` : ''}
  ${earth > 0 ? `c = mix(c, vec3(.30, .105, .05) * (.5 + .8 * k.g), floor_ * smoothstep(.2, .55, g.g + ${f(earth - 0.5)}));` : ''}
  ${paint ? `{ vec2 uv = (vP.xz - vec2(${f(patch[0])}, ${f(patch[1])})) / vec2(${f(patch[2] - patch[0])}, ${f(patch[3] - patch[1])}); float a = texture2D(uPaint, vec2(uv.x, 1. - uv.y)).r * smoothstep(1.55, 1.8, vP.y) * smoothstep(-.02, -.3, n.y) * smoothstep(.12, .42, k.g * .6 + q.b * .5); c = mix(c, vec3(.52, .055, .022) * (.7 + .5 * q.g), a * .93); }` : ''}
  { vec3 h = grain(vP * 19., n); float close = smoothstep(1.6, .3, length(vE - vP)); c *= 1. + close * (h.r - .5) * .9; b = normalize(b + close * (h.rgr - .5) * .7); }
  vec3 s = lit(vP, b, c, .06);
  // Away from the flames the dark is real.
  { vec3 e = s / max(c, vec3(.004)); float a = max(e.r, e.g); s *= mix(.22, 1.05, smoothstep(.0, .62, a)); }
  ${pit ? `s *= mix(.015, 1., smoothstep(${f(-pit)}, .15, vP.y));` : ''}
  ${day ? `{ vec3 d = uDay.xyz - vP; float d2 = dot(d, d); s += c * vec3(.86, .94, 1.) * uDay.w * (max(dot(b, d) / sqrt(d2), 0.) * vB.w * 1.0 + vO * .03) / (1. + d2 * .06); }` : ''}
  ${w ? 's += (c * 3.4 + .05) * air(vP) * (.35 + .65 * vO);' : ''}
  gl_FragColor = vec4(s, 1.);\n${TAIL}`,
  });
}
/** Glow in the dusty air of the room, marched through. */
export function soundAir(w: Wave, noise: { value: THREE.Texture }, clip: { value: number }, steps: number): THREE.Mesh {
  const a = ORACLE.across / 2, b = ORACLE.up, c = ORACLE.along / 2, m = new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { ...w, uNoise: noise, uClip: clip },
    vertexShader: 'varying vec3 vP, vE; void main(){ vP = position; vE = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: /* glsl */ `varying vec3 vP, vE; uniform sampler2D uNoise; uniform float uClip; ${FIELD}
void main(){ if (uShow < .002) discard; vec3 d = vP - vE; float far = length(d); d /= far; vec3 lo = vec3(${(-a).toFixed(3)}, 0., ${(-c).toFixed(3)}), hi = vec3(${a.toFixed(3)}, ${b.toFixed(3)}, ${c.toFixed(3)}); vec3 t0 = (lo - vE) / d, t1 = (hi - vE) / d, m = min(t0, t1); float near = max(max(m.x, m.y), max(m.z, 0.)), st = (far - near) / ${steps.toFixed(1)}; if (st <= 0.) discard;
  float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); vec3 sum = vec3(0.);
  for (int i = 0; i < ${steps}; i++) { vec3 p = vE + d * (near + (float(i) + j) * st); float n = texture2D(uNoise, p.zy * .55 + uPhase * .004).r * texture2D(uNoise, p.xz * .8 - uPhase * .003).g; sum += air(p) * (.25 + 2.2 * n) * st; }
  gl_FragColor = vec4(sum * (uClip < 5. ? .30 : .085), 1.);\n${TAIL}`,
  });
  const o = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b, c * 2).translate(0, b / 2, 0), m); o.renderOrder = 6; o.frustumCulled = false; return o;
}
/** Motes that shake where the sound is strong. */
export function motes(w: Wave, clip: { value: number }, n: number, r: () => number): THREE.Points {
  const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([(r() - 0.5) * ORACLE.across * 0.96, 0.05 + r() * (ORACLE.up - 0.1), (r() - 0.5) * ORACLE.along * 0.98], i * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...w, uClip: clip },
    vertexShader: `${FIELD} uniform float uClip; varying vec3 vL; void main(){ vec3 p = position; float a = p.x * 41. + p.z * 17.; vec3 l = air(p); float k = l.r + l.b; p += k * .035 * vec3(sin(uPhase * 1.7 + a), cos(uPhase * 1.3 + a * 1.3), sin(uPhase * 1.1 + a * .7)); vL = l * (.4 + .9 * fract(a * 3.7)); vec4 v = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = p.y > uClip ? 0. : clamp((3. + 9. * min(k, 1.2)) / -v.z, 1., 9.); }`,
    fragmentShader: 'varying vec3 vL; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vL * (1. - d * 2.) * 1.1, 1.);\n#include <colorspace_fragment>\n}' });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 7; return o;
}
/**
 * The ceiling, drawn afresh after descriptions: discs and spirals in red ochre, 25 to 41 cm across, small by the door and larger towards the niche,
 * two rows down the left, and a band of them from wall to wall 2.37 m in. The exact design is ours.
 */
export function ceiling(r: () => number): THREE.CanvasTexture {
  const K = 200, W = ORACLE.across + 0.6, L = ORACLE.along + 0.6, cv = document.createElement('canvas'); cv.width = Math.round(W * K); cv.height = Math.round(L * K); const c = cv.getContext('2d')!; c.fillStyle = '#000'; c.fillRect(0, 0, cv.width, cv.height); c.strokeStyle = c.fillStyle = '#fff'; c.lineCap = 'round'; c.lineJoin = 'round';
  // x from the left wall as you go in, d from the door, metres.
  const P = (x: number, d: number): [number, number] => [(x + 0.3) * K, cv.height - (d + 0.3) * K];
  const spiral = (x: number, d: number, size: number, turn: number, way: number) => { const [px, py] = P(x, d), R = (size / 2) * K, turns = 2.5; c.lineWidth = size * K * 0.085; c.beginPath(); for (let i = 0; i <= 90; i++) { const t = i / 90, a = turn + way * t * turns * 6.283, q = R * (0.06 + 0.94 * t) * (1 + 0.03 * Math.sin(a * 2 + x * 9)); c.lineTo(px + Math.cos(a) * q, py + Math.sin(a) * q); } c.stroke(); };
  const disc = (x: number, d: number, size: number) => { const [px, py] = P(x, d); c.beginPath(); for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283, q = (size / 2) * K * (0.93 + 0.1 * r()); c.lineTo(px + Math.cos(a) * q, py + Math.sin(a) * q); } c.fill(); };
  const stem = (pts: [number, number][], w = 0.028) => { c.lineWidth = w * K; c.beginPath(); const q = pts.map(([x, d]) => P(x, d)); c.moveTo(...q[0]!); for (let i = 1; i < q.length - 1; i++) { const a = q[i]!, b = q[i + 1]!; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } c.lineTo(...q[q.length - 1]!); c.stroke(); };
  const size = (d: number) => 0.25 + 0.16 * Math.min(1, Math.max(0, d / 3.6));
  for (let i = 0; i < 9; i++) { const d = 0.45 + i * 0.49, s = size(d); if (Math.abs(d - 2.37) < 0.2) continue; spiral(0.3 + 0.05 * Math.sin(i * 2), d, s, i * 1.9, i % 2 ? 1 : -1); if (i % 3 === 1) disc(0.78, d + 0.16, s * 0.72); else spiral(0.78 + 0.05 * Math.cos(i), d + 0.2, s * 0.94, i * 2.3 + 1, i % 2 ? -1 : 1); }
  for (let i = 0; i < 5; i++) { const s = 0.36; spiral(0.28 + i * 0.46, 2.37 + 0.06 * Math.sin(i * 2.1), s, i * 1.4, i % 2 ? 1 : -1); }
  stem([[0.54, 0.2], [0.6, 0.8], [0.5, 1.3], [0.58, 1.8], [0.52, 2.15]]); stem([[0.56, 2.6], [0.5, 3.1], [0.6, 3.7], [0.5, 4.3], [0.56, 4.8]]);
  // Branches run out to the right, with a disc or a curl at the end of each.
  for (const [d, x, up] of [[0.7, 1.45, 0.3], [1.35, 1.8, 0.35], [3.0, 1.75, 0.4], [3.75, 1.5, 0.35], [4.35, 1.9, 0.2]] as const) { stem([[0.6, d], [1.0, d + up * 0.2], [x - 0.15, d + up * 0.4], [x, d + up]]); spiral(x + 0.1, d + up + 0.08, size(d) * 0.86, d * 5, d > 2 ? 1 : -1); disc(x + 0.42, d + up * 0.2, size(d) * 0.55); }
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
