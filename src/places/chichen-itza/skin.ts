/** Limestone in courses that can put its paint back on, and a knife that takes the pyramid apart. */
import * as THREE from 'three';
import { CASTILLO } from '../../core/chichen';
import { DEG } from '../../core/vec';
import { stone, type StoneLook } from '../../engine/dress';

/** 0 bare, 1 painted. */
export const PAINT = { value: 0 };
/** Ground that is not there: the pit in front of the cut pyramid (0 or 1), and the Sacred Cenote (middle x, z, radius). */
export const PIT = { on: { value: 0 }, x0: 17.6, x1: 66, z: 34 };
export const HOLE = { value: new THREE.Vector3(95, -535, 30) };
/** The pyramid's sunset side, as a direction in x and z. */
const W = (270 + CASTILLO.turn) * DEG, west = [Math.sin(W), -Math.cos(W)] as const;
const AXES = /* glsl */ `vec2 inPyramid(vec2 p) { return vec2(dot(p, vec2(${west[0].toFixed(5)}, ${west[1].toFixed(5)})), dot(p, vec2(${(-west[1]).toFixed(5)}, ${west[0].toFixed(5)}))); }`;
/** Everything farther out than this towards the sunset is cut away, metres. */
export type Knife = { value: number };
export const whole: Knife = { value: 1e6 };

export function extend<M extends THREE.Material>(m: M, key: string, edit: (s: THREE.WebGLProgramParametersWithUniforms) => void): M {
  const before = m.onBeforeCompile, was = m.customProgramCacheKey(); m.onBeforeCompile = (s, r) => { before.call(m, s, r); edit(s); }; m.customProgramCacheKey = () => `${was}|chi-${key}`; return m;
}
export interface SkinLook extends StoneLook { knife?: Knife; /** Height of a course and length of a block, metres. 0 for none. */ course?: number; long?: number; /** Two sides left as they were found. */ ruin?: boolean }
/** Stone with squared blocks. Needs aPaint, a colour for each corner. */
export function skin({ knife = whole, course = 0.3, long = 0.55, ruin = false, ...look }: SkinLook = {}): THREE.MeshStandardMaterial {
  return extend(stone({ colour: '#c6bda8', contrast: 0.36, size: 4, bump: 0.012, growth: '#8a8672', grown: 0.12, streaks: 0.4, ...look }), `skin${course}${long}${ruin ? 1 : 0}`, (s) => {
    s.uniforms.uPaint = PAINT; s.uniforms.uKnife = knife;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aPaint; varying vec3 vPaint, vObj, vObjN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaint = aPaint; vObj = position; vObjN = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vPaint, vObj, vObjN; uniform float uPaint, uKnife; ${AXES} float hash2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`)
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (inPyramid(vWorld.xz).x > uKnife) discard;')
      .replace('#include <roughnessmap_fragment>', /* glsl */ `{ vec3 aN = abs(vObjN); float wd = length(vWorld - cameraPosition), nearby = 1. / (1. + wd * .011);
  vec3 c1 = grainAt(vWorld * .37), c2 = grainAt(vWorld * .08 + .21); vec3 bare = diffuseColor.rgb;
  ${course ? `{ bool flatTop = aN.y > .8; vec2 q = flatTop ? vObj.xz : vec2(aN.x > aN.z ? vObj.z : vObj.x, vObj.y); q += (c1.rg - .5) * .05; float row = floor(q.y / ${course.toFixed(3)}), ln = ${long.toFixed(3)} * (.75 + .6 * hash2(vec2(row, 3.))); float u = q.x / ln + hash2(vec2(row, 7.)); vec2 id = vec2(floor(u), row), e = vec2(min(fract(u), 1. - fract(u)) * ln, min(fract(q.y / ${course.toFixed(3)}), 1. - fract(q.y / ${course.toFixed(3)})) * ${course.toFixed(3)}); float joint = smoothstep(.0, .035, min(e.x, e.y)), kind = hash2(id);
    float rough = ${ruin ? 'smoothstep(.45, .6, max(-vObjN.x, -vObjN.z) - vObjN.y * .3)' : '0.'}; float crumb = smoothstep(.02, .3, c1.b); joint = mix(joint, crumb, rough); bare *= mix(1., .45 + .6 * joint, nearby); bare *= 1. + (kind - .5) * .34 * min(1., nearby * 1.5); bare = mix(bare, bare * vec3(.74, .7, .64), rough * (.35 + .4 * c2.g)); }` : ''}
  bare *= .8 + .42 * c2.g; bare = mix(bare, bare * vec3(1.1, .97, .84), smoothstep(.45, .8, c2.r) * .6); bare *= 1. - .16 * smoothstep(.55, .8, c1.r) * (1. - vObjN.y * .5);
  vec3 pt = vPaint * (.84 + .3 * c2.r) * (.93 + .14 * c1.g) * (.85 + .22 * smoothstep(.0, .5, texture2D(uNoise, vec2((vWorld.x + vWorld.z) * .13, vWorld.y * .02)).r)); float flake = smoothstep(.72, .77, c1.r * .55 + c2.g * .5); pt = mix(pt, vec3(.5, .45, .36), flake * .5);
  diffuseColor.rgb = mix(bare, pt, uPaint); }
#include <roughnessmap_fragment>`);
  });
}
/** The shadow has to be cut too. */
export const cutShadow = (knife: Knife): THREE.MeshDepthMaterial => extend(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), 'cut', (s) => {
  s.uniforms.uKnife = knife; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <project_vertex>', '#include <project_vertex>\nvAt = (modelMatrix * vec4(transformed, 1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt; uniform float uKnife; ${AXES}`).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (inPyramid(vAt.xz).x > uKnife) discard;');
});
/** Opens the holes in the land. Call after it is built. */
export function openGround(ground: THREE.Object3D): void {
  const seen = new Set<THREE.Material>(); ground.traverse((q) => { const m = (q as THREE.Mesh).material as THREE.Material | undefined; if (!m || seen.has(m)) return; seen.add(m);
    extend(m, 'holes', (s) => { s.uniforms.uPit = PIT.on; s.uniforms.uHole = HOLE; s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uPit; uniform vec3 uHole; ${AXES}`).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n{ vec2 h = vWorld.xz - uHole.xy; float a = atan(h.y, h.x); if (length(h) < uHole.z + sin(a * 3.) * 1.4 + sin(a * 7. + 1.) * .7) discard; vec2 k = inPyramid(vWorld.xz); if (uPit > .5 && k.x > ${PIT.x0.toFixed(2)} && k.x < ${PIT.x1.toFixed(2)} && abs(k.y) < ${PIT.z.toFixed(2)}) discard; }`); }); });
}
