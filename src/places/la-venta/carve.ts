/** Our own carvings after photographs and published sizes: the heads, the throne with a man in its cave, the serpent. Metres. */
import * as THREE from 'three';
import { ball, blend, box, carve, rod } from '../../core/nets';
import { smooth } from '../../core/vec';
import { lumps } from '../rapa-nui/shapes';
import { sculpt, type P3, type Paint, type Solid } from '../karahan-tepe/rock';

/** Pits and scars of old basalt. */
const worn = (x: number, y: number, z: number): number => { const a = lumps(x * 3.1, y * 3.1, z * 3.1), b = lumps(x * 13 + 5, y * 13, z * 13), c = lumps(x * 27, y * 27 + 9, z * 27); return 0.011 * a + 0.004 * b + 0.011 * smooth(0.4, 0.85, b) + 0.008 * smooth(0.45, 0.9, c); };
/** A head one unit high and wide, looking along +z, on y = 0 to 1. `smile` shows teeth. */
export function headSolid({ smile = 0, stripe = 0 }: { smile?: number; stripe?: number } = {}): Solid {
  return (x, y, z) => {
    const s = Math.abs(x);
    // Skull and jaw: a boulder with a flat back.
    let d = blend(ball(x, y - 0.6, z + 0.02, 0.45, 0.42, 0.47), box(x, y - 0.36, z + 0.02, 0.405, 0.35, 0.37, 0.19), 0.2);
    // Heavy cheeks and chin.
    d = blend(d, ball(s - 0.24, y - 0.29, z - 0.27, 0.185, 0.19, 0.18), 0.1); d = blend(d, ball(x, y - 0.1, z - 0.31, 0.2, 0.085, 0.13), 0.09);
    // Eyes: a sunken field, then a lidded almond.
    d = carve(d, ball(s - 0.185, y - 0.495, z - 0.505, 0.155, 0.066, 0.125), 0.045); d = blend(d, ball(s - 0.185, y - 0.487, z - 0.372, 0.115, 0.052, 0.07), 0.01);
    // The open eye is set back inside its lids, with a ring and a dot for the iris.
    if (z > 0.2) { const lid = Math.hypot((s - 0.185) / 0.108, (y - 0.487) / (y > 0.487 ? 0.04 : 0.034)), iris = Math.hypot(s - 0.183, y - 0.489); d += 0.013 * smooth(1.06, 0.94, lid) - 0.006 * Math.exp(-(((lid - 1.2) / 0.13) ** 2)) + (0.012 * Math.exp(-(((iris - 0.033) / 0.0085) ** 2)) + 0.01 * smooth(0.016, 0.009, iris)) * smooth(1.05, 0.95, lid); }
    // Brow, drawn together over the nose.
    d = blend(d, rod([s, y, z], [0.03, 0.553, 0.45], [0.3, 0.562, 0.34], 0.028, 0.024), 0.05);
    // Broad nose with full wings.
    d = blend(d, rod([x, y, z], [0, 0.55, 0.42], [0, 0.385, 0.49], 0.04, 0.066), 0.045); d = blend(d, ball(s - 0.078, y - 0.365, z - 0.465, 0.062, 0.05, 0.062), 0.028); d = carve(d, ball(s - 0.052, y - 0.325, z - 0.505, 0.026, 0.017, 0.035), 0.012);
    // Full lips, turned down a little at the corners.
    const bow = 0.12 * s * s + 0.04 * s; d = blend(d, rod([s, y + bow, z], [0, 0.262, 0.452], [0.155, 0.25, 0.392], 0.042, 0.02), 0.02); d = blend(d, rod([s, y + bow * 0.6, z], [0, 0.186, 0.446], [0.14, 0.206, 0.392], 0.046, 0.022), 0.02);
    d = carve(d, Math.max(Math.abs(y + bow * 0.8 - 0.226) - (0.007 + 0.016 * smile), s - 0.165, 0.34 - z), 0.012); if (smile) d = blend(d, Math.max(Math.abs(y + bow * 0.8 - 0.226) - 0.02, s - 0.12, z - 0.44, 0.2 - z) + 0.006 * Math.cos(x * 90), 0.006);
    d += z > 0.2 ? 0.009 * Math.exp(-(((s - 0.165 - (0.36 - y) * 0.22) / 0.016) ** 2)) * smooth(0.12, 0.2, y) * smooth(0.4, 0.34, y) : 0;
    // The tight helmet: a band across the brow, a cap, and flaps before the ears.
    const cap = ball(x, y - 0.6, z + 0.02, 0.476, 0.436, 0.496); d = blend(d, Math.max(cap, 0.585 - y - 0.02 * smooth(0.2, 0.42, s)), 0.014);
    d = blend(d, Math.max(ball(x, y - 0.6, z + 0.02, 0.502, 0.46, 0.522), Math.abs(y - 0.617) - 0.032), 0.012);
    d = blend(d, box(s - 0.415, y - 0.5, z - 0.16, 0.055, 0.19, 0.062, 0.03), 0.02);
    // Ears, and great spools in the lobes.
    d = blend(d, box(s - 0.44, y - 0.47, z - 0.0, 0.042, 0.13, 0.075, 0.035), 0.03); d = blend(d, Math.max(Math.hypot(y - 0.33, z - 0.03) - 0.062, s - 0.475, 0.3 - s), 0.012); d = carve(d, Math.max(Math.hypot(y - 0.33, z - 0.03) - 0.026, 0.45 - s), 0.01);
    if (y > 0.71) { d += 0.008 * Math.exp(-(((s - 0.1) / 0.012) ** 2)); if (stripe) d += 0.006 * (Math.cos(y * 88) > 0.75 ? 1 : 0); else d -= 0.02 * smooth(0.075, 0.06, Math.hypot(x * 0.9, y - 0.8)) * smooth(0, 0.3, z); }
    // A broad flat back, and a flat foot.
    d = Math.max(d, -z - 0.43); return Math.max(d, -y);
  };
}
/** Paint for the head: plain stone in x-y-z shares, darker in hollows. */
export function head(high: number, wide: number, deep: number, fine: number, look: { smile?: number; stripe?: number } = {}): THREE.BufferGeometry {
  const f = headSolid(look), W = wide / 0.99, D = deep / 0.94, k = Math.min(high, W, D), g: Solid = (x, y, z) => f(x / W, y / high, z / D) * k + worn(x * 1.3, y * 1.3, z * 1.3) * 1.1;
  // How much of each spot was painted, if it was: kept in the uv, for the material to read.
  const geo = sculpt(g, [-wide * 0.56, -0.06, -deep * 0.52], [wide * 0.56, high * 1.08, deep * 0.62], fine, { crease: 0.05, deep: () => 1 }), p = geo.getAttribute('position'), uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const x = Math.abs(p.getX(i)) / W, y = p.getY(i) / high, z = p.getZ(i) / D; uv[i * 2] = y > 0.575 || (x > 0.36 && y > 0.3) ? (Math.abs(y - 0.617) < 0.036 && x < 0.52 ? 1 : 0.5) : Math.abs(y - 0.225 + 0.12 * x * x) < 0.072 && x < 0.17 && z > 0.36 ? 0.75 : x < 0.29 && x > 0.08 && Math.abs(y - 0.487) < 0.043 && z > 0.25 ? 0.25 : 0; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return geo;
}
/** A person sitting with crossed legs, 0.95 m from seat to crown, looking along +z. */
const sitter = (x: number, y: number, z: number, reach: number): number => {
  const s = Math.abs(x), p: P3 = [s, y, z]; let d = blend(ball(x, y - 0.36, z, 0.2, 0.28, 0.14), ball(x, y - 0.14, z + 0.02, 0.21, 0.14, 0.17), 0.08);
  d = blend(d, rod(p, [0.1, 0.54, 0], [0.22, 0.5, 0], 0.075, 0.07), 0.05); d = blend(d, rod(p, [0.23, 0.5, 0], [0.29, 0.28, 0.08], 0.062, 0.054), 0.03); d = blend(d, rod(p, [0.29, 0.28, 0.08], [0.25 + reach, 0.07, 0.27], 0.052, 0.045), 0.02);
  d = blend(d, rod(p, [0.13, 0.09, 0.05], [0.36, 0.08, 0.2], 0.095, 0.075), 0.04); d = blend(d, rod(p, [0.36, 0.08, 0.2], [0.02, 0.06, 0.3], 0.068, 0.05), 0.03);
  d = blend(d, rod([x, y, z], [0, 0.58, 0], [0, 0.66, 0.02], 0.065, 0.06), 0.03); d = blend(d, ball(x, y - 0.76, z - 0.03, 0.1, 0.13, 0.115), 0.02); d = blend(d, rod([x, y, z], [0, 0.77, 0.14], [0, 0.735, 0.155], 0.014, 0.022), 0.015); d = carve(d, ball(s - 0.043, y - 0.78, z - 0.145, 0.026, 0.013, 0.02), 0.01);
  d = blend(d, rod([s, y, z], [0, 0.694, 0.135], [0.035, 0.69, 0.122], 0.014, 0.008), 0.006); return d;
};
/** Altar 4: about 3.48 m wide, 1.6 m high and 1.93 m deep. A lord leans out of a cave with a rope in his hand. */
export const THRONE = { wide: 3.48, high: 1.6, deep: 1.93 };
export const throne: Solid = (x, y, z) => {
  const s = Math.abs(x), F = THRONE.deep / 2; let d = blend(box(x, y - 0.6, z + 0.1, 1.42, 0.66, F - 0.16, 0.08), box(x, y - 1.31, z, THRONE.wide / 2, 0.25, F, 0.08), 0.05);
  d = blend(d, box(x, y - 1.55, z + 0.05, 1.2, 0.05, F - 0.25, 0.04), 0.03);
  // The mouth of the cave.
  const arch = Math.max(Math.hypot(x / 0.56, Math.max(0, y - 0.42) / 0.56) - 1, -y - 0.2) * 0.5; d = carve(d, Math.max(arch, 0.3 - z), 0.05);
  // Carved lines on the ledge: the jaguar's brows, crossed bands, bars.
  const f = z > 0.5 ? 1 : 0, line = (v: number, w: number) => Math.exp(-((v / w) ** 2)) * 0.016 * f; if (y > 1.08 && y < 1.54) { d += line(y - 1.44, 0.012); const eye = Math.hypot((s - 0.33) / 0.2, (y - 1.33) / 0.07); d += line(eye - 1, 0.1); d += line(Math.abs(s - 0.1) - Math.abs(y - 1.17) * 1.1 + 0.055, 0.016) * (y < 1.25 ? 1 : 0); const bar = box(s - 1.12, y - 1.24, 0, 0.36, 0.055, 1, 0.02); d += line(bar, 0.012); }
  if (y < 1.05 && z > 0.5) { const q = Math.hypot(s, Math.max(0, y - 0.42)) - 0.68; d += line(q, 0.013); const v = Math.hypot((s - 1.05) / 0.2, (y - 0.42) / 0.14); d += line(v - 1, 0.09); d += line(Math.hypot((s - 0.86) / 0.1, (y - 0.78) / 0.07) - 1, 0.12); }
  // The rope, along the foot and round the side.
  const twist = 0.012 * Math.sin(s * 38 + y * 26); d = blend(d, Math.hypot(y - 0.09, z - (F - 0.05)) - 0.062 + twist + Math.max(0, s - 1.36), 0.015); d = blend(d, Math.hypot(y - 0.09, s - 1.4) - 0.062 + 0.012 * Math.sin(z * 38 + y * 26) + Math.max(0, Math.abs(z + 0.05) - F + 0.1), 0.015);
  // The lord, with a crest like the ledge above him; and on the west side a prisoner in low relief.
  d = Math.min(d, sitter(x / 1.02, (y - 0.06) / 1.02, (z - 0.68) / 1.02, 0.07) * 1.02); d = Math.min(d, blend(box(x, y - 0.965, z - 0.72, 0.13, 0.045, 0.13, 0.03), box(x, y - 1.02, z - 0.76, 0.085, 0.05, 0.1, 0.03), 0.03));
  if (x < -1) d = blend(d, sitter(z / 1.15, (y - 0.12) / 1.15, (-x - 1.4) / 0.5, -0.12) * 0.55, 0.02);
  return Math.max(d + worn(x, y, z), -y - 0.05);
};
/** Monument 19: a great crested rattlesnake curls round a seated man, who holds out a bag. About 0.95 m high. */
export const serpent: Solid = (x, y, z) => {
  let d = box(x, y - 0.47, z + 0.11, 0.37 + 0.03 * Math.sin(y * 5), 0.47, 0.1, 0.07); const p: P3 = [x, y, z];
  const path: P3[] = [[-0.29, 0.1, 0.02], [0.02, 0.07, 0.03], [0.25, 0.16, 0.02], [0.31, 0.4, 0.02], [0.27, 0.66, 0.02], [0.12, 0.82, 0.03], [-0.08, 0.83, 0.04]];
  let t = 9, k = 0; for (let i = 0; i < path.length - 1; i++) { const q = rod(p, path[i]!, path[i + 1]!, 0.05 + i * 0.005, 0.055 + i * 0.005); if (q < t) { t = q; k = i; } } d = blend(d, t + 0.004 * Math.sin((k % 5 === 0 || k === 1 ? x : y) * 95), 0.015);
  for (let i = 0; i < 4; i++) d = blend(d, ball(x + 0.3 + i * 0.008, y - 0.15 - i * 0.045, z - 0.03, 0.045 - i * 0.004, 0.026, 0.045), 0.006);
  // Head with an open jaw and a feathered crest.
  d = blend(d, rod(p, [-0.08, 0.83, 0.05], [-0.27, 0.76, 0.06], 0.085, 0.05), 0.03); d = carve(d, rod(p, [-0.18, 0.755, 0.12], [-0.33, 0.72, 0.12], 0.012, 0.022), 0.01); d = carve(d, ball(x + 0.13, y - 0.855, z - 0.12, 0.026, 0.018, 0.03), 0.008); for (let i = 0; i < 4; i++) d = blend(d, rod(p, [-0.14 + i * 0.05, 0.88, 0.04], [-0.1 + i * 0.075, 0.97 - i * 0.012, 0.02], 0.022, 0.012), 0.01);
  // The man, seen from the side, legs out before him, arm held forward.
  const m = 0.035; d = blend(d, rod(p, [0.1, 0.3, m], [0.07, 0.5, m], 0.075, 0.065), 0.02); d = blend(d, rod(p, [0.1, 0.27, m], [-0.09, 0.33, m], 0.055, 0.045), 0.02); d = blend(d, rod(p, [-0.09, 0.33, m], [-0.15, 0.2, m], 0.04, 0.034), 0.015); d = blend(d, ball(x - 0.04, y - 0.635, z - m, 0.068, 0.078, 0.07), 0.015); d = blend(d, box(x - 0.055, y - 0.7, z - m, 0.075, 0.035, 0.06, 0.02), 0.01); d = blend(d, rod(p, [-0.02, 0.62, m + 0.03], [-0.045, 0.6, m + 0.03], 0.014), 0.01);
  d = blend(d, rod(p, [0.06, 0.52, m + 0.05], [-0.05, 0.46, m + 0.05], 0.032, 0.028), 0.012); d = blend(d, rod(p, [-0.05, 0.46, m + 0.05], [-0.17, 0.5, m + 0.03], 0.027, 0.024), 0.01); d = blend(d, box(x + 0.19, y - 0.42, z - 0.04, 0.042, 0.032, 0.035, 0.01), 0.004); d = Math.min(d, Math.hypot(Math.hypot((x + 0.19) / 0.9, y - 0.455) - 0.034, z - 0.045) - 0.01);
  return Math.max(d + worn(x, y, z) * 0.5, -y);
};
/** One of the sixteen of Offering 4, one unit high: knees a little bent, a long bald head, a drooping mouth. */
export const smallMan: Solid = (x, y, z) => {
  const s = Math.abs(x), p: P3 = [s, y, z]; let d = blend(ball(x, y - 0.55, z, 0.115, 0.15, 0.075), ball(x, y - 0.42, z + 0.005, 0.11, 0.075, 0.08), 0.05);
  d = blend(d, rod(p, [0.05, 0.655, 0], [0.125, 0.64, 0], 0.038, 0.034), 0.03); d = blend(d, rod(p, [0.14, 0.64, 0], [0.18, 0.5, 0.01], 0.03, 0.026), 0.02); d = blend(d, rod(p, [0.175, 0.5, 0.01], [0.16, 0.36, 0.05], 0.025, 0.021), 0.015);
  d = blend(d, rod(p, [0.06, 0.38, 0], [0.072, 0.21, 0.035], 0.056, 0.045), 0.025); d = blend(d, rod(p, [0.072, 0.21, 0.035], [0.07, 0.04, -0.005], 0.044, 0.036), 0.02); d = blend(d, ball(s - 0.072, y - 0.022, z - 0.03, 0.038, 0.026, 0.062), 0.015); d = blend(d, box(x, y - 0.385, z, 0.1, 0.03, 0.075, 0.02), 0.015);
  d = blend(d, rod([x, y, z], [0, 0.66, 0], [0, 0.74, 0.01], 0.042, 0.04), 0.02);
  // The head, bound long in childhood.
  d = blend(d, blend(ball(x, y - 0.8, z - 0.012, 0.075, 0.075, 0.078), ball(x, y - 0.895, z + 0.03, 0.068, 0.1, 0.075), 0.05), 0.015); d = blend(d, ball(s - 0.078, y - 0.81, z, 0.016, 0.036, 0.022), 0.01);
  d = carve(d, ball(s - 0.034, y - 0.832, z - 0.075, 0.021, 0.0095, 0.018), 0.006); d = blend(d, rod([x, y, z], [0, 0.835, 0.066], [0, 0.803, 0.08], 0.008, 0.016), 0.01); d = blend(d, rod(p, [0, 0.776, 0.071], [0.03, 0.762, 0.058], 0.0115, 0.006), 0.006); d = carve(d, rod(p, [0, 0.768, 0.084], [0.028, 0.754, 0.066], 0.004, 0.003), 0.004);
  return Math.max(d, -y);
};
/** The one who comes back to look: 16 units high if standing, ten times life. Kneels at the edge, one hand down. Looks along +z. */
export const giant: Solid = (x, y, z) => {
  const s = Math.abs(x), p: P3 = [s, y, z], q: P3 = [x, y, z]; let d = blend(rod(q, [0, 3.4, -2.6], [0, 6.6, -0.6], 1.35, 1.3), ball(x, y - 7.2, z + 0.1, 1.9, 1.05, 1.1), 0.9);
  d = blend(d, rod(p, [0.8, 3, -2.6], [1.25, 1.05, 0.9], 0.95, 0.7), 0.4); d = blend(d, rod(p, [1.25, 0.75, 0.7], [1.0, 0.55, -3.6], 0.62, 0.42), 0.3);
  d = blend(d, rod([x, y, z], [1.9, 7.3, -0.1], [2.5, 4.6, 1.6], 0.58, 0.46), 0.3); d = blend(d, rod(q, [2.5, 4.6, 1.6], [2.0, 0.6, 2.3], 0.45, 0.32), 0.2); d = blend(d, ball(x - 1.95, y - 0.35, z - 2.6, 0.5, 0.28, 0.65), 0.2);
  d = blend(d, rod([x, y, z], [-1.9, 7.3, -0.1], [-2.3, 5.2, 2.2], 0.58, 0.46), 0.3); d = blend(d, rod(q, [-2.3, 5.2, 2.2], [-1.2, 3.3, 4.6], 0.45, 0.32), 0.2); d = blend(d, ball(x + 1.1, y - 3.05, z - 4.95, 0.42, 0.34, 0.5), 0.2); for (let i = 0; i < 4; i++) d = blend(d, rod(q, [-1.4 + i * 0.2, 3, 5.25], [-1.35 + i * 0.2, 2.35, 5.55], 0.115, 0.09), 0.05); d = blend(d, rod(q, [-0.8, 3.1, 4.9], [-0.68, 2.55, 5.4], 0.13, 0.1), 0.05);
  // Head bent forward to look down.
  d = blend(d, rod(q, [0, 7.8, 0.2], [0, 8.6, 1.1], 0.62, 0.56), 0.3); const c = Math.cos(0.75), t = Math.sin(0.75), Y = (y - 9.25) * c + (z - 1.75) * t, Z = (z - 1.75) * c - (y - 9.25) * t;
  let h = blend(ball(x, Y - 0.15, Z + 0.1, 0.78, 0.95, 0.95), ball(x, Y + 0.45, Z - 0.2, 0.6, 0.62, 0.66), 0.35); h = blend(h, rod([s, Y, Z], [0.1, 0.22, 0.88], [0.5, 0.2, 0.68], 0.1, 0.09), 0.12); h = carve(h, ball(s - 0.3, Y - 0.04, Z - 0.86, 0.17, 0.075, 0.13), 0.05); h = blend(h, ball(s - 0.3, Y - 0.04, Z - 0.68, 0.13, 0.07, 0.1), 0.02); h = blend(h, rod([x, Y, Z], [0, 0.15, 0.86], [0, -0.28, 1.0], 0.09, 0.17), 0.09); h = blend(h, rod([s, Y, Z], [0, -0.52, 0.86], [0.2, -0.54, 0.74], 0.09, 0.05), 0.05); h = blend(h, rod([s, Y, Z], [0, -0.68, 0.82], [0.17, -0.66, 0.72], 0.09, 0.05), 0.05); h = blend(h, ball(s - 0.78, Y + 0.02, Z + 0.05, 0.12, 0.3, 0.2), 0.06); h = blend(h, Math.max(Math.hypot(Y + 0.4, Z + 0.02) - 0.2, s - 0.92, 0.6 - s), 0.04);
  h = blend(h, Math.max(ball(x, Y - 0.2, Z + 0.14, 0.86, 1.03, 1.03), 0.42 - Y - (Z < 0.1 ? 1.1 : 0)), 0.03); d = blend(d, h, 0.12);
  return blend(d, Math.max(rod(q, [0, 3.3, -2.6], [0, 4.1, -2.1], 1.6, 1.45), -9), 0.1);
};
export const giantPaint: Paint = (x, y, z) => { const c = Math.cos(0.75), t = Math.sin(0.75), Y = (y - 9.25) * c + (z - 1.75) * t, Z = (z - 1.75) * c - (y - 9.25) * t; if (y > 7.9 && Y > 0.4 - (Z < 0.1 ? 1.1 : 0) && Math.abs(x) < 1.2) return [0.09, 0.07, 0.06]; if (y > 7.9 && Math.hypot(Y + 0.4, Z + 0.02) < 0.22 && Math.abs(x) > 0.8) return [0.24, 0.5, 0.36]; if (y > 7.9 && Math.abs(Y - 0.045) < 0.06 && Math.abs(Math.abs(x) - 0.3) < 0.13 && Z > 0.6) return Math.abs(Math.abs(x) - 0.3) < 0.05 ? [0.05, 0.03, 0.02] : [0.8, 0.76, 0.7]; if (y < 4.6 && z < -0.6 && Math.hypot(y - 3.7, z + 2.35) < 1.75) return [0.8, 0.74, 0.62]; return [0.52, 0.32, 0.21]; };
export { sculpt };
