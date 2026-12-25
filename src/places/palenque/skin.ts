/** Limestone in courses that can turn red again, go under moss, or be sliced through. */
import * as THREE from 'three';
import { stone, type StoneLook } from '../../engine/dress';
import { extend } from '../chichen-itza/skin';

/** 0 bare, 1 painted. */ export const PAINT = { value: 0 };
/** 0 kept clean, 1 given back to the forest. */ export const WILD = { value: 0 };
/** In a thing's own metres, everything at a smaller z than this is gone. */ export type Slice = { value: number };
const never: Slice = { value: -1e6 };
export interface SkinLook extends StoneLook { slice?: Slice; /** Height of a course and length of a block; 0 for smooth plaster. */ course?: number; long?: number; /** Wet stone shines. */ wet?: number }
/** Needs aPaint, a colour for each corner: see Faces. */
export function skin({ slice = never, course = 0.24, long = 0.5, wet = 0, ...look }: SkinLook = {}): THREE.MeshStandardMaterial {
  const m = stone({ colour: '#b9b2a0', contrast: 0.5, size: 3.2, bump: 0.02, growth: '#6f7550', grown: 0.2, streaks: 0.95, ...look }); m.side = THREE.DoubleSide;
  return extend(m, `pal${course}${long}${wet}`, (s) => {
    Object.assign(s.uniforms, { uPaint: PAINT, uWild: WILD, uSlice: slice });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aPaint; varying vec3 vPaint, vObj, vObjN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaint = aPaint; vObj = position; vObjN = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPaint, vObj, vObjN; uniform float uPaint, uWild, uSlice; float hash2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vObj.z < uSlice) discard;')
      .replace('#include <roughnessmap_fragment>', /* glsl */ `#include <roughnessmap_fragment>
{ vec3 aN = abs(vObjN), bare = diffuseColor.rgb; float wd = length(vWorld - cameraPosition), nearby = 1. / (1. + wd * .012); vec3 c1 = grainAt(vWorld * .37), c2 = grainAt(vWorld * .08 + .21);
  ${course ? `{ vec2 q = aN.y > .8 ? vObj.xz : vec2(aN.x > aN.z ? vObj.z : vObj.x, vObj.y); q += (c1.rg - .5) * .07; float row = floor(q.y / ${course.toFixed(3)}), ln = ${long.toFixed(3)} * (.6 + .8 * hash2(vec2(row, 3.))); float u = q.x / ln + hash2(vec2(row, 7.)); vec2 id = vec2(floor(u), row), e = vec2(min(fract(u), 1. - fract(u)) * ln, min(fract(q.y / ${course.toFixed(3)}), 1. - fract(q.y / ${course.toFixed(3)})) * ${course.toFixed(3)}); bare *= mix(1., .42 + .62 * smoothstep(.0, .04, min(e.x, e.y)), nearby); bare *= 1. + (hash2(id) - .5) * .5 * min(1., nearby * 1.6); }` : ''}
  bare *= .78 + .46 * c2.g; float damp = smoothstep(.46, .62, c2.r * .6 + c1.g * .4 + vObjN.y * .05); bare = mix(bare, bare * vec3(.42, .43, .41), damp * .62);
  vec3 pt = vPaint * (.82 + .34 * c2.r) * (.92 + .16 * c1.g); pt = mix(pt, vec3(.5, .42, .32), smoothstep(.74, .79, c1.r * .55 + c2.g * .5) * .35);
  vec3 c = mix(bare, pt, uPaint); float moss = smoothstep(.75 - uWild * .75, .95 - uWild * .55, c2.r * .5 + c1.g * .3 + max(vObjN.y, 0.) * .3) * uWild; c = mix(c, vec3(.055, .085, .025) * (.6 + 1.1 * c1.g), moss * .9);
  ${wet ? `float w = smoothstep(.35, .7, texture2D(uNoise, vec2((vWorld.x + vWorld.z) * .23, vWorld.y * .03)).r); c *= 1. - ${(wet * 0.35).toFixed(2)} * w; roughnessFactor = mix(.8, .16, w * ${wet.toFixed(2)});` : ''}
  diffuseColor.rgb = c; }`);
  });
}
/** The shadow of a sliced thing is sliced too. */
export const sliceShadow = (slice: Slice): THREE.MeshDepthMaterial => extend(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), 'palcut', (s) => { s.uniforms.uSlice = slice; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vZ;').replace('#include <project_vertex>', '#include <project_vertex>\nvZ = position.z;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vZ; uniform float uSlice;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vZ < uSlice) discard;'); });
/** A light that is not hazed. */
export function shine(colour: string, opacity = 1): THREE.MeshBasicMaterial { const m = new THREE.MeshBasicMaterial({ color: colour, transparent: opacity < 1, opacity, depthWrite: opacity >= 1 }); m.userData.plain = true; return m; }
