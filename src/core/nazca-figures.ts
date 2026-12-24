/**
 * Our own drawings of the great figures, in the manner of the originals: one line that runs round the whole animal.
 * Metres, x to the right and y up the page, middle near 0. Sizes follow the published lengths.
 */
export type P = [number, number];
/** A smooth line through every point. */
export function curve(pts: readonly P[], parts = 6, closed = false): P[] {
  const n = pts.length, out: P[] = [], at = (i: number): P => (closed ? pts[(i + n) % n]! : pts[Math.min(n - 1, Math.max(0, i))]!);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < parts; k++) { const t = k / parts, f = (p: number, q: number, r: number, s: number) => q + 0.5 * t * (r - p + t * (2 * p - 5 * q + 4 * r - s + t * (3 * (q - r) + s - p))); out.push([f(a[0], b[0], c[0], d[0]), f(a[1], b[1], c[1], d[1])]); }
  }
  if (!closed) out.push(pts[n - 1]!);
  return out;
}
/** Out along one side of a limb, round its end, and back along the other. The outward side is on the left of the way out. */
export function limb(middle: readonly P[], w0: number, w1: number, end: 'round' | 'open' = 'round'): P[] {
  const c = curve(middle, 4), n = c.length, left: P[] = [], right: P[] = [];
  let dir: P = [0, 1];
  c.forEach((p, i) => { const a = c[Math.max(0, i - 1)]!, b = c[Math.min(n - 1, i + 1)]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = (w0 + ((w1 - w0) * i) / (n - 1)) / 2; dir = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; left.push([p[0] - dir[1] * w, p[1] + dir[0] * w]); right.push([p[0] + dir[1] * w, p[1] - dir[0] * w]); });
  const tip: P[] = [], e = c[n - 1]!, a0 = Math.atan2(dir[0], -dir[1]);
  if (end === 'round') for (let k = 1; k < 5; k++) { const a = a0 - (k / 5) * Math.PI; tip.push([e[0] + Math.cos(a) * (w1 / 2), e[1] + Math.sin(a) * (w1 / 2)]); }
  return [...left, ...tip, ...right.reverse()];
}
/** A hand or foot at the end of an arm: fingers spread round the way the arm points. */
function hand(arm: readonly P[], w: number, fingers: number, long: number, wide: number, spread: number): P[] {
  const side = limb(arm, w, w, 'open'), half = side.length / 2, e = arm.at(-1)!, b = arm.at(-2)!, a = Math.atan2(e[1] - b[1], e[0] - b[0]), out = side.slice(0, half);
  for (let k = 0; k < fingers; k++) { const t = fingers === 1 ? 0 : 0.5 - k / (fingers - 1), q = a + t * spread, r = Math.max(w * 0.5, fingers > 1 ? (1.2 * wide * (fingers - 1)) / spread : 0), from: P = [e[0] + Math.cos(q) * r, e[1] + Math.sin(q) * r]; out.push(...limb([from, [from[0] + Math.cos(q) * long * 0.5, from[1] + Math.sin(q) * long * 0.5], [from[0] + Math.cos(q) * long, from[1] + Math.sin(q) * long]], wide, wide)); }
  return [...out, ...side.slice(half)];
}
/** Feathers in a row: from each root, out and back. */
const feathers = (list: readonly { at: P; to: number; long: number; wide: number; bend?: number }[]): P[] => list.flatMap(({ at, to, long, wide, bend = 0 }) => { const a = (to * Math.PI) / 180, b = a + (bend * Math.PI) / 180; return limb([at, [at[0] + Math.cos(a) * long * 0.5, at[1] + Math.sin(a) * long * 0.5], [at[0] + Math.cos(a) * long * 0.5 + Math.cos(b) * long * 0.5, at[1] + Math.sin(a) * long * 0.5 + Math.sin(b) * long * 0.5]], wide, wide); });
/** The same thing on the other side, drawn the other way, so that one line can go down the right and come up the left. */
const flip = (p: readonly P[]): P[] => [...p].reverse().map(([x, y]) => [-x, y]);
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function hummingbird(): P[] {
  const wing = (n: number, lengths: number[]) => feathers(range(n).map((i) => ({ at: [3.6, 10.6 - i * 3.35] as P, to: 9 - i * 3.5, long: lengths[i]!, wide: 2.5, bend: -7 })));
  const foot = () => hand([[2.4, -9.4], [5.2, -10.6], [8, -12.2]], 0.9, 3, 2.6, 0.62, 1.5);
  const right: P[] = [[0.25, 50], [0.8, 34], [1, 21.5], ...curve([[1, 21.5], [3.1, 19.6], [3.7, 16.6], [2.6, 14], [3.2, 12.4]], 4), ...wing(6, [24, 28, 30, 29, 25, 19]), [3, -8.6], ...foot(), [2.2, -12.6]];
  const left: P[] = flip([[0.25, 50], [0.8, 34], [1, 21.5], ...curve([[1, 21.5], [3.1, 19.6], [3.7, 16.6], [2.6, 14], [3.2, 12.4]], 4), ...wing(6, [23, 27, 30, 28, 24, 18]), [3, -8.6], ...foot(), [2.2, -12.6]]);
  const tail = feathers([[-62, 15], [-73, 19], [-82, 23], [-90, 29], [-98, 23], [-107, 19], [-118, 15]].map(([to, long], i) => ({ at: [4.8 - i * 1.6, -15.4 - Math.sin((i / 6) * Math.PI) * 1.4] as P, to: to!, long: long!, wide: 1.35 })));
  return [...right, ...tail, ...left];
}
function spider(): P[] {
  const legs: P[][] = [[[2.2, 9.4], [6.4, 14.5], [7.6, 20], [5.2, 25.4]], [[3.4, 7.4], [11, 11.6], [14.2, 17.4], [13.4, 25.2]], [[3.7, 4.9], [12.6, 5.4], [17.4, 0.4], [18, -8.4]], [[3, 2.4], [9.8, -0.6], [13, -8.8], [10.4, -21]]];
  const side = (long: number): P[] => [[0.9, 10.6], ...hand([[1.1, 10.8], [1.5, 12], [1.6, 13.4]], 0.7, 1, 1, 0.7, 0), [1.9, 10.4], ...legs.flatMap((l, i) => limb(i === 3 ? [...l.slice(0, 3), [l[3]![0], l[3]![1] - long]] : l, 1.7, 1.3)), [1.2, 1.4]];
  const belly = curve([[1.2, 0.6], [5.6, -2.4], [7.6, -8.6], [5.6, -15.4], [0, -18.4], [-5.6, -15.4], [-7.6, -8.6], [-5.6, -2.4], [-1.2, 0.6]], 5);
  return [[0, 10], ...side(0), ...belly, ...flip(side(0)), [0, 10]];
}
function condor(): P[] {
  const side = (k: number): P[] => [
    [0.3, 68], [0.9, 44], ...curve([[0.9, 44], [3.6, 42.4], [4.8, 38.6], [3.4, 34.6], [3.2, 30]], 4),
    // The front of the wing, and then the long feathers behind it.
    ...curve([[3.2, 30], [12, 32.5], [26, 31], [40, 25], [51 + k, 15]], 5),
    ...feathers(range(7).map((i) => ({ at: [49.5 + k - i * 6.6, 11.5 + Math.sin((i / 6) * 2.2) * 6.5] as P, to: -68 - i * 3.4, long: 27 - i * 1.7, wide: 4.9, bend: -4 }))),
    ...curve([[5.4, 8], [5, -4], [4.2, -14]], 4), ...hand([[4, -15.6], [12, -16.5], [19, -20]], 2, 3, 7, 1.7, 1.7), [3.6, -20.5]];
  const tail = feathers(range(8).map((i) => ({ at: [10.2 - i * 2.915, -29 - Math.sin((i / 7) * Math.PI) * 2.4] as P, to: -60 - i * 8.57, long: 22 + Math.sin((i / 7) * Math.PI) * 11, wide: 2.5 })));
  return [...side(0), ...curve([[3.6, -20.5], [7, -24.5], [11.4, -27.5]], 3), ...tail, ...flip([...side(2), ...curve([[3.6, -20.5], [7, -24.5], [11.4, -27.5]], 3)])];
}
/** The tail is a single line that winds out from the middle: the animal has a beginning and an end. */
function monkey(): P[] {
  const c: P = [-26, 9], turns = 4.1, spiral = range(121).map((i): P => { const t = i / 120, a = 1.1 + (1 - t) * turns * 2 * Math.PI, r = 1.2 + t * 17; return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]; });
  const ear = (a: number): P[] => { const e: P = [27.5 + Math.cos(a) * 7.6, 1.5 + Math.sin(a) * 7.6]; return range(9).map((i): P => { const q = a + 2.15 - (i / 8) * 4.3; return [e[0] + Math.cos(q) * 2.7, e[1] + Math.sin(q) * 2.7]; }); };
  const arc = (from: number, to: number): P[] => range(8).map((i): P => { const q = from + ((to - from) * i) / 7; return [27.5 + Math.cos(q) * 6.2, 1.5 + Math.sin(q) * 6.2]; });
  return [
    ...spiral, ...curve([spiral.at(-1)!, [-8, 18.6], [0, 14.2], [8, 12.4], [17.2, 10.6]], 5).slice(1),
    ...hand([[18.6, 9.4], [23, 15.5], [31, 18.6], [37, 23]], 2.7, 5, 6.2, 1.5, 2), ...curve([[20.4, 7.4], [21.2, 5.6]], 2),
    ...arc(2.4, 1.45), ...ear(1), ...arc(0.55, -0.55), ...ear(-1), ...arc(-1.45, -2.5),
    ...hand([[19.6, -3.6], [22.6, -11.5], [30.5, -15.6], [36.5, -21]], 2.7, 4, 6.2, 1.5, 1.8), ...curve([[17.4, -3.4], [10, 2], [2, 2.4], [-3, -1.4]], 4),
    ...hand([[-4.4, -2.6], [1.6, -10.4], [-3.4, -18.4], [-1, -24.4]], 2.7, 3, 4.6, 1.4, 1.5), ...curve([[-6.4, -4.4], [-8.4, -5]], 2),
    ...hand([[-9.8, -5], [-9, -13.4], [-16, -19.4], [-15.4, -25.4]], 2.7, 3, 4.6, 1.4, 1.5), ...curve([[-12, -4.6], [-10.4, -1.6], [-7.4, 1.4]], 4)];
}
function hands(): P[] {
  const five = hand([[-4, 2], [-8.5, 6], [-11.5, 9]], 6.6, 5, 9.5, 2, 2.6), four = hand([[4, 9], [8.5, 6], [11.5, 9]].map(([x, y], i) => (i ? [x!, y!] : [4, 2]) as P), 6.2, 4, 9.5, 2, 2.1);
  return [...curve([[-6.4, -0.8], [-9.4, -8], [-6.6, -16], [0, -19.4], [6.6, -16], [9.4, -8], [6.4, -0.8]], 5).reverse(), ...five, ...curve([[-1.6, 4.4], [0, 3.2], [1.6, 4.4]], 3), ...four];
}
function tree(): P[] {
  const bough = (y: number, to: number, long: number, wide = 2.2) => feathers([{ at: [1.6, y], to, long, wide, bend: 26 }]);
  const root = (x: number, to: number, long: number) => feathers([{ at: [x, -22], to, long, wide: 1.7 }]);
  const right = [...feathers([{ at: [1.4, 33], to: 72, long: 15, wide: 2 }]), ...bough(28, 38, 22), ...bough(20, 24, 27), ...bough(12, 12, 29), ...bough(4, 2, 25), ...bough(-4, -8, 18), ...root(5, -32, 15), ...root(3, -56, 16), ...root(1, -80, 15)];
  return [...right, ...flip(right)];
}
export interface Figure { id: string; name: string; /** Length we were told, metres. */ long: number; line: P[]; closed: boolean }
const size = (line: P[], long: number): P[] => { const ys = line.map((p) => p[1]), xs = line.map((p) => p[0]), h = Math.max(...ys) - Math.min(...ys), w = Math.max(...xs) - Math.min(...xs), k = long / Math.max(h, w), my = (Math.max(...ys) + Math.min(...ys)) / 2, mx = (Math.max(...xs) + Math.min(...xs)) / 2; return line.map(([x, y]) => [(x - mx) * k, (y - my) * k]); };
const figure = (id: string, name: string, long: number, line: P[], closed = true): Figure => ({ id, name, long, line: size(line, long), closed });
export const FIGURES = {
  hummingbird: figure('hummingbird', 'The hummingbird', 93, hummingbird()), spider: figure('spider', 'The spider', 46, spider()), condor: figure('condor', 'The condor', 134, condor()),
  monkey: figure('monkey', 'The monkey', 93, monkey(), false), hands: figure('hands', 'The hands', 45, hands()), tree: figure('tree', 'The tree', 70, tree()),
} as const;
export const lengthOf = (line: readonly P[], closed = false): number => line.reduce((s, p, i) => { const q = i ? line[i - 1]! : closed ? line.at(-1)! : p; return s + Math.hypot(p[0] - q[0], p[1] - q[1]); }, 0);
/** How often a line runs across itself. */
export function crossings(line: readonly P[], closed = false): number {
  const n = line.length, m = closed ? n : n - 1; let c = 0;
  const side = (a: P, b: P, p: P) => Math.sign((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
  for (let i = 0; i < m; i++) for (let j = i + 2; j < m; j++) { if (closed && i === 0 && j === n - 1) continue; const a = line[i]!, b = line[(i + 1) % n]!, p = line[j]!, q = line[(j + 1) % n]!; if (side(a, b, p) * side(a, b, q) < 0 && side(p, q, a) * side(p, q, b) < 0) c++; }
  return c;
}
