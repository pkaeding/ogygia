/** More land than other places need: the wide desert, the coast, the round Earth under it, and the air seen from above. */
import * as THREE from 'three';
import { falls } from '../../core/richat';
import { sample, type Grid, type GridInfo } from '../../core/height';
import { clamp, smooth } from '../../core/vec';
import { AIR, AIR_GLSL, dress } from '../../engine/dress';
import type { GroundLook } from '../../engine/ground';
import type { Kit } from '../../engine/kit';

export const LAT = 21.124, LON = -11.402, R_EARTH = 6371000;
const dir = 'data/places/richat';
/** What the ground is told, by every sheet at once. */
export const LAND = {
  /** Plato's city drawn on the ground: middle, metres to a stade, and how strongly. */ uCity: { value: new THREE.Vector4(0, 0, 185, 0) },
  /** x: real ridges marked, y: the great plain, z: green, w: radius cut away for the city. */ uMix: { value: new THREE.Vector4(0, 0, 0, 0) },
  /** A slice taken out of the Eye: x on or off, y reach. */ uSlice: { value: new THREE.Vector2(0, 22000) },
  /** 1 for views from high up, where the desert should not blind you. */ uAloft: { value: 0 },
  /** Squares where a finer patch lies: middle, half width. */ uBoxes: { value: [new THREE.Vector3(1e9, 0, 0), new THREE.Vector3(1e9, 0, 0), new THREE.Vector3(1e9, 0, 0)] },
};
const GLSL = /* glsl */ `uniform vec4 uCity, uMix; uniform vec2 uSlice; uniform float uAloft; uniform vec3 uBoxes[3]; varying float vOwn;
float band(float s, float a, float b, float e) { return smoothstep(a - e, a + e, s) * (1.0 - smoothstep(b - e, b + e, s)); }
float rim(float s, float a, float w, float e) { return 1.0 - smoothstep(w, w + e * 1.6, abs(s - a)); }
vec2 eye(vec2 p) { p -= vec2(500.0, 0.0); vec2 q = vec2(p.x * -.8660 + p.y * .5, (-p.x * .5 - p.y * .8660) / .9); return q * .94868; }`;
const PAINT = /* glsl */ `
if (vOwn < .5) for (int i = 0; i < 3; i++) { vec2 b = abs(p - uBoxes[i].xy); if (max(b.x, b.y) < uBoxes[i].z) discard; }
float cityS = length(p - uCity.xy) / uCity.z; if (cityS * uCity.z < uMix.w) discard;
vec2 q0 = eye(p); float rr = length(q0); if (uSlice.x > .5 && rr < uSlice.y && p.y - 0.0 > abs(p.x - 500.0)) discard;
float lumi = dot(c, vec3(.33)); c = max(mix(vec3(lumi), c, 1.3 + .25 * uAloft) * pow(max(lumi, .02) / .24, .42 + .55 * uAloft), 0.0) * (1.0 - .46 * uAloft);
if (uMix.z > .001) { float hollow = 1.0 - smoothstep(20.0, 190.0, vWorld.y + 60.0 * n1); vec3 g = mix(vec3(.15, .19, .055), vec3(.30, .27, .10), smoothstep(.35, .7, n2 * .6 + n1 * .4)) * (.45 + 1.7 * lumi); c = mix(c, g, uMix.z * (.35 + .55 * hollow) * smoothstep(.5, .2, slope)); }
if (uMix.x > .001) { float e = fwidth(rr) * .9; float m = max(max(rim(rr, 2800.0, 25.0, e), rim(rr, 6600.0, 25.0, e)), max(rim(rr, 9500.0, 25.0, e), rim(rr, 11300.0, 25.0, e))); c = mix(c, vec3(1.25, 1.2, 1.05), m * uMix.x * .9); }
if (uCity.w > .001) { float e = fwidth(cityS), w = band(cityS, 2.5, 3.5, e) + band(cityS, 5.5, 7.5, e) + band(cityS, 10.5, 13.5, e); vec2 d = (p - uCity.xy) / uCity.z; float canal = (1.0 - smoothstep(max(.25, e), max(.25, e) + e, abs(d.x))) * smoothstep(13.4, 13.5, d.y) * (1.0 - smoothstep(63.5, 63.6, d.y));
  c = mix(c, vec3(.02, .17, .30) + lumi * .12, clamp(w + canal, 0.0, 1.0) * .82 * uCity.w); float l = band(cityS, 0.0, 2.5, e) + band(cityS, 3.5, 5.5, e) + band(cityS, 7.5, 10.5, e); c = mix(c, c * vec3(1.5, 1.2, .65) + vec3(.07, .04, 0.0), l * .7 * uCity.w);
  float g = 0.0; g = max(g, rim(cityS, 2.5, .03, e)); g = max(g, rim(cityS, 3.5, .03, e)); g = max(g, rim(cityS, 5.5, .03, e)); g = max(g, rim(cityS, 7.5, .03, e)); g = max(g, rim(cityS, 10.5, .03, e)); g = max(g, rim(cityS, 13.5, .03, e)); c = mix(c, vec3(1.3, .9, .3), g * uCity.w);
  c = mix(c, vec3(1.15, .3, .1), rim(cityS, 63.5, .16, e * 1.5) * uCity.w); }
if (uMix.y > .001) { vec2 d = (p - uCity.xy) / uCity.z; d.y += 1000.0; vec2 a = abs(d) - vec2(1500.0, 1000.0); float in0 = max(a.x, a.y), e = fwidth(in0); float grid = max(1.0 - smoothstep(.0, e * 1.3, abs(fract(d.x / 100.0 + .5) - .5) * 100.0), 0.0); c = mix(c, vec3(.16, .3, .08) + lumi * .35, step(in0, 0.0) * .5 * uMix.y); c = mix(c, vec3(.1, .4, .55), grid * step(in0, 0.0) * .45 * uMix.y); c = mix(c, vec3(1.3, .95, .3), (1.0 - smoothstep(e * 1.5, e * 2.5, abs(in0))) * uMix.y); }
diffuseColor.rgb = max(c, 0.0); }`;
/** Teaches a ground sheet the marks above. */
function teach(m: THREE.Material): void {
  const key = m.customProgramCacheKey(); if (key.endsWith('eye')) return; const before = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r); Object.assign(s.uniforms, LAND);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aOwn; varying float vOwn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOwn = aOwn;');
    s.fragmentShader = s.fragmentShader.replace(AIR_GLSL, `${AIR_GLSL}\n${GLSL}`).replace('diffuseColor.rgb = max(c, 0.0); }', PAINT);
  };
  m.customProgramCacheKey = () => `${key}eye`;
}
const flag = (g: THREE.BufferGeometry, v: number) => { g.setAttribute('aOwn', new THREE.BufferAttribute(new Float32Array(g.getAttribute('position').count).fill(v), 1)); return g; };

