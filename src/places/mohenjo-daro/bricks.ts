import * as THREE from 'three';
import { between, type Rng } from '../../core/rng';
import { dress, stone } from '../../engine/dress';
import { solid } from '../../engine/stones';

/** Openings in a wall: [middle, foot, width, height], measured along the wall from its low end and up from its foot. */
export type Hole = [number, number, number, number];
/** Gathers plain boxes and pipes into one mesh. The uv of every face is in metres, so that the brick pattern has its true size. */
export class Mason {
  private pos: number[] = []; private nor: number[] = []; private uv: number[] = []; private col: number[] = [];
  constructor(private r: Rng, private spread = 0.07) {}
  get empty(): boolean { return this.pos.length === 0; }
  face(p: readonly number[][], n: readonly number[], uv: readonly number[][], shade: number): void {
    for (const i of [0, 1, 2, 0, 2, 3]) { this.pos.push(...p[i]!); this.nor.push(...n); this.uv.push(...uv[i]!); this.col.push(shade, shade, shade); }
  }
  /** Sides to leave out: any of n s e w t b. The underside is left out unless asked for. */
  box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, { shade = 1, skip = 'b', exact = false }: { shade?: number; skip?: string; exact?: boolean } = {}): void {
    const s = exact ? shade : shade * (1 + between(this.r, -this.spread, this.spread)), f = (k: string, p: number[][], n: number[], uv: number[][]) => { if (!skip.includes(k)) this.face(p, n, uv, s); };
    f('s', [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
    f('n', [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1], [[x1, y0], [x0, y0], [x0, y1], [x1, y1]]);
    f('e', [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0], [[z1, y0], [z0, y0], [z0, y1], [z1, y1]]);
    f('w', [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], [[z0, y0], [z1, y0], [z1, y1], [z0, y1]]);
    f('t', [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [0, 1, 0], [[x0, z1], [x1, z1], [x1, z0], [x0, z0]]);
    f('b', [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);
  }
  /** A straight wall along x or z, with openings. */
  wall(axis: 'x' | 'z', a: number, b: number, at0: number, at1: number, y0: number, y1: number, holes: readonly Hole[] = [], tone = 1): void {
    const shade = tone * (1 + between(this.r, -this.spread, this.spread));
    const put = (u0: number, v0: number, u1: number, v1: number, skip = 'b') => { if (u1 - u0 < 0.01 || v1 - v0 < 0.01) return; if (axis === 'x') this.box(u0, v0, at0, u1, v1, at1, { shade, skip, exact: true }); else this.box(at0, v0, u0, at1, v1, u1, { shade, skip, exact: true }); };
    const list = [...holes].map(([m, f, w, h]) => ({ u0: a + m - w / 2, u1: a + m + w / 2, v0: y0 + f, v1: Math.min(y1, y0 + f + h) })).filter((h) => h.u0 > a && h.u1 < b).sort((p, q) => p.u0 - q.u0); let u = a;
    for (const h of list) { if (h.u0 < u) continue; put(u, y0, h.u0, y1); put(h.u0, y0, h.u1, h.v0); put(h.u0, h.v1, h.u1, y1, ''); u = h.u1; }
    put(u, y0, b, y1);
  }
  /** An upright ring or pipe. Bricks run round it. */
  ring(x: number, z: number, inner: number, outer: number, y0: number, y1: number, { n = 20, shade = 1, cap = true }: { n?: number; shade?: number; cap?: boolean } = {}): void {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.28319, b = ((i + 1) / n) * 6.28319, m = (a + b) / 2, c0 = Math.cos(a), s0 = Math.sin(a), c1 = Math.cos(b), s1 = Math.sin(b), s = shade * (1 + between(this.r, -0.03, 0.03)), nx = Math.cos(m), nz = Math.sin(m);
      this.face([[x + c1 * outer, y0, z + s1 * outer], [x + c0 * outer, y0, z + s0 * outer], [x + c0 * outer, y1, z + s0 * outer], [x + c1 * outer, y1, z + s1 * outer]], [nx, 0, nz], [[b * outer, y0], [a * outer, y0], [a * outer, y1], [b * outer, y1]], s);
      this.face([[x + c0 * inner, y0, z + s0 * inner], [x + c1 * inner, y0, z + s1 * inner], [x + c1 * inner, y1, z + s1 * inner], [x + c0 * inner, y1, z + s0 * inner]], [-nx, 0, -nz], [[a * inner, y0], [b * inner, y0], [b * inner, y1], [a * inner, y1]], s * 0.7);
      if (cap) this.face([[x + c0 * inner, y1, z + s0 * inner], [x + c1 * inner, y1, z + s1 * inner], [x + c1 * outer, y1, z + s1 * outer], [x + c0 * outer, y1, z + s0 * outer]], [0, 1, 0], [[a * inner, inner], [b * inner, inner], [b * outer, outer], [a * outer, outer]], s);
    }
  }
  geometry(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    this.pos = []; this.nor = []; this.uv = []; this.col = []; return g;
  }
  mesh(m: THREE.Material): THREE.Mesh { return solid(this.geometry(), m); }
}

export interface BrickLook { colour?: string; /** 0 crisp and new, 1 four thousand years old. */ worn?: number; /** How much mud plaster still hides the bricks, 0..1. */ mud?: number; /** Damp and slippery, 0..1. */ wet?: number }
/** Baked brick of 28 by 14 by 7 cm, laid in rows of long sides and rows of ends, drawn in the shader. */
export function brick({ colour = '#b98a6b', worn = 0, mud = 0, wet = 0 }: BrickLook = {}): THREE.MeshStandardMaterial {
  const m = stone({ colour, contrast: 0.34 + worn * 0.25, size: 1.4, bump: 0.006 + worn * 0.008, streaks: 0.25 + worn * 0.25, rough: 0.94 - wet * 0.5 }), before = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.defines = { ...m.defines, USE_UV: '' };
  m.onBeforeCompile = (s, q) => {
    before.call(m, s, q); s.uniforms.uWorn = { value: new THREE.Vector2(worn, mud) };
    s.fragmentShader = s.fragmentShader.replace('#include <common>', /* glsl */ `#include <common>
uniform vec2 uWorn; float bHash(vec2 p) { p = fract(p * vec2(.1031, .1103)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
/** x: tint of the brick, y: 1 on the brick and 0 in the joint, z: how clearly it can be seen from here. */
vec3 brickAt(vec2 uv) { float row = floor(uv.y / .077), ends = mod(row, 2.0), len = mix(.29, .145, ends), u = uv.x / len + ends * .25 + bHash(vec2(row, 3.0)) * .12, col = floor(u); vec2 f = vec2(fract(u) * len, fract(uv.y / .077) * .077), e = min(f, vec2(len, .077) - f);
  float px = max(fwidth(uv.y), fwidth(uv.x) * .5), clear = 1.0 - smoothstep(.018, .06, px); float joint = smoothstep(.002, .0055 + px * .8, min(e.x, e.y)); return vec3(bHash(vec2(col, row)), joint, clear); }
float bMud;`)
      .replace('#include <roughnessmap_fragment>', /* glsl */ `{ vec3 b = brickAt(vUv); float n = texture2D(uNoise, vUv * .11 + .3).r, n2 = texture2D(uNoise, vUv * .5).r; bMud = smoothstep(.5, .56, n * .6 + n2 * .4 + (uWorn.y - .5) * .7) * step(.01, uWorn.y);
  float t = mix(.5, b.x, b.z); vec3 c = diffuseColor.rgb * (.82 + .36 * t); c = mix(c, c * vec3(1.1, .9, .82), step(.84, t) * b.z); c = mix(c, c * vec3(.94, 1.02, .98) * 1.12, step(t, .16) * b.z);
  c = mix(c, diffuseColor.rgb * mix(.6, .72, uWorn.x), (1.0 - b.y) * b.z); c = mix(c, diffuseColor.rgb * vec3(1.16, 1.2, 1.16), bMud * .82); diffuseColor.rgb = c; }
#include <roughnessmap_fragment>`)
      .replace('#include <emissivemap_fragment>', /* glsl */ `{ vec2 e = vec2(.004, 0.0); vec3 b = brickAt(vUv); float h0 = b.y * (1.0 + uWorn.x * (b.x - .5)); float g = (1.0 - bMud) * b.z; vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); vec2 dh = vec2(dFdx(h0), dFdy(h0)) * .0045 * g; vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1); vec3 nn = abs(det) * normal - sign(det) * (dh.x * r1 + dh.y * r2); if (dot(nn, nn) > 1e-16) normal = normalize(nn); }
#include <emissivemap_fragment>`);
  };
  m.customProgramCacheKey = () => `${key}brick`; return m;
}
export const earth = (colour = '#9c7c59'): THREE.MeshStandardMaterial => stone({ colour, contrast: 0.55, size: 2.2, bump: 0.03 });
export const wood = (): THREE.MeshStandardMaterial => stone({ colour: '#6d4d33', contrast: 0.45, size: 0.4, bump: 0.008 });
export const cloth = (): THREE.MeshStandardMaterial => dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: THREE.DoubleSide }));
