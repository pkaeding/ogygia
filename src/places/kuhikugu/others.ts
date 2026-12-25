/** Four Amazon earthworks at one scale, as a laser would show them, laid out on the lake. Each is a pattern built from published sizes, not a map of a real site. */
import * as THREE from 'three';
import { relief, TOWN } from '../../core/kuhikugu';
import { between, rng } from '../../core/rng';
import { clamp, smooth } from '../../core/vec';

export type Other = 'upano' | 'casarabe' | 'acre' | 'xingu';
export const SIZE = 900;
const N = 720, K = N / SIZE;
type Pt = [number, number];
class Field {
  h = new Float32Array(N * N);
  /** A flat-topped mound (or pit) with sloping sides, `turn` radians. */
  slab(x: number, z: number, w: number, d: number, up: number, turn = 0, soft = 2.5, most = false): void {
    const R = Math.hypot(w, d) / 2 + soft, c = Math.cos(turn), s = Math.sin(turn); this.over(x - R, z - R, x + R, z + R, (px, pz, o) => { const a = Math.abs((px - x) * c + (pz - z) * s) - w / 2, b = Math.abs(-(px - x) * s + (pz - z) * c) - d / 2, v = up * smooth(soft, 0, Math.hypot(Math.max(a, 0), Math.max(b, 0))); if (v) this.h[o] = most ? (up > 0 ? Math.max(this.h[o]!, v) : Math.min(this.h[o]!, v)) : this.h[o]! + v; });
  }
  over(x0: number, z0: number, x1: number, z1: number, f: (x: number, z: number, o: number) => void): void { const px = (v: number) => clamp(Math.round((v + SIZE / 2) * K), 0, N - 1); for (let j = px(z0); j <= px(z1); j++) for (let i = px(x0); i <= px(x1); i++) f(i / K - SIZE / 2, j / K - SIZE / 2, j * N + i); }
  line(a: Pt, b: Pt, w: number, up: number, soft = 2.5): void { this.slab((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1]), w, up, Math.atan2(b[1] - a[1], b[0] - a[0]), soft, true); }
}
const DRAW: Record<Other, (f: Field) => void> = {
  xingu: (f) => f.over(-450, -450, 450, 450, (x, z, o) => { f.h[o] = relief(TOWN.x + x, TOWN.z + z, true); }),
  // Platforms about 20 by 10 m and 2 to 3 m high, in threes and sixes round small squares, between straight sunken streets; one great group with a platform 140 by 40 m.
  upano: (f) => {
    const r = rng('upano'); const streets: [Pt, Pt][] = [[[-450, -60], [450, 40]], [[-120, -450], [-40, 450]], [[-450, 250], [-70, 292]], [[-75, -260], [450, -205]], [[230, 15], [270, 450]]];
    const clear = (x: number, z: number, d: number) => streets.every(([a, b]) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = clamp(((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / (l * l), 0, 1); return Math.hypot(x - a[0] - (b[0] - a[0]) * t, z - a[1] - (b[1] - a[1]) * t) > d; }) && Math.hypot(x - 90, z + 95) > 128;
    for (let z = -400; z < 440; z += 74) for (let x = -400; x < 440; x += 80) { const cx = x + between(r, -9, 9), cz = z + between(r, -8, 8); if (!clear(cx, cz, 38) || r() < 0.12) continue; const six = r() < 0.42, t = between(r, -0.12, 0.12) + 0.1, up = between(r, 2, 3); for (const [a, b, q] of [[0, -20, 0], [-23, 0, 1], [23, 0, 1], ...(six ? [[0, 20, 0], [-25, -25, 1], [25, 24, 1]] : [])] as [number, number, number][]) { const u = Math.cos(t) * a - Math.sin(t) * b, v = Math.sin(t) * a + Math.cos(t) * b; f.slab(cx + u, cz + v, six ? 17 : 20, 10, up, t + q * 1.5708, 2, true); } f.slab(cx, cz, 20, 18, -0.35, t, 3); }
    f.slab(90, -95, 140, 40, 4.5, 0.1, 4, true); for (const [a, b, q] of [[-82, 10, 1], [94, -10, 1], [-46, 66, 0], [22, 74, 0], [78, 64, 0]] as const) f.slab(90 + a, -95 + b, 42, 16, 3, 0.1 + q * 1.5708, 3, true);
    for (const [a, b] of streets) { f.line(a, b, 17, 0.7, 5); f.slab((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1]), 8, -3.2, Math.atan2(b[1] - a[1], b[0] - a[0]), 2.5); }
    for (let i = 0; i < 60; i++) { const x = between(r, -430, 430), z = between(r, -430, 430); if (clear(x, z, 40)) f.slab(x, z, 34, 1.6, -0.5, 1.67, 1.5); }
  },
  // Terrace 5 m high and 22 hectares, a cone 22 m high, U-shaped mounds, a double many-sided bank and ditch, and causeways that run off for kilometres.
  casarabe: (f) => {
    const poly = (R: number, wob: number): Pt[] => Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * 6.283 + 0.2, q = R * (1 + wob * Math.sin(i * 2.3)); return [Math.cos(a) * q * 1.06, Math.sin(a) * q * 0.92]; }), ring = (p: Pt[], w: number, up: number) => p.forEach((a, i) => f.line(a, p[(i + 1) % p.length]!, w, up));
    const T: Pt[] = [[-205, -190], [40, -235], [215, -150], [240, 70], [120, 215], [-110, 205], [-230, 40]], inside = (x: number, z: number) => { let d = 1e9; for (let i = 0; i < T.length; i++) { const [a, b] = T[i]!, [c, e] = T[(i + 1) % T.length]!, l = Math.hypot(c - a, e - b); d = Math.min(d, ((c - a) * (z - b) - (e - b) * (x - a)) / l); } return d; };
    f.over(-260, -260, 260, 260, (x, z, o) => { f.h[o] = 5 * smooth(0, 9, inside(x, z)); });
    f.over(-90, -110, 60, 40, (x, z, o) => { const d = Math.hypot(x + 15, z + 35), v = 5 + 17 * clamp(1 - (d - 5) / 40, 0, 1); if (d < 46) f.h[o] = Math.max(f.h[o]!, v); });
    for (const [x, z, t, s] of [[120, -20, 0, 1], [-120, 70, 1.57, 0.9], [60, 120, 3.14, 0.8], [-130, -100, 0.4, 0.7], [110, -130, -0.6, 0.7]] as const) for (const [a, b, w, d] of [[0, -22, 60, 14], [-25, 4, 12, 42], [25, 4, 12, 42]] as const) f.slab(x + (Math.cos(t) * a - Math.sin(t) * b) * s, z + (Math.sin(t) * a + Math.cos(t) * b) * s, w * s, d * s, 3, t, 4);
    ring(poly(335, 0.05), 13, 2); ring(poly(352, 0.05), 11, -2.2); ring(poly(392, 0.05), 12, 1.7); ring(poly(407, 0.05), 9, -1.8);
    for (const a of [0.35, 1.5, 2.5, 3.7, 4.6, 5.6]) f.line([Math.cos(a) * 250, Math.sin(a) * 250], [Math.cos(a) * 640, Math.sin(a) * 640], 8, 1.3, 3); f.over(-450, -450, 450, 450, (x, z, o) => { const d = Math.hypot(x - 330, (z - 300) * 1.3); if (d < 70) f.h[o] = f.h[o]! - 2 * smooth(70, 54, d); });
  },
  // Ditches up to 11 m wide and 4 m deep, the earth thrown up outside: a square, a circle in a square, and straight walled ways between them.
  acre: (f) => {
    const circle = (x: number, z: number, R: number) => f.over(x - R - 24, z - R - 24, x + R + 24, z + R + 24, (a, b, o) => { const d = Math.hypot(a - x, b - z) - R; if (Math.abs(d) < 7) f.h[o] = Math.min(f.h[o]!, -4 * smooth(6.2, 2, Math.abs(d))); else if (d > 4 && d < 20) f.h[o] = Math.max(f.h[o]!, 1.3 * smooth(8, 3, Math.abs(d - 12))); });
    const square = (x: number, z: number, s: number, t: number) => { const p = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as Pt[]).map(([a, b]) => [x + (Math.cos(t) * a - Math.sin(t) * b) * s, z + (Math.sin(t) * a + Math.cos(t) * b) * s] as Pt), q = p.map(([a, b]) => [x + (a - x) * (1 + 12 / s), z + (b - z) * (1 + 12 / s)] as Pt); q.forEach((a, i) => f.line(a, q[(i + 1) % 4]!, 7, 1.3)); p.forEach((a, i) => f.line(a, p[(i + 1) % 4]!, 5, -4, 3)); };
    square(-150, 60, 118, 0.25); circle(-150, 60, 74); circle(205, -165, 105); square(235, 235, 62, 0.6);
    for (const s of [-1, 1]) { f.line([-31, -22 + s * 13], [112, -114 + s * 13], 5, 1.1); f.line([-150 + s * 14 - 36, 212], [-150 + s * 14 - 70, 450], 5, 1); f.line([222 + s * 11, -45], [232 + s * 11, 150], 5, 0.9); }
    // Doorways: the ditch stops where the ways come in.
    f.slab(-30, -18, 20, 22, 4, 0, 3); f.slab(-184, 186, 20, 26, 4, 0, 3); f.over(-450, -450, 450, 450, (_x, _z, o) => { f.h[o] = Math.min(f.h[o]!, 1.8); });
  },
};
export class Others {
  readonly group = new THREE.Group(); private made = new Map<Other, THREE.Mesh>();
  constructor(private at: [number, number, number]) {}
  show(k: Other): void {
    if (!this.made.has(k)) { const m = this.build(k); m.position.set(...this.at); this.made.set(k, m); this.group.add(m); }
    for (const [q, m] of this.made) m.visible = q === k;
  }
  private build(k: Other): THREE.Mesh {
    const f = new Field(), r = rng(`others${k}`), h = f.h, img = new Uint8Array(N * N * 4); DRAW[k](f);
    // A little natural roll and roughness, so the ground is not glass.
    const w = Array.from({ length: 7 }, () => [between(r, 0.006, 0.03), between(r, 0.006, 0.03), r() * 6.3, between(r, 0.12, 0.3)] as const); f.over(-450, -450, 450, 450, (x, z, o) => { for (const [a, b, c, d] of w) h[o]! += Math.sin(x * a + z * b + c) * Math.cos(z * a - x * b) * d; h[o]! += (r() - 0.5) * 0.1; });
    const q = (i: number, j: number) => h[clamp(j, 0, N - 1) * N + clamp(i, 0, N - 1)]!, low = [22, 34, 52], mid = [128, 92, 54], high = [255, 214, 132], top = [255, 250, 232];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const v = q(i, j), gx = (q(i + 1, j) - q(i - 1, j)) * K * 0.5 * 2, gz = (q(i, j + 1) - q(i, j - 1)) * K * 0.5 * 2, l = clamp(0.25 + ((gx * 0.6 + 0.62 + gz * 0.5) / Math.hypot(gx, 1, gz)) * 1.15, 0.12, 1.75), c = v < 0 ? mid.map((m, n) => m + (low[n]! - m) * smooth(0, -2.4, v)) : mid.map((m, n) => { const a = m + (high[n]! - m) * smooth(0.3, 5, v); return a + (top[n]! - a) * smooth(6, 20, v); }); img.set([Math.min(255, c[0]! * l), Math.min(255, c[1]! * l), Math.min(255, c[2]! * l), 255], (j * N + i) * 4); }
    const t = new THREE.DataTexture(img, N, N); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
    const M = 180, g = new THREE.PlaneGeometry(SIZE, SIZE, M, M).rotateX(-Math.PI / 2), p = g.getAttribute('position'), uv = g.getAttribute('uv'); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, q(Math.round((x + SIZE / 2) * K), Math.round((z + SIZE / 2) * K))); uv.setXY(i, x / SIZE + 0.5, z / SIZE + 0.5); }
    const m = new THREE.MeshBasicMaterial({ map: t }); m.userData.plain = true; const mesh = new THREE.Mesh(g, m), skirt = new THREE.Mesh(new THREE.BoxGeometry(SIZE + 8, 8, SIZE + 8).translate(0, -7, 0), new THREE.MeshBasicMaterial({ color: '#2a2219' })); (skirt.material as THREE.Material).userData.plain = true; mesh.add(skirt); return mesh;
  }
}
