/** The parts of a Khmer temple: jointed sandstone, ribbed vaults, gabled halls, stepped lotus-bud towers. */
import * as THREE from 'three';
import { stone, type StoneLook } from '../../engine/dress';
import { merge, put, tint } from '../../engine/stones';

/** 0 is today's bare stone, 1 is our guess at the paint and gold of the 1100s. Shared by every Khmer surface. */
export const COAT = { value: 0 };
export interface KhmerLook extends StoneLook { /** Height of a course and length of a block, metres. 0 for none. */ course?: number; long?: number; /** Rib spacing on roofs, metres. */ rib?: number; /** Colour it once wore. */ coat?: THREE.ColorRepresentation; /** How much of that is gold leaf. */ gold?: number }
/** Weathered sandstone with its joints, or roof ribs, worked out in the shader. */
export function khmer({ course = 0.42, long = 1.05, rib = 0, coat = '#d9c7a4', gold = 0, ...look }: KhmerLook = {}): THREE.MeshStandardMaterial {
  const m = stone({ colour: '#9c9384', contrast: 0.55, size: 2.4, bump: 0.03, growth: '#66704f', grown: 0.34, streaks: 0.85, ...look }), before = m.onBeforeCompile;
  const own = { uCoat: COAT, uCoatC: { value: new THREE.Color(coat) }, uCut: { value: new THREE.Vector4(course, long, rib, gold) } };
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r); Object.assign(s.uniforms, own);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCoat; uniform vec3 uCoatC; uniform vec4 uCut; float coatK = 0.0;')
      .replace('#include <roughnessmap_fragment>', /* glsl */ `{
  float d = length(vWorld - cameraPosition), side = abs(vWorldN.x) > abs(vWorldN.z) ? vWorld.z : vWorld.x, near = 1.0 / (1.0 + d * d * .0009);
  if (uCut.x > 0.0) { float row = floor(vWorld.y / uCut.x), y = fract(vWorld.y / uCut.x) * uCut.x, sh = fract(sin(row * 12.99) * 43758.5), q = side / uCut.y + sh, x = fract(q) * uCut.y, up = 1.0 - smoothstep(.6, .8, abs(vWorldN.y)), w = .012 + d * .0006;
    float j = max(1.0 - smoothstep(0.0, w, min(y, uCut.x - y)), 1.0 - smoothstep(0.0, w, min(x, uCut.y - x))); diffuseColor.rgb *= 1.0 - .6 * j * near * up; diffuseColor.rgb *= 1.0 + (fract(sin((row * 7.3 + floor(q)) * 78.2) * 437.5) - .5) * .3 * up / (1.0 + d * .008); }
  if (uCut.z > 0.0) { float a = abs(fract(side / uCut.z) - .5) * 2.0; diffuseColor.rgb *= 1.0 - .45 * smoothstep(.55, 1.0, a) / (1.0 + d * .006); }
  coatK = uCoat * smoothstep(.2, .5, texture2D(uNoise, vec2(side, vWorld.y) * .09).r + .22); vec3 worn = uCoatC * (.55 + .6 * dot(diffuseColor.rgb, vec3(.6))); diffuseColor.rgb = mix(diffuseColor.rgb, worn, coatK * .92); }
#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .34, coatK * uCut.w);`)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, .55, coatK * uCut.w);');
  };
  const key = m.customProgramCacheKey(); m.customProgramCacheKey = () => `${key}khmer`; return m;
}

