/**
 * What every surface shares: distance haze coloured by the sky, drifting cloud shadows, and stone or earth
 * grain worked out in the shader, so nothing needs a big texture.
 */
import * as THREE from 'three';
import { rng } from '../core/rng';

/** Tileable noise. Red: broad clouds. Green: fine grain. Blue: cracks and cells. */
function noiseTexture(size = 256): THREE.DataTexture {
  const r = rng('grain'), data = new Uint8Array(size * size * 4);
  const layer = (cells: number) => { const g = Float32Array.from({ length: cells * cells }, () => r()); return (x: number, y: number) => {
    const u = (x / size) * cells, v = (y / size) * cells, i = Math.floor(u), j = Math.floor(v), s = (t: number) => t * t * (3 - 2 * t), a = s(u - i), b = s(v - j);
    const at = (p: number, q: number) => g[(q % cells) * cells + (p % cells)]!;
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
  }; };
  const broad = [4, 8, 16, 32, 64].map(layer), fine = [32, 64, 128].map(layer), n = 12, pts = Array.from({ length: n * n }, () => [r(), r()] as const);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const o = (y * size + x) * 4;
    let a = 0, w = 0.5; for (const f of broad) { a += f(x, y) * w; w /= 2; }
    let b = 0; w = 0.5; for (const f of fine) { b += f(x, y) * w; w *= 0.7; }
    const u = (x / size) * n, v = (y / size) * n, i = Math.floor(u), j = Math.floor(v); let d1 = 9, d2 = 9;
    for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const c = pts[((j + q + n) % n) * n + ((i + p + n) % n)]!, d = Math.hypot(i + p + c[0] - u, j + q + c[1] - v); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
    data[o] = Math.min(255, Math.max(0, ((a - 0.48) * 1.9 + 0.5) * 255)); data[o + 1] = Math.min(255, (b / 1.095) * 255); data[o + 2] = Math.min(255, (d2 - d1) * 300); data[o + 3] = 255;
  }
  const t = new THREE.DataTexture(data, size, size);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}
const v3 = () => ({ value: new THREE.Vector3() });
/** One set of values, seen by every dressed material. */
export const AIR = {
  uSun: v3(), uHorizon: v3(), uZenith: v3(), uGlow: v3(),
  uHaze: { value: 0.00006 }, uFall: { value: 0.0012 }, uBase: { value: 0 }, uClouds: { value: 0.35 }, uTime: { value: 0 },
  uNoise: { value: null as THREE.Texture | null },
};
export const noise = (): THREE.Texture => (AIR.uNoise.value ??= noiseTexture());

/** Shared by the sky dome and the haze, so that far hills melt into the right part of the sky. */
export const AIR_GLSL = /* glsl */ `
uniform vec3 uSun, uHorizon, uZenith, uGlow; uniform float uHaze, uFall, uBase, uClouds, uTime; uniform sampler2D uNoise;
vec3 airColour(vec3 d) {
  float h = max(d.y, 0.0), s = max(dot(d, uSun), 0.0);
  float low = exp(-h * 5.5), side = dot(normalize(d.xz + 1e-5), normalize(uSun.xz + 1e-5)) * .5 + .5;
  vec3 c = mix(uZenith, uHorizon, exp(-h * 3.2));
  c += uGlow * (low * (.08 + .5 * side * side * side) + .34 * pow(s, 9.0) + .5 * pow(s, 90.0)) * .62;
  return c;
}`;
export interface Grain {
  /** Patches of light and dark, 0..1. */ contrast?: number;
  /** Size of the pattern, metres. */ size?: number;
  /** Depth of the roughness, metres. */ bump?: number;
  /** Lichen or moss: colour and how much, 0..1. */ growth?: THREE.ColorRepresentation; grown?: number;
  /** Dark streaks where rain runs down, 0..1. */ streaks?: number;
  /** Level beds, as in limestone and sandstone, 0..1. */ beds?: number;
}
export interface Dress { grain?: Grain; /** Moves with the wind: 0 none, 1 grass. */ sway?: number }

/** Adds haze, cloud shadow and grain to one of three's lit or unlit materials. Safe to call twice: the first call stands. */
export function dress<M extends THREE.Material>(m: M, { grain, sway = 0 }: Dress = {}): M {
  if (m.userData.dressed || (m as { isShaderMaterial?: boolean }).isShaderMaterial) return m;
  m.userData.dressed = true;
  noise();
  const g = grain && { contrast: 0.35, size: 3, bump: 0.02, growth: '#7d8258', grown: 0, streaks: 0, beds: 0, ...grain };
  const own = g ? { uG: { value: new THREE.Vector4(g.contrast, 1 / g.size, g.bump, g.grown) }, uGrowth: { value: new THREE.Color(g.growth) }, uH: { value: new THREE.Vector2(g.streaks, g.beds) } } : {};
  const before = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r);
    Object.assign(s.uniforms, AIR, own);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWorld; varying vec3 vWorldN; uniform float uTime;`)
      .replace('#include <project_vertex>', /* glsl */ `
