/** Two waters. Rain fills each hollow to its own lip; the sea comes in from the coast, where the land lets it. */
import * as THREE from 'three';
import { brim, falls, pools } from '../../core/richat';
import { sample, type Grid } from '../../core/height';
import { water } from '../../engine/ground';
import type { Kit } from '../../engine/kit';
import type { Wide } from './land';

export const WET = { /** How full the hollows are, 0..1. */ uFill: { value: 0 }, /** The sea, metres above today's. */ uSea: { value: 0 } };
const heights = (g: Grid): Float32Array => Float32Array.from(g.data, (v) => g.min + v * g.step);

/** Our moving water, with its level worked out for each point: `level` is GLSL giving metres above the sea. */
function wet(name: string, level: string, E: number, more = ''): THREE.MeshStandardMaterial {
  const m = water(0, { deep: '#0e4a5e', clear: 0.93 }).material as THREE.MeshStandardMaterial, before = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r); Object.assign(s.uniforms, WET);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aWet; attribute float aFall; varying float vDeep; varying vec3 vWet; uniform float uFill, uSea;').replace('#include <begin_vertex>', `#include <begin_vertex>\nfloat lev = ${level}; vDeep = lev - aWet.x; vWet = aWet; transformed.y = lev - ${E.toFixed(1)} - aFall;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vDeep; varying vec3 vWet; uniform float uFill, uSea;').replace('#include <color_fragment>', `#include <color_fragment>\n${more} diffuseColor.rgb = mix(vec3(.16, .34, .27), diffuseColor.rgb, smoothstep(0.0, 22.0, vDeep)); diffuseColor.a = mix(.72, .97, smoothstep(0.0, 14.0, vDeep));`)
      // From high up single waves cannot be seen: calm them, or the lake turns to noise.
      .replace('wg.x * 2.6, 1.0, -wg.y * 2.6', 'wg.x * 2.6 / (1.0 + wd * .0006), 1.0, -wg.y * 2.6 / (1.0 + wd * .0006)');
  };
  m.customProgramCacheKey = () => name; return m;
}
export interface Waters { lakes: THREE.Group; sea: THREE.Mesh; /** Area under water inside the Eye's map, km², and the deepest, m. */ measure: (fill: number) => { area: number; deep: number }; /** Level of the lake at a spot, on the place's scale, or null. */ level: (x: number, z: number, fill: number) => number | null; /** Lowest sea that reaches the Eye. */ reach: number }
export function waters(kit: Kit, land: Wide): Waters {
  const E = kit.ground.info.elevation, far = kit.ground['far'] as Grid, lakes = new THREE.Group();
  const hW = heights(land.wide), WW = brim(hW, land.wide.n), over: Grid = { ...land.wide, min: 0, step: 1, data: WW as unknown as Uint16Array };
  const hF = heights(far), n = far.n, cell = far.size / (n - 1), WF = brim(hF, n, (i, j) => { const x = i * cell - far.size / 2, z = j * cell - far.size / 2; return sample(over, x, z) < hF[j * n + i]! + 1.5 ? -Infinity : sample(over, x, z); });
  const pF = pools(hF, WF, n), pW = pools(hW, WW, land.wide.n);
  // A pool cut off by the edge of the fine map takes its floor from the wide one.
  const lakeOf = (g: Grid, h: Float32Array, p: ReturnType<typeof pools>, few: number, hole: number) => {
    const N = g.n, c = g.size / (N - 1), use = new Int32Array(N * N).fill(-1), put = (k: number, id: number) => { if (k >= 0 && k < N * N && use[k] === -1) use[k] = id; };
    for (let k = 0; k < N * N; k++) { const id = p.which[k]!; if (id >= 0 && p.list[id]!.cells >= few) use[k] = id; }
    const grown = use.slice(); for (let k = 0; k < N * N; k++) if (use[k]! >= 0) for (const d of [-1, 1, -N, N, -N - 1, N + 1, N - 1, 1 - N]) { const q = k + d; if (q >= 0 && q < N * N && grown[q] === -1) grown[q] = use[k]!; } void put;
    const pos: number[] = [], wetA: number[] = [], fall: number[] = [], idx: number[] = [], seen = new Map<number, number>();
    const v = (k: number, id: number) => { const key = k * 4096 + (id % 4096); let o = seen.get(key); if (o === undefined) { o = pos.length / 3; seen.set(key, o); const i = k % N, x = i * c - g.size / 2, z = ((k - i) / N) * c - g.size / 2, l = p.list[id]!; pos.push(x, l.lip - E, z); wetA.push(h[k]!, l.floor, l.lip); fall.push(falls(Math.hypot(x, z))); } return o; };
    for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const k = j * N + i, id = [k, k + 1, k + N, k + N + 1].map((q) => use[q]!).find((q) => q >= 0); if (id === undefined) continue; const x = (i + 0.5) * c - g.size / 2, z = (j + 0.5) * c - g.size / 2; if (Math.max(Math.abs(x), Math.abs(z)) < hole) continue; const a = v(k, id), b = v(k + 1, id), d = v(k + N, id), e = v(k + N + 1, id); idx.push(a, d, b, b, d, e); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); geo.setAttribute('aWet', new THREE.Float32BufferAttribute(wetA, 3)); geo.setAttribute('aFall', new THREE.Float32BufferAttribute(fall, 1)); geo.setIndex(idx);
    const m = new THREE.Mesh(geo, lakeMat); m.frustumCulled = false; m.name = 'lakes'; return m;
  };
  const big = pW.list.reduce((a, b) => (b.cells > a.cells ? b : a)); for (const p of pF.list) if (Math.abs(p.lip - big.lip) < 1.5 && p.cells > 4000) p.floor = Math.min(p.floor, big.floor);
  const lakeMat = wet('eye-lake', 'mix(aWet.y - 1.0, aWet.z, uFill)', E);
  lakes.add(lakeOf(far, hF, pF, 40, 0), lakeOf(land.wide, hW, pW, 24, far.size / 2));
  const level = (x: number, z: number, fill: number) => { const i = Math.round((x / far.size + 0.5) * (n - 1)), j = Math.round((z / far.size + 0.5) * (n - 1)), id = pF.which[j * n + i] ?? -1; if (id < 0) return null; const p = pF.list[id]!; return p.floor - 1 + (p.lip - p.floor + 1) * fill - E; };
  const measure = (fill: number) => { let a = 0, deep = 0; for (let k = 0; k < n * n; k++) { const id = pF.which[k]!; if (id < 0 || pF.list[id]!.cells < 40) continue; const p = pF.list[id]!, d = p.floor - 1 + (p.lip - p.floor + 1) * fill - hF[k]!; if (d > 0) { a += (cell * cell) / 1e6; deep = Math.max(deep, d); } } return { area: a, deep }; };

  // ---- the sea ----
  const hC = heights(land.coast), N = land.coast.n, WC = brim(hC, N), C = land.coast.size, cuts = kit.quality.tier === 'low' ? 128 : 192, g = new THREE.PlaneGeometry(C, C, cuts, cuts).rotateX(-Math.PI / 2), P = g.getAttribute('position'), wetS = new Float32Array(P.count * 3), fallS = new Float32Array(P.count);
  const texel = new Uint16Array(N * N); for (let k = 0; k < N * N; k++) texel[k] = THREE.DataUtils.toHalfFloat(WC[k]!); const map = new THREE.DataTexture(texel, N, N, THREE.RedFormat, THREE.HalfFloatType); map.magFilter = map.minFilter = THREE.LinearFilter; map.needsUpdate = true;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), u = Math.round((x / C + 0.5) * (N - 1)), v = Math.round((z / C + 0.5) * (N - 1)); wetS.set([hC[v * N + u]!, 0, 0], i * 3); fallS[i] = falls(Math.hypot(x, z)); }
  g.setAttribute('aWet', new THREE.BufferAttribute(wetS, 3)); g.setAttribute('aFall', new THREE.BufferAttribute(fallS, 1));
  const seaMat = wet('eye-sea', 'uSea', E, `if (texture2D(uSpill, vWorld.xz / ${C.toFixed(1)} + .5).r > uSea + .3) discard; float far0 = max(abs(vWorld.x), abs(vWorld.z)) / 700000.0;`), b2 = seaMat.onBeforeCompile; seaMat.onBeforeCompile = (s, r) => { b2.call(seaMat, s, r); s.uniforms.uSpill = { value: map }; s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a *= 1.0 - smoothstep(.74, .985, far0); outgoingLight = mix(outgoingLight, vec3(.006, .03, .062), .62);\n#include <opaque_fragment>'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uSpill;'); };
  const sea = new THREE.Mesh(g, seaMat); sea.frustumCulled = false; sea.name = 'sea';
  let reach = Infinity; const mid = (N - 1) / 2; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) reach = Math.min(reach, WC[(mid + j) * N + mid + i]!);
  return { lakes, sea, measure, level, reach };
}
