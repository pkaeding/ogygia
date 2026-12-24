/** Turns a drawing into carved stone: a face with real depth, soft edges, shaded hollows, and a second drawing that can glow. */
import * as THREE from 'three';
import { stone, type StoneLook } from '../../engine/dress';

/** Gives a fill for the raised part and for cut lines, or null to leave a figure out. */
export type Ink = (group: string) => { up: string; cut: string } | null;
export type Draw = (c: CanvasRenderingContext2D, ink: Ink) => void;
export interface Face {
  /** Metres. The drawing has its origin top left, y down, in metres. */ w: number; h: number;
  /** Pixels to the metre. */ px: number;
  /** How far the figures stand out, metres. */ depth: number;
  /** Squares of the mesh, metres; 0 leaves the face flat and only shades it. */ step: number;
  /** Parts of the drawing that are stone: left, top, right, bottom. */ parts: [number, number, number, number][];
  look: StoneLook;
  mirror?: boolean;
}
const canvas = (f: Face) => { const c = document.createElement('canvas'); c.width = Math.round(f.w * f.px); c.height = Math.round(f.h * f.px); const x = c.getContext('2d', { willReadFrequently: true })!; return { c, x }; };
const aim = (x: CanvasRenderingContext2D, f: Face) => { x.setTransform(f.mirror ? -f.px : f.px, 0, 0, f.px, f.mirror ? f.w * f.px : 0, 0); x.lineCap = x.lineJoin = 'round'; };
function blur(a: Float32Array, w: number, h: number, r: number): Float32Array {
  if (r < 1) return a;
  let from = a; const pass = (dx: number, dy: number, n: number, m: number) => { const out = new Float32Array(from.length); for (let j = 0; j < m; j++) { let s = 0; const at = (i: number) => from[Math.min(n - 1, Math.max(0, i)) * dx + j * dy]!; for (let i = -r; i <= r; i++) s += at(i); for (let i = 0; i < n; i++) { out[i * dx + j * dy] = s / (2 * r + 1); s += at(i + r + 1) - at(i - r); } } from = out; };
  pass(1, w, w, h); pass(w, 1, h, w); pass(1, w, w, h); pass(w, 1, h, w); return from;
}
export interface Carved { mesh: THREE.Mesh; /** Makes a drawing glow on the face, or clears it. */ glow: (d: Draw | null) => void; material: THREE.MeshStandardMaterial; geometry: THREE.BufferGeometry }
export function carve(f: Face, draw: Draw, glows = false): Carved {
  const { c, x } = canvas(f), W = c.width, H = c.height; x.fillStyle = '#000'; x.fillRect(0, 0, W, H); aim(x, f);
  draw(x, () => ({ up: '#fff', cut: '#6a6a6a' }));
  const d = x.getImageData(0, 0, W, H).data, raw = new Float32Array(W * H); for (let i = 0; i < raw.length; i++) raw[i] = d[i * 4]! / 255;
  const near = blur(raw, W, H, Math.max(1, Math.round(f.px * 0.0045))), mid = blur(near, W, H, Math.round(f.px * 0.011)), wide = blur(raw, W, H, Math.round(f.px * 0.035));
  const up = new Float32Array(raw.length); for (let i = 0; i < raw.length; i++) up[i] = near[i]! * 0.62 + mid[i]! * 0.38;
  const colour = new Uint8Array(W * H * 4), slope = new Uint8Array(W * H * 4), k = f.depth * f.px * 0.5;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const o = j * W + i, q = ((H - 1 - j) * W + i) * 4, gx = (up[j * W + Math.min(W - 1, i + 1)]! - up[j * W + Math.max(0, i - 1)]!) * k, gy = (up[Math.min(H - 1, j + 1) * W + i]! - up[Math.max(0, j - 1) * W + i]!) * k, l = Math.hypot(gx, gy, 1);
    slope[q] = 127.5 + (127.5 * -gx) / l; slope[q + 1] = 127.5 + (127.5 * gy) / l; slope[q + 2] = 127.5 + 127.5 / l; slope[q + 3] = 255;
    // Dust and shadow gather at the foot of a figure; its top is worn paler.
    const s = Math.min(1, Math.max(0.42, 0.9 - (wide[o]! - up[o]!) * 0.85 + up[o]! * 0.12)); colour[q] = 255 * s; colour[q + 1] = 250 * s; colour[q + 2] = 240 * s; colour[q + 3] = 255;
  }
  const tex = (a: Uint8Array, srgb: boolean) => { const t = new THREE.DataTexture(a as Uint8Array<ArrayBuffer>, W, H); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t; };
  const m = stone(f.look); m.map = tex(colour, true); m.normalMap = tex(slope, false);
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (const [x0, y0, x1, y1] of f.parts) {
    const nx = f.step ? Math.ceil((x1 - x0) / f.step) : 1, ny = f.step ? Math.ceil((y1 - y0) / f.step) : 1, at = pos.length / 3;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const a = x0 + ((x1 - x0) * i) / nx, b = y0 + ((y1 - y0) * j) / ny, edge = f.step && (i === 0 || j === 0 || i === nx || j === ny); pos.push(a - f.w / 2, f.h - b, edge ? -0.012 : f.step ? up[Math.min(H - 1, Math.floor(b * f.px)) * W + Math.min(W - 1, Math.floor(a * f.px))]! * f.depth : 0); uv.push(a / f.w, 1 - b / f.h); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = at + j * (nx + 1) + i, b = a + 1, e = a + nx + 1; idx.push(a, e, b, b, e, e + 1); }
  }
  const g = new THREE.BufferGeometry(), n = pos.length / 3; g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: n }, () => [0, 0, 1]).flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Array<number>(n * 3).fill(1), 3)); g.setIndex(idx);
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true;
  let glow: Carved['glow'] = () => {};
  if (glows) {
    const e = canvas(f), t = new THREE.CanvasTexture(e.c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; m.emissiveMap = t; m.emissive.set('#fff'); m.emissiveIntensity = 0;
    glow = (g2) => { e.x.setTransform(1, 0, 0, 1, 0, 0); e.x.fillStyle = '#000'; e.x.fillRect(0, 0, W, H); if (g2) { aim(e.x, f); g2(e.x, () => ({ up: '#fff', cut: '#000' })); } m.emissiveIntensity = g2 ? 0.8 : 0; t.needsUpdate = true; };
    glow(null);
  }
  return { mesh, glow, material: m, geometry: g };
}
