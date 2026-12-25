/** Small helpers for building in the temple's own metres. */
import * as THREE from 'three';
import { tint } from '../../engine/stones';
export const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, shade = 1): THREE.BufferGeometry => tint(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), shade);
/** A box whose top is drawn in: by so much at x0, x1, z0 and z1. Egyptian walls lean back. */
export function lean(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, [a, b, c, d]: readonly [number, number, number, number], shade = 1): THREE.BufferGeometry {
  const g = box(x0, x1, y0, y1, z0, z1, shade), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) if (p.getY(i) > (y0 + y1) / 2) { p.setX(i, p.getX(i) + (p.getX(i) < (x0 + x1) / 2 ? a : -b)); p.setZ(i, p.getZ(i) + (p.getZ(i) < (z0 + z1) / 2 ? c : -d)); }
  g.computeVertexNormals(); return g;
}
/** A flat sheet, foot at y. Turn 0 faces +z, 90 faces +x, 180 faces -z, -90 faces -x. */
export const pane = (w: number, h: number, x: number, y: number, z: number, turn = 0): THREE.BufferGeometry => tint(new THREE.PlaneGeometry(w, h).rotateY((turn * Math.PI) / 180).translate(x, y + h / 2, z), 1);
/** The flaring Egyptian cornice with its round moulding, along x, its foot at y. Faces +z. */
export function cornice(x0: number, x1: number, y: number, z: number, h: number, back = 1.4): THREE.BufferGeometry {
  const s = new THREE.Shape(), o = h * 0.5; s.moveTo(-back, 0); s.lineTo(0, 0); for (let i = 1; i <= 7; i++) { const t = i / 7; s.lineTo(o * (1 - Math.cos((t * Math.PI) / 2)), h * 0.8 * Math.sin((t * Math.PI) / 2)); } s.lineTo(o, h); s.lineTo(-back, h);
  const g = new THREE.ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false }).rotateY(-Math.PI / 2).scale(-1, 1, 1), n = g.index ? g.toNonIndexed() : g, p = n.getAttribute('position'); for (let i = 0; i < p.count; i += 3) { const a = [p.getX(i), p.getY(i), p.getZ(i)], c = [p.getX(i + 2), p.getY(i + 2), p.getZ(i + 2)]; p.setXYZ(i, c[0]!, c[1]!, c[2]!); p.setXYZ(i + 2, a[0]!, a[1]!, a[2]!); } n.computeVertexNormals();
  n.computeBoundingBox(); const b = n.boundingBox!; return tint(n.translate(x0 - b.min.x, y, z), 1);
}
/** A small sheet with words in it. Lies on the wall it is given. */
export function words(text: string, high: number, { colour = '#ffe2a6', back = 'rgba(12,9,7,.62)' }: { colour?: string; back?: string } = {}): THREE.Mesh {
  const c = document.createElement('canvas'), g = c.getContext('2d')!, f = '500 44px Georgia, serif'; g.font = f; const w = Math.ceil(g.measureText(text).width) + 36; c.width = w; c.height = 68; g.font = f; g.fillStyle = back; g.beginPath(); g.roundRect(0, 0, w, 68, 14); g.fill(); g.fillStyle = colour; g.textBaseline = 'middle'; g.fillText(text, 18, 36);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }); m.userData.plain = true; const q = new THREE.Mesh(new THREE.PlaneGeometry((high * w) / 68, high), m); q.renderOrder = 8; return q;
}
/** A canvas laid over a carving, to draw light on. */
export function veil(w: number, h: number, px: number, add = true): { mesh: THREE.Mesh; g: CanvasRenderingContext2D; done: () => void } {
  const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px); const g = c.getContext('2d')!, t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, ...(add ? { blending: THREE.AdditiveBlending } : {}) }); m.userData.plain = true; const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); mesh.renderOrder = 6; return { mesh, g, done: () => { t.needsUpdate = true; } };
}
