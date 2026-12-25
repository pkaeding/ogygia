/** The four faces of Hathor on top of a column: as they were cut, and as they are now. The modelling is ours, after photographs. */
import * as THREE from 'three';
import { rng } from '../../core/rng';
import { clamp, smooth } from '../../core/vec';
import { stone } from '../../engine/dress';
import { merge, tint } from '../../engine/stones';
import { extend } from '../derinkuyu/cave';
import { fresh } from '../osireion/art';
import { maskPaint } from './art';
import { box, cornice } from './parts';

const dome = (x: number, y: number): number => Math.sqrt(Math.max(0, 1 - x * x - y * y)), g2 = (a: number, w: number): number => Math.exp(-((a / w) ** 2));
/** How far the carving stands out, in units of the capital's width. x from 0 to 1 across, v from 0 at the foot to 1. */
function relief(x: number, v: number, hacked: number, n: (a: number, b: number) => number): number {
  const s = Math.abs(x - 0.5), cx = 0.315 + 0.035 * smooth(0.6, 0.05, v), r = 0.105 + 0.055 * smooth(0.5, 0.02, v), lock = v < 0.66 ? 0.125 * (1 + 0.55 * smooth(0.45, 0.02, v)) * Math.sqrt(Math.max(0, 1 - ((s - cx) / r) ** 2)) : 0;
  const cap = 0.1 * dome((x - 0.5) / 0.47, (v - 0.56) / 0.44) ** 0.6, groove = 0.0045 * Math.sin((s * 6.28) / 0.024), wig = Math.max(lock, v > 0.42 ? cap : 0) + (s > 0.24 || v > 0.84 ? groove : 0);
  const dx = (x - 0.5) / 0.243, dy = (v - 0.49) / (v < 0.49 ? 0.31 : 0.36), q = dome(dx, dy); let face = q > 0 ? 0.045 + 0.125 * q ** 0.75 : 0;
  if (q > 0) { const whole = 0.052 * g2(x - 0.5, 0.021) * smooth(0.62, 0.42, v) * smooth(0.375, 0.405, v) + 0.012 * g2(s - 0.024, 0.014) * g2(v - 0.408, 0.014) - 0.024 * g2(s - 0.105, 0.062) * g2(v - 0.555, 0.036) + 0.016 * g2(s - 0.105, 0.045) * g2(v - 0.56, 0.018) + 0.01 * g2(s - 0.12, 0.08) * g2(v - 0.63, 0.014) + 0.017 * g2(x - 0.5, 0.058) * (g2(v - 0.345, 0.014) + g2(v - 0.318, 0.014)) - 0.012 * g2(x - 0.5, 0.06) * g2(v - 0.332, 0.005) + 0.014 * g2(x - 0.5, 0.05) * g2(v - 0.235, 0.035) + 0.01 * g2(s - 0.12, 0.05) * g2(v - 0.41, 0.06);
    const bite = hacked * smooth(1.05, 0.72, Math.hypot(dx * 1.05, (v - 0.5) / 0.25)); face = (face + whole) * (1 - bite) + bite * (0.055 + 0.05 * n(x, v)); }
  const ear = 0.15 * dome((s - 0.335) / 0.085, (v - 0.57 - (s - 0.335) * 0.25) / 0.05) ** 0.6 * (1 - hacked * 0.75);
  return Math.max(wig, face, ear);
}
/** Width and height of one side, metres. */
export const FACE = { w: 2.9, h: 3.1 } as const;
export function mask(hacked: number, seed: string, nx: number, ny: number): THREE.BufferGeometry {
  const r = rng(seed), waves = Array.from({ length: 9 }, () => [6 + r() * 34, 6 + r() * 34, r() * 6.28] as const), n = (a: number, b: number) => clamp(0.5 + waves.reduce((t, [p, q, f]) => t + Math.sin(a * p + b * q + f), 0) * 0.16, 0, 1);
  const g = new THREE.PlaneGeometry(FACE.w, FACE.h, nx, ny), p = g.getAttribute('position'), c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const x = p.getX(i) / FACE.w + 0.5, v = p.getY(i) / FACE.h + 0.5, edge = x < 0.001 || x > 0.999 || v < 0.001; const h = edge ? 0 : relief(x, v, hacked, n) * FACE.w; p.setZ(i, h + FACE.w / 2 - 0.13); const raw = hacked * smooth(1.15, 0.85, Math.hypot((x - 0.5) / 0.235, (v - 0.49) / 0.28)); c.set([1 - raw * 0.02, 1 - raw * 0.03, 1 - raw * 0.06], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); return g;
}
export interface Capitals { cut: THREE.BufferGeometry; now: THREE.BufferGeometry; skin: THREE.MeshStandardMaterial; core: THREE.BufferGeometry }
/** Geometry for one column's head, foot at 0. */
export function capitals(low: boolean): Capitals {
  const nx = low ? 24 : 44, ny = low ? 28 : 52, four = (h: (i: number) => number, seed: string) => merge([0, 1, 2, 3].map((i) => mask(h(i), `${seed}${i}`, nx, ny).rotateY((i * Math.PI) / 2).translate(0, FACE.h / 2, 0)));
  const skin = extend(stone({ colour: '#ffffff', contrast: 0.3, size: 1.1, bump: 0.012 }), 'mask', { uFresh: fresh }, (s) => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uFresh;').replace('#include <map_fragment>', `#include <map_fragment>
{ float raw = clamp((1. - vColor.r) * 50., 0., 1.); vec3 bare = mix(vec3(.62, .515, .375), vec3(.5, .4, .275), raw); float wear = texture2D(uNoise, vWorld.xy * .43 + vWorld.zx * .37).r * .6 + texture2D(uNoise, vWorld.xy * 1.9 + vWorld.zz * 1.3).g * .4; diffuseColor.rgb = mix(bare * (.75 + .3 * diffuseColor.g), diffuseColor.rgb, smoothstep(wear - .2, wear + .2, uFresh * 1.35) * (1. - raw)); }`); }); skin.map = maskPaint(low ? 512 : 1024);
  const red = new THREE.Color('#7a3524'), under = tint(new THREE.BoxGeometry(FACE.w - 0.3, 0.1, FACE.w - 0.3).translate(0, 0.06, 0), red), t = FACE.h, side = (y: number, h: number, half: number) => [0, 1, 2, 3].map((k) => cornice(-half, half, y, half, h, half).rotateY((k * Math.PI) / 2));
  const core = merge([under, box(-1.3, 1.3, 0.1, t, -1.3, 1.3, 0.9), ...side(t - 0.02, 0.42, 1.36), box(-1.02, 1.02, t + 0.38, t + 1.85, -1.02, 1.02), ...[0, 1, 2, 3].flatMap((k) => [box(-1.02, -0.78, t + 0.4, t + 1.85, 1.0, 1.12, 1.05), box(0.78, 1.02, t + 0.4, t + 1.85, 1.0, 1.12, 1.05), box(-0.5, 0.5, t + 0.45, t + 1.35, 1.0, 1.07, 0.9), box(-0.6, 0.6, t + 1.35, t + 1.5, 1.0, 1.14, 1.1), box(-0.09, 0.09, t + 0.45, t + 1.12, 1.05, 1.16, 1.15), box(-0.17, 0.17, t + 0.8, t + 1.1, 1.05, 1.14, 1.15)].map((g) => g.rotateY((k * Math.PI) / 2)))]);
  return { cut: four(() => 0, 'whole'), now: four((i) => [1, 0.86, 0.97, 0.8][i]!, 'hack'), skin, core };
}
