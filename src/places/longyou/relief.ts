/** A horse, a bird and a fish on the wall of cave 1. Our own drawing, after the descriptions: the real figures differ. */
import * as THREE from 'three';
import { rng } from '../../core/rng';
import { dressUp } from './shell';

export const PANEL = { wide: 6.4, high: 1.5 } as const;
export function relief(material: THREE.Material, low: boolean): THREE.Mesh {
  const W = 1024, H = 240, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true })!; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.filter = 'blur(3.5px)'; g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
  const shape = (d: string, x: number, y: number, s: number, flip = 1) => { g.save(); g.translate(x, y); g.scale(s * flip, s); g.fill(new Path2D(d)); g.restore(); }, line = (d: string, x: number, y: number, s: number, w: number, flip = 1) => { g.save(); g.translate(x, y); g.scale(s * flip, s); g.lineWidth = w / s; g.stroke(new Path2D(d)); g.restore(); };
  // Horse at a flying gallop; a long-tailed bird; a fish.
  shape('M-70 -4 C-60 -26 -30 -30 0 -24 C22 -20 40 -28 50 -46 C56 -58 66 -70 78 -72 L84 -82 L88 -70 C98 -62 108 -52 112 -44 C110 -36 100 -36 92 -42 C84 -40 78 -34 74 -22 C72 -6 62 10 46 14 C20 20 -20 14 -44 18 C-64 18 -76 10 -70 -4 Z', 270, 128, 0.98); line('M44 10 C66 18 84 22 106 14 M34 14 C56 32 74 38 98 36 M-50 14 C-72 26 -92 30 -116 24 M-40 16 C-58 38 -78 46 -102 46 M-70 -8 C-92 -22 -112 -20 -128 -6 M50 -46 C40 -36 34 -30 26 -26', 270, 128, 0.98, 15);
  shape('M-60 0 C-40 -18 -8 -22 18 -14 C30 -22 44 -24 54 -16 L72 -12 L55 -6 C44 6 20 14 -8 12 C-30 12 -50 8 -60 0 Z', 590, 96, 0.95); shape('M-10 -12 C-30 -50 -62 -66 -96 -66 C-70 -52 -50 -30 -36 -8 Z', 590, 96, 0.95); line('M-58 0 C-86 4 -108 14 -132 10 M-58 3 C-84 14 -100 26 -124 28 M0 12 L-6 30 M10 12 L8 30', 590, 96, 0.95, 11);
  shape('M-78 0 C-50 -30 10 -32 56 -6 L92 -28 L84 0 L92 26 L56 6 C10 30 -50 28 -78 0 Z', 850, 132, 0.98); shape('M-14 -24 L10 -44 L26 -18 Z M-10 24 L8 40 L20 18 Z', 850, 132, 0.98);
  g.globalCompositeOperation = 'destination-out'; line('M-50 -14 C-40 0 -40 6 -50 16 M-22 -12 C-14 0 -14 4 -22 14 M4 -12 C12 0 12 4 4 12 M28 -10 C34 0 34 2 28 8', 850, 132, 0.98, 6); g.beginPath(); g.arc(796, 128, 4, 0, 7); g.arc(368, 74, 3.4, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over';
  const px = g.getImageData(0, 0, W, H).data, r = rng('panel'), nx = low ? 260 : 420, ny = low ? 62 : 100, q = new THREE.PlaneGeometry(PANEL.wide, PANEL.high, nx, ny), p = q.getAttribute('position'), at = (u: number, v: number) => { const x = Math.min(W - 1, Math.max(0, Math.round(u * (W - 1)))), y = Math.min(H - 1, Math.max(0, Math.round(v * (H - 1)))); return px[(y * W + x) * 4]! / 255 * px[(y * W + x) * 4 + 3]! / 255; };
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) / PANEL.wide + 0.5, v = 0.5 - p.getY(i) / PANEL.high, edge = Math.min(u, 1 - u) < 0.004 || Math.min(v, 1 - v) < 0.01 ? -0.06 : 0, m = at(u, v); p.setZ(i, edge + 0.075 * m - 0.03 * 4 * m * (1 - m) + 0.005 * Math.sin(u * 130 + v * 31) * Math.sin(v * 60 + u * 20) + 0.004 * (r() - 0.5)); } q.computeVertexNormals(); const out = dressUp(q, [1.12, 0, 0]); const o = out.getAttribute('position'), ao = out.getAttribute('ao'), col = out.getAttribute('color');
  // Dirt sits in the cut line round each figure, and the raised parts are rubbed pale.
  for (let i = 0; i < o.count; i++) { const m = at(o.getX(i) / PANEL.wide + 0.5, 0.5 - o.getY(i) / PANEL.high); ao.setX(i, 1 - 0.8 * Math.min(1, 4.4 * m * (1 - m))); col.setX(i, 1.0 + 0.42 * m); } return new THREE.Mesh(out, material);
}
