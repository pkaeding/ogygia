/** The parts of a southern temple cut from the rock: moulded walls on a stepped plan, storeys with little shrines along their edges, and the domed top. Metres, foot at y = 0. */
import * as THREE from 'three';
import { FACE, PLINTH, ROOF, TOWER, X0, ZW } from '../../core/kailasa';
import { stone, type StoneLook } from '../../engine/dress';
import { merge, put, tint } from '../../engine/stones';
import { extend } from '../derinkuyu/cave';

/** 0 is today's worn stone; 1 is our guess at the temple in fresh white plaster. */
export const WHITE = { value: 0 };
export interface BasaltLook extends StoneLook { /** Depth of the chisel strokes, 0..1. */ chisel?: number; /** How much old plaster still clings, 0..1. Below 0: never plastered. */ plaster?: number }
/** Dark basalt with the strokes of a pointed chisel, and scraps of old white plaster. */
export function basalt({ chisel = 0.6, plaster = 0.16, ...look }: BasaltLook = {}): THREE.MeshStandardMaterial {
  return extend(stone({ colour: '#96816b', contrast: 0.5, size: 2.6, bump: 0.02, growth: '#4a4238', grown: 0.27, streaks: 0.42, ...look }), 'basalt', { uWhite: WHITE, uCutter: { value: new THREE.Vector2(chisel, plaster) } }, (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uWhite; uniform vec2 uCutter; vec2 cutW = vec2(0.);')
      .replace('#include <roughnessmap_fragment>', /* glsl */ `{ float d = length(vWorld - cameraPosition), up = abs(vWorldN.y), side = abs(vWorldN.x) > abs(vWorldN.z) ? vWorld.z : vWorld.x, near = 1. / (1. + d * d * .0035), mid = 1. / (1. + d * .016);
  vec2 q = vec2(side, vWorld.y) + (texture2D(uNoise, vec2(side, vWorld.y) * .05).rg - .5) * .8; float row = floor(q.y / .55), lean = mix(.75, 1.25, fract(sin(row * 12.7) * 437.5)); float u = q.x + q.y * lean, w = fract(u / .085 + sin(row * 3.) * 9.);
  float brk = smoothstep(.35, .6, texture2D(uNoise, vec2(floor(u / .085) * .137, q.y * .9)).g); cutW = vec2((w - .5) * brk * near, brk) * (1. - smoothstep(.55, .85, up));
  diffuseColor.rgb *= 1. + uCutter.x * cutW.x * .75; diffuseColor.rgb *= 1. - uCutter.x * .22 * mid * (1. - up) * smoothstep(.82, 1., abs(fract(q.y / .55) - .5) * 2.);
  float cling = texture2D(uNoise, vec2(side, vWorld.y) * .043 + .31).r * .62 + texture2D(uNoise, vec2(side * 1.3, vWorld.y) * .31).g * .38, bare = 1. - max(uCutter.y, 0.) * .62; float old = uCutter.y > 0. ? smoothstep(bare, bare + .16, cling + .1 * (1. - up)) * .5 : 0., fresh = uCutter.y > -.5 ? uWhite * smoothstep(.1, .22, cling + (uWhite - 1.) * .6 + .1) : 0.;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.6, .52, .41) * (.75 + .5 * vColor.r) , old); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.74, .725, .69) * (.3 + .7 * min(vColor.r, 1.1)) * (.8 + .4 * cling), fresh); cutW.x *= 1. - max(old, fresh); }
#include <roughnessmap_fragment>`)
      .replace('#include <lights_physical_fragment>', /* glsl */ `{ vec3 t = abs(vWorldN.x) > abs(vWorldN.z) ? vec3(0., 0., 1.) : vec3(1., 0., 0.); normal = normalize(normal + (viewMatrix * vec4(t, 0.)).xyz * cutW.x * uCutter.x * .55); }\n#include <lights_physical_fragment>`);
  });
}