export interface Wide { wide: Grid; coast: Grid; /** Metres above the middle of the place, by the best map there is. */ height: (x: number, z: number) => number; patch: (x: number, z: number, size: number, cells: number, y: (x: number, z: number) => number) => THREE.Mesh; tick: () => void }
export async function lands(kit: Kit, look: GroundLook): Promise<Wide> {
  const info = (await (await fetch(`${dir}/wide.json`)).json()) as { wide: GridInfo; coast: GridInfo }, low = kit.quality.tier === 'low';
  const load = async (k: 'wide' | 'coast'): Promise<Grid> => ({ ...info[k], data: new Uint16Array(await (await fetch(`${dir}/${k}.bin`)).arrayBuffer()) });
  const pic = async (url: string) => { const t = await new THREE.TextureLoader().loadAsync(url); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const [wide, coast, a, b, day] = await Promise.all([load('wide'), load('coast'), pic(`${dir}/wide.jpg`), pic(`${dir}/coast.jpg`), pic('data/globe/day.jpg')]);
  kit.land(look);
  const E = kit.ground.info.elevation, FAR = kit.ground.info.far.size / 2, outer = (kit.ground.group.children[2] as THREE.Mesh).material as THREE.Material;
  for (const c of kit.ground.group.children) { const m = c as THREE.Mesh; flag(m.geometry, 0); teach(m.material as THREE.Material); }
  const height = (x: number, z: number) => { const e = Math.max(Math.abs(x), Math.abs(z)); return e < FAR - 100 ? kit.height(x, z) : (e < 99000 ? sample(wide, x, z) : sample(coast, x, z)) - E; };
  const sheet = (g: Grid, map: THREE.Texture, hole: number, cells: number, fade: boolean) => {
    const n = cells + 1, S = g.size, step = S / cells, pos = new Float32Array(n * n * 3), uv = new Float32Array(n * n * 2), idx: number[] = [];
    // Neighbouring sheets are cut to the same line; under the finer one the coarser sinks out of sight.
    const y = (x: number, z: number) => sample(g, x, z) - E - falls(Math.hypot(x, z)), sink = (x: number, z: number) => { const e = Math.max(Math.abs(x), Math.abs(z)); return e < hole ? Math.min(step * 0.5, 20 + (hole - e) * 0.25) : 0; };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = -S / 2 + i * step, z = -S / 2 + j * step, o = j * n + i; pos.set([x, y(x, z), z], o * 3); uv.set([i / cells, 1 - j / cells], o * 2); }
    for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) { const x = -S / 2 + i * step, z = -S / 2 + j * step; if (Math.max(Math.abs(x), Math.abs(x + step), Math.abs(z), Math.abs(z + step)) < hole - step) continue; const p = j * n + i; idx.push(p, p + n, p + 1, p + 1, p + n, p + n + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); for (let k = 0; k < n * n; k++) pos[k * 3 + 1]! -= sink(pos[k * 3]!, pos[k * 3 + 2]!); flag(geo, 0);
    const m = kit.ground['skin'](map, look, null); teach(m);
    if (fade) { const before = m.onBeforeCompile, key = m.customProgramCacheKey(); m.transparent = true; m.onBeforeCompile = (s, r) => { before.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n{ vec2 e = abs(vWorld.xz) / 700000.0; gl_FragColor.a = 1.0 - smoothstep(.74, .99, max(e.x, e.y)); }'); }; m.customProgramCacheKey = () => `${key}fade`; }
    const mesh = new THREE.Mesh(geo, m); mesh.name = 'ground'; mesh.receiveShadow = false; return mesh;
  };
  const far = new THREE.Group(); far.add(sheet(wide, a, FAR, low ? 128 : 224, false), sheet(coast, b, 100000, low ? 112 : 224, true)); (far.children[1] as THREE.Mesh).renderOrder = -4;

  // The rest of the world, under everything: the globe's own picture, wrapped round.
  const ball = dress(new THREE.MeshStandardMaterial({ roughness: 1 })), before = ball.onBeforeCompile, la = (LAT * Math.PI) / 180, lo = (LON * Math.PI) / 180;
  const up = new THREE.Vector3(Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)), east = new THREE.Vector3(-Math.sin(lo), Math.cos(lo), 0), south = new THREE.Vector3(Math.sin(la) * Math.cos(lo), Math.sin(la) * Math.sin(lo), -Math.cos(la)), turn = new THREE.Matrix3().set(east.x, up.x, south.x, east.y, up.y, south.y, east.z, up.z, south.z);
  ball.onBeforeCompile = (s, r) => { before.call(ball, s, r); s.uniforms.uTurn = { value: turn }; s.uniforms.uDay = { value: day }; s.uniforms.uSlice = LAND.uSlice; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform mat3 uTurn; uniform sampler2D uDay; uniform vec2 uSlice;').replace('#include <color_fragment>', `{ vec3 g = uTurn * normalize(vWorld + vec3(0.0, ${R_EARTH}.0, 0.0)); vec3 t = texture2D(uDay, vec2(atan(g.y, g.x) / 6.28318530718 + .5, asin(clamp(g.z, -1.0, 1.0)) / 3.14159265 + .5)).rgb; if (t.b > t.r * 1.25) t = mix(vec3(.004, .017, .036), t, .12); diffuseColor.rgb = pow(t, vec3(1.15)) * vec3(1.0, .95, .86) * .72; vec2 h = vWorld.xz - vec2(500.0, 0.0); if (uSlice.x > .5 && length(h) < uSlice.y * 1.06 && h.y > abs(h.x)) discard; }`); }; ball.customProgramCacheKey = () => 'eye-ball';
  const globe = new THREE.Mesh(new THREE.SphereGeometry(R_EARTH - 900, 128, 64, 0, Math.PI * 2, 0, 0.62).translate(0, -R_EARTH, 0), ball); globe.renderOrder = -5; globe.frustumCulled = false; far.add(globe); kit.add(far);

  // From high up the sky is black, and the air is a thin blue skin on the edge of the Earth.
  const skin = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.BackSide, uniforms: { uK: { value: 0 }, uCam: { value: new THREE.Vector3() }, uSun: AIR.uSun }, vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: /* glsl */ `varying vec3 vD; uniform float uK; uniform vec3 uCam, uSun; void main(){ vec3 d = normalize(vD), o = uCam + vec3(0.0, ${R_EARTH}.0, 0.0); float t = -dot(o, d), b = length(o + d * t), h = b - ${R_EARTH}.0; vec3 c = vec3(0.0);
  if (t > 0.0) { if (h > 0.0) c = vec3(.18, .42, 1.0) * exp(-h / 17000.0) * 1.1 + vec3(.6, .75, 1.0) * exp(-h / 5000.0) * .75; else { float cosn = sqrt(max(1.0 - (b / ${R_EARTH}.0) * (b / ${R_EARTH}.0), 0.0)); c = vec3(.16, .34, .8) * (.009 / (cosn + .05)) + vec3(.5, .7, 1.0) * .4 * pow(1.0 - cosn, 22.0); } }
  gl_FragColor = vec4(c * uK * smoothstep(-.1, .2, uSun.y), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });
  const air = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), skin); air.frustumCulled = false; air.renderOrder = 6; kit.add(air);
  let was = false; const cam = kit.rig.camera;
  const tick = () => {
    const alt = Math.max(0.5, cam.position.y - (kit.rig.floor === undefined ? 0 : Math.min(kit.height(clamp(cam.position.x, -FAR, FAR), clamp(cam.position.z, -FAR, FAR)), cam.position.y - 0.5))), near = clamp(alt * 0.05, 0.12, 2500);
    if (Math.abs(near / cam.near - 1) > 0.1) { cam.near = near; cam.far = Math.max(1.4e6, alt * 60); cam.updateProjectionMatrix(); }
    const s = smooth(12000, 42000, cam.position.y); far.visible = true; globe.visible = cam.position.y > 1500; far.children[1]!.visible = cam.position.y > 400;
    if (s > 0 || was) { was = s > 0; kit.sky.set(kit.sky.moment, LAT); const k = 1 - s; AIR.uHorizon.value.multiplyScalar(k); AIR.uZenith.value.multiplyScalar(k * k); AIR.uGlow.value.multiplyScalar(k * k); }
    skin.uniforms.uK!.value = s * 0.9; skin.uniforms.uCam!.value.copy(cam.position); air.visible = s > 0;
    LAND.uAloft.value = smooth(900, 9000, cam.position.y);
    const see = Math.exp(Math.log(70000) + s * 9 + smooth(3000, 20000, cam.position.y) * 1.6); AIR.uHaze.value = 1 / see;
  };
  const patch = (x: number, z: number, size: number, cells: number, y: (x: number, z: number) => number) => {
    const slot = LAND.uBoxes.value.find((v) => v.x === 1e9); slot?.set(x, z, size / 2 - 6);
    const n = cells + 1, step = size / cells, m = n + 2, pos = new Float32Array(m * m * 3), nor = new Float32Array(m * m * 3), uv = new Float32Array(m * m * 2), idx: number[] = [], S = kit.ground.info.far.size;
    for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) { const u = clamp(i - 1, 0, cells), v = clamp(j - 1, 0, cells), px = x - size / 2 + u * step, pz = z - size / 2 + v * step, skirt = i !== u + 1 || j !== v + 1 ? 12 : 0, e = step * 0.6, dx = (y(px + e, pz) - y(px - e, pz)) / (2 * e), dz = (y(px, pz + e) - y(px, pz - e)) / (2 * e), l = Math.hypot(dx, 1, dz), o = j * m + i; pos.set([px, y(px, pz) - skirt, pz], o * 3); nor.set([-dx / l, 1 / l, -dz / l], o * 3); uv.set([px / S + 0.5, 0.5 - pz / S], o * 2); }
    for (let j = 0; j < m - 1; j++) for (let i = 0; i < m - 1; i++) { const p = j * m + i; idx.push(p, p + m, p + 1, p + 1, p + m, p + m + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); flag(g, 1);
    const mesh = new THREE.Mesh(g, outer); mesh.receiveShadow = mesh.castShadow = true; return mesh;
  };
  return { wide, coast, height, patch, tick };
}
