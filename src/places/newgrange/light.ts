/** Light inside the mound. No lamp of the engine reaches here: each point asks how much of the Sun it can see through the slit, as in src/core/newgrange.ts. */
import * as THREE from 'three';
import { HALF, HILL, TOMB } from '../../core/newgrange';
import { AIR } from '../../engine/dress';

const f = (n: number) => n.toFixed(5);
export const INNER = {
  /** World to tomb axes (x right, y up, -z inwards). */ uInv: { value: new THREE.Matrix4() },
  /** The Sun: degrees right of the tomb's line seen from inside looking out, height in degrees, strength. */ uRay: { value: new THREE.Vector3(0, -5, 1) },
  uPinch: { value: TOMB.pinch.now / 2 },
  uAmb: { value: new THREE.Color(0.02, 0.022, 0.028) },
  /** Light thrown up from the lit floor: place and strength. */ uGlowAt: { value: new THREE.Vector4(0, 0, -18, 0) },
  uLamp: { value: new THREE.Vector4(0, 0, -18, 0) },
  /** A standing sound: waves to the metre, strength. */ uWave: { value: new THREE.Vector2(0, 0) },
  /** 1 cuts away everything left of the passage. */ uCut: { value: 0 },
};
export const SEEN = /* glsl */ `
uniform vec3 uRay; uniform float uPinch;
float faceShare(float m, float lo, float hi) { return clamp((min(hi, m + ${f(HALF)}) - max(lo, m - ${f(HALF)})) / ${f(2 * HALF)}, 0., 1.); }
float sunSeen(vec3 p) {
  float s = -p.z; if (s < .05) return 0.;
  float lo = atan((p.x - ${f(TOMB.slit.wide / 2)}) / s), hi = atan((p.x + ${f(TOMB.slit.wide / 2)}) / s), d = s - ${f(TOMB.pinch.s)};
  if (d > .05) { lo = max(lo, atan((p.x - uPinch) / d)); hi = min(hi, atan((p.x + uPinch) / d)); }
  return faceShare(uRay.x, degrees(lo), degrees(hi)) * faceShare(uRay.y, max(${f(HILL)}, degrees(atan(-p.y / s))), degrees(atan((${f(TOMB.slit.high)} - p.y) / s)));
}`;
/** Adds to what a material does, keeping what it did before. */
export function extend<M extends THREE.Material>(m: M, key: string, own: Record<string, { value: unknown }>, change: (f: string) => string): M {
  const before = m.onBeforeCompile, k0 = m.customProgramCacheKey();
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); Object.assign(s.uniforms, own); s.fragmentShader = change(s.fragmentShader); };
  m.customProgramCacheKey = () => `${k0}|${key}`; return m;
}
/** Can be cut away to show the inside. The material must be dressed already. */
export const cuttable = <M extends THREE.Material>(m: M, notch = false): M => extend(m, `cut${notch ? 1 : 0}`, { uInv: INNER.uInv, uCut: INNER.uCut }, (s) => s
  .replace('#include <common>', '#include <common>\nuniform mat4 uInv; uniform float uCut;')
  .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n{ vec3 q = (uInv * vec4(vWorld, 1.)).xyz; if (uCut > .5 && q.x < -.06) discard; ${notch ? 'if (abs(q.x) < 1.62 && q.z > .95 && q.z < 9.) discard;' : ''} }`));
/** Lit only by what gets in. */
export const inside = <M extends THREE.Material>(m: M, keep = false): M => extend(m, `in${keep ? 1 : 0}`, INNER, (s) => s
  .replace('#include <common>', `#include <common>\nuniform mat4 uInv; uniform float uCut; uniform vec3 uAmb; uniform vec4 uGlowAt, uLamp; uniform vec2 uWave; ${SEEN}
vec3 fromSpot(vec4 at, vec3 p, vec3 n, float soft) { vec3 d = at.xyz - p; float r2 = dot(d, d); return vec3(at.w * max(dot(n, d / sqrt(r2 + 1e-4)) * (1. - soft) + soft, 0.) / (.25 + r2)); }`)
  .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${keep ? '' : 'if (uCut > .5 && (uInv * vec4(vWorld, 1.)).x < -.06) discard;'}`)
  .replace('#include <opaque_fragment>', /* glsl */ `{ vec3 p = (uInv * vec4(vWorld, 1.)).xyz, n = mat3(uInv) * inverseTransformDirection(normal, viewMatrix);
  vec3 sd = normalize(vec3(sin(radians(-uRay.x)), sin(radians(uRay.y)), cos(radians(uRay.x))));
  float grain = texture2D(uNoise, vWorld.xz * 1.9).g, face = .3 + .5 * grain + 1.3 * max(dot(n, sd), 0.);
  vec3 l = uAmb * (.55 + .45 * n.y) + vec3(1., .56, .25) * 5.2 * uRay.z * sunSeen(p) * face;
  l += vec3(1., .62, .34) * fromSpot(uGlowAt, p, n, .12) + vec3(1., .6, .3) * fromSpot(uLamp, p, n, .02);
  if (uWave.y > 0.) { float r = length(p.xz - vec2(0., -18.1)); l += vec3(.25, .6, 1.) * uWave.y * pow(abs(cos(r * uWave.x * 6.28318)), 6.) * .5; }
  outgoingLight = diffuseColor.rgb * l; }
#include <opaque_fragment>`));

