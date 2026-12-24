/** Pyramids: courses of blocks that catch the light one by one, the smooth casing that once hid them, and a way to slice the lot. */
import * as THREE from 'three';
import { courses } from '../../core/giza';
import { between, type Rng } from '../../core/rng';
import { stone, type StoneLook } from '../../engine/dress';
import { merge, tint } from '../../engine/stones';

/** Everything east of `cut` (world x) is left out while the slice is open. */
export const SLICE = { cut: { value: 1e6 } };
type Values = Record<string, THREE.IUniform>;
/** Adds to a dressed material without losing what it does already. */
export function extend<M extends THREE.Material>(m: M, key: string, uniforms: Values, edit: (s: THREE.WebGLProgramParametersWithUniforms) => void): M {
  const before = m.onBeforeCompile, was = m.customProgramCacheKey();
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); Object.assign(s.uniforms, uniforms); edit(s); };
  m.customProgramCacheKey = () => `${was}|${key}`; return m;
}
export const sliced = <M extends THREE.Material>(m: M): M => extend(m, 'cut', { uCut: SLICE.cut }, (s) => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCut;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vWorld.x > uCut) discard;'); });
/** Shadows must be sliced too, or the missing half would still darken the cut. */
const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
depth.onBeforeCompile = (s) => {
  s.uniforms.uCut = SLICE.cut; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vX;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 q = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nq = instanceMatrix * q;\n#endif\nvX = (modelMatrix * q).x; }');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCut; varying float vX;').replace('#include <clipping_planes_fragment>', 'if (vX > uCut) discard;');
};
export const sliceShadow = <T extends THREE.Object3D>(o: T): T => { o.customDepthMaterial = depth; return o; };

const BLOCKS_VERT: [string, string][] = [['#include <common>', '#include <common>\nattribute vec3 aRow; varying vec3 vRow;'], ['#include <begin_vertex>', '#include <begin_vertex>\nvRow = aRow;']];
/** Stone whose vertical joints are drawn: aRow is metres along the face, height within the course 0..1, and the course's number. */
export function coursedStone(look: StoneLook, joint = 1): THREE.MeshStandardMaterial {
  return sliced(extend(stone(look), `rows${joint}`, {}, (s) => {
    for (const [a, b] of BLOCKS_VERT) s.vertexShader = s.vertexShader.replace(a, b);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRow; float rowHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }')
      .replace('#include <roughnessmap_fragment>', /* glsl */ `{ float row = floor(vRow.z + .5), w = 1.15 + .9 * rowHash(vec2(row, 3.1)), u = vRow.x / w + rowHash(vec2(row, 7.7)) * 9.0, id = floor(u), f = fract(u) + (rowHash(vec2(id, row)) - .5) * .001;
  float d = length(vWorld - cameraPosition), fine = 1.0 - smoothstep(180.0, 700.0, d), e = min(f, 1.0 - f) * w, edge = 1.0 - smoothstep(.0, .05 + d * .0011, e);
  float tone = rowHash(vec2(id + 1.3, row)) - .5, side = 1.0 - smoothstep(.3, .7, abs(vWorldN.y));
  diffuseColor.rgb *= 1.0 + tone * .42 * mix(.45, 1.0, fine); diffuseColor.rgb *= 1.0 - side * (edge * .62 * fine + (1.0 - smoothstep(.0, .3, vRow.y)) * .42) * ${joint.toFixed(2)}; }
#include <roughnessmap_fragment>`);
  }));
}

