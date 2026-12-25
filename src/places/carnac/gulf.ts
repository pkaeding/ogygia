/** The drowned valley: measured land, a floor guessed from the colour of the water, and a sea that can be let down. */
import * as THREE from 'three';
import { GAVRINIS, LANNIC, SEA, STONE, gavrinisAt, lannicAt } from '../../core/carnac';
import { sample, type Grid } from '../../core/height';
import { DEG, clamp, smooth } from '../../core/vec';
import { dress } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Quality } from '../../engine/quality';

export interface Sheet extends Grid { x: number; z: number }
export async function loadGulf(): Promise<{ sheet: Sheet; pic: THREE.Texture }> {
  const dir = 'data/places/carnac', [info, bin, pic] = await Promise.all([fetch(`${dir}/gulf.json`).then((r) => r.json() as Promise<Omit<Sheet, 'data'>>), fetch(`${dir}/gulf.bin`).then((r) => r.arrayBuffer()), new THREE.TextureLoader().loadAsync(`${dir}/gulf.jpg`)]);
  pic.colorSpace = THREE.SRGBColorSpace; pic.anisotropy = 8; return { sheet: { ...info, data: new Uint16Array(bin) }, pic };
}
/** Metres above today's sea, or null outside the sheet. */
export function gulfAt(g: Sheet, x: number, z: number): number | null {
  const u = x - g.x, v = z - g.z, h = g.size / 2; if (Math.abs(u) >= h || Math.abs(v) >= h) return null;
  let y = sample(g, u, v); y = Math.max(y, gavrinisAt(x, z), lannicAt(x, z));
  // Level ground under the mound, and round the great stone.
  const a = Math.hypot(x - GAVRINIS.x, z - GAVRINIS.z); y += (11 - y) * smooth(44, 27, a); const b = Math.hypot(x - STONE.x, z - STONE.z); return y + (12 - y) * smooth(110, 45, b);
}
/** Fine patches where you stand close: middle and width. */
const PATCHES = [{ x: 11030, z: 2790, w: 640 }, { x: STONE.x, z: STONE.z, w: 420 }] as const;
export interface Gulf { group: THREE.Group; sea: THREE.Mesh; /** Metres against today's sea. */ level(v: number): void }
export function gulf(g: Sheet, pic: THREE.Texture, q: Quality): Gulf {
  const low = q.tier === 'low', group = new THREE.Group(), uSea = { value: SEA }, half = g.size / 2;
  const m = dress(new THREE.MeshStandardMaterial({ map: pic, roughness: 1 }), { grain: { contrast: 0.12, size: 60, bump: 0, growth: '#4a5528', grown: 0 } }), before = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r); s.uniforms.uSea = uSea;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSea;').replace('vec3 gA =', /* glsl */ `
{ vec3 sat = pow(max(diffuseColor.rgb, 0.0), vec3(.8)) * 1.5; float far_ = 1.0 / (1.0 + length(vWorld - cameraPosition) * .004); float n = texture2D(uNoise, vWorld.xz * .0023).r, n2 = texture2D(uNoise, vWorld.xz * .017).r * .5 + texture2D(uNoise, mat2(.8, .6, -.6, .8) * vWorld.xz * .0071 + .4).r * .5, n3 = .5 + (texture2D(uNoise, vWorld.xz * .21).g - .5) * far_, y = vWorld.y - uSea, old = smoothstep(${(SEA + 1.4).toFixed(2)}, ${(SEA + 0.2).toFixed(2)}, vWorld.y), d = length(vWorld - cameraPosition);
  vec3 turf = mix(vec3(.075, .105, .030), vec3(.150, .150, .055), smoothstep(.35, .7, n * .5 + n2 * .5)); turf = mix(turf, vec3(.050, .082, .026), smoothstep(.56, .7, n) * .8);
  vec3 c = mix(mix(turf, sat, .55 * smoothstep(120.0, 900.0, d) + .15), mix(turf, vec3(.10, .135, .042), .6) * (1.0 + .5 * n2), old);
  float wet = y + (n2 - .5) * 1.3 + (n3 - .5) * .5; vec3 sand = mix(vec3(.46, .39, .27), vec3(.34, .29, .20), n2); vec3 weed = vec3(.13, .095, .025);
  c *= 1.0 + far_ * ((texture2D(uNoise, vWorld.xz * .9).g - .5) * 1.1 + (n3 - .5) * .9 + (texture2D(uNoise, vWorld.xz * .047).r - .5) * .6);
  c = mix(sand, c, smoothstep(.9, 2.0, wet)); c = mix(mix(weed, vec3(.24, .22, .15), smoothstep(.4, .65, n3 * .5 + n2 * .5)), c, smoothstep(-.35, .55, wet)); c = mix(vec3(.20, .24, .17), c, smoothstep(-5.0, -.6, wet)); diffuseColor.rgb = c; }