type P2 = readonly [number, number];
/** A rectangle whose sides step outwards towards the middle, as [share of the side, how far out]. Runs anticlockwise seen from above. */
export function stepped(a: number, b: number, bays: readonly P2[] = []): P2[] {
  const side = (l: number): P2[] => { const o: P2[] = [[-l, 0]]; let was = 0; for (const [f, d] of bays) { o.push([-l * f, was], [-l * f, d]); was = d; } for (const [f] of [...bays].reverse()) { const i = bays.findIndex((q) => q[0] === f); o.push([l * f, bays[i]![1]], [l * f, i ? bays[i - 1]![1] : 0]); } return o; };
  const s = side(a), e = side(b);
  return [...s.map(([u, d]) => [u, b + d] as const), ...e.map(([u, d]) => [a + d, -u] as const), ...s.map(([u, d]) => [-u, -b - d] as const), ...e.map(([u, d]) => [-a - d, u] as const)];
}
export const round = (r: number, n: number, turn = 0): P2[] => Array.from({ length: n }, (_, i) => { const a = -((i + turn) / n) * Math.PI * 2; return [Math.cos(a) * r, Math.sin(a) * r] as const; });
/** Sweeps a profile of [out, up, shade] round a plan. */
export function moulded(plan: readonly P2[], profile: readonly (readonly [number, number, number?])[], { cap = true, scale }: { cap?: boolean; /** Shrinks the plan with height instead of stepping in, for domes. */ scale?: boolean } = {}): THREE.BufferGeometry {
  const n = plan.length, pos: number[] = [], col: number[] = [];
  const nor = plan.map((p, i) => { const q = plan[(i + 1) % n]!, l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l] as const; });
  const out = plan.map((_, i) => { const a = nor[(i + n - 1) % n]!, b = nor[i]!, k = 1 + a[0] * b[0] + a[1] * b[1]; return [(a[0] + b[0]) / Math.max(k, 0.2), (a[1] + b[1]) / Math.max(k, 0.2)] as const; });
  const at = (i: number, k: number) => { const [d, y] = profile[k]!, p = plan[i % n]!, o = out[i % n]!; return scale ? [p[0] * d, y, p[1] * d] : [p[0] + o[0] * d, y, p[1] + o[1] * d]; };
  const tri = (a: number[], b: number[], c: number[], s: number[]) => { pos.push(...a, ...b, ...c); for (const v of s) col.push(v, v, v); };
  for (let k = 0; k < profile.length - 1; k++) for (let i = 0; i < n; i++) {
    const a = at(i, k), b = at(i + 1, k), c = at(i + 1, k + 1), d = at(i, k + 1), s0 = profile[k]![2] ?? 1, s1 = profile[k + 1]![2] ?? 1; tri(a, b, c, [s0, s0, s1]); tri(a, c, d, [s0, s1, s1]);
  }
  if (cap) { const k = profile.length - 1, y = profile[k]![1], s = profile[k]![2] ?? 1, tris = THREE.ShapeUtils.triangulateShape(plan.map((_, i) => { const q = at(i, k); return new THREE.Vector2(q[0], q[2]); }), []); for (const t of tris) { const [a, b, c] = t.map((i) => at(i, k)) as [number[], number[], number[]], w = (b[2]! - a[2]!) * (c[0]! - a[0]!) - (b[0]! - a[0]!) * (c[2]! - a[2]!); if (w > 0) tri(a, b, c, [s, s, s]); else tri(a, c, b, [s, s, s]); void y; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.computeVertexNormals(); return g;
}
export const slab = (w: number, h: number, d: number, x = 0, y = 0, z = 0, shade = 1) => tint(new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z).toNonIndexed(), shade);
/** The base: plinth, round moulding, recess with a shadow, lip. */
const base = (h: number, out = 0.5): [number, number, number?][] => [[out, 0, 0.75], [out, h * 0.2], [out * 0.7, h * 0.24, 0.8], [out * 0.78, h * 0.34], [out * 0.78, h * 0.42], [out * 0.6, h * 0.5, 0.75], [0.02, h * 0.52, 0.5], [0.02, h * 0.74, 0.62], [out * 0.62, h * 0.77, 0.7], [out * 0.62, h * 0.93], [0, h, 0.8]];
/** The drooping eave, dark underneath. */
const eave = (y: number, out: number, t = 0.55): [number, number, number?][] => [[0.02, y, 0.6], [out * 0.2, y + 0.02, 0.45], [out, y - t * 0.12, 0.42], [out * 1.04, y + t * 0.06, 0.95], [out * 0.9, y + t * 0.42], [out * 0.55, y + t * 0.82], [out * 0.2, y + t, 1.05]];