vec4 wPos = vec4(transformed, 1.0); vec3 wN = normal;
#ifdef USE_INSTANCING
  wPos = instanceMatrix * wPos; wN = mat3(instanceMatrix) * wN;
#endif
wPos = modelMatrix * wPos; ${sway ? `wPos.xz += ${sway.toFixed(3)} * max(position.y, 0.0) * vec2(sin(uTime * 1.7 + wPos.x * .21 + wPos.z * .13), cos(uTime * 1.3 + wPos.z * .17)) * .12;` : ''}
vWorld = wPos.xyz; vWorldN = mat3(modelMatrix) * wN + vec3(0.0, 1e-5, 0.0);
vec4 mvPosition = viewMatrix * wPos; gl_Position = projectionMatrix * mvPosition;`);
    let f = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWorld; varying vec3 vWorldN; ${AIR_GLSL}
${g ? /* glsl */ `uniform vec4 uG; uniform vec3 uGrowth; uniform vec2 uH;
vec3 grainAt(vec3 p) { vec3 w = pow(abs(normalize(vWorldN)), vec3(4.0)) + 1e-5; w /= w.x + w.y + w.z; return texture2D(uNoise, p.zy).rgb * w.x + texture2D(uNoise, p.xz).rgb * w.y + texture2D(uNoise, p.xy).rgb * w.z; }` : ''}`);
    if (g) {
      f = f.replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
vec3 gA = grainAt(vWorld * uG.y * .25), gB = grainAt(vWorld * uG.y * 1.9 + .37); float gFar = 1.0 / (1.0 + length(vWorld - cameraPosition) * .012);
float gLum = 1.0 + uG.x * ((gA.r - .5) * 1.5 + (gB.g - .5) * 1.3 * gFar);
gLum *= 1.0 - uH.x * smoothstep(.5, .9, texture2D(uNoise, vec2((vWorld.x + vWorld.z) * .19, vWorld.y * .012)).r) * .75 * (1.0 - abs(vWorldN.y));
gLum *= 1.0 - uH.y * (.5 - texture2D(uNoise, vec2(vWorld.x * .003, vWorld.y * uG.y * .5)).r) * .9;
diffuseColor.rgb *= max(gLum, .08);
float gGrow = smoothstep(.62, .78, gA.r * .75 + gB.g * .35 + uG.w * .45 - .2 + vWorldN.y * .1) * min(uG.w * 1.6, 1.0);
diffuseColor.rgb = mix(diffuseColor.rgb, uGrowth * (.6 + .8 * gB.g), gGrow);`)
        .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
{ float gH = (gB.r * .55 + gB.g * .6 + gB.b * .12) * uG.z * (1.0 + .6 * uH.y); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1);
  vec3 gr = sign(det) * (dFdx(gH) * r1 + dFdy(gH) * r2); vec3 gn = abs(det) * normal - gr * smoothstep(.02, .2, gFar); float gl2 = dot(gn, gn); if (gl2 > 1e-16) normal = gn / sqrt(gl2); }`);
    }
    f = f.replace('#include <lights_fragment_end>', /* glsl */ `#include <lights_fragment_end>
{ vec2 cs = vWorld.xz + uSun.xz / max(uSun.y, .15) * 900.0; float cloud = texture2D(uNoise, cs * .00009 + uTime * .00035).r * .7 + texture2D(uNoise, cs * .00031 + uTime * .0005).r * .3;
  reflectedLight.directDiffuse *= 1.0 - .62 * smoothstep(.62 - uClouds * .4, .8 - uClouds * .3, cloud) * min(uClouds * 2.0, 1.0); }`)
      .replace('#include <opaque_fragment>', /* glsl */ `#include <opaque_fragment>
{ vec3 v = vWorld - cameraPosition; float d = length(v); v /= max(d, 1e-4); float c = v.y * uFall;
  float a = uHaze * exp(-max(cameraPosition.y - uBase, 0.0) * uFall) * (abs(c) > 1e-6 ? (1.0 - exp(-d * c)) / c : d);
  gl_FragColor.rgb = min(mix(gl_FragColor.rgb, airColour(vec3(v.x, max(v.y, 0.0), v.z)), clamp(1.0 - exp(-a), 0.0, 1.0)), vec3(60.0)); }`);
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => `dress${g ? 1 : 0}${sway}`;
  return m;
}
export interface StoneLook extends Grain { colour?: THREE.ColorRepresentation; rough?: number }
/** Weathered stone. Per-stone tints come from the geometry's vertex colours. */
export function stone({ colour = '#a39a88', rough = 0.93, ...grain }: StoneLook = {}): THREE.MeshStandardMaterial {
  return dress(new THREE.MeshStandardMaterial({ color: colour, roughness: rough, vertexColors: true }), { grain });
}
/** Dresses everything under `o` that is not dressed yet, and frees nothing. */
export function dressAll(o: THREE.Object3D): void {
  o.traverse((c) => { const m = (c as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined; if (m && !(c as THREE.Points).isPoints && !(c as THREE.Line).isLine && !(c as THREE.Sprite).isSprite) for (const x of Array.isArray(m) ? m : [m]) if (!x.userData.plain) dress(x); });
}
