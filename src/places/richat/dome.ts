/** The Eye cut open: beds of rock pushed up into a dome, then worn flat, so that their cut edges make the rings. */
import * as THREE from 'three';
import { DOME, EYE, out, RIDGES, uplift } from '../../core/richat';
import { stone } from '../../engine/dress';
import type { Kit } from '../../engine/kit';

const DEEP = -5200;
/** Colours of the beds by how far below the topmost one they lie. A hard bed sits just where today's worn surface meets each ridge. */
const ROCK = /* glsl */ `
vec3 rock(float s, float soft) {
  float w = s + soft; vec3 c = mix(vec3(.42, .22, .12), vec3(.55, .34, .19), smoothstep(-.2, .6, sin(w * .021)));
  c = mix(c, mix(vec3(.30, .31, .22), vec3(.40, .37, .25), step(0.0, sin(w * .031))), smoothstep(-900.0, -1150.0, w));
  c = mix(c, mix(vec3(.52, .38, .24), vec3(.62, .50, .34), step(.2, sin(w * .043))), smoothstep(-2200.0, -2350.0, w));
  c = mix(c, vec3(.36, .22, .17), smoothstep(-3120.0, -3260.0, w));
  c *= .9 + .2 * step(0.0, sin(w * .087)) ;
${RIDGES.map((r) => `  c = mix(c, vec3(${r === 6.6 ? '.13, .075, .05' : '.20, .115, .075'}), smoothstep(110.0, 80.0, abs(w - (${(-uplift(r * 1000)).toFixed(1)}))));`).join('\n')}
  return c;
}`;
export interface Dome { group: THREE.Group; /** 0 is the whole dome, 1 is today. */ set: (t: number) => void }
export function dome(kit: Kit): Dome {
  const uCut = { value: DOME.rise as number }, uHot = { value: 1 }, group = new THREE.Group(), low = kit.quality.tier === 'low';
  const look = (key: string, sink: number) => {
    const m = stone({ colour: '#ffffff', contrast: 0.35, size: 900, bump: 0, rough: 0.95 }), before = m.onBeforeCompile; m.side = THREE.DoubleSide;
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r); s.uniforms.uCut = uCut; s.uniforms.uHot = uHot;
      // aBed: ground here, how far the beds were lifted here, and height above ground that this point would like.
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aBed; varying vec3 vBed; uniform float uCut;').replace('#include <begin_vertex>', `#include <begin_vertex>\nfloat top = min(aBed.y, uCut); float rel = min(aBed.z, top); vBed = vec3(rel - aBed.y, rel, length(position.xz - vec2(500.0, 0.0))); transformed.y = aBed.x + rel - ${sink.toFixed(1)};`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vBed; uniform float uCut, uHot;${ROCK}`).replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
{ float n = texture2D(uNoise, vWorld.xz * .00006).r + texture2D(uNoise, vec2(vWorld.x + vWorld.z, vWorld.y) * .0002).r - 1.0; diffuseColor.rgb = rock(vBed.x, n * ${key === 'wall' ? '46.0' : '16.0 - 8.0'}) * ${key === 'wall' ? '.85' : '(.52 + .5 * texture2D(uNoise, vWorld.xz * .00021).r)'};
  float body = length(vec2(vBed.z / 9500.0, (vBed.y + 5300.0) / 2100.0)) + n * .12; ${key === 'wall' ? `float d3 = abs(vBed.z - 2900.0 + (vBed.y + 300.0) * .05), d8 = abs(vBed.z - 7900.0 + (vBed.y + 300.0) * .28); if (body > 1.0) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.035, .04, .05), max(smoothstep(110.0, 70.0, d3), smoothstep(130.0, 90.0, d8)) * smoothstep(900.0, 0.0, vBed.y)); } diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.12, .1, .1), vec3(.5, .16, .05), uHot), smoothstep(1.03, .97, body));` : ''} }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${key === 'wall' ? `{ float n2 = texture2D(uNoise, vec2(vBed.z, vBed.y) * .00022).r, body = length(vec2(vBed.z / 9500.0, (vBed.y + 5300.0) / 2100.0)); totalEmissiveRadiance += uHot * (vec3(5.0, 1.1, .12) * smoothstep(1.0, .35, body) * (.35 + n2) + vec3(1.2, .16, .02) * exp(-max(body - 1.0, 0.0) * 9.0) * .6); }` : ''}`);
      // Beds are drawn in colour; the light should follow the real slope of the worn surface.
      if (key === 'top') s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(cross(dFdx(-vViewPosition), dFdy(-vViewPosition)));');
    };
    m.customProgramCacheKey = () => `eye-${key}`; return m;
  };
  const make = (rows: [number, number, number, number, number][][], m: THREE.Material, normal: [number, number, number]) => {
    const pos: number[] = [], bed: number[] = [], nor: number[] = [], idx: number[] = [], w = rows[0]!.length;
    rows.forEach((row, j) => row.forEach(([x, z, g, u, y], i) => { pos.push(x, 0, z); bed.push(g, u, y); nor.push(...normal); if (j && i) { const k = j * w + i; idx.push(k - w - 1, k - w, k, k - w - 1, k, k - 1); } }));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('aBed', new THREE.Float32BufferAttribute(bed, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(pos.length).fill(1), 3)); g.setIndex(idx);
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; group.add(mesh); return mesh;
  };
  const R = DOME.reach, H = kit.height, spot = (a: number, d: number): [number, number] => [EYE.x + Math.cos(a) * d, EYE.z + Math.sin(a) * d];
  // Three quarters of the dome's skin, from south-west round by north to south-east.
  const rings = low ? 120 : 200, turns = low ? 120 : 220, A0 = (3 * Math.PI) / 4, A1 = A0 + 1.5 * Math.PI;
  const shell = make(Array.from({ length: turns + 1 }, (_, j) => { const a = A0 + ((A1 - A0) * j) / turns; return Array.from({ length: rings + 1 }, (_, i) => { const [x, z] = spot(a, (i / rings) * R * 1.04); return [x, z, H(x, z), uplift(out(x, z)), 1e6] as [number, number, number, number, number]; }); }), look('top', 45), [0, 1, 0]);
  const wall = look('wall', 0), up = 56, along = low ? 160 : 260;
  for (const [a, n] of [[Math.PI / 4, [-0.707, 0, 0.707]], [A0, [0.707, 0, 0.707]]] as const) make(Array.from({ length: up + 1 }, (_, j) => Array.from({ length: along + 1 }, (_, i) => { const [x, z] = spot(a, (i / along) * R), y = DEEP + ((DOME.rise - DEEP) * j) / up; return [x, z, H(x, z) * Math.min(1, j / 20), uplift(out(x, z)), y] as [number, number, number, number, number]; })), wall, [...n]);
  // The floor and the far side of the cut.
  const slab = stone({ colour: '#2b211c', contrast: 0.7, size: 2600 }), floor = new THREE.CircleGeometry(R * 1.02, 24, -(3 * Math.PI) / 4, Math.PI / 2).rotateX(-Math.PI / 2).translate(EYE.x, DEEP, 0); floor.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(floor.getAttribute('position').count * 3).fill(1), 3));
  // The melt, seen from above where the floor of our cut goes through it: brightest in the middle.
  const pool = new THREE.RingGeometry(1, 9400, 48, 14, -(3 * Math.PI) / 4, Math.PI / 2).rotateX(-Math.PI / 2).translate(EYE.x, DEEP + 40, 0), pp = pool.getAttribute('position'), hot = new Float32Array(pp.count * 3), hc = new THREE.Color(); for (let i = 0; i < pp.count; i++) { const d = Math.hypot(pp.getX(i) - EYE.x, pp.getZ(i)) / 9400; hc.set('#ffc65a').lerp(new THREE.Color('#e2480e'), Math.min(1, d * 2)).lerp(new THREE.Color('#2b211c'), Math.max(0, d * 2 - 1)); hc.toArray(hot, i * 3); } pool.setAttribute('color', new THREE.BufferAttribute(hot, 3));
  const glow = new THREE.Mesh(pool, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true })); glow.material.userData.plain = true; const base = new THREE.Mesh(floor, slab); group.add(base, glow); void shell;
  return { group, set: (t) => { uCut.value = DOME.rise * (1 - t) ** 1.25; uHot.value = Math.max(0, 1 - t * 3.2); glow.material.opacity = uHot.value * 0.85; glow.visible = uHot.value > 0.01; } };
}
