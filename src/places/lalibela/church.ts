/** Bete Giyorgis: one stone, a cross on three steps. Metres from the middle of its roof line; the floor of the pit lies at -deep. */
import * as THREE from 'three';
import { CROSS, plan } from '../../core/lalibela';
import { merge, put, tint } from '../../engine/stones';
import { moulded, slab } from '../kailasa/temple';

const OGEE = (w: number, h: number): THREE.Vector2[] => { const o: THREE.Vector2[] = [new THREE.Vector2(-w, 0), new THREE.Vector2(w, 0)], n = 9; const side = (t: number): [number, number] => { const a = t * Math.PI * 0.5; return t < 0.62 ? [w * (1 + 0.18 * Math.sin((t / 0.62) * Math.PI)), h * 0.52 * (t / 0.62)] : [w * Math.cos(((t - 0.62) / 0.38) * Math.PI * 0.5) ** 1.5, h * (0.52 + 0.48 * Math.sin(a) ** 6 * ((t - 0.62) / 0.38) ** 0.8)]; }; for (let i = 1; i <= n; i++) { const [x, y] = side(i / n); o.push(new THREE.Vector2(x, y)); } for (let i = n - 1; i >= 1; i--) { const [x, y] = side(i / n); o.push(new THREE.Vector2(-x, y)); } return o; };
const flat = (g: THREE.BufferGeometry, shade: number) => { return tint(g.index ? g.toNonIndexed() : g, shade); };
/** A window of the upper row: a pointed, waisted arch with leaves curling from its shoulders and a cross above. Faces +z, sill at y = 0. */
function upper(solid: THREE.BufferGeometry[], dark: THREE.BufferGeometry[], place: (g: THREE.BufferGeometry) => THREE.BufferGeometry): void {
  const inner = OGEE(0.3, 1.12), ring = new THREE.Shape(OGEE(0.44, 1.42)); ring.holes.push(new THREE.Path(inner)); solid.push(place(flat(new THREE.ExtrudeGeometry(ring, { depth: 0.16, bevelEnabled: false }), 1.05)));
  dark.push(place(flat(new THREE.ShapeGeometry(new THREE.Shape(inner)).translate(0, 0, 0.03), 1)));
  for (const s of [-1, 1]) { const curl = (x: number, y: number, r: number, from: number, arc: number, t = 0.05) => solid.push(place(flat(new THREE.TorusGeometry(r, t, 5, 12, arc).rotateZ(from).translate(x, y, 0.08), 1.02))); curl(s * 0.42, 1.42, 0.17, s > 0 ? Math.PI * 0.9 : -Math.PI * 0.35, Math.PI * 1.4); curl(s * 0.78, 1.36, 0.14, s > 0 ? -0.2 : Math.PI * 0.3, Math.PI * 1.1); solid.push(place(flat(new THREE.SphereGeometry(0.09, 6, 5).scale(1.5, 0.8, 0.8).translate(s * 0.97, 1.5, 0.07), 1))); solid.push(place(slab(0.34, 0.12, 0.2, s * 0.55, 0.32, 0.06))); }
  solid.push(place(slab(0.13, 0.46, 0.12, 0, 1.52, 0.04)), place(slab(0.42, 0.13, 0.12, 0, 1.7, 0.04)));
}
/** A window or door in the old fashion of Axum: a timber frame with its beam ends sticking out, all of it carved in stone. */
function axumite(solid: THREE.BufferGeometry[], dark: THREE.BufferGeometry[], place: (g: THREE.BufferGeometry) => THREE.BufferGeometry, w: number, h: number, open: boolean): void {
  const b = 0.17; for (const s of [-1, 1]) solid.push(place(slab(b, h, 0.14, s * (w / 2 + b / 2), 0, 0.04))); solid.push(place(slab(w + b * 2, b, 0.14, 0, h, 0.04)), place(slab(w + b * 2, b, 0.14, 0, -b, 0.04)));
  for (const s of [-1, 1]) for (const y of [-b * 1.25, h - b * 0.25]) solid.push(place(slab(b * 1.7, b * 1.5, 0.32, s * (w / 2 + b * 0.75), y, 0.1, 1.06)));
  if (open) dark.push(place(slab(w, h, 0.06, 0, 0, 0.0, 1))); else { solid.push(place(slab(w, h, 0.05, 0, 0, 0.0, 0.62)), place(slab(w * 0.5, h * 0.5, 0.07, 0, h * 0.22, 0.01, 0.5))); }
}
export interface Carved { solid: THREE.BufferGeometry; dark: THREE.BufferGeometry }
export function giyorgis(): Carved {
  const D = CROSS.deep, solid: THREE.BufferGeometry[] = [], dark: THREE.BufferGeometry[] = [], H = D - 0.25, p = plan();
  const ledge = (y: number, h: number, o: number, at: number): [number, number, number?][] => [[at, y, 0.66], [at + o, y + 0.05, 0.6], [at + o + 0.02, y + h * 0.75, 1.05], [at + o * 0.55, y + h, 1.08], [at - 0.01, y + h + 0.05, 0.9]];
  // From the lowest step to the crosses cut one inside another on the roof.
  solid.push(moulded(p, [[1.22, -0.3, 0.6], [1.2, 0.3, 0.9], [1.14, 0.36], [0.82, 0.38, 0.62], [0.8, 0.66, 0.9], [0.75, 0.72], [0.42, 0.74, 0.62], [0.4, 1.0, 0.9], [0.36, 1.06], [0.14, 1.08, 0.6],
    [0.13, 1.6, 0.86], [0.11, 3.5, 0.94], ...ledge(3.7, 0.46, 0.17, 0.11), [0.08, 5.6, 0.95], ...ledge(6.15, 0.3, 0.14, 0.08), [0.05, 8.6], ...ledge(9.05, 0.2, 0.1, 0.05), [0.04, 10.0], ...ledge(10.1, 0.16, 0.09, 0.03), [0.06, 10.5, 0.8], [0.1, H - 0.06, 1.05], [0.04, H, 1.12],
    [-0.62, H, 1.1], [-0.66, H - 0.03], [-0.7, H - 0.3, 0.55], [-1.12, H - 0.3, 0.6], [-1.15, H - 0.03, 0.95], [-1.2, H, 1.12], [-1.72, H, 1.1], [-1.76, H - 0.28, 0.55], [-2.2, H - 0.28, 0.62], [-2.24, H - 0.02], [-2.3, H, 1.1], [-2.72, H, 1.1], [-2.76, H - 0.22, 0.55], [-3.1, H - 0.22, 0.7]]));
  const faces = p.map((a, i) => { const b = p[(i + 1) % p.length]!, dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l; return { x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, l, nx, nz, turn: (Math.atan2(-nx, nz) * 180) / Math.PI }; });
  for (const f of faces) {
    const at = (out: number, y: number) => (g: THREE.BufferGeometry) => put(g, f.x + f.nx * out, y, f.z + f.nz * out, f.turn); upper(solid, dark, at(0.07, 6.75));
    const end = f.l > 5, door = end && f.nx < 0.5; if (!door) axumite(solid, dark, at(0.1, 2.0), end ? 0.95 : 0.8, 1.05, false); else axumite(solid, dark, at(0.12, 1.1), 1.15, 2.15, true);
  }
  // Steps up to the west door.
  for (let i = 0; i < 6; i++) { const w = 1.2 + (5 - i) * 0.32; solid.push(slab(w, (i + 1) * 0.183, 3.9 - i * 0.1, -6.2 - w / 2, 0, 0, 0.92)); }
  return { solid: merge(solid).translate(0, -D, 0), dark: merge(dark).translate(0, -D, 0) };
}
