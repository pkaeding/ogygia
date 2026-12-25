/** A hand axe, and the stony ground it lies on. The axe is our own, of an ordinary size and shape. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { stone } from '../../engine/dress';
import { many, type Spot } from '../../engine/scatter';
import { boulder, merge } from '../../engine/stones';

export const AXE = { long: 0.18, wide: 0.105, thick: 0.045 } as const;
/** Flat side up, point towards +z, lying on y = 0. Each face is struck flakes: hollows that meet in ridges, running in from the edge. */
export function handAxe(): THREE.Mesh {
  const q = rng('hand axe'), rings = 74, turns = 190, half = (u: number) => 1 - 0.5 * u - 0.12 * u * u, parts: THREE.BufferGeometry[] = [];
  const edgeWave = Array.from({ length: 24 }, () => between(q, -1, 1)), wave = (a: number) => { const t = ((a / 6.28318) * 24 + 24) % 24, i = Math.floor(t), f = t - i, s = f * f * (3 - 2 * f); return edgeWave[i % 24]! * (1 - s) + edgeWave[(i + 1) % 24]! * s; };
  for (const side of [1, -1]) {
    const lens = (p: number, u: number) => Math.max(0, 1 - (p * p + u * u) ** 0.85) ** 0.62 * (1 - 0.32 * u), scars: { p: number; u: number; h: number; gx: number; gy: number; k: number; tone: number }[] = [];
    const add = (rad: number, n: number, jig: number, k: number) => { const o = q() * 6.28; for (let i = 0; i < n; i++) { const a = o + (i / n) * 6.283 + between(q, -jig, jig), d = rad * between(q, 0.88, 1.1), p = Math.cos(a) * d, u = Math.sin(a) * d, e = 0.02; scars.push({ p, u, h: lens(p, u), gx: (lens(p + e, u) - lens(p - e, u)) / (2 * e), gy: (lens(p, u + e) - lens(p, u - e)) / (2 * e), k: k * between(q, 0.7, 1.4), tone: between(q, 0.8, 1.16) }); } };
    add(0.2, 3, 0.4, 0.6); add(0.58, 9, 0.24, 1.5); add(0.88, 21, 0.13, 2.6);
    const pos: number[] = [], col: number[] = [], idx: number[] = [], c = new THREE.Color(), grain = rng(`grain${side}`);
    for (let j = 0; j <= rings; j++) for (let i = 0; i < turns; i++) {
      const a = (i / turns) * 6.28318, rad = Math.min(1, (j / rings) ** 0.8), rough = 1 + 0.022 * wave(a) + 0.012 * wave(a * 3 + 1), p = Math.cos(a) * rad, u = Math.sin(a) * rad; let best = scars[0]!, d1 = 9, d2 = 9;
      for (const s of scars) { const d = Math.hypot(p - s.p, u - s.u) / (1.25 - 0.55 * Math.hypot(s.p, s.u)); if (d < d1) { d2 = d1; d1 = d; best = s; } else if (d < d2) d2 = d; }
      const dp = p - best.p, du = u - best.u, dd = dp * dp + du * du; let h = best.h + best.gx * dp * 0.8 + best.gy * du * 0.8 + best.k * dd - 0.07; const ripple = 0.006 * Math.sin(Math.sqrt(dd) * 95); h = Math.max(0.02, h + ripple) * Math.min(1, (1 - rad) * 9); const seam = 0.14 * wave(a * 2 + 2) * rad ** 4;
      pos.push(p * rough * (AXE.wide / 2) * half(u) * 1.12, (side * h * 0.5 + seam * 0.5) * AXE.thick + AXE.thick * 0.42, u * rough * (AXE.long / 2));
      const fresh = 1 - Math.min(1, (d2 - d1) * 16), t = best.tone * between(grain, 0.9, 1.1) * (1 + fresh * 0.28); c.set('#7a4a30').lerp(new THREE.Color('#a9744c'), Math.min(1, Math.max(0, wave(a * 2 + rad * 3) * 0.4 + 0.35))); col.push(c.r * t, c.g * t, c.b * t);
    }
    for (let j = 0; j < rings; j++) for (let i = 0; i < turns; i++) { const x = j * turns + i, y = j * turns + ((i + 1) % turns), w = x + turns, z = y + turns; if (side > 0) idx.push(x, y, w, y, z, w); else idx.push(x, w, y, y, w, z); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); parts.push(g);
  }
  const m = new THREE.Mesh(merge(parts), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; return m;
}
/** Ten kilometres from the middle, world coordinates are too coarse for sand grains: take the grain from the thing's own metres. */
function close<M extends THREE.Material>(m: M): M {
  const before = m.onBeforeCompile, key = m.customProgramCacheKey(); m.customProgramCacheKey = () => `${key}close`;
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vNear;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvNear = position;\n#ifdef USE_INSTANCING\nvNear = mat3(instanceMatrix) * position;\n#endif'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vNear;').replaceAll('grainAt(vWorld *', 'grainAt(vNear *'); };
  return m;
}
/** Desert pavement: stones of every size, thickest close to the eye. `clear` keeps a spot free. */
export function pavement(x: number, z: number, y: (x: number, z: number) => number, n: number, clear: (x: number, z: number) => boolean): THREE.Group {
  const r = rng('pavement'), g = new THREE.Group(), looks = ['#5a4030', '#7b5a42', '#8f7355', '#40322b'];
  looks.forEach((colour, k) => { const at: Spot[] = []; for (let i = 0; i < n / 4; i++) { const d = 0.35 + 54 * r() ** 2, a = r() * 6.283, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, s = (0.022 + 0.2 * r() ** 4.2) * (1 + d * 0.06); if (clear(px, pz) || (d < 4 && s > 0.035 + d * 0.022)) continue; at.push({ x: px, y: y(px, pz) - s * 0.12, z: pz, size: s, turn: r() * 360 }); } g.add(many(boulder(1, r, { detail: 1, flat: 0.55, rough: 1.1 }).translate(0, 0.12, 0), close(stone({ colour, contrast: 0.7, size: 0.16, bump: 0.002 })), at, { shade: 0.34, seed: k + 3 })); });
  return g;
}
/** A finer piece of ground round the axe, closest where you kneel: sand with grit in it. */
export function bareGround(x: number, z: number, y: (x: number, z: number) => number): THREE.Mesh {
  const rings = 70, turns = 72, pos: number[] = [], col: number[] = [], idx: number[] = [], r = rng('sand'), base = y(x, z);
  for (let j = 0; j <= rings; j++) for (let i = 0; i < turns; i++) { const d = 60 * (j / rings) ** 2.2, a = (i / turns) * 6.28318, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, k = 0.9 + 0.2 * r(); pos.push(px - x, y(px, pz) - base + 0.05 * (1 - (j / rings) ** 6) - 0.25 * (j / rings) ** 6, pz - z); col.push(k, k, k); if (j < rings) { const p = j * turns + i, q = j * turns + ((i + 1) % turns); idx.push(p, q, p + turns, q, q + turns, p + turns); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, close(stone({ colour: '#b08259', contrast: 0.55, size: 0.5, bump: 0.0022 }))); m.position.set(x, base, z); m.receiveShadow = true; return m;
}