export interface Bits { solid: THREE.BufferGeometry[]; /** Doorways and windows: nearly black. */ dark: THREE.BufferGeometry[]; /** Spots for the horseshoe arches on the eaves. */ kudu: THREE.Matrix4[]; /** Spots for figures in relief: place, facing and height. */ figures: { x: number; y: number; z: number; turn: number; size: number }[] }
export const bits = (): Bits => ({ solid: [], dark: [], kudu: [], figures: [] });
export function join(into: Bits, b: Bits, x: number, y: number, z: number, turn = 0): void {
  const m = new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationY((-turn * Math.PI) / 180)), a = (turn * Math.PI) / 180;
  for (const g of b.solid) into.solid.push(g.applyMatrix4(m)); for (const g of b.dark) into.dark.push(g.applyMatrix4(m)); for (const k of b.kudu) into.kudu.push(m.clone().multiply(k));
  for (const f of b.figures) into.figures.push({ ...f, x: x + f.x * Math.cos(a) - f.z * Math.sin(a), z: z + f.x * Math.sin(a) + f.z * Math.cos(a), y: y + f.y, turn: f.turn + turn });
}
/** Runs along the straight pieces of a plan: middle, length, and the way it faces (degrees clockwise from south-facing). */
function faces(plan: readonly P2[]): { x: number; z: number; l: number; turn: number; nx: number; nz: number }[] {
  return plan.map((p, i) => { const q = plan[(i + 1) % plan.length]!, dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l; return { x: (p[0] + q[0]) / 2, z: (p[1] + q[1]) / 2, l, nx, nz, turn: (Math.atan2(-nx, nz) * 180) / Math.PI }; });
}
/** A storey of wall with base, pilasters, figures and a deep eave with arches on it. */
export function storey(plan: readonly P2[], h: number, { foot = 0.9, out = 0.75, figures = true, doors = [] as readonly [side: 'w' | 'e' | 'n' | 's', width: number, high: number][] } = {}): Bits {
  const b = bits(), top = h - 0.55; b.solid.push(moulded(plan, [...base(foot), [0, foot, 0.8], [0, foot + (top - foot) * 0.5], [0, top - 0.1, 0.72], ...eave(top, out)]));
  for (const f of faces(plan)) {
    if (f.l < 0.9) continue; const n = Math.max(1, Math.round(f.l / 1.5)), wh = top - foot;
    for (let i = 0; i <= n; i++) { const s = (i / n - 0.5) * (f.l - 0.32), x = f.x - f.nz * -s, z = f.z - f.nx * s; const p = [slab(0.26, wh, 0.2, 0, foot, 0.06, 0.98), slab(0.42, 0.13, 0.32, 0, foot + wh * 0.8, 0.08), slab(0.34, 0.16, 0.26, 0, foot + wh * 0.72, 0.07, 0.85), slab(0.62, 0.16, 0.34, 0, foot + wh - 0.16, 0.08, 0.9)]; for (const g of p) b.solid.push(put(g, x, 0, z, f.turn)); }
    const kn = Math.max(1, Math.round(f.l / 1.25)); for (let i = 0; i < kn; i++) { const s = ((i + 0.5) / kn - 0.5) * f.l; b.kudu.push(new THREE.Matrix4().makeTranslation(f.x + f.nz * s + f.nx * out * 0.86, top + 0.2, f.z - f.nx * s + f.nz * out * 0.86).multiply(new THREE.Matrix4().makeRotationY((-f.turn * Math.PI) / 180))); }
    const side = f.nx < -0.5 ? 'w' : f.nx > 0.5 ? 'e' : f.nz < 0 ? 'n' : 's', door = doors.find((d) => d[0] === side && f.l > d[1] + 0.3 && Math.abs(side === 'w' || side === 'e' ? f.z : f.x) < 0.1);
    if (door) { b.dark.push(put(slab(door[1], door[2], 0.1, 0, foot, 0.24, 1), f.x, 0, f.z, f.turn)); for (const s of [-1, 1]) b.solid.push(put(slab(0.28, door[2] + 0.2, 0.5, (s * (door[1] + 0.28)) / 2, foot, 0.1), f.x, 0, f.z, f.turn)); b.solid.push(put(slab(door[1] + 0.9, 0.3, 0.6, 0, foot + door[2], 0.1), f.x, 0, f.z, f.turn)); }
    else if (figures && f.l > 1.3 && wh > 1.5) for (let i = 0; i < n; i++) { if (n > 2 && i % 2) continue; const s = ((i + 0.5) / n - 0.5) * (f.l - 0.32); b.figures.push({ x: f.x + f.nz * s + f.nx * 0.05, y: foot + wh * 0.06, z: f.z - f.nx * s + f.nz * 0.05, turn: f.turn, size: Math.min(1.25, (wh * 0.66) / 1.75) }); }
  }
  return b;
}
/** A little square shrine with a domed roof. */
export const kuta = (w: number): THREE.BufferGeometry[] => { const h = w * 0.5; return [moulded(stepped(h, h), [[0, 0, 0.8], [0, w * 0.5], [w * 0.16, w * 0.5, 0.5], [w * 0.14, w * 0.62], [-w * 0.08, w * 0.72, 0.8], [-w * 0.08, w * 0.82, 0.6], [w * 0.1, w * 0.84, 0.6]]), moulded(stepped(h, h, [[0.6, 0.04 * w]]), [[1.14, w * 0.84, 0.8], [1.2, w * 0.95], [1.02, w * 1.18], [0.66, w * 1.4], [0.2, w * 1.52], [0.16, w * 1.62, 0.8], [0.1, w * 1.76]], { scale: true })]; };
/** A long shrine with a barrel roof, along x. */
export const sala = (l: number, w: number): THREE.BufferGeometry[] => { const h = w * 0.5, s = new THREE.Shape(); for (let i = 0; i <= 10; i++) { const a = Math.PI * (i / 10), x = Math.cos(a) * h * 1.2, y = w * 0.84 + Math.sin(a) ** 0.8 * w * 0.72; if (i) s.lineTo(x, y); else s.moveTo(x, y); } const e = tint(new THREE.ExtrudeGeometry(s, { depth: l + w * 0.2, bevelEnabled: false, steps: 1 }).rotateY(Math.PI / 2).translate(-l / 2 - w * 0.1, 0, 0)); const g = e.index ? e.toNonIndexed() : e;
  return [moulded(stepped(l / 2, h), [[0, 0, 0.8], [0, w * 0.5], [w * 0.16, w * 0.5, 0.5], [w * 0.14, w * 0.62], [-w * 0.08, w * 0.72, 0.8], [-w * 0.08, w * 0.84, 0.6]]), g, slab(l * 0.8, w * 0.14, w * 0.1, 0, w * 1.52, 0)]; };
