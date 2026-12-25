/** The living rock: pit, ring, hole and channel as one formula, negative in stone. Pit axes, as in src/core/karahan-tepe.ts. */
import * as THREE from 'three';
import { ELEVENTH, PILLARS, PIT, RING, outside } from '../../core/karahan-tepe';
import { ball, blend, box, carve, rod, surfaceNet } from '../../core/nets';
import { smooth } from '../../core/vec';
import { stone, type StoneLook } from '../../engine/dress';
import { extend } from '../derinkuyu/cave';

export type Solid = (x: number, y: number, z: number) => number;
export type P3 = [number, number, number];
/** The surface of the hill round the dig, over the pit's floor. It falls away beyond the ring. */
export const top = (x: number, z: number): number => PIT.deep + 0.05 * Math.sin(x * 1.1 + z * 0.4) + 0.04 * Math.sin(z * 1.7 - x * 0.6) - 1.72 * smooth(-5, -26, z) - 0.05 * smooth(4, 13, Math.abs(x)) * smooth(-4, -12, z) - 2.5 * smooth(1.1, 3.5, outside(x, z) + 0.45 * Math.sin(x * 0.9 + z * 0.35) + 0.25 * Math.sin(z * 1.9 - x * 0.7));
/** The snake of a channel: over the rock from the north, and down into the pit beside the head. */
const CHANNEL: [number, number][] = Array.from({ length: 34 }, (_, i) => { const t = i / 33, a = Math.sin(t * 15) * 0.34 * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, t * 1.15))); return [-6.1 + t * 4.35 + a * 0.55, 5.5 - t * 3.45 + a * 0.83]; });
const inChannel = (x: number, z: number): number => { let d = 9; for (let i = 1; i < CHANNEL.length; i++) { const [a, b] = CHANNEL[i - 1]!, [c, e] = CHANNEL[i]!, u = c - a, v = e - b, t = Math.min(1, Math.max(0, ((x - a) * u + (z - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, z - b - v * t)); } return d; };
const STEPS = 8, STAIR = { z: -0.35, from: -2.75, run: 0.44 };
const pillars = (x: number, y: number, z: number): number => {
  let d = 9; for (const p of PILLARS) { const h = Math.hypot(x - p.x, z - p.z); if (h > p.r + 0.75) { d = Math.min(d, h - p.r - 0.08); continue; } const w = Math.sin(p.x * 9 + p.z * 5) * 0.05, X = x - p.x - w * (y / p.h), Z = z - p.z;
    // As photographs show them: thick, spread at the foot, worn, and flat on top. The tall ones wear a collar like a mushroom's.
    const q = Math.hypot(X, Z * 1.06), a = Math.atan2(Z, X), worn = 0.018 * Math.sin(a * 3 + p.x * 7) + 0.012 * Math.sin(y * 9 + a * 2 + p.z * 5), tall = p.h > 1.28, lean = p.h + 0.05 * Math.sin(p.x * 5) * (X / p.r) - 0.03 * (q / p.r) ** 2;
    const wide = p.r * (0.86 + 0.32 * Math.exp(-y / 0.22) + 0.06 * (1 - y / p.h)) + worn, shaft = Math.max(q - wide, y - lean); let one = shaft;
    if (tall) { const high = p.r * 1.05; one = blend(shaft, Math.hypot(Math.max(q - p.r * 1.12 - worn + 0.06, 0), Math.max(Math.abs(y - lean + high / 2) - high / 2 + 0.06, 0)) - 0.06, 0.03); }
    d = Math.min(d, one * 0.9); }
  return d;
};
/** A thin slab, broader than it is thick, bent near the top. */
export const eleventh: Solid = (x, y, z) => { const { x: a, z: b, h, r } = ELEVENTH, s = (t: number): P3 => [a + 0.05 * Math.sin(t * 4.2) + 0.13 * t ** 5, t * h, b]; z = b + (z - b) * 0.62; let d = 9; for (let i = 0; i < 6; i++) d = blend(d, rod([x, y, z], s(i / 6), s((i + 1) / 6), r * (1.1 - i * 0.05), r * (1.05 - i * 0.05)), 0.03); return Math.max(d, y - h); };
const pit = (x: number, z: number): number => { const e = Math.hypot(x / PIT.across, z / PIT.along), a = Math.atan2(z, x); return (e - 1) * 3.1 + 0.07 * Math.sin(a * 5 + 1) + 0.05 * Math.sin(a * 9); };
/** Air of the pit, the steps and the hole: negative where there is air. */
export const pitAir: Solid = (x, y, z) => {
  const rough = 0.02 * Math.sin(x * 5.1 + y * 3) * Math.sin(z * 4.3 - y * 2) + 0.012 * Math.sin(x * 11 + z * 9 + y * 7), d0 = pit(x, z) + 0.12 - 0.05 * y; let d = Math.max(d0, -y);
  // A low bench where the wall meets the floor, on the head's side.
  if (y < 0.7 && z > 0.6) d = Math.max(d, -Math.max(-(d0 + 0.32), y - 0.4));
  if (x < -2) for (let i = 0; i < STEPS; i++) d = Math.min(d, box(x - STAIR.from + (i + 1) * STAIR.run - 1.3, y - (i * PIT.deep) / STEPS - 3, z - STAIR.z, 1.3, 3, 0.46, 0.05));
  if (x < 6 && z > 2) { const g = 0.085 - inChannel(x, z); if (g > -0.2) d = blend(d, Math.max(-g, top(x, z) - 0.1 - y), 0.03); }
  if (z < -2) d = Math.min(d, box(x, y - PIT.hole.sill - PIT.hole.high / 2, z + 3.4, PIT.hole.wide / 2, PIT.hole.high / 2, 0.9, 0.05), box(x, y - PIT.hole.sill - PIT.hole.high / 2, z + 4.1, 0.56, 0.5, 0.6, 0.06));
  return Math.max(d, -pillars(x, y, z)) + rough;
};
export const NICHE = { a: 0.66, r: 11.15 };
const ringAir: Solid = (x, y, z) => {
  const dz = z - RING.z, q = Math.hypot(x, dz), a = Math.atan2(x, dz), e = q - RING.r + 0.05 * Math.sin(a * 11) + 0.04 * Math.sin(a * 23 + y * 2), f = RING.floor; let d = Math.max(e, f - y);
  d = Math.max(d, -Math.max(-(e + 1.45), y - f - 0.62), -Math.max(-(e + 0.5), y - f - 1.15));
  const u = (a - NICHE.a) * NICHE.r; if (Math.abs(u) < 2) d = Math.min(d, box(u, y - f - 2.0, q - 11.3, 0.95, 1.5, 0.75, 0.2)); return d;
};
export const solid: Solid = (x, y, z) => { const t = y - top(x, z); let air = 9; if (z > -5.2) air = pitAir(x, y, z); if (z < -2.4) air = Math.min(air, ringAir(x, y, z)); return carve(t * 0.95, air, 0.05); };
/** Where the visitor on foot may be: the pit and its steps, up to the rim. */
export const walk: Solid = (x, y, z) => Math.max(pitAir(x, y, z), headNear(x, y, z), -eleventh(x, y, z), x < -5.6 ? 1 : -1, z < -2.9 ? 1 : -1, y - 5.6, y > PIT.deep - 0.3 ? pit(x, z) - (x < -2.6 && Math.abs(z - STAIR.z) < 0.5 ? 3 : 0) : -9);
const headNear: Solid = (x, y, z) => -Math.min(ball(x - PIT.head.x, y - PIT.head.y, z - PIT.head.z, 0.24, 0.34, 0.28), rod([x, y, z], [0.05, 1.15, 2.2], [0.25, 0.95, 3.1], 0.15, 0.22));

/** How much sky reaches a spot, 0 to 1: less with depth in the pit, less in corners. */
function sky(f: Solid, deep: (x: number, y: number, z: number) => number, x: number, y: number, z: number, n: THREE.Vector3): number { let o = 0; for (const d of [0.1, 0.3, 0.75]) o += Math.min(1, Math.max(0, f(x + n.x * d, y + n.y * d, z + n.z * d) / d)); return deep(x, y, z) * (0.22 + 0.78 * Math.min(1, o / 2.5)); }
export const deepIn = (x: number, y: number, z: number): number => { const d = Math.max(0, top(x, z) - y); return z > -3.3 ? 0.13 + 0.87 * Math.exp(-d / 1.25) : z > -4 ? 0.6 : 0.55 + 0.45 * Math.exp(-d / 2.2); };
export type Paint = (x: number, y: number, z: number, n: THREE.Vector3) => [number, number, number] | number;
/** Meshes a solid, with smooth normals, a tint, and how much sky each spot sees. */
export function sculpt(f: Solid, lo: P3, hi: P3, step: number, { paint, deep = () => 1, soft = step * 0.6, light = f, crease = 0 }: { /** Darkens hollows this wide, as dust and shade do. */ crease?: number; paint?: Paint; deep?: (x: number, y: number, z: number) => number; soft?: number; /** What stands round it, for the shade in corners. */ light?: Solid } = {}): THREE.BufferGeometry {
  const net = surfaceNet(f, lo, hi, step), c = net.pos.length / 3, nor = new Float32Array(c * 3), col = new Float32Array(c * 3), see = new Float32Array(c), n = new THREE.Vector3(), e = soft;
  for (let i = 0; i < c; i++) { const x = net.pos[i * 3]!, y = net.pos[i * 3 + 1]!, z = net.pos[i * 3 + 2]!; n.set(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)); if (n.lengthSq() < 1e-12) n.set(0, 1, 0); n.normalize(); nor.set([n.x, n.y, n.z], i * 3); const p = paint?.(x, y, z, n) ?? 1; let q = 1; if (crease) { const w = crease, m = (f(x + w, y, z) + f(x - w, y, z) + f(x, y + w, z) + f(x, y - w, z) + f(x, y, z + w) + f(x, y, z - w)) / 6 - f(x, y, z); q = Math.min(1.12, Math.max(0.3, 0.98 + (m / w) * 2.4)); } col.set((typeof p === 'number' ? [p, p, p] : p).map((v) => v * q), i * 3); see[i] = sky(light, deep, x, y, z, n); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(net.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aSky', new THREE.BufferAttribute(see, 1)); g.setIndex(new THREE.BufferAttribute(net.index, 1)); return g;
}
/** Light thrown on from where the Sun strikes: place in the world, and strength. */
export const GLOW = { uShine: { value: new THREE.Vector4(0, 0, 0, 0) }, /** A second lamp, for the bowl of animals. */ uLamp: { value: new THREE.Vector4(0, 0, 0, 0) } };
/** Stone that knows how much sky it sees. Its geometry needs `aSky`. */
export function hewn(look: StoneLook): THREE.MeshStandardMaterial {
  return extend(stone(look), 'hewn', GLOW, (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aSky; varying float vSky;').replace('#include <project_vertex>', 'vSky = aSky;\n#include <project_vertex>').replace('vWorld = wPos.xyz;', 'vWorld = wPos.xyz; vSky = aSky;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSky; uniform vec4 uShine, uLamp;').replace('#include <lights_fragment_end>', /* glsl */ `#include <lights_fragment_end>
{ reflectedLight.indirectDiffuse *= vSky; vec3 wn = inverseTransformDirection(normal, viewMatrix);
  for (int i = 0; i < 2; i++) { vec4 at = i == 0 ? uShine : uLamp; if (at.w > 0.) { vec3 l = at.xyz - vWorld; float d2 = dot(l, l); reflectedLight.directDiffuse += diffuseColor.rgb * (i == 0 ? vec3(1., .66, .4) : vec3(1., .74, .5)) * at.w * (max(dot(wn, l) / sqrt(d2 + 1e-5), 0.) * .8 + .2) / ((i == 0 ? .5 : .02) + d2) * (.35 + .65 * min(vSky * 3., 1.)); } } }`);
  });
}
/** Gives any shape an even share of sky, so that it can wear hewn stone. */
export const bare = (g: THREE.BufferGeometry, see = 1): THREE.BufferGeometry => { g.setAttribute('aSky', new THREE.BufferAttribute(new Float32Array(g.getAttribute('position').count).fill(see), 1)); return g; };
