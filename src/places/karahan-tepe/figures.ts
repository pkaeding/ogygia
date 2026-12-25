/** Our own carvings after published descriptions: the head in the wall, the seated man, the faced pillar, the three small animals. Metres, unless said. Negative in stone. */
import { PIT, toPit, toWorld } from '../../core/karahan-tepe';
import { ball, blend, box, carve, rod } from '../../core/nets';
import { smooth } from '../../core/vec';
import type { P3, Solid } from './rock';

const DEG = Math.PI / 180, { head: H } = PIT;
/** The way the face looks, in pit axes. */
const FACE = (() => { const [x, z] = toPit(Math.sin(PIT.faces * DEG), -Math.cos(PIT.faces * DEG)); return [x, z] as const; })();
/** A face about 0.6 m tall, looking along +z, +x to the watcher's right when it looks at them. */
export const face: Solid = (x, y, z) => {
  const s = Math.abs(x); let d = blend(ball(x, y - 0.035, z + 0.03, 0.198, 0.232, 0.225), ball(x, y + 0.13, z - 0.03, 0.15, 0.15, 0.16), 0.1);
  // Cheekbones, a heavy brow, and deep hollows for the eyes.
  d = blend(d, ball(s - 0.105, y + 0.035, z - 0.115, 0.06, 0.05, 0.05), 0.05); d = blend(d, rod([s, y, z], [0, 0.088, 0.204], [0.142, 0.058, 0.142], 0.034, 0.028), 0.042);
  d = carve(d, ball(s - 0.08, y - 0.012, z - 0.205, 0.056, 0.036, 0.078), 0.014); d = blend(d, ball(s - 0.08, y - 0.01, z - 0.136, 0.036, 0.022, 0.026), 0.005);
  d = blend(d, rod([x, y, z], [0, 0.085, 0.192], [0, -0.055, 0.243], 0.021, 0.036), 0.022); d = blend(d, ball(s - 0.03, y + 0.062, z - 0.212, 0.022, 0.02, 0.026), 0.016);
  // Thick lips, and a beard that comes forward to a wedge.
  d = blend(d, rod([s, y, z], [0, -0.108, 0.208], [0.066, -0.122, 0.17], 0.024, 0.013), 0.01); d = blend(d, rod([s, y, z], [0, -0.159, 0.206], [0.058, -0.15, 0.17], 0.026, 0.013), 0.01); d = carve(d, Math.max(Math.abs(y + 0.134) - 0.006, s - 0.078, 0.15 - z), 0.008);
  d = blend(d, rod([s, y, z], [0.035, -0.215, 0.135], [0.012, -0.29, 0.155], 0.084, 0.05) + 0.0022 * Math.sin(x * 190) * smooth(-0.17, -0.22, y), 0.022); return d + 0.001 * Math.sin(x * 61 + y * 37) * Math.sin(y * 71 - z * 53);
};
/** Head and neck in pit axes. The neck comes out of the wall like a snake. */
export const watcher: Solid = (x, y, z) => {
  const X = x - H.x, Y = y - H.y, Z = z - H.z, f = X * FACE[0] + Z * FACE[1], r = X * -FACE[1] + Z * FACE[0], tip = 0.1, c = Math.cos(tip), s = Math.sin(tip);
  const p: P3 = [x, y, z], neck: P3[] = [[H.x + 0.03, H.y - 0.13, H.z + 0.09], [0.13, 1.1, 2.42], [0.3, 0.98, 2.78], [0.36, 1.02, 3.35]]; let n = 9; const w = [0.125, 0.14, 0.17, 0.27]; for (let i = 1; i < neck.length; i++) n = blend(n, rod(p, neck[i - 1]!, neck[i]!, w[i - 1]!, w[i]!), 0.07);
  n += 0.003 * Math.sin((z * 1 - y * 0.4) * 62); return blend(face(-r, Y * c + f * s, f * c - Y * s), n, 0.05);
};
/** The seated man, 2.3 m tall, looking along +z. The seat is y = 0 where his feet rest. */
export const seated: Solid = (x, y, z) => {
  const s = Math.abs(x), p: P3 = [s, y, z]; let d = blend(ball(s, y - 1.1, z + 0.02, 0.36, 0.46, 0.235), ball(x, y - 0.72, z, 0.32, 0.26, 0.26), 0.12);
  d = blend(d, rod(p, [0.16, 1.5, -0.02], [0.33, 1.45, -0.02], 0.13, 0.115), 0.09); for (let i = 0; i < 5; i++) { const q = 1.32 - i * 0.092; d = blend(d, rod(p, [0.035, q - 0.03, 0.2 - i * 0.005], [0.26, q + 0.035, 0.105], 0.024, 0.018), 0.016); }
  // Collar bones in a V, and a spine down the back.
  d = blend(d, rod(p, [0.02, 1.4, 0.195], [0.26, 1.56, 0.07], 0.03, 0.026), 0.02); d = blend(d, rod([x, y, z], [0, 0.7, -0.24], [0, 1.5, -0.2], 0.03), 0.03);
  d = blend(d, rod(p, [0.36, 1.45, -0.02], [0.45, 1.02, 0.02], 0.095, 0.08), 0.05); d = blend(d, rod(p, [0.45, 1.02, 0.02], [0.075, 0.78, 0.31], 0.075, 0.055), 0.04); d = blend(d, rod(p, [0.075, 0.78, 0.31], [0.045, 0.66, 0.35], 0.055, 0.045), 0.02);
  d = blend(d, rod([x, y, z], [0, 0.52, 0.24], [0, 0.86, 0.35], 0.055, 0.062), 0.015);
  d = blend(d, rod(p, [0.18, 0.56, 0.02], [0.3, 0.52, 0.44], 0.17, 0.12), 0.07); d = blend(d, rod(p, [0.3, 0.52, 0.44], [0.24, 0.08, 0.42], 0.115, 0.08), 0.05); d = blend(d, ball(s - 0.24, y - 0.06, z - 0.5, 0.09, 0.07, 0.15), 0.04);
  d = blend(d, rod([x, y, z], [0, 1.55, 0], [0, 1.78, 0.03], 0.13, 0.12), 0.05); d = blend(d, face(x * 1.08, (y - 1.985) * 1.08, (z - 0.05) * 1.08) / 1.08, 0.03);
  // The block he sits on.
  return Math.min(d, box(x, y - 0.22, z + 0.1, 0.46, 0.22, 0.32, 0.05)) + 0.004 * Math.sin(x * 31 + y * 23) * Math.sin(y * 29 - z * 37);
};
/** A vulture at rest, 0.6 m tall, looking along +z. */
export const vulture: Solid = (x, y, z) => { const s = Math.abs(x); let d = ball(x, y - 0.24, z + 0.02, 0.15, 0.23, 0.17); d = blend(d, ball(s - 0.12, y - 0.25, z + 0.05, 0.05, 0.2, 0.15), 0.02); d = blend(d, rod([x, y, z], [0, 0.4, 0.06], [0, 0.52, 0.12], 0.055, 0.045), 0.05); d = blend(d, ball(x, y - 0.55, z - 0.13, 0.052, 0.05, 0.062), 0.02); d = blend(d, rod([x, y, z], [0, 0.55, 0.18], [0, 0.5, 0.25], 0.03, 0.014), 0.012); d = blend(d, rod([x, y, z], [0, 0.12, -0.15], [0, 0.03, -0.26], 0.07, 0.04), 0.05); return Math.min(d, box(x, y - 0.03, z + 0.03, 0.17, 0.05, 0.2, 0.02)); };
/** The faced pillar, 1.35 m tall. The narrow front looks along +z. */
export const facedPillar: Solid = (x, y, z) => {
  const w = 0.012 * Math.sin(y * 7 + z * 5); let d = blend(box(x, y - 0.5, z + 0.02, 0.155 + w, 0.62, 0.24, 0.05), box(x, y - 1.12, z, 0.18 + w, 0.23, 0.42, 0.07), 0.05);
  // The face: a brow, two hollows and a long nose, left standing as the stone round them was cut away.
  const X = Math.abs(x), Y = y - 1.12, Z = z - 0.42; d = carve(d, ball(x, Y + 0.02, Z - 0.02, 0.145, 0.185, 0.06), 0.02); d = blend(d, ball(x, Y + 0.015, Z + 0.06, 0.13, 0.175, 0.075), 0.02); d = blend(d, rod([X, Y, Z], [0, 0.098, 0.012], [0.118, 0.088, -0.02], 0.022, 0.018), 0.018);
  d = carve(d, ball(X - 0.062, Y - 0.04, Z - 0.022, 0.038, 0.03, 0.042), 0.012); d = blend(d, rod([x, y - 1.12, Z], [0, 0.09, 0.012], [0, -0.075, 0.04], 0.018, 0.028), 0.014); return d + 0.0012 * Math.sin(x * 41 + y * 33) * Math.sin(y * 37 - z * 29);
};
const collar = (x: number, y: number, z: number, h: number, r = 0.75, t = 0.27): number => { const q = Math.hypot(x, z) - r; return Math.hypot(q, (y - h) * 0.85) - t; };
/** The three animals, in CENTIMETRES, looking along +z, each with its head through a ring of stone. */
export const ANIMALS: Record<'fox' | 'vulture' | 'boar', Solid> = {
  fox: (x, y, z) => { const s = Math.abs(x); let d = blend(ball(x, y - 0.75, z + 0.15, 0.62, 0.78, 0.78), rod([x, y, z], [0, 1.2, 0.05], [0, 2.3, 0.15], 0.5, 0.42), 0.4); d = blend(d, ball(x, y - 2.72, z - 0.22, 0.58, 0.5, 0.62), 0.2); d = blend(d, rod([x, y, z], [0, 2.62, 0.6], [0, 2.42, 1.42], 0.3, 0.12), 0.22); d = blend(d, rod([s, y, z], [0.34, 2.95, 0.1], [0.5, 3.52, 0.02], 0.22, 0.06), 0.1); d = carve(d, ball(s - 0.33, y - 2.82, z - 0.72, 0.11, 0.09, 0.12), 0.05); d = blend(d, rod([x, y, z], [0, 0.4, -0.7], [0.85, 0.3, -0.35], 0.26, 0.16), 0.15); return Math.min(d, collar(x, y, z - 0.08, 1.85)); },
  vulture: (x, y, z) => { const s = Math.abs(x); let d = blend(ball(x, y - 0.95, z + 0.2, 0.68, 0.98, 0.72), ball(s - 0.55, y - 0.95, z + 0.35, 0.2, 0.85, 0.6), 0.08); d = blend(d, rod([x, y, z], [0, 1.6, 0], [0, 2.6, 0.22], 0.36, 0.27), 0.3); d = blend(d, ball(x, y - 2.95, z - 0.3, 0.42, 0.42, 0.48), 0.12); d = blend(d, rod([x, y, z], [0, 2.95, 0.65], [0, 2.8, 1.12], 0.23, 0.17), 0.1); d = blend(d, rod([x, y, z], [0, 2.8, 1.12], [0, 2.42, 1.2], 0.16, 0.05), 0.05); d = carve(d, ball(s - 0.33, y - 3.05, z - 0.5, 0.1, 0.1, 0.12), 0.04); return Math.min(d, collar(x, y, z - 0.1, 2.1, 0.68)); },
  boar: (x, y, z) => { const s = Math.abs(x); let d = blend(ball(x, y - 0.95, z + 0.5, 0.78, 0.95, 1.05), ball(x, y - 1.6, z + 0.2, 0.6, 0.85, 0.7), 0.4); d = blend(d, ball(x, y - 2.0, z - 0.75, 0.6, 0.62, 0.7), 0.25); d = blend(d, rod([x, y, z], [0, 1.75, 1.2], [0, 1.45, 1.85], 0.4, 0.29), 0.2); d = blend(d, rod([s, y, z], [0.38, 2.45, 0.6], [0.5, 2.92, 0.5], 0.2, 0.07), 0.1); d = blend(d, rod([x, y, z], [0, 2.75, 0.3], [0, 2.05, -1.2], 0.16, 0.1), 0.2); d = carve(d, ball(s - 0.42, y - 2.08, z - 1.18, 0.1, 0.09, 0.12), 0.04); d = blend(d, rod([s, y, z], [0.24, 1.42, 1.55], [0.42, 1.75, 1.6], 0.1, 0.05), 0.04); const q = (y - 1.75) * 0.8 + (z - 0.35) * 0.6; return Math.min(d, Math.hypot(Math.hypot(x, (y - 1.85) * 0.6 - (z - 0.35) * 0.8) - 0.86, q) - 0.26); },
};
export const facing = (): [number, number] => toWorld(FACE[0], FACE[1]);