type P2 = [number, number];
/** Flat-shaded triangles from quads and fans. */
export class Mesher {
  pos: number[] = []; col: number[] = [];
  tri(a: number[], b: number[], c: number[], s = 1): void { this.pos.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) this.col.push(s, s, s); }
  quad(a: number[], b: number[], c: number[], d: number[], s = 1): void { this.tri(a, b, c, s); this.tri(a, c, d, s); }
  done(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((this.pos.length / 3) * 2), 2)); g.computeVertexNormals(); return g;
  }
}
export function box(w: number, h: number, d: number, x = 0, y = 0, z = 0, shade = 1): THREE.BufferGeometry { return tint(new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z).toNonIndexed(), shade); }
/** Runs an outline (depth z, height y, listed from the front foot over the top to the back) along x. Ends are closed by a fan. */
export function run(outline: readonly P2[], length: number, { cuts = 1, shade = 1, ends = true, x0 = -length / 2 } = {}): THREE.BufferGeometry {
  const m = new Mesher(), n = outline.length;
  for (let c = 0; c < cuts; c++) { const a = x0 + (length * c) / cuts, b = x0 + (length * (c + 1)) / cuts; for (let i = 0; i < n - 1; i++) { const [z0, y0] = outline[i]!, [z1, y1] = outline[i + 1]!; m.quad([a, y0, z0], [b, y0, z0], [b, y1, z1], [a, y1, z1], shade); } }
  if (ends) for (const [x, w] of [[x0, -1], [x0 + length, 1]] as const) for (let i = 1; i < n - 1; i++) { const p = [x, outline[0]![1], outline[0]![0]], q = [x, outline[i]![1], outline[i]![0]], r = [x, outline[i + 1]![1], outline[i + 1]![0]]; if (w > 0) m.tri(p, r, q, shade); else m.tri(p, q, r, shade); }
  return m.done();
}
/** The pointed barrel of a Khmer roof, from the front eave over the ridge to the back one. */
export const ogive = (w: number, h: number, y = 0, n = 5): P2[] => Array.from({ length: 2 * n + 1 }, (_, i) => { const t = 1 - i / n; return [t * (w / 2), y + h * (1 - Math.abs(t) ** 1.8)] as P2; });
/** A mounded, moulded plinth: outline for run(), front face only, top at h. */
export const plinth = (h: number, out: number): P2[] => [[out, 0], [out, h * 0.12], [out * 0.72, h * 0.2], [out * 0.72, h * 0.3], [out * 0.34, h * 0.42], [out * 0.34, h * 0.58], [out * 0.72, h * 0.72], [out * 0.72, h * 0.82], [out * 0.95, h * 0.9], [out * 0.95, h]];

export interface Parts { wall: THREE.BufferGeometry[]; roof: THREE.BufferGeometry[] }
export const parts = (): Parts => ({ wall: [], roof: [] });
export const place = (p: Parts, x: number, y: number, z: number, turn = 0): Parts => { for (const g of [...p.wall, ...p.roof]) put(g, x, y, z, turn); return p; };
export const join = (...list: Parts[]): Parts => ({ wall: list.flatMap((p) => p.wall), roof: list.flatMap((p) => p.roof) });
export const copy = (p: Parts): Parts => ({ wall: p.wall.map((g) => g.clone()), roof: p.roof.map((g) => g.clone()) });

/** The flame-edged front of a gable, w wide and h tall, standing on y in the x-y plane. */
function fronton(w: number, h: number, y: number, z: number): THREE.BufferGeometry {
  const m = new Mesher(), half: P2[] = [[0.5, 0], [0.56, 0.1], [0.5, 0.2], [0.44, 0.36], [0.38, 0.5], [0.27, 0.68], [0.16, 0.82], [0.06, 0.93], [0, 1.1]], pts: P2[] = [...half, ...half.slice(0, -1).reverse().map(([a, b]) => [-a, b] as P2)], t = 0.35;
  const P = (p: P2, k: number, zz: number) => [p[0] * w * k, y + p[1] * h * k + (k < 1 ? h * 0.05 : 0), zz];
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[i]!, b = pts[i + 1]!; m.quad(P(a, 0.8, z + t), P(a, 1, z + t), P(b, 1, z + t), P(b, 0.8, z + t), 1.12); m.tri([0, y + h * 0.25, z + t - 0.14], P(a, 0.8, z + t - 0.14), P(b, 0.8, z + t - 0.14), 0.78); m.quad(P(a, 1, z), P(b, 1, z), P(b, 1, z + t), P(a, 1, z + t), 1); }
  return m.done();
}
/** A hall running back from its gabled front at z = 0, with a dark doorway. */
export function hall(w: number, wallH: number, roofH: number, deep: number, { door = true, back = false } = {}): Parts {
  const q = parts(), dw = Math.min(1.5, w * 0.34), dh = Math.min(3.1, wallH * 0.8), t = 0.3;
  q.wall.push(box((w - dw) / 2, wallH, deep, -(w + dw) / 4, 0, -deep / 2), box((w - dw) / 2, wallH, deep, (w + dw) / 4, 0, -deep / 2), box(dw, wallH - dh, deep, 0, dh, -deep / 2), box(dw, dh, 0.1, 0, 0, -1.1, 0.08));
  if (door) for (const s of [-1, 1]) q.wall.push(box(0.34, dh + 0.3, 0.5, s * (dw / 2 + 0.17), 0, 0.2, 1.1), box(0.42, wallH, 0.42, s * (w / 2 - 0.1), 0, 0.25));
  q.wall.push(box(w + 0.5, 0.35, deep + 0.5, 0, wallH - 0.1, -deep / 2 + 0.1, 1.08), fronton(w * 1.06, roofH * 1.22, wallH + 0.2, t * 0.3)); if (back) q.wall.push(put(fronton(w * 1.06, roofH * 1.22, wallH + 0.2, t * 0.3), 0, 0, -deep, 180));
  q.roof.push(put(run(ogive(w + 0.5, roofH, wallH + 0.25), deep), 0, 0, -deep / 2, 90)); return q;
}
/** Halls one inside another, each higher than the last: the way in through every gate. */
export function porch(w: number, wallH: number, roofH: number, deep: number, steps = 2): Parts {
  return join(...Array.from({ length: steps }, (_, i) => { const k = 1 - i * 0.2; return place(hall(w * k, wallH * (1 - i * 0.16), roofH * k, deep * (1 + i * 0.75) , {}), 0, 0, deep * (1 + i * 0.75)); }));
}
/** A crossing of halls: gates and corner pavilions. Arms in metres: north, east, south, west. */
export function crossing(w: number, wallH: number, roofH: number, arms: [number, number, number, number], steps = 2): Parts {
  return join(...arms.map((a, i) => (a ? place(porch(w, wallH, roofH, a, steps), 0, 0, 0, 180 + i * 90) : parts())));
}