vec3 gA =`);
  };
  m.customProgramCacheKey = () => 'gulf';
  const sheet = (cx: number, cz: number, w: number, cells: number, holes: readonly { x: number; z: number; w: number }[]) => {
    const n = cells + 1, step = w / cells, pos = new Float32Array(n * n * 3), nor = new Float32Array(n * n * 3), uv = new Float32Array(n * n * 2), idx: number[] = [], at = (i: number, j: number) => { const x = clamp(cx - w / 2 + i * step, g.x - half + 0.1, g.x + half - 0.1), z = clamp(cz - w / 2 + j * step, g.z - half + 0.1, g.z + half - 0.1); return gulfAt(g, x, z)! + SEA; }, hs = new Float32Array((n + 2) * (n + 2)); for (let j = -1; j <= n; j++) for (let i = -1; i <= n; i++) hs[(j + 1) * (n + 2) + i + 1] = at(i, j); const h = (i: number, j: number) => hs[(j + 1) * (n + 2) + i + 1]!;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const o = j * n + i, x = cx - w / 2 + i * step, z = cz - w / 2 + j * step, dx = (h(i + 1, j) - h(i - 1, j)) / (2 * step), dz = (h(i, j + 1) - h(i, j - 1)) / (2 * step), l = Math.hypot(dx, 1, dz); let y = h(i, j);
      for (const p of holes) { const e = p.w / 2 - Math.max(Math.abs(x - p.x), Math.abs(z - p.z)); if (e > 0) y -= Math.min(6, e * 0.25); } if (holes.length && (i === 0 || j === 0 || i === cells || j === cells)) y -= 6;
      pos.set([x, y, z], o * 3); nor.set([-dx / l, 1 / l, -dz / l], o * 3); uv.set([(x - g.x) / g.size + 0.5, 0.5 - (z - g.z) / g.size], o * 2); if (i < cells && j < cells) { const a = o, b = o + 1, c = o + n, d = c + 1; if ((i + j) % 2) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b); }
    }
    const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(pos, 3)); b.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); b.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); b.setIndex(idx); const mesh = new THREE.Mesh(b, m); mesh.receiveShadow = true; group.add(mesh);
  };
  sheet(g.x, g.z, g.size, low ? 200 : 320, PATCHES); for (const p of PATCHES) sheet(p.x, p.z, p.w, low ? 110 : 200, []);
  const sea = water(SEA, { deep: '#0f4c55', clear: 0.62 });
  // From high up the small ripples would beat against the pixels, so let them fade with distance.
  { const w = sea.material as THREE.Material, b = w.onBeforeCompile; w.onBeforeCompile = (s, r) => { b.call(w, s, r); s.fragmentShader = s.fragmentShader.replace('a = i == 0 ? 1.0 : i == 1 ? .8 :', 'a = i == 0 ? 1.0 / (1.0 + wd * .005) : i == 1 ? .8 / (1.0 + wd * .02) :'); }; w.customProgramCacheKey = () => 'gulf water'; }
  return { group, sea, level: (v) => { sea.position.y = SEA + v; uSea.value = SEA + v; } };
}
export const onLannic = (x: number, z: number): boolean => Math.hypot(x - LANNIC.x, z - LANNIC.z) < 150;
export const outOf = (d: number, side = 0): [number, number] => { const a = GAVRINIS.out * DEG; return [GAVRINIS.x + Math.sin(a) * d - Math.cos(a) * side, GAVRINIS.z - Math.cos(a) * d - Math.sin(a) * side]; };
