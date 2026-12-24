/** Pecked lines: our sketches after the entrance stone and the triple spiral, and a slab to carry them. Metres, y down. */
import * as THREE from 'three';
import type { Draw } from '../gobekli-tepe/carve';

type C = CanvasRenderingContext2D;
export const CUT = '#5a5a5a';
export function spiral(c: C, x: number, y: number, R: number, turns: number, from = 0, dir = 1, r0 = 0): void {
  c.beginPath(); const n = Math.ceil(turns * 40); for (let i = 0; i <= n; i++) { const k = i / n, a = from + dir * (1 - k) * turns * Math.PI * 2, q = r0 + (R - r0) * k; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.stroke();
}
const lozenge = (c: C, x: number, y: number, w: number, h: number, rings: number) => { for (let i = 0; i < rings; i++) { const k = 1 - i / rings; c.beginPath(); c.moveTo(x - (w / 2) * k, y); c.lineTo(x, y - (h / 2) * k); c.lineTo(x + (w / 2) * k, y); c.lineTo(x, y + (h / 2) * k); c.closePath(); c.stroke(); } };
/** Three double spirals that run into one another, about 30 cm across. */
export function triple(c: C, x: number, y: number, size: number): void {
  const R = size * 0.25, at = [[x - R * 0.98, y + R * 0.62], [x + R * 0.98, y + R * 0.62], [x, y - R * 1.05]] as const;
  c.lineWidth = size * 0.028;
  for (const [i, [a, b]] of at.entries()) { const t = [2.6, 0.54, -1.57][i]!; spiral(c, a, b, R * 0.97, 2.6, t, 1); spiral(c, a, b, R * 0.97, 2.6, t + Math.PI, 1); }
  // The outer line flows round all three.
  c.beginPath(); for (let i = 0; i <= 120; i++) { const a = (i / 120) * Math.PI * 2, far = Math.max(...at.map(([p, q]) => { const dx = p - x, dy = q - y, b = dx * Math.cos(a) + dy * Math.sin(a), k = b * b - dx * dx - dy * dy + (R * 1.17) ** 2; return k < 0 ? 0 : b + Math.sqrt(k); })); c.lineTo(x + Math.cos(a) * far, y + Math.sin(a) * far); } c.closePath(); c.stroke();
}
export const TRIPLE = { w: 1.05, h: 1.5, size: 0.32 };
export const tripleStone: Draw = (c, ink) => { const k = ink(''); if (!k) return; c.fillStyle = k.up; c.fillRect(0, 0, TRIPLE.w, TRIPLE.h); c.strokeStyle = k.cut; triple(c, TRIPLE.w * 0.52, 0.52, TRIPLE.size); };

export const K1 = { w: 3.1, h: 1.25 };
type Part = 'spirals' | 'waves' | 'lozenges' | 'line';
/** The entrance stone, part by part, so a reading can light some of it. */
export function entrance(c: C, part: (p: Part) => string | null, thick = 0.024): void {
  c.lineCap = c.lineJoin = 'round'; c.lineWidth = thick;
  const on = (p: Part, f: () => void) => { const s = part(p); if (s) { c.strokeStyle = s; f(); } };
  on('line', () => { c.lineWidth = thick * 1.5; c.beginPath(); c.moveTo(1.56, 0.02); c.lineTo(1.55, 0.5); c.stroke(); c.lineWidth = thick; });
  on('spirals', () => {
    // Left of the line, the three that belong together.
    for (const [x, y, R, t, d] of [[0.82, 0.38, 0.235, 0.5, 1], [1.27, 0.4, 0.225, 2.4, -1], [1.02, 0.79, 0.235, -1.6, 1]] as const) { spiral(c, x, y, R, 3, t, d); spiral(c, x, y, R, 3, t + Math.PI, d); }
    // Right of it, a big pair, and small ones.
    for (const [x, y, R, t, d] of [[1.86, 0.42, 0.27, 2.8, 1], [2.32, 0.6, 0.23, 3.3, -1]] as const) { spiral(c, x, y, R, 3.3, t, d); spiral(c, x, y, R, 3.3, t + Math.PI, d); }
    spiral(c, 0.6, 0.82, 0.15, 2.4, 0, 1); spiral(c, 1.86, 0.86, 0.13, 2.4, 1, 1);
  });
  on('waves', () => {
    for (let i = 0; i < 5; i++) { c.beginPath(); for (let k = 0; k <= 90; k++) { const x = 0.62 + (k / 90) * 1.9, top = 1.03 + i * 0.045 + 0.1 * Math.sin((x - 0.62) * 3.1 + 2.6) - 0.05 * Math.cos(x * 6.4); c.lineTo(x, Math.min(1.24, top)); } c.stroke(); }
    for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(1.5, 0.68, 0.07 + i * 0.045, Math.PI * 0.12, Math.PI * 0.88); c.stroke(); }
    for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(1.06, 0.06, 0.08 + i * 0.045, 0.15, Math.PI - 0.15); c.stroke(); }
  });
  on('lozenges', () => { lozenge(c, 0.22, 0.42, 0.3, 0.34, 3); lozenge(c, 0.24, 0.8, 0.28, 0.32, 3); lozenge(c, 0.47, 0.38, 0.18, 0.42, 2); lozenge(c, 2.66, 0.42, 0.32, 0.36, 4); lozenge(c, 2.9, 0.72, 0.28, 0.34, 3); lozenge(c, 2.6, 0.84, 0.3, 0.3, 3); });
}
export const entranceStone: Draw = (c, ink) => { const k = ink(''); if (!k) return; c.fillStyle = k.up; c.fillRect(0, 0, K1.w, K1.h); entrance(c, () => k.cut); };
/** Crosses in a row, as on the front of the roof-box lintel. */
export const lintel: Draw = (c, ink) => { const k = ink(''); if (!k) return; c.fillStyle = k.up; c.fillRect(0, 0, 1.7, 0.3); c.strokeStyle = k.cut; c.lineWidth = 0.014; const n = 9, w = 1.5 / n; for (let i = 0; i < n; i++) { const x = 0.1 + i * w; c.strokeRect(x, 0.07, w, 0.16); c.beginPath(); c.moveTo(x, 0.07); c.lineTo(x + w, 0.23); c.moveTo(x + w, 0.07); c.lineTo(x, 0.23); c.stroke(); } };
/** Loose spirals, zigzags and rings for a roofstone. */
export const panel = (w: number, h: number, r: () => number): Draw => { const marks = Array.from({ length: 15 }, () => [r(), r(), r(), r()] as const); return (c, ink) => { const k = ink(''); if (!k) return; c.fillStyle = k.up; c.fillRect(0, 0, w, h); c.strokeStyle = k.cut; c.lineWidth = 0.016; for (const [i, [a, b, d, e]] of marks.entries()) { const x = 0.15 + ((i % 5) + 0.2 + a * 0.6) * ((w - 0.3) / 5), y = 0.12 + (Math.floor(i / 5) + 0.25 + b * 0.5) * ((h - 0.24) / 3), R = 0.1 + d * 0.07; if (e < 0.55) { spiral(c, x, y, R, 3, d * 6, e < 0.3 ? 1 : -1); } else if (e < 0.75) lozenge(c, x, y, R * 2, R * 2, 3); else for (let q = 0; q < 3; q++) { c.beginPath(); for (let z = 0; z <= 6; z++) c.lineTo(x - R + (z * R) / 3, y - 0.05 + q * 0.05 + (z % 2 ? 0.03 : -0.03)); c.stroke(); } } }; };

/** Bends a flat carved face into a weathered boulder: swollen in the middle, edges falling back. */
export function boulderFace(g: THREE.BufferGeometry, w: number, h: number, deep: number, r: () => number, sag = 0.1): THREE.BufferGeometry {
  const p = g.getAttribute('position'), a = r() * 6, b = r() * 6;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), u = (2 * x) / w, v = (2 * y) / h - 1, e = (1 - Math.abs(u) ** 7) * (1 - Math.abs(v) ** 7), top = 1 - sag * Math.abs(u) ** 2.5 - 0.025 * Math.sin(x * 3.1 + a) - 0.015 * Math.sin(x * 7.3 + b);
    p.setXYZ(i, x * (1 - 0.05 * Math.max(v, 0) ** 2 - 0.03 * Math.max(-v, 0)), y * top + 0.07 * (1 - y / h) * u * u, p.getZ(i) + deep * (Math.max(e, 0) ** 0.55 - 1) + 0.03 * Math.sin(x * 2.3 + b) * Math.sin(y * 3.1 + a));
  }
  p.needsUpdate = true; g.computeVertexNormals(); return g;
}