/** The many-cornered plan of a tower, at radius 1. */
const PLAN: P2[] = (() => { const q: P2[] = [[1, -0.36], [1, 0.36], [0.9, 0.36], [0.9, 0.57], [0.77, 0.57], [0.77, 0.77], [0.57, 0.77], [0.57, 0.9], [0.36, 0.9]]; return [0, 1, 2, 3].flatMap((k) => q.map(([x, z]) => { for (let i = 0; i < k; i++) [x, z] = [-z, x]; return [x, z] as P2; })); })();
export function stack(m: Mesher, rings: readonly [number, number, number][]): void { for (let k = 0; k < rings.length - 1; k++) { const [r0, y0, s] = rings[k]!, [r1, y1] = rings[k + 1]!; for (let i = 0; i < PLAN.length; i++) { const a = PLAN[i]!, b = PLAN[(i + 1) % PLAN.length]!; m.quad([a[0] * r0, y0, a[1] * r0], [a[0] * r1, y1, a[1] * r1], [b[0] * r1, y1, b[1] * r1], [b[0] * r0, y0, b[1] * r0], s); } } }
/** How the bud swells and closes: share of the full width at a share of the height. */
export const bud = (t: number): number => (1 - t ** 2.3) ** 0.82 * (1 + 0.1 * Math.sin(Math.PI * Math.min(1, t * 1.7)));
/** A lotus-bud tower: `r` half its width, body then tiers then crown, height h in all. `keep` leaves off the top, as at the ruined ones. */
export function tower(r: number, h: number, body: number, { tiers = 9, keep = 1, leaves = true } = {}): THREE.BufferGeometry {
  const m = new Mesher(), top = h - body; stack(m, [[r * 1.12, 0, 1], [r * 1.12, body * 0.08, 1], [r, body * 0.13, 0.9], [r, body * 0.86, 0.95], [r * 1.1, body * 0.92, 1.1], [r * 1.1, body, 1]]);
  let y = body; const steps = Array.from({ length: tiers }, (_, i) => 1.12 - (i / tiers) * 0.55), sum = steps.reduce((a, b) => a + b, 0) / 0.88;
  for (let i = 0; i < tiers * keep; i++) {
    const t = (y - body) / top, k = r * bud(t), next = (steps[i]! / sum) * top, up = r * bud(t + next / top);
    stack(m, [[r * (i ? 1.0 : 1.08) * (k / r), y, 0.62], [k * 0.9, y + next * 0.08, 0.7], [k * 0.9, y + next * 0.55, 0.92], [k * 1.03, y + next * 0.68, 1.12], [k * 1.03, y + next * 0.84, 1.05], [up * 1.02, y + next, 0.8]]);
    if (leaves) for (let q = 0; q < 4; q++) for (const [px, pz, big] of [[1.02, 0, 1.5], [0.98, 0.3, 1], [0.98, -0.3, 1], [0.86, 0.52, 1], [0.86, -0.52, 1], [0.74, 0.74, 1.15]] as const) {
      let x: number = px, z: number = pz; for (let c = 0; c < q; c++) [x, z] = [-z, x]; const l = Math.hypot(x, z), nx = x / l, nz = z / l, w = k * 0.13 * big, b = y + next * 0.8, H = next * (0.62 + 0.2 * big), lean = -k * 0.06, X = x * k * 1.0, Z = z * k * 1.0;
      const A = [X - nz * w, b, Z + nx * w], B = [X + nz * w, b, Z - nx * w], F = [X + nx * w * 0.5, b + H * 0.35, Z + nz * w * 0.5], T = [X + nx * lean, b + H, Z + nz * lean]; m.tri(A, F, T, 1.12); m.tri(F, B, T, 1.0); m.tri(A, B, F, 0.9);
    }
    y += next;
  }
  if (keep === 1) { const c = r * bud((y - body) / top); stack(m, [[c, y, 0.8], [c * 1.15, y + (h - y) * 0.25, 1.1], [c * 0.7, y + (h - y) * 0.45, 0.9], [c * 0.55, y + (h - y) * 0.6, 1.1], [0.02, h, 1.1]]); }
  else { const c = r * bud((y - body) / top); stack(m, [[c, y, 0.8], [c * 0.6, y + 0.8, 0.8], [0.05, y + 0.4, 0.7]]); }
  return m.done();
}
/** Stairs climbing towards -z, foot at z = 0. */
export function stairs(w: number, h: number, deep: number, n: number, cheeks = true): THREE.BufferGeometry {
  const line: P2[] = [[0, 0]]; for (let i = 0; i < n; i++) { const y = ((i + 1) / n) * h; line.push([-(i / n) * deep, y], [-((i + 1) / n) * deep, y]); } line.push([-deep, 0]);
  const list = [run(line, w)]; if (cheeks) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) list.push(box(0.7, (h * (i + 1)) / 3 + 0.12, deep / 3 + 0.3, s * (w / 2 + 0.35), 0, -(deep * (i + 0.5)) / 3 + 0.2)); return merge(list);
}