/** Little shrines set along the edge of a roof: square ones at the corners, long ones between. */
export function garland(a: number, b: number, w: number, mid = 1): THREE.BufferGeometry[] {
  const g: THREE.BufferGeometry[] = []; for (const x of [-1, 1]) for (const z of [-1, 1]) g.push(...kuta(w).map((q) => put(q, x * (a - w * 0.5), 0, z * (b - w * 0.5))));
  for (const [half, off, turn] of [[a, b, 0], [b, a, 90]] as const) { const room = 2 * half - 2 * w, l = (room / mid) * 0.72; if (l > w * 0.7) for (const s of [-1, 1]) for (let i = 0; i < mid; i++) { const u = ((i + 0.5) / mid - 0.5) * room; g.push(...sala(Math.max(l - w * 0.2, w), w * 0.92).map((q) => (turn ? put(q, s * (off - w * 0.5), 0, u, 90) : put(q, u, 0, s * (off - w * 0.5))))); } }
  return g;
}
const lift = (g: THREE.BufferGeometry[], x: number, y: number, z: number) => g.map((q) => put(q, x, y, z));

/** The great tower: three storeys, a neck and an eight-sided dome. */
function tower(): Bits {
  const b = bits(), y0 = PLINTH;
  join(b, storey(stepped(7.0, 7.0, [[0.74, 0.35], [0.36, 0.75]]), 6.9, { foot: 1.3, out: 0.95 }), 0, y0, 0); b.solid.push(...lift(garland(6.7, 6.7, 2.0, 1), 0, y0 + 6.9, 0));
  join(b, storey(stepped(5.2, 5.2, [[0.7, 0.3], [0.34, 0.6]]), 4.5, { foot: 0.7, out: 0.7 }), 0, y0 + 6.9, 0); b.solid.push(...lift(garland(5.0, 5.0, 1.55, 1), 0, y0 + 11.4, 0));
  join(b, storey(stepped(3.75, 3.75, [[0.62, 0.35]]), 3.7, { foot: 0.5, out: 0.6 }), 0, y0 + 11.4, 0); b.solid.push(...lift(garland(3.6, 3.6, 1.15, 1), 0, y0 + 15.1, 0));
  const oct = round(1, 8, 0.5), y = y0 + 15.1;
  b.solid.push(moulded(oct, [[2.6, y, 0.7], [2.6, y + 0.35], [2.15, y + 0.5, 0.7], [2.15, y + 1.35, 0.6], [3.0, y + 1.45, 0.5], [3.35, y + 1.55, 0.9], [3.45, y + 1.95], [3.3, y + 2.6], [2.9, y + 3.35], [2.25, y + 4.05], [1.45, y + 4.55], [0.75, y + 4.8, 0.85]], { scale: true }));
  for (let i = 0; i < 4; i++) { const a = i * 90, s = new THREE.Shape(); s.absarc(0, 0, 1.05, -0.5, Math.PI + 0.5, false); const g = new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: false }).translate(0, y + 2.75, 2.75); b.solid.push(put(tint(g.index ? g.toNonIndexed() : g, 1), 0, 0, 0, a)); b.dark.push(put(slab(0.7, 0.9, 0.08, 0, y + 2.35, 3.26), 0, 0, 0, a)); }
  // The vase on the top, up to 96 feet.
  b.solid.push(tint(new THREE.LatheGeometry(([[0.8, 0], [0.9, 0.2], [0.45, 0.35], [0.75, 0.75], [0.7, 1.05], [0.28, 1.3], [0.36, 1.42], [0.1, 1.62], [0, TOWER.top - y - 4.8]] as const).map(([r, h]) => new THREE.Vector2(r, h)), 16).translate(0, y + 4.8, 0).toNonIndexed()));
  return b;
}
/** One of the five small shrines on the terrace. */
function shrine(): Bits { const b = bits(); join(b, storey(stepped(1.75, 1.75, [[0.5, 0.18]]), 3.2, { foot: 0.6, out: 0.45, doors: [['w', 0.9, 1.7]] }), 0, 0, 0); b.solid.push(...lift(garland(1.6, 1.6, 0.8, 1), 0, 3.2, 0), moulded(round(1, 8, 0.5), [[0.75, 3.2, 0.7], [0.75, 4.1, 0.6], [1.15, 4.2, 0.8], [1.2, 4.5], [0.85, 5.05], [0.3, 5.4], [0.12, 5.6]], { scale: true })); return b; }
/** An open porch of four pillars. */
function porch(a: number, d: number, h: number): Bits {
  const b = bits(); b.solid.push(slab(a * 2, 0.6, d, 0, 0, 0, 0.9), moulded(stepped(a + 0.1, d / 2 + 0.1), [[0, h - 1.2, 0.5], ...eave(h - 0.7, 0.8), [0.1, h, 1]]), ...lift(garland(a, d / 2, 0.8, 1), 0, h, 0));
  b.dark.push(slab(a * 1.6, h - 1.4, d * 0.5, 0, 0.5, -d * 0.1));
  for (const x of [-1, 1]) for (const z of [-1, 1]) b.solid.push(...lift(pillar(0.95, h - 1.7), x * (a - 0.55), 0.6, z * (d / 2 - 0.55)));
  for (const s of [-1, 1]) b.solid.push(slab(0.3, 1.1, d * 0.7, s * (a - 0.2), 0.6, 0)); return b;
}
/** A square pillar with a cushion head. */
export const pillar = (w: number, h: number): THREE.BufferGeometry[] => { const s = w / 2; return [moulded(stepped(s, s), [[0.06, 0, 0.7], [0.06, h * 0.1], [0, h * 0.13], [0, h * 0.62], [-0.07, h * 0.65, 0.7], [-0.07, h * 0.68, 0.7]], { cap: false }), moulded(round(1, 12), [[s * 0.8, h * 0.68, 0.7], [s * 1.12, h * 0.75], [s * 1.16, h * 0.8], [s * 0.85, h * 0.87, 0.7], [s * 1.25, h * 0.89, 0.8], [s * 1.25, h * 0.93]], { scale: true }), slab(w * 1.9, h * 0.07, w * 1.05, 0, h * 0.93, 0, 0.85)]; };
/** A free-standing pillar, more than 15 metres tall in the guides. */
function banner(): THREE.BufferGeometry[] { return [moulded(stepped(1.05, 1.05, [[0.6, 0.12]]), [...base(1.7, 0.35), [0, 1.7, 0.8], [0, 5.1], [0.18, 5.2, 0.6], [0.18, 5.5], [-0.12, 5.7, 0.7], [-0.12, 8.4], [0.12, 8.5, 0.6], [0.12, 8.85], [-0.2, 9.05, 0.7], [-0.2, 11.6], [0.14, 11.8, 0.6], [0.2, 12.2], [-0.1, 12.5]]), moulded(round(1, 12), [[0.75, 12.5, 0.7], [1.2, 13.1], [1.15, 13.6], [0.7, 14, 0.7], [1.05, 14.1, 0.8], [1.05, 14.45]], { scale: true }), slab(1.7, 0.4, 1.7, 0, 14.45, 0), moulded(round(1, 8), [[0.5, 14.85], [0.42, 15.1]], { scale: true })]; }