export interface Rough { group: THREE.Group; /** Height of each course's foot, and the last one's top. */ steps: number[]; half: (y: number) => number }
export interface RoughSpec {
  /** Side and height the bare core would have if it came to a point. */ base: number; deep?: number; height: number; /** Where it stops today. */ top: number; courses: number;
  /** Share of the height with separate blocks; above it courses are ragged rings. */ blocks: number; /** Typical block width, metres. */ width?: number; stone: THREE.Material; rings: THREE.Material; /** Foot of the loose blocks' zone, for a pyramid whose lower part is all that is bare. */ upTo?: number;
}
/** The bare core as it stands, its foot at y = 0. */
export function rough(s: RoughSpec, r: Rng): Rough {
  const hs = courses(s.top, s.courses, r), steps = [0]; for (const h of hs) steps.push(steps[steps.length - 1]! + h);
  const halfE = s.base / 2, halfN = (s.deep ?? s.base) / 2, half = (y: number) => halfE * (1 - y / s.height), k = halfN / halfE, group = new THREE.Group();
  const pos: number[] = [], nor: number[] = [], row: number[] = [], col: number[] = [];
  const quad = (a: number[], b: number[], c: number[], d: number[], n: number[], u0: number, u1: number, v0: number, v1: number, i: number, t: number) => { for (const [p, u, v] of [[a, u0, v0], [b, u1, v0], [c, u1, v1], [a, u0, v0], [c, u1, v1], [d, u0, v1]] as const) { pos.push(...p); nor.push(...n); row.push(u, v, i); col.push(t, t, t * 0.985); } };
  const last = steps.findIndex((y) => y >= (s.upTo ?? s.top) - 1e-6), solidTo = steps.findIndex((y) => y >= s.top * s.blocks), at: THREE.Matrix4[] = [], shade: number[] = [], o = new THREE.Object3D();
  // Outward normal and along-direction of each side: south, east, north, west.
  const sides = [[0, 1, 1, 0], [1, 0, 0, -1], [0, -1, -1, 0], [-1, 0, 0, 1]] as const;
  for (let i = 0; i < (last < 0 ? hs.length : last); i++) {
    const y0 = steps[i]!, y1 = steps[i + 1]!, h = y1 - y0, w0 = half(y0), w1 = half(y1 + (hs[i + 1] ?? h) * 0.6), whole = i < solidTo;
    for (const [nx, nz, ax, az] of sides) {
      const out = nx ? w0 : w0 * k, len = (nx ? w0 * k : w0) * 2, inn = Math.min(out, (nx ? w1 : w1 * k) - 1.2), P = (u: number, d: number, y: number) => [nx * d + ax * (u - len / 2), y, nz * d + az * (u - len / 2)];
      // The ring: behind the loose blocks where there are any, or broken into short runs of its own.
      const runs = whole ? 1 : Math.max(2, Math.round(len / (5 + 3 * r())));
      for (let q = 0; q < runs; q++) {
        const u0 = (len * q) / runs, u1 = (len * (q + 1)) / runs, d = whole ? out - 0.55 : out + between(r, -0.32, 0.12), ty = whole ? y1 - 0.14 : y1 - (r() < 0.16 ? h * 0.4 * r() : r() * 0.07), t = between(r, 0.86, 1.1);
        quad(P(u0, d, y0 - 0.3), P(u1, d, y0 - 0.3), P(u1, d, ty), P(u0, d, ty), [nx, 0, nz], u0, u1, 0, 1, i + 1, whole ? 0.5 : t);
        quad(P(u0, d, ty), P(u1, d, ty), P(u1, inn, ty), P(u0, inn, ty), [0, 1, 0], u0, u1, 1, 1, i + 1, whole ? 0.6 : t * 1.04);
      }
      if (!whole) continue;
      const W = s.width ?? 1.3; let u = r() * -0.6;
      while (u < len - 0.2) {
        let w = Math.max(h * 0.9, W * h) * between(r, 0.75, 1.75); if (u + w * 1.4 > len) w = len - u + 0.05; const mid = u + w / 2, gone = r() < 0.022, deep = 1.75, d = out - deep / 2 + between(r, -0.17, 0.1) + (r() < 0.05 ? -0.3 : 0), hh = h * (r() < 0.12 ? between(r, 0.78, 0.94) : between(r, 0.965, 1.005));
        if (!gone) { const [x, , z] = P(mid, d, 0); o.position.set(x!, y0, z!); o.rotation.set(0, Math.atan2(nx, nz) + between(r, -0.018, 0.018), 0); o.scale.set(w - 0.035, hh, deep); o.updateMatrix(); at.push(o.matrix.clone()); shade.push(between(r, 0.8, 1.16) * (r() < 0.07 ? 0.8 : 1)); }
        u += w;
      }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('aRow', new THREE.Float32BufferAttribute(row, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  const T = half(s.top) + 0.1, cap = tint(new THREE.PlaneGeometry(T * 2, T * 2 * k).rotateX(-Math.PI / 2).translate(0, s.top - 0.1, 0).toNonIndexed(), 0.9); cap.setAttribute('aRow', new THREE.BufferAttribute(new Float32Array(18), 3));
  const rings = sliceShadow(new THREE.Mesh(merge([g, ...(s.upTo ? [] : [cap])]), s.rings)); rings.castShadow = rings.receiveShadow = true; group.add(rings);
  if (at.length) {
    const m = new THREE.InstancedMesh(brick(), s.stone, at.length), c = new THREE.Color(); at.forEach((a, i) => { m.setMatrixAt(i, a); const t = shade[i]!; m.setColorAt(i, c.setRGB(t, t * 0.99, t * 0.955)); });
    m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); group.add(sliceShadow(m));
  }
  return { group, steps, half };
}
/** One block 1 by 1 by 1 on y = 0: front, top and ends, with worn edges, darker at the foot. No back or underside. */
function brick(): THREE.BufferGeometry {
  const b = 0.03, e = 0.011, pos: number[] = [], nor: number[] = [], col: number[] = [], f = (pts: number[][], n: number[], t: number[]) => { for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(...pts[i]!); nor.push(...n); col.push(t[i]!, t[i]!, t[i]!); } };
  const s = Math.SQRT1_2, X = 0.5, Z = 0.5;
  f([[-X + e, 0, Z], [X - e, 0, Z], [X - e, 1 - b, Z], [-X + e, 1 - b, Z]], [0, 0, 1], [0.72, 0.72, 1, 1]); f([[-X + e, 1 - b, Z], [X - e, 1 - b, Z], [X - e, 1, Z - b], [-X + e, 1, Z - b]], [0, s, s], [1.12, 1.12, 1.12, 1.12]);
  f([[-X + e, 1, Z - b], [X - e, 1, Z - b], [X - e, 1, -Z], [-X + e, 1, -Z]], [0, 1, 0], [1.02, 1.02, 0.7, 0.7]);
  for (const q of [1, -1]) { const w = (p: number[][]) => (q > 0 ? p : [p[1]!, p[0]!, p[3]!, p[2]!]); f(w([[q * (X - e), 0, Z], [q * X, 0, Z - b], [q * X, 1, Z - b], [q * (X - e), 1 - b, Z]]), [q * s, 0, s], [0.6, 0.6, 0.9, 0.9]); f(w([[q * X, 0, Z - b], [q * X, 0, -Z], [q * X, 1, -Z], [q * X, 1, Z - b]]), [q, 0, 0], [0.4, 0.3, 0.5, 0.75]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); return g;
}

export interface Casing { mesh: THREE.Mesh; /** Shows stone between these heights above the foot. */ from: { value: number }; to: { value: number } }
/** Smooth faces at the true slope. `ragged` breaks its edges, for what is left at the top of Khafre's. */
export function casing(base: number, height: number, look: StoneLook, { deep = base, ragged = 0, red = 0, from = 0, to = height }: { deep?: number; ragged?: number; /** Height to which the casing is red granite. */ red?: number; from?: number; to?: number } = {}): Casing {
  const a = base / 2, d = deep / 2, pos: number[] = [], c: number[][] = [[a, d], [a, -d], [-a, -d], [-a, d]], row: number[] = [];
  for (let i = 0; i < 4; i++) { const p = c[i]!, q = c[(i + 1) % 4]!, L = Math.hypot(p[0]! - q[0]!, p[1]! - q[1]!); pos.push(p[0]!, 0, p[1]!, q[0]!, 0, q[1]!, 0, height, 0); row.push(0, 0, i, L, 0, i, L / 2, height, i); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aRow', new THREE.Float32BufferAttribute(row, 3)); g.computeVertexNormals(); tint(g);
  const lo = { value: from }, hi = { value: to };
  const m = sliced(extend(stone(look), `case${ragged ? 1 : 0}`, { uFrom: lo, uTo: hi, uRed: { value: red } }, (s) => {
    for (const [x, y] of BLOCKS_VERT) s.vertexShader = s.vertexShader.replace(x, y);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRow; uniform float uFrom, uTo, uRed; float caseHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }')
      .replace('#include <clipping_planes_fragment>', /* glsl */ `#include <clipping_planes_fragment>
float cH = 1.05, cRow = floor(vRow.y / cH), cU = vRow.x / 2.1 + caseHash(vec2(cRow, vRow.z)) * 5.0, cId = floor(cU);
{ float bite = caseHash(vec2(cId, cRow + vRow.z * 31.0)); float edge = ${ragged ? `(texture2D(uNoise, vec2(vRow.x * .004 + vRow.z * .31, vRow.z * .17)).r - .5) * ${ragged.toFixed(1)} + (bite - .5) * 3.0` : '(bite - .5) * 5.0'}; if (cRow * cH < uFrom + ${ragged ? 'edge' : '0.0'} || cRow * cH > uTo ${ragged ? '' : '+ edge * step(uTo, 1e4)'}) discard; }`)
      .replace('#include <roughnessmap_fragment>', /* glsl */ `{ float d = length(vWorld - cameraPosition), fine = 1.0 - smoothstep(60.0, 420.0, d), fx = fract(cU), fy = fract(vRow.y / cH), w = .012 + d * .0006;
  float j = max(1.0 - smoothstep(0.0, w, min(fx, 1.0 - fx) * 2.1), 1.0 - smoothstep(0.0, w, min(fy, 1.0 - fy) * cH));
  float t = caseHash(vec2(cId + 2.0, cRow)); if (vRow.y < uRed) diffuseColor.rgb = vec3(.27, .15, .115) * (.8 + .5 * t); diffuseColor.rgb *= (1.0 + (t - .5) * ${ragged ? '.26' : '.09'}) * (1.0 - j * .38 * fine); }
#include <roughnessmap_fragment>`);
  }));
  const mesh = sliceShadow(new THREE.Mesh(g, m)); mesh.castShadow = mesh.receiveShadow = true; return { mesh, from: lo, to: hi };
}