/** One bay of a gallery: length along x, open side towards +z. */
export function bay(L: number, { open = true, shade = 1 } = {}): Parts {
  const q = parts();
  q.wall.push(run(plinth(1.1, 0.8).map(([z, y]) => [z + 3.1, y - 1.1] as P2), L, { ends: false }), box(L, 5.0, 0.7, 0, 0, -2.45, shade), box(L, 0.2, 6.2, 0, -0.2, 0));
  if (open) { q.wall.push(box(0.52, 3.9, 0.52, 0, 0, 0.75), box(0.7, 0.28, 0.7, 0, 3.65, 0.75), box(L, 0.55, 0.6, 0, 3.9, 0.75, 0.95), box(0.42, 2.75, 0.42, 0, 0, 2.95), box(0.56, 0.22, 0.56, 0, 2.55, 2.95), box(L, 0.42, 0.5, 0, 2.75, 2.95, 1.05), box(0.24, 0.3, 2.1, 0, 2.9, 1.85, 0.9)); }
  else { q.wall.push(box(L, 0.95, 0.6, 0, 0, 0.75), box(L, 1.5, 0.6, 0, 3.0, 0.75), box(L * 0.42, 2.1, 0.6, -L * 0.29, 0.95, 0.75), box(L * 0.42 * 0.38, 2.1, 0.6, L * 0.42, 0.95, 0.75), box(L * 0.5, 2.1, 0.06, L * 0.12, 0.95, 0.5, 0.15)); for (let i = 0; i < 4; i++) q.wall.push(tint(new THREE.CylinderGeometry(0.1, 0.1, 2.1, 5).translate(L * (-0.05 + i * 0.115), 2.0, 0.72).toNonIndexed(), 1.1)); }
  q.roof.push(run(ogive(4.1, 2.7, 4.9).map(([z, y]) => [z - 0.75, y + (y < 4.95 ? -0.35 : 0)] as P2), L, { ends: false }), run([[-0.65, 7.55], [-0.68, 7.95], [-0.82, 7.95], [-0.85, 7.55]], L, { ends: false }));
  if (open) q.roof.push(run([[3.35, 3.0], [3.35, 3.2], [2.9, 3.75], [2.2, 4.2], [1.0, 4.55]], L, { ends: false }), run([[1.0, 4.5], [2.2, 4.1], [2.9, 3.6], [3.35, 3.0]], L, { ends: false, shade: 0.4 })); else q.roof.push(run([[1.25, 4.35], [1.25, 4.9]], L, { ends: false }));
  return q;
}
