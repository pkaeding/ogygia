import type { Vec3 } from './vec';
import { norm } from './vec';
export interface Stars { count: number; dir: Float32Array; mag: Float32Array; bv: Float32Array; drift: Int16Array }
export interface Figure { id: string; name: string; lines: number[][] }
export interface Figures { figures: Figure[]; named: [number, string][] }
export function decodeStars(buf: ArrayBuffer): Stars {
  if (!buf.byteLength || buf.byteLength % 12) throw new Error('stars.bin is the wrong size');
  const count = buf.byteLength / 12, d = new DataView(buf);
  const s: Stars = { count, dir: new Float32Array(count * 3), mag: new Float32Array(count), bv: new Float32Array(count), drift: new Int16Array(count * 2) };
  for (let i = 0; i < count; i++) {
    const o = i * 12;
    for (let k = 0; k < 3; k++) s.dir[i * 3 + k] = d.getInt16(o + k * 2, true) / 32767;
    s.mag[i] = d.getInt8(o + 6) / 18; s.bv[i] = d.getInt8(o + 7) / 50;
    s.drift[i * 2] = d.getInt16(o + 8, true); s.drift[i * 2 + 1] = d.getInt16(o + 10, true);
  }
  return s;
}
const RAD_PER_MAS = Math.PI / 648000000;
/** Unit direction (J2000 axes) with the star's own drift since 2000 added. */
export function starDir(s: Stars, i: number, year = 2000): Vec3 {
  const x = s.dir[i * 3]!, y = s.dir[i * 3 + 1]!, z = s.dir[i * 3 + 2]!;
  const t = (year - 2000) * RAD_PER_MAS, e = s.drift[i * 2]! * t, n = s.drift[i * 2 + 1]! * t;
  const h = Math.hypot(x, y) || 1e-9, ex = -y / h, ey = x / h;
  // North is (-z cos ra, -z sin ra, h); here ex = -sin ra and ey = cos ra.
  return norm([x + e * ex - n * z * ey, y + e * ey + n * z * ex, z + n * h]);
}
/** Star colour, linear light, from B-V. */
export function starColour(bv: number): Vec3 {
  const k = 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62)) / 100;
  const c = (v: number) => Math.max(0, Math.min(255, v)) / 255;
  const r = k <= 66 ? 1 : c(329.7 * (k - 60) ** -0.1332), g = k <= 66 ? c(99.47 * Math.log(k) - 161.1) : c(288.1 * (k - 60) ** -0.0755), b = k >= 66 ? 1 : k <= 19 ? 0 : c(138.5 * Math.log(k - 10) - 305);
  return [r ** 2.2, g ** 2.2, b ** 2.2];
}
