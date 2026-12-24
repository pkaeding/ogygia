/** Colours of the air by height of the Sun, linear light. Chosen by eye, in the order real skies run. */
import { clamp, lerp, type Vec3 } from './vec';
export interface Air { zenith: Vec3; horizon: Vec3; glow: Vec3; light: Vec3; sky: Vec3; bounce: Vec3; stars: number; exposure: number }
const KEYS: [number, Air][] = [
  [-18, { zenith: [0.0022, 0.0042, 0.012], horizon: [0.007, 0.011, 0.023], glow: [0, 0, 0], light: [0.16, 0.22, 0.36], sky: [0.05, 0.075, 0.14], bounce: [0.012, 0.014, 0.02], stars: 1, exposure: 1.75 }],
  [-9, { zenith: [0.007, 0.015, 0.05], horizon: [0.045, 0.055, 0.11], glow: [0.3, 0.1, 0.05], light: [0.1, 0.13, 0.22], sky: [0.11, 0.14, 0.27], bounce: [0.03, 0.03, 0.045], stars: 0.72, exposure: 1.55 }],
  [-3, { zenith: [0.03, 0.055, 0.15], horizon: [0.27, 0.19, 0.2], glow: [1.0, 0.33, 0.12], light: [0, 0, 0], sky: [0.34, 0.36, 0.55], bounce: [0.1, 0.08, 0.08], stars: 0.12, exposure: 1.3 }],
  [0, { zenith: [0.055, 0.1, 0.25], horizon: [0.47, 0.32, 0.26], glow: [1.5, 0.56, 0.17], light: [1.5, 0.55, 0.2], sky: [0.5, 0.52, 0.72], bounce: [0.2, 0.14, 0.11], stars: 0.02, exposure: 1.12 }],
  [7, { zenith: [0.085, 0.18, 0.42], horizon: [0.6, 0.49, 0.41], glow: [1.35, 0.76, 0.34], light: [3.6, 2.05, 1.0], sky: [0.62, 0.74, 1.0], bounce: [0.34, 0.26, 0.18], stars: 0, exposure: 0.95 }],
  [22, { zenith: [0.09, 0.23, 0.56], horizon: [0.53, 0.63, 0.74], glow: [0.75, 0.62, 0.45], light: [4.2, 3.4, 2.5], sky: [0.68, 0.88, 1.2], bounce: [0.4, 0.36, 0.28], stars: 0, exposure: 0.85 }],
  [70, { zenith: [0.075, 0.21, 0.56], horizon: [0.47, 0.62, 0.8], glow: [0.45, 0.42, 0.36], light: [4.7, 4.3, 3.7], sky: [0.7, 0.92, 1.25], bounce: [0.42, 0.4, 0.33], stars: 0, exposure: 0.8 }],
];
const mix = (a: Vec3, b: Vec3, t: number): Vec3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export function airAt(sunAlt: number): Air {
  let i = 1;
  while (i < KEYS.length - 1 && KEYS[i]![0] < sunAlt) i++;
  const [a, p] = KEYS[i - 1]!, [b, q] = KEYS[i]!, t = clamp((sunAlt - a) / (b - a), 0, 1);
  return { zenith: mix(p.zenith, q.zenith, t), horizon: mix(p.horizon, q.horizon, t), glow: mix(p.glow, q.glow, t), light: mix(p.light, q.light, t), sky: mix(p.sky, q.sky, t), bounce: mix(p.bounce, q.bounce, t), stars: lerp(p.stars, q.stars, t), exposure: lerp(p.exposure, q.exposure, t) };
}
/** The Sun lights things until it is 3 degrees down; below that a high, made-up moon does. */
export const usesMoon = (sunAlt: number): boolean => sunAlt < -3;