const VERT = 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
/** The beam in the dusty air: marched through, asking each step how much Sun it sees. */
export function beam(steps: number): THREE.Mesh {
  const s0 = 0.06, s1 = TOMB.back - 0.02, lo = -2.4, hi = 0.24, w = 0.7, g = new THREE.BoxGeometry(w * 2, hi - lo, s1 - s0).translate(0, (hi + lo) / 2, -(s0 + s1) / 2);
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { ...INNER, uNoise: AIR.uNoise, uTime: AIR.uTime }, vertexShader: VERT,
    fragmentShader: /* glsl */ `varying vec3 vP; uniform mat4 uInv; uniform float uTime; uniform sampler2D uNoise; ${SEEN}
void main() {
  vec3 o = (uInv * vec4(cameraPosition, 1.)).xyz, d = vP - o; float far = length(d); d /= far;
  vec3 a = (vec3(${f(-w)}, ${f(lo)}, ${f(-s1)}) - o) / d, b = (vec3(${f(w)}, ${f(hi)}, ${f(-s0)}) - o) / d, m0 = min(a, b); float near = max(max(m0.x, m0.y), max(m0.z, 0.));
  float len = far - near; if (len <= 0.) discard;
  float sum = 0., j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453), st = len / ${steps.toFixed(1)};
  for (int i = 0; i < ${steps}; i++) { vec3 p = o + d * (near + (float(i) + j) * st); float s = -p.z, fl = s < ${f(TOMB.chamber)} ? -.52 - (${f(TOMB.chamber)} - s) * ${f(2 / 18.95)} : -.52 + (s - ${f(TOMB.chamber)}) * .075;
    if (p.y < fl) break; float k = sunSeen(p); if (k > 0.) { float n = texture2D(uNoise, p.zy * vec2(.35, 1.1) + vec2(uTime * .006, uTime * .004)).r * .7 + texture2D(uNoise, p.zx * 1.3 - uTime * .007).g * .5; sum += k * n * n * 1.6 * st; } }
  // Dust throws light forward, so the beam is brightest when you look up it.
  float g = d.z, ph = .95 + 1.2 * pow(max(g, 0.), 12.); gl_FragColor = vec4(vec3(1., .6, .28) * uRay.z * min(sum * .36 * ph, 1.6), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  });
  const o = new THREE.Mesh(g, m); o.renderOrder = 8; o.frustumCulled = false; return o;
}
/** Motes that shine only while they are in the beam. */
export function motes(n: number, r: () => number): THREE.Points {
  const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([(r() - 0.5) * 1, -0.62 + r() * 0.8, -(9 + r() * 12.5)], i * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const o = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...INNER, uTime: AIR.uTime },
    vertexShader: `${SEEN} uniform float uTime; varying float vA; void main(){ vec3 p = position; float a = position.x * 40. + position.z * 7.; p.x += .05 * sin(uTime * .13 + a); p.y += .04 * sin(uTime * .09 + a * 1.7); p.z += .07 * sin(uTime * .07 + a * .6); vA = sunSeen(p) * uRay.z * (.4 + .6 * fract(a * 3.7)); vec4 v = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = clamp(9. / -v.z, 1.5, 7.); }`,
    fragmentShader: 'varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (vA < .01 || d > .5) discard; gl_FragColor = vec4(vec3(1., .75, .45) * vA * (1. - d * 2.), 1.);\n#include <colorspace_fragment>\n}',
  })); o.frustumCulled = false; o.renderOrder = 9; return o;
}
/** The Sun itself in the slit, for an eye that stands in its light. */
export function glare(): THREE.Mesh {
  const m = new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { ...INNER },
    vertexShader: `${SEEN} uniform mat4 uInv; varying vec2 vQ; varying float vA; void main(){ vQ = position.xy; vec3 o = (uInv * vec4(cameraPosition, 1.)).xyz; vA = o.z < -.1 ? sunSeen(o) * uRay.z : 0.; vec4 v = modelViewMatrix * vec4(0., .11, 0., 1.); v.xy += position.xy * (.35 + .075 * max(-o.z, 0.)); gl_Position = projectionMatrix * v; }`,
    fragmentShader: 'varying vec2 vQ; varying float vA; void main(){ float d = length(vQ), a = atan(vQ.y, vQ.x), ray = .5 + .5 * pow(abs(sin(a * 7. + sin(a * 3.) * 2.)), 6.); float g = .006 / (d * d + .004) * smoothstep(1., .2, d) + .22 * ray * exp(-d * 5.) * smoothstep(1., .5, d); gl_FragColor = vec4(vec3(1., .72, .42) * g * vA, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
  });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); o.frustumCulled = false; o.renderOrder = 10; return o;
}
