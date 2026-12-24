/** The line that sweeps down the street: on the Moon's side of it the painted city, on the other side today's stones. */
import * as THREE from 'three';
import { world } from '../../core/teotihuacan';
import { stone, type StoneLook } from '../../engine/dress';

/** How far south of the Pyramid of the Moon the painted city reaches, metres; how burnt it is, 0..1; how bright the line glows. */
export const WAVE = { uWave: { value: 9000 }, uBurn: { value: 0 }, uEdge: { value: 0 } };
const o = world(0, 0), d = world(0, 1);
export const WAVE_GLSL = `uniform float uWave, uBurn, uEdge; float southOf(vec2 p) { return dot(p - vec2(${o.x.toFixed(3)}, ${o.z.toFixed(3)}), vec2(${(d.x - o.x).toFixed(5)}, ${(d.z - o.z).toFixed(5)})); }`;
type Shader = THREE.WebGLProgramParametersWithUniforms;
const known = (code: string) => (code.includes('southOf(vec2') ? code : code.replace('#include <common>', `#include <common>\n${WAVE_GLSL}`));
export function extend<M extends THREE.Material>(m: M, key: string, edit: (s: Shader) => void): M {
  const before = m.onBeforeCompile, was = m.customProgramCacheKey();
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); Object.assign(s.uniforms, WAVE); s.vertexShader = known(s.vertexShader); s.fragmentShader = known(s.fragmentShader); edit(s); };
  m.customProgramCacheKey = () => `${was}|teo-${key}`; return m;
}
/** Grown things stand only on the painted side (1) or only on today's (-1), and rise out of the ground as the line goes by. */
const grow = (way: 1 | -1) => /* glsl */ `#include <begin_vertex>
{ vec4 gO = vec4(0., 0., 0., 1.);
#ifdef USE_INSTANCING
gO = instanceMatrix * gO;
#endif
gO = modelMatrix * gO; float gS = southOf(gO.xz), gK = smoothstep(uWave + 45., uWave - 45., gS); gK = ${way > 0 ? 'gK' : '1. - gK'}; transformed.y *= gK; if (gK < .002) transformed = vec3(0.); }`;
const GLOW = (s: string) => `float wE = southOf(${s}) - uWave; totalEmissiveRadiance += vec3(1., .42, .08) * uEdge * (exp(-abs(wE) * .14) * 1.3 + exp(-abs(wE) * .03) * .1);`;

/** Rubble masonry today, painted plaster then. Needs aPaint, a colour for each corner. */
export function masonry(look: StoneLook = {}, way: 0 | 1 | -1 = 0): THREE.MeshStandardMaterial {
  return extend(stone({ colour: '#8f7f70', contrast: 0.42, size: 5, bump: 0.045, growth: '#7d7a55', grown: 0.1, streaks: 0.35, ...look }), `wall${way}`, (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aPaint; varying vec3 vPaint;').replace('#include <begin_vertex>', way ? grow(way) : '#include <begin_vertex>').replace('vec4 wPos =', 'vPaint = aPaint; vec4 wPos =');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPaint;').replace('#include <roughnessmap_fragment>', /* glsl */ `{ float wd = length(vWorld - cameraPosition), wk = smoothstep(uWave + 6., uWave - 6., southOf(vWorld.xz)), nearby = 1. / (1. + wd * .012);
  vec3 c1 = grainAt(vWorld * .31), c2 = grainAt(vWorld * .093 + .21); float joint = smoothstep(.02, .3, c1.b);
  vec3 bare = diffuseColor.rgb * mix(1., .52 + .62 * joint, nearby) * (.82 + .5 * c2.g); bare = mix(bare, bare * vec3(1.16, .9, .78), smoothstep(.5, .75, c2.r) * .6);
  vec3 pt = vPaint * (.86 + .3 * c2.r) * (.93 + .14 * c1.g); pt = mix(pt, pt * vec3(.72, .68, .64), smoothstep(.62, .85, c2.r) * .5);
  pt *= .82 + .3 * smoothstep(.0, .5, texture2D(uNoise, vec2((vWorld.x + vWorld.z) * .11, vWorld.y * .02)).r); float flake = smoothstep(.71, .76, c1.r * .55 + c2.g * .5) * (1. - uBurn); pt = mix(pt, mix(bare, vec3(.55, .47, .36), .45), flake * .8);
  float soot = clamp(uBurn * (smoothstep(.3, .62, c2.r + vWorldN.y * .1) * .95), 0., .95); pt = mix(pt, vec3(.018, .014, .012), soot);
  diffuseColor.rgb = mix(bare, pt, wk); }
#include <roughnessmap_fragment>`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${GLOW('vWorld.xz')}`);
  });
}
/** Lets something dressed already stand on one side only. */
export const sided = <M extends THREE.Material>(m: M, way: 1 | -1): M => extend(m, `side${way}`, (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', grow(way)); });
const depths: Partial<Record<1 | -1, THREE.MeshDepthMaterial>> = {};
/** Its shadow must rise with it. */
export function risen<T extends THREE.Object3D>(o: T, way: 1 | -1): T { o.customDepthMaterial = depths[way] ??= extend(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), `depth${way}`, (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', grow(way)); }); return o; }
/** The ground's painted sheet belongs to the old city. Call after the land is built. */
export function waveGround(ground: THREE.Object3D): void {
  const seen = new Set<THREE.Material>();
  ground.traverse((q) => { const m = (q as THREE.Mesh).material as THREE.Material | undefined; if (!m || seen.has(m)) return; seen.add(m); extend(m, 'ground', (s) => { s.fragmentShader = s.fragmentShader.replace('* fine), t.a); }', '* fine) * (1. - uBurn * .45), mix(smoothstep(.55, .95, t.a) * .5, min(t.a * 2., 1.), smoothstep(uWave + 6., uWave - 6., southOf(p)))); }').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${GLOW('vWorld.xz')}`); }); });
}