export function temple(): Bits {
  const b = bits(), S = b.solid;
  // The solid platform. Its middle band is left plain for the elephants.
  const deck = (x0: number, x1: number, half: number, bays: P2[] = []) => { const p = stepped((x1 - x0) / 2, half, bays); S.push(put(moulded(p, [[0.55, 0, 0.7], [0.55, 0.7], [0.4, 0.85, 0.8], [0.4, 1.15], [0.05, 1.25, 0.6], [-0.35, 1.3, 0.45], [-0.35, 4.6, 0.5], [0.2, 4.75, 0.5], [0.35, 4.9, 0.8], [0.35, 5.3], [0.1, 5.45, 0.7], [0, 5.5, 0.62], [0, 6.6, 0.75], ...eave(6.75, 0.65, 0.5), [0.1, PLINTH - 0.4, 0.9], [0.1, PLINTH]]), (x0 + x1) / 2, 0, 0)); };
  deck(-8, 11.5, 8.8); deck(11, 35.4, 13); deck(-1.6, 4.6, 12.6); deck(-12.6, -7, 3.3);
  // The hall, sixteen pillars inside, a porch on each open side.
  join(b, storey(stepped(9.3, 8.7, [[0.75, 0.25]]), ROOF - PLINTH - 0.9, { foot: 1.1, out: 0.9 }), 1.6, PLINTH, 0); S.push(...lift(garland(9.1, 8.5, 1.25, 3), 1.6, ROOF - 0.9, 0));
  // Its flat roof has a lotus in rings, and four lions, added in index.ts.
  S.push(put(moulded(round(1, 32), [[4.6, 0, 0.8], [4.6, 0.25], [4.1, 0.3, 0.7], [4.1, 0.5], [3.2, 0.55, 0.7], [3.2, 0.8], [2.2, 0.85, 0.7], [2.1, 1.15], [1.1, 1.2, 0.7], [1, 1.7], [0.4, 1.9, 0.8], [0.3, 2.3]], { scale: true }), 1.6, ROOF - 0.9, 0));
  join(b, porch(2.7, 4.2, 6.1), -10.2, PLINTH, 0, 90); join(b, porch(2.7, 3.4, 5.6), 1.5, PLINTH, -10.7, 180); join(b, porch(2.7, 3.4, 5.6), 1.5, PLINTH, 10.7);
  // The waist between hall and tower.
  join(b, storey(stepped(3.4, 4.5), 6.7, { foot: 1.1, out: 0.7, figures: false }), 13.6, PLINTH, 0); S.push(...lift(garland(3.2, 4.3, 1.1, 1), 13.6, PLINTH + 6.7, 0));
  join(b, tower(), TOWER.x, 0, 0); for (const [x, z] of [[16, -11.1], [16, 11.1], [29, -11.1], [29, 11.1], [33.4, 0]] as const) join(b, shrine(), x, PLINTH, z);
  // Nandi's pavilion on its solid storey, with bridges fore and aft.
  { const p = stepped(4.1, 4.1, [[0.6, 0.35]]); join(b, storey(p, PLINTH, { foot: 1.6, out: 0.8 }), -21.5, 0, 0); join(b, storey(stepped(3.6, 3.6, [[0.6, 0.3]]), 5.4, { foot: 0.7, out: 0.75, doors: [['w', 1.7, 2.8], ['e', 1.7, 2.8], ['n', 1.4, 2.2], ['s', 1.4, 2.2]], figures: false }), -21.5, PLINTH, 0); S.push(...lift(garland(3.5, 3.5, 1.0, 1), -21.5, PLINTH + 5.4, 0)); }
  for (const [x0, x1] of [[-17.6, -12.2], [X0 + 4.6, -25.2]] as const) S.push(slab(x1 - x0, 0.9, 3.4, (x0 + x1) / 2, PLINTH - 0.9, 0, 0.9), slab(x1 - x0, 0.8, 0.35, (x0 + x1) / 2, PLINTH, 1.6), slab(x1 - x0, 0.8, 0.35, (x0 + x1) / 2, PLINTH, -1.6));
  for (const z of [-12, 12]) S.push(...lift(banner(), -21.5, 0, z));
  // The gate: a passage below, a room above, and a screen of rock to either side.
  { const x = (FACE + X0 + 5) / 2, l = (X0 + 5 - FACE) / 2; for (const s of [-1, 1]) join(b, storey(stepped(l, 2.35), 5.2, { foot: 0.9, out: 0.5 }), x, 0, s * 4.05); join(b, storey(stepped(l - 0.3, 5.6, [[0.4, 0.3]]), 4.0, { foot: 0.6, out: 0.6, doors: [['w', 1.6, 2.1], ['e', 1.6, 2.1]] }), x, 5.2, 0); S.push(slab(l * 2, 0.7, 4, x, 4.5, 0, 0.6), ...lift(garland(l - 0.5, 5.4, 0.9, 2), x, 9.2, 0));
    for (const s of [-1, 1]) { const w = ZW + 2 - 6; const g = storey(stepped(1.1, w / 2), 6.6, { foot: 0.9, out: 0.5 }); join(b, g, FACE + 1.3, 0, s * (6.2 + w / 2)); for (let i = 0; i < 13; i++) S.push(...lift(kuta(0.9), FACE + 1.3, 6.6, s * (7 + i * 1.45))); } }
  return b;
}
export function arch(): THREE.BufferGeometry { const s = new THREE.Shape(); s.absarc(0, 0, 0.24, -0.7, Math.PI + 0.7, false); const h = new THREE.Path(); h.absarc(0, 0.01, 0.12, 0, Math.PI * 2, true); s.holes.push(h); const g = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false, curveSegments: 6 }); return tint(g.index ? g.toNonIndexed() : g); }
export { merge };
