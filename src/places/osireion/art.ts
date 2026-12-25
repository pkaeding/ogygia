/** Painted relief, drawn by us in the Egyptian manner: figures, signs and borders. The signs are stand-ins, and spell nothing unless we say so. */
import * as THREE from 'three';
import { rng, type Rng } from '../../core/rng';
import { stone } from '../../engine/dress';
import { extend } from '../derinkuyu/cave';

export const INK = { red: '#a8472c', gold: '#d9a53a', blue: '#2d6391', green: '#4d8059', white: '#efe6d2', dark: '#2a2522', skin: '#a2512f', pale: '#d8a55a', ground: '#dccaa4', sky: '#6f9fb8' } as const;
type C2 = CanvasRenderingContext2D; type Pt = [number, number];
/** Draws on the paint and on the relief at once: the relief only needs to know where something is. */
export class Pen {
  constructor(readonly c: C2, readonly b: C2) {}
  fill(colour: string, pts: readonly Pt[], height = 1): void { for (const [g, s] of [[this.c, colour], [this.b, `rgb(${110 + height * 110},0,0)`]] as const) { g.fillStyle = s; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); } }
  blob(colour: string, x: number, y: number, a: number, b = a, turn = 0, height = 1): void { for (const [g, s] of [[this.c, colour], [this.b, `rgb(${110 + height * 110},0,0)`]] as const) { g.fillStyle = s; g.beginPath(); g.ellipse(x, y, a, b, turn, 0, 6.2832); g.fill(); } }
  line(colour: string, pts: readonly Pt[], w: number, height = 1, close = false): void { for (const [g, s] of [[this.c, colour], [this.b, `rgb(${110 + height * 110},0,0)`]] as const) { g.strokeStyle = s; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); g.stroke(); } }
  ring(colour: string, x: number, y: number, a: number, w: number): void { for (const [g, s] of [[this.c, colour], [this.b, 'rgb(220,0,0)']] as const) { g.strokeStyle = s; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, a, a, 0, 0, 6.2832); g.stroke(); } }
}
const SIGNS = 20;
/** One sign in a square of side s with its corner at x, y. */
export function sign(p: Pen, k: number, x: number, y: number, s: number, one?: string): void {
  const X = (a: number): number => x + a * s, Y = (b: number): number => y + b * s, q = (...l: number[]): Pt[] => { const o: Pt[] = []; for (let i = 0; i < l.length; i += 2) o.push([X(l[i]!), Y(l[i + 1]!)]); return o; }, w = s * 0.1, col = (c: string) => one ?? c;
  switch (((k % SIGNS) + SIGNS) % SIGNS) {
    case 0: p.blob(col(INK.red), X(0.5), Y(0.5), s * 0.32); break; // sun
    case 1: for (let r = 0; r < 3; r++) p.line(col(INK.blue), Array.from({ length: 9 }, (_, i): Pt => [X(0.05 + i * 0.1125), Y(0.28 + r * 0.22 + (i % 2) * 0.09)]), w * 0.6); break; // water
    case 2: p.fill(col(INK.gold), q(0.15, 0.75, 0.2, 0.5, 0.35, 0.34, 0.5, 0.3, 0.65, 0.34, 0.8, 0.5, 0.85, 0.75)); break; // loaf
    case 3: p.fill(col(INK.green), q(0.45, 0.95, 0.42, 0.4, 0.5, 0.05, 0.66, 0.3, 0.56, 0.5, 0.54, 0.95)); break; // reed
    case 4: p.fill(col(INK.gold), q(0.05, 0.42, 0.95, 0.42, 0.86, 0.6, 0.65, 0.72, 0.35, 0.72, 0.14, 0.6)); break; // basket
    case 5: p.blob(col(INK.gold), X(0.47), Y(0.55), s * 0.26, s * 0.17, -0.5); p.blob(col(INK.gold), X(0.68), Y(0.24), s * 0.14); p.line(col(INK.dark), q(0.42, 0.7, 0.42, 0.93, 0.62, 0.93), w * 0.7); p.fill(col(INK.blue), q(0.35, 0.55, 0.08, 0.92, 0.34, 0.78, 0.55, 0.62)); break; // owl
    case 6: p.blob(col(INK.blue), X(0.5), Y(0.56), s * 0.23, s * 0.29); for (const a of [-1, 1]) p.line(col(INK.dark), q(0.5 + a * 0.2, 0.4, 0.5 + a * 0.38, 0.12), w * 0.7), p.line(col(INK.dark), q(0.5 + a * 0.2, 0.7, 0.5 + a * 0.36, 0.95), w * 0.7); break; // beetle
    case 7: p.line(col(INK.dark), q(0.05, 0.45, 0.35, 0.25, 0.7, 0.28, 0.95, 0.48, 0.65, 0.62, 0.32, 0.6), w * 0.8, 1, true); p.blob(col(INK.blue), X(0.52), Y(0.44), s * 0.12); break; // eye
    case 8: p.ring(col(INK.gold), X(0.5), Y(0.24), s * 0.15, w * 1.2); p.line(col(INK.gold), q(0.5, 0.42, 0.5, 0.95), w * 1.3); p.line(col(INK.gold), q(0.2, 0.5, 0.8, 0.5), w * 1.3); break; // life
    case 9: p.line(col(INK.green), q(0.5, 0.95, 0.5, 0.1), w * 2.2); for (const b of [0.14, 0.26, 0.38, 0.5]) p.line(col(INK.gold), q(0.22, b, 0.78, b), w * 0.9); p.line(col(INK.green), q(0.3, 0.95, 0.7, 0.95), w * 1.2); break; // djed
    case 10: p.line(col(INK.red), q(0.45, 0.95, 0.5, 0.2, 0.28, 0.12), w); p.line(col(INK.red), q(0.5, 0.2, 0.72, 0.06), w * 0.8); break; // sceptre
    case 11: p.line(col(INK.blue), q(0.1, 0.85, 0.1, 0.25, 0.9, 0.25, 0.9, 0.85, 0.62, 0.85), w); break; // house
    case 12: p.fill(col(INK.red), q(0.03, 0.5, 0.3, 0.36, 0.5, 0.33, 0.7, 0.36, 0.97, 0.5, 0.7, 0.64, 0.5, 0.67, 0.3, 0.64)); break; // mouth
    case 13: p.line(col(INK.skin), q(0.12, 0.15, 0.12, 0.78, 0.88, 0.78, 0.88, 0.15), w * 1.3); p.line(col(INK.skin), q(0.12, 0.15, 0.2, 0.08), w), p.line(col(INK.skin), q(0.88, 0.15, 0.8, 0.08), w); break; // arms
    case 14: p.blob(col(INK.red), X(0.5), Y(0.72), s * 0.17, s * 0.2); p.line(col(INK.dark), q(0.5, 0.55, 0.5, 0.08), w); p.line(col(INK.dark), q(0.34, 0.2, 0.66, 0.2), w * 0.9); break; // good
    case 15: p.fill(col(INK.green), q(0.42, 0.95, 0.4, 0.3, 0.46, 0.05, 0.62, 0.06, 0.68, 0.24, 0.56, 0.4, 0.55, 0.95)); break; // feather
    case 16: p.line(col(INK.dark), q(0.05, 0.62, 0.3, 0.5, 0.45, 0.66, 0.62, 0.5, 0.78, 0.64, 0.95, 0.4), w * 1.1); p.line(col(INK.dark), q(0.86, 0.44, 0.92, 0.26), w * 0.7); break; // viper
    case 17: for (const a of [0.24, 0.5, 0.76]) p.line(col(INK.red), q(a, 0.25, a, 0.8), w * 1.2); break; // three
    case 18: p.fill(col(INK.pale), q(0.03, 0.75, 0.05, 0.5, 0.2, 0.32, 0.34, 0.5, 0.5, 0.3, 0.66, 0.5, 0.8, 0.32, 0.95, 0.5, 0.97, 0.75)); break; // hills
    default: p.line(col(INK.green), q(0.5, 0.95, 0.5, 0.15), w); for (const a of [-1, 1]) p.line(col(INK.green), q(0.5, 0.7, 0.5 + a * 0.3, 0.5), w * 0.8), p.line(col(INK.green), q(0.5, 0.35, 0.5 + a * 0.22, 0.12), w * 0.8); // sedge
  }
}
/** An upright ring with a name in it. */
export function cartouche(p: Pen, r: Rng, x: number, y: number, w: number, h: number, ks?: readonly number[], one?: string): void {
  const e = w * 0.45, pts: Pt[] = []; for (let i = 0; i <= 10; i++) { const a = Math.PI + (i / 10) * Math.PI; pts.push([x + w / 2 + Math.cos(a) * (w / 2), y + e + Math.sin(a) * e]); } for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI; pts.push([x + w / 2 + Math.cos(a) * (w / 2), y + h - e + Math.sin(a) * e]); }
  p.line(one ?? INK.gold, pts, w * 0.08, 1, true); p.line(one ?? INK.gold, [[x, y + h + w * 0.07], [x + w, y + h + w * 0.07]], w * 0.09); const n = Math.max(2, Math.round((h * 0.86) / (w * 0.72))), s = Math.min(w * 0.7, (h * 0.86) / n);
  for (let i = 0; i < n; i++) sign(p, ks?.[i] ?? (i ? 1 + Math.floor(r() * 18) : 0), x + (w - s) / 2, y + h * 0.07 + i * ((h * 0.86) / n), s, one);
}
export type Who = 'king' | 'osiris' | 'isis' | 'horus' | 'ptah' | 'amun';
/** A figure h tall with its feet at x, y, facing right (dir 1) or left. */
export function figure(p: Pen, who: Who, x: number, y: number, h: number, dir: 1 | -1 = 1): void {
  const T = (l: readonly number[]): Pt[] => { const o: Pt[] = []; for (let i = 0; i < l.length; i += 2) o.push([x + l[i]! * h * dir, y - l[i + 1]! * h]); return o; }, F = (c: string, ...l: number[]) => p.fill(c, T(l)), L = (c: string, w: number, ...l: number[]) => p.line(c, T(l), w * h);
  const wrapped = who === 'osiris' || who === 'ptah', skin = who === 'osiris' ? INK.green : who === 'isis' ? INK.pale : who === 'amun' ? INK.blue : INK.skin;
  if (wrapped) { F(INK.white, -0.07, 0, 0.1, 0, 0.1, 0.03, 0.055, 0.06, 0.06, 0.4, 0.075, 0.6, 0.09, 0.74, -0.08, 0.74, -0.075, 0.5, -0.055, 0.1); L(INK.red, 0.012, 0.02, 0.72, 0.02, 0.45); }
  else if (who === 'isis') { F(skin, -0.03, 0, 0.09, 0, 0.09, 0.025, 0.03, 0.06, -0.03, 0.06); F(INK.red, -0.045, 0.045, 0.045, 0.045, 0.05, 0.3, 0.055, 0.45, 0.04, 0.56, 0.07, 0.7, -0.06, 0.7, -0.035, 0.56, -0.06, 0.45, -0.055, 0.25); }
  else { F(skin, -0.12, 0, 0.0, 0, 0.0, 0.02, -0.055, 0.05, -0.03, 0.25, 0.0, 0.45, -0.05, 0.45, -0.075, 0.24, -0.095, 0.05); F(skin, 0.05, 0, 0.19, 0, 0.19, 0.02, 0.12, 0.05, 0.1, 0.25, 0.06, 0.45, 0.0, 0.45, 0.045, 0.25, 0.075, 0.05);
    F(skin, -0.05, 0.5, 0.05, 0.5, 0.055, 0.6, 0.11, 0.76, 0.03, 0.79, -0.03, 0.79, -0.11, 0.76, -0.06, 0.6); F(INK.white, -0.06, 0.53, 0.055, 0.53, 0.085, 0.4, 0.15, 0.29, -0.08, 0.31, -0.075, 0.42); L(INK.gold, 0.016, -0.058, 0.53, 0.055, 0.53); L(INK.gold, 0.01, 0.0, 0.52, 0.06, 0.32); }
  L(INK.blue, 0.03, -0.07, 0.765, 0.0, 0.735, 0.075, 0.765); L(INK.gold, 0.01, -0.075, 0.745, 0.0, 0.712, 0.08, 0.745);
  // Arms.
  if (who === 'king') { L(skin, 0.026, 0.09, 0.745, 0.17, 0.64, 0.28, 0.7); L(skin, 0.026, -0.09, 0.745, -0.04, 0.62, 0.14, 0.6, 0.25, 0.64); L(INK.gold, 0.014, 0.25, 0.7, 0.42, 0.7); F(INK.gold, 0.4, 0.7, 0.46, 0.7, 0.45, 0.735, 0.41, 0.735); for (const k of [0, 1, 2]) L(INK.white, 0.006, 0.43, 0.745 + k * 0.03, 0.445, 0.765 + k * 0.03, 0.425, 0.78 + k * 0.03); }
  else if (who === 'osiris') { L(INK.gold, 0.012, -0.06, 0.58, 0.07, 0.8, 0.09, 0.83, 0.05, 0.85); L(INK.blue, 0.012, 0.08, 0.58, -0.05, 0.8, -0.1, 0.72); L(skin, 0.024, -0.07, 0.66, 0.07, 0.66); }
  else if (who === 'ptah') { L(INK.gold, 0.014, 0.13, 0.02, 0.13, 0.82, 0.1, 0.84); L(skin, 0.022, 0.05, 0.64, 0.14, 0.64); L(skin, 0.022, 0.05, 0.6, 0.14, 0.58); }
  else { L(skin, 0.024, 0.09, 0.745, 0.13, 0.62, 0.24, 0.6); L(INK.gold, 0.012, 0.24, 0.02, 0.24, 0.78, 0.2, 0.8); L(skin, 0.024, -0.09, 0.745, -0.12, 0.58, -0.1, 0.45); p.line(INK.gold, T([-0.1, 0.44, -0.1, 0.36]), h * 0.012); p.ring(INK.gold, x - 0.1 * h * dir, y - 0.45 * h, h * 0.014, h * 0.008); }
  // Head and crown.
  F(skin, -0.025, 0.77, 0.025, 0.77, 0.03, 0.82, -0.03, 0.83);
  if (who === 'horus') { F(INK.green, -0.05, 0.78, 0.0, 0.8, 0.02, 0.9, -0.03, 0.93, -0.06, 0.88); F(INK.white, -0.03, 0.83, 0.03, 0.83, 0.075, 0.855, 0.06, 0.875, 0.05, 0.9, 0.0, 0.92, -0.035, 0.9); L(INK.dark, 0.008, 0.05, 0.875, 0.08, 0.862, 0.075, 0.845); p.blob(INK.dark, x + 0.025 * h * dir, y - 0.885 * h, h * 0.009); F(INK.red, -0.05, 0.91, 0.045, 0.91, 0.04, 0.95, -0.03, 0.96, -0.05, 1.04, -0.065, 1.04); F(INK.white, -0.025, 0.95, 0.035, 0.95, 0.025, 1.02, 0.005, 1.07, -0.015, 1.02); return; }
  F(skin, -0.045, 0.83, 0.03, 0.82, 0.045, 0.84, 0.055, 0.862, 0.045, 0.9, 0.03, 0.925, -0.045, 0.925); L(INK.dark, 0.007, 0.012, 0.888, 0.04, 0.89); p.blob(INK.dark, x + 0.026 * h * dir, y - 0.888 * h, h * 0.007);
  if (who !== 'king' && who !== 'isis') L(INK.dark, 0.012, 0.035, 0.825, 0.055, 0.78);
  if (who === 'king') { F(INK.blue, -0.05, 0.83, -0.03, 0.9, 0.05, 0.91, 0.055, 0.96, 0.02, 1.02, -0.04, 1.03, -0.085, 0.97, -0.07, 0.88); for (const [a, b] of [[-0.05, 0.95], [-0.02, 0.98], [0.015, 0.95], [-0.02, 0.93]] as const) p.blob(INK.gold, x + a * h * dir, y - b * h, h * 0.006); L(INK.gold, 0.01, 0.05, 0.91, 0.075, 0.935, 0.06, 0.95); }
  if (who === 'osiris') { F(INK.white, -0.05, 0.91, 0.045, 0.91, 0.035, 1.0, 0.01, 1.07, 0, 1.1, -0.01, 1.07, -0.04, 1.0); for (const a of [-1, 1]) F(INK.green, a * 0.04, 0.92, a * 0.075, 0.98, a * 0.07, 1.06, a * 0.045, 1.07, a * 0.03, 1.0); }
  if (who === 'isis') { F(INK.blue, -0.06, 0.76, -0.02, 0.76, -0.01, 0.87, 0.03, 0.915, 0.02, 0.945, -0.05, 0.945, -0.07, 0.88); L(INK.gold, 0.012, -0.04, 0.95, -0.07, 1.02, -0.045, 1.07), L(INK.gold, 0.012, 0.02, 0.95, 0.05, 1.02, 0.025, 1.07); p.blob(INK.red, x - 0.01 * h * dir, y - 1.01 * h, h * 0.034); }
  if (who === 'ptah') F(INK.blue, -0.05, 0.84, -0.03, 0.89, 0.04, 0.91, 0.03, 0.945, -0.04, 0.945, -0.06, 0.9);
  if (who === 'amun') { F(INK.red, -0.045, 0.91, 0.045, 0.91, 0.045, 0.945, -0.045, 0.945); for (const a of [-0.022, 0.022]) F(a < 0 ? INK.blue : INK.green, a - 0.019, 0.945, a + 0.019, 0.945, a + 0.021, 1.11, a, 1.13, a - 0.021, 1.11); }
}
const canvas = (w: number, h: number): C2 => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext('2d', { willReadFrequently: true })!; };
/** Two sheets to draw on: paint, and height. */
export function sheet(w: number, h: number, ground: string = INK.ground): Pen { const c = canvas(w, h), b = canvas(w, h); c.fillStyle = ground; c.fillRect(0, 0, w, h); b.fillStyle = 'rgb(70,0,0)'; b.fillRect(0, 0, w, h); return new Pen(c, b); }
/** How fresh the paint is: 1 is the day it was finished. Shared by every painted wall. */ export const fresh = { value: 0.25 };
/** Painted, carved stone. Needs geometry with uv and vertex colours. */
export function painted(p: Pen, { lift = 0.012, repeat, metres = 5 }: { lift?: number; repeat?: [number, number]; /** Width of the sheet on the wall. */ metres?: number } = {}): THREE.MeshStandardMaterial {
  const tex = (c: C2, srgb: boolean) => { const t = new THREE.CanvasTexture(c.canvas); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (repeat) t.repeat.set(...repeat); return t; };
  const m = stone({ colour: '#ffffff', contrast: 0.22, size: 1.4, bump: 0.004, rough: 0.9 }); m.map = tex(p.c, true); m.normalMap = null; const rel = { value: tex(p.b, false) };
  return extend(m, 'painted', { uRel: rel, uFresh: fresh, uLift: { value: new THREE.Vector3(1 / p.b.canvas.width, 1 / p.b.canvas.height, (lift * p.b.canvas.width) / metres) } }, (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uRel; uniform float uFresh; uniform vec3 uLift; float relief(vec2 q) { return (texture2D(uRel, q).r * 2. + texture2D(uRel, q + uLift.xy * vec2(1., .5)).r + texture2D(uRel, q - uLift.xy * vec2(.5, 1.)).r) * .25; }')
      .replace('#include <map_fragment>', /* glsl */ `#include <map_fragment>
{ vec3 bare = vec3(.66, .55, .4) * (.82 + .3 * relief(vMapUv)); float wear = texture2D(uNoise, vWorld.xy * .31 + vWorld.zx * .23).r * .6 + texture2D(uNoise, vWorld.xy * 1.3 + vWorld.zz * 1.1).g * .4; float keep = smoothstep(wear - .16, wear + .16, uFresh * 1.35);
  diffuseColor.rgb = mix(mix(bare, bare * (diffuseColor.rgb * 1.5 + .12), .55), diffuseColor.rgb, keep); diffuseColor.rgb *= mix(.8, 1., smoothstep(0., 1.6, abs(relief(vMapUv + uLift.xy * vec2(1.5, -1.5)) - relief(vMapUv)) < .04 ? 2. : 0.)); }`)
      .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
{ vec2 q = vMapUv, e = uLift.xy * 1.2; vec2 g = vec2(relief(q + vec2(e.x, 0.)) - relief(q - vec2(e.x, 0.)), relief(q + vec2(0., e.y)) - relief(q - vec2(0., e.y))) * uLift.z * .42;
  vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); vec2 a = dFdx(vMapUv), b = dFdy(vMapUv); vec3 t = normalize(dx * b.y - dy * a.y + 1e-7) * sign(a.x * b.y - a.y * b.x + 1e-12), u = normalize(-dx * b.x + dy * a.x + 1e-7) * sign(a.x * b.y - a.y * b.x + 1e-12); normal = normalize(normal - t * g.x - u * g.y); }`);
  });
}
/** A wall w by h metres (px to the metre): plain foot, a scene of the king before a god, columns of signs, stars above. */
export function scene(w: number, h: number, px: number, gods: readonly Who[], seed: string): Pen {
  const W = Math.round(w * px), H = Math.round(h * px), p = sheet(W, H), r = rng(seed), m = px, top = 0.5 * m, foot = H - 0.95 * m;
  // Foot: dark band, then coloured lines.
  p.fill('#5d4a3c', [[0, H], [W, H], [W, H - 0.55 * m], [0, H - 0.55 * m]], -0.36); [INK.red, INK.gold, INK.dark, INK.gold].forEach((c, i) => p.line(c, [[0, H - (0.6 + i * 0.09) * m], [W, H - (0.6 + i * 0.09) * m]], 0.045 * m, 0.2));
  // Sky band and a row of tied reeds.
  p.fill(INK.blue, [[0, top], [W, top], [W, top + 0.1 * m], [0, top + 0.1 * m]], 0.4); for (let x = 0.09 * m; x < W; x += 0.18 * m) { p.fill([INK.green, INK.red, INK.blue][Math.round(x / (0.18 * m)) % 3]!, [[x - 0.05 * m, top - 0.03 * m], [x + 0.05 * m, top - 0.03 * m], [x + 0.03 * m, top - 0.2 * m], [x + 0.07 * m, top - 0.4 * m], [x, top - 0.46 * m], [x - 0.07 * m, top - 0.4 * m], [x - 0.03 * m, top - 0.2 * m]], 0.7); }
  const cell = W / gods.length, tall = Math.min((foot - top) * 0.6, cell * 0.78);
  gods.forEach((g, i) => { const x0 = i * cell, dir = 1 as const;
    p.line(INK.dark, [[x0 + 0.02 * m, top + 0.1 * m], [x0 + 0.02 * m, foot]], 0.02 * m, 0.5); p.line(INK.red, [[x0, foot], [x0 + cell, foot]], 0.03 * m, 0.6);
    figure(p, 'king', x0 + cell * 0.25, foot, tall, dir); figure(p, g, x0 + cell * 0.77, foot, tall, -1);
    // Offerings on a stand between them.
    const ax = x0 + cell * 0.52, s = tall; p.line(INK.gold, [[ax, foot], [ax, foot - 0.32 * s]], 0.03 * s); p.fill(INK.gold, [[ax - 0.05 * s, foot], [ax + 0.05 * s, foot], [ax + 0.015 * s, foot - 0.09 * s], [ax - 0.015 * s, foot - 0.09 * s]]); p.line(INK.gold, [[ax - 0.08 * s, foot - 0.33 * s], [ax + 0.08 * s, foot - 0.33 * s]], 0.02 * s); p.blob(INK.green, ax - 0.03 * s, foot - 0.37 * s, 0.05 * s, 0.022 * s, 0.4); p.blob(INK.red, ax + 0.04 * s, foot - 0.365 * s, 0.03 * s); p.blob(INK.sky, ax, foot - 0.405 * s, 0.045 * s, 0.018 * s, -0.3);
    // Columns of signs over their heads, with two names among them.
    const n = Math.max(6, Math.round(cell / (0.2 * m))), cw = (cell - 0.08 * m) / n, y0 = top + 0.18 * m; for (let k = 0; k < n; k++) { const x = x0 + 0.05 * m + k * cw, over = Math.abs(k + 0.5 - n * 0.25) < n * 0.12 || Math.abs(k + 0.5 - n * 0.77) < n * 0.12, y1 = foot - tall * (over ? 1.18 : 0.9); p.line(INK.dark, [[x, y0], [x, y1]], 0.008 * m, 0.4);
      if (k === Math.round(n * 0.25) || k === Math.round(n * 0.25) - 1) { cartouche(p, r, x + cw * 0.1, y0 + 0.04 * m, cw * 0.8, Math.min(cw * 2.6, y1 - y0 - 0.1 * m), k === Math.round(n * 0.25) ? [0, 15, 4] : [14, 1, 3, 7]); continue; }
      for (let y = y0 + 0.02 * m; y + cw * 0.8 < y1; y += cw * 0.86) sign(p, Math.floor(r() * SIGNS), x + cw * 0.12, y, cw * 0.76); }
  });
  return p;
}
/** Bands of signs, rings and a small scene, to wrap round a column. */
export function columnSkin(px = 150): Pen {
  const W = 6 * px, H = 6 * px, p = sheet(W, H), r = rng('column'), band = (y: number, h: number, c: string, up = 0.3) => p.fill(c, [[0, y], [W, y], [W, y + h], [0, y + h]], up);
  for (let x = 0; x < W; x += px * 0.25) p.fill([INK.green, INK.blue, INK.red][Math.round(x / (px * 0.25)) % 3]!, [[x + px * 0.02, H], [x + px * 0.125, H - px * 0.75], [x + px * 0.23, H]], 0.7);
  for (const [y, c] of [[0.02, INK.blue], [0.1, INK.gold], [0.18, INK.red], [0.26, INK.gold]] as const) band(y * px, 0.06 * px, c);
  const s = px * 0.42; for (let x = 0; x < W; x += px * 0.75) cartouche(p, r, x + px * 0.16, px * 0.42, px * 0.42, px * 1.15, Math.round(x / px / 0.75) % 2 ? [0, 15, 4] : [14, 1, 3, 7]);
  band(px * 1.72, px * 0.05, INK.gold); for (let x = 0; x < W; x += s) sign(p, Math.floor(r() * SIGNS), x, px * 1.8, s * 0.9); band(px * 2.24, px * 0.05, INK.gold);
  for (const x of [1.4, 4.4]) { figure(p, 'king', x * px - px * 0.62, px * 5.05, px * 2.4, 1); figure(p, x < 2 ? 'osiris' : 'isis', x * px + px * 0.72, px * 5.05, px * 2.4, -1); } band(px * 5.05, px * 0.06, INK.dark);
  return p;
}
/** Two registers of thirty-eight kings, and a third that only says who asked for this. Returns the sheet; one cell is `c` pixels wide. */
export function kingList(c: number, rowH: number, n: number): Pen {
  const p = sheet(c * n, rowH * 3), r = rng('kings'); for (let row = 0; row < 3; row++) for (let i = 0; i < n; i++) { const x = i * c, y = row * rowH, mine = row === 2;
    p.line(INK.dark, [[x, y], [x, y + rowH]], c * 0.05, 0.6); sign(p, mine ? 13 : 19, x + c * 0.12, y + rowH * 0.02, c * 0.36, INK.dark); sign(p, mine ? 5 : 2, x + c * 0.5, y + rowH * 0.02, c * 0.36, INK.dark);
    cartouche(p, r, x + c * 0.16, y + rowH * 0.16, c * 0.68, rowH * 0.5, mine ? (i % 2 ? [14, 1, 3, 7] : [0, 15, 4]) : undefined, INK.dark); if (!mine) { p.line(INK.dark, [[x + c * 0.36, y + rowH * 0.97], [x + c * 0.36, y + rowH * 0.83], [x + c * 0.62, y + rowH * 0.88], [x + c * 0.62, y + rowH * 0.97]], c * 0.13); p.blob(INK.dark, x + c * 0.4, y + rowH * 0.76, c * 0.11, c * 0.13); } else sign(p, 8, x + c * 0.28, y + rowH * 0.74, c * 0.44, INK.dark); }
  for (let row = 0; row <= 3; row++) p.line(INK.dark, [[0, row * rowH], [c * n, row * rowH]], c * 0.07, 0.7); return p;
}
