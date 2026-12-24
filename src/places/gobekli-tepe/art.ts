/** Our own drawings of the carvings, after published descriptions. Metres, y down, origin top left of each pillar's side. */
import type { P2 } from '../../core/gobekli-tepe';
import type { Draw, Ink } from './carve';
type C = CanvasRenderingContext2D;

/** A smooth closed shape through points. */
function shape(c: C, p: readonly P2[]): void {
  const n = p.length, m = (a: P2, b: P2): P2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); const s = m(p[n - 1]!, p[0]!); c.moveTo(...s);
  for (let i = 0; i < n; i++) c.quadraticCurveTo(...p[i]!, ...m(p[i]!, p[(i + 1) % n]!)); c.closePath(); c.fill();
}
/** A line that thins from one width to another. */
function limb(c: C, p: readonly P2[], w0: number, w1 = w0): void {
  const N = 14 * (p.length - 1), at = (t: number): P2 => { const u = t * (p.length - 1), i = Math.min(p.length - 2, Math.floor(u)), f = u - i, a = p[Math.max(0, i - 1)]!, b = p[i]!, d = p[i + 1]!, e = p[Math.min(p.length - 1, i + 2)]!; const q = (k: 0 | 1) => 0.5 * (2 * b[k] + (d[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * f * f + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * f * f * f); return [q(0), q(1)]; };
  const old = c.strokeStyle; c.strokeStyle = c.fillStyle; let a = at(0);
  for (let i = 1; i <= N; i++) { const b = at(i / N); c.lineWidth = w0 + ((w1 - w0) * i) / N; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); a = b; } c.strokeStyle = old;
}
const dot = (c: C, x: number, y: number, r: number, ry = r, turn = 0) => { c.beginPath(); c.ellipse(x, y, r, ry, turn, 0, 7); c.fill(); };
const cut = (c: C, colour: string, w: number, ...lines: P2[][]) => { c.strokeStyle = colour; c.lineWidth = w; for (const l of lines) { c.beginPath(); l.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.stroke(); } };
/** Draws in a box moved to x, y, scaled, turned, and flipped if `flip`. */
const at = (c: C, x: number, y: number, s: number, f: () => void, { flip = false, turn = 0 } = {}) => { c.save(); c.translate(x, y); c.rotate(turn); c.scale(flip ? -s : s, s); f(); c.restore(); };
type Pen = { up: string; cut: string };
const pen = (c: C, ink: Ink, group: string, f: (p: Pen) => void) => { const p = ink(group); if (p) { c.fillStyle = p.up; f(p); } };

// Animals, each about 1 across, middle near 0, 0, looking to the right.
const vulture = (c: C, p: Pen) => {
  // Far wing, raised behind; body; near wing, held out in front.
  shape(c, [[-0.02, -0.06], [-0.2, -0.3], [-0.42, -0.42], [-0.56, -0.36], [-0.6, -0.1], [-0.56, 0.2], [-0.48, 0.34], [-0.36, 0.22], [-0.2, 0.2]]);
  shape(c, [[0.1, -0.3], [-0.06, -0.24], [-0.24, 0], [-0.28, 0.3], [-0.22, 0.52], [-0.06, 0.56], [0.06, 0.4], [0.16, 0.1]]);
  shape(c, [[0, -0.12], [0.2, -0.2], [0.44, -0.24], [0.62, -0.2], [0.62, -0.08], [0.5, 0.06], [0.34, 0.16], [0.14, 0.2], [0, 0.12]]);
  limb(c, [[0.04, -0.2], [0.1, -0.36], [0.08, -0.5], [0.16, -0.58]], 0.13, 0.13); dot(c, 0.18, -0.59, 0.105, 0.09); shape(c, [[0.22, -0.68], [0.36, -0.63], [0.4, -0.5], [0.36, -0.46], [0.31, -0.54], [0.2, -0.53]]);
  limb(c, [[-0.02, 0.5], [0.06, 0.62], [0.02, 0.74], [0.16, 0.76]], 0.08, 0.05); limb(c, [[-0.16, 0.52], [-0.12, 0.64], [-0.18, 0.75], [-0.05, 0.77]], 0.08, 0.05);
  shape(c, [[-0.2, 0.42], [-0.34, 0.62], [-0.3, 0.7], [-0.16, 0.6], [-0.08, 0.48]]);
  const q: P2[][] = []; for (let i = 0; i < 6; i++) q.push([[-0.5 + i * 0.055, -0.26 + i * 0.03], [-0.55 + i * 0.07, 0.2 - i * 0.005]]); for (let i = 0; i < 6; i++) q.push([[0.14 + i * 0.075, -0.09 - i * 0.01], [0.13 + i * 0.075, 0.15 - i * 0.035]]);
  cut(c, p.cut, 0.018, ...q, [[0.02, -0.11], [0.3, -0.14], [0.58, -0.15]], [[-0.02, 0.1], [-0.1, 0.36]], [[0.05, 0.08], [-0.02, 0.36]]);
  c.fillStyle = p.cut; dot(c, 0.2, -0.6, 0.02); c.fillStyle = p.up;
};
const scorpion = (c: C, p: Pen) => {
  shape(c, [[-0.13, -0.2], [0, -0.27], [0.13, -0.2], [0.17, 0], [0.12, 0.17], [0, 0.23], [-0.12, 0.17], [-0.17, 0]]);
  limb(c, [[0, 0.2], [0.02, 0.36], [0.1, 0.5], [0.24, 0.53], [0.33, 0.44], [0.33, 0.33]], 0.1, 0.055); shape(c, [[0.28, 0.36], [0.4, 0.33], [0.36, 0.24], [0.26, 0.16], [0.29, 0.26]]);
  for (const s of [-1, 1]) {
    limb(c, [[0.08 * s, -0.22], [0.26 * s, -0.27], [0.3 * s, -0.42]], 0.055, 0.06); shape(c, [[0.24 * s, -0.4], [0.22 * s, -0.56], [0.28 * s, -0.66], [0.3 * s, -0.54], [0.35 * s, -0.66], [0.4 * s, -0.54], [0.36 * s, -0.4]]);
    for (let i = 0; i < 4; i++) limb(c, [[0.12 * s, -0.12 + i * 0.085], [0.29 * s, -0.14 + i * 0.1], [0.36 * s, -0.02 + i * 0.125]], 0.038, 0.026);
  }
  cut(c, p.cut, 0.018, ...[-0.1, -0.02, 0.06, 0.13].map((y): P2[] => [[-0.14, y], [0, y + 0.025], [0.14, y]]));
};
/** Long legs, long bent neck, and a snake before it. */
const ibis = (c: C, p: Pen) => {
  shape(c, [[-0.26, -0.02], [-0.1, -0.16], [0.12, -0.14], [0.2, 0], [0.08, 0.12], [-0.12, 0.13], [-0.34, 0.18]]);
  limb(c, [[0.14, -0.06], [0.26, -0.2], [0.16, -0.36], [0.24, -0.47]], 0.09, 0.06); dot(c, 0.25, -0.48, 0.055, 0.045); limb(c, [[0.28, -0.48], [0.4, -0.42], [0.46, -0.3]], 0.04, 0.015);
  limb(c, [[-0.03, 0.1], [0.03, 0.28], [-0.03, 0.47], [0.07, 0.48]], 0.045, 0.03); limb(c, [[0.06, 0.1], [0.14, 0.28], [0.08, 0.46], [0.2, 0.48]], 0.045, 0.03);
  cut(c, p.cut, 0.018, [[-0.26, 0.06], [-0.05, 0], [0.1, -0.04]], [[-0.2, 0.11], [0, 0.06], [0.12, 0]]);
};
const fox = (c: C, p: Pen) => {
  shape(c, [[-0.3, -0.12], [0, -0.13], [0.22, -0.17], [0.27, -0.03], [0.18, 0.08], [-0.1, 0.04], [-0.3, 0.08], [-0.36, -0.02]]);
  limb(c, [[0.18, -0.08], [0.32, -0.2]], 0.14, 0.11); shape(c, [[0.25, -0.28], [0.34, -0.31], [0.46, -0.22], [0.57, -0.17], [0.54, -0.12], [0.4, -0.11], [0.28, -0.12]]);
  shape(c, [[0.25, -0.24], [0.24, -0.4], [0.33, -0.3]]); shape(c, [[0.31, -0.27], [0.33, -0.41], [0.4, -0.27]]);
  limb(c, [[-0.3, -0.05], [-0.46, -0.12], [-0.6, -0.02], [-0.7, 0.1]], 0.08, 0.12);
  for (const [x, k] of [[0.18, 0.12], [0.08, 0.02], [-0.24, 0.04], [-0.33, -0.08]] as const) limb(c, [[x, 0], [x + k * 0.6, 0.18], [x + k, 0.33], [x + k + 0.07, 0.35]], 0.075, 0.04);
  c.fillStyle = p.cut; dot(c, 0.4, -0.22, 0.016); c.fillStyle = p.up; cut(c, p.cut, 0.014, [[0.44, -0.14], [0.54, -0.15]], [[-0.28, -0.04], [0, -0.06], [0.16, -0.08]]);
};
const boar = (c: C, p: Pen) => {
  shape(c, [[-0.4, -0.12], [-0.15, -0.24], [0.15, -0.27], [0.32, -0.14], [0.28, 0.06], [0, 0.12], [-0.3, 0.1], [-0.44, 0.02]]);
  shape(c, [[0.18, -0.2], [0.36, -0.14], [0.56, 0.02], [0.6, 0.1], [0.5, 0.13], [0.34, 0.09], [0.2, 0.06]]); shape(c, [[0.2, -0.18], [0.24, -0.34], [0.32, -0.16]]); limb(c, [[0.47, 0.1], [0.53, 0.04], [0.5, -0.02]], 0.03, 0.012);
  for (const x of [0.2, 0.08, -0.22, -0.34]) limb(c, [[x, 0.04], [x + 0.02, 0.2], [x + 0.01, 0.32], [x + 0.06, 0.33]], 0.09, 0.045); limb(c, [[-0.42, -0.04], [-0.5, 0.04], [-0.47, 0.14]], 0.03, 0.02);
  cut(c, p.cut, 0.016, ...Array.from({ length: 7 }, (_, i): P2[] => [[-0.28 + i * 0.08, -0.17 - i * 0.008], [-0.25 + i * 0.08, -0.08]]));
};
const crane = (c: C, p: Pen) => at(c, 0, 0, 1, () => { ibis(c, p); });
const snake = (c: C, x: number, y0: number, y1: number, w: number) => { const p: P2[] = [], n = 7; for (let i = 0; i <= n; i++) p.push([x + (i % 2 ? 0.045 : -0.045), y0 + ((y1 - y0) * i) / n]); limb(c, p, w, w * 0.55); shape(c, [[p[0]![0] - w * 0.8, y0 + 0.03], [p[0]![0] - w * 0.9, y0 - 0.05], [p[0]![0], y0 - 0.11], [p[0]![0] + w * 0.9, y0 - 0.05], [p[0]![0] + w * 0.8, y0 + 0.03]]); };
const birdNeck = (c: C, p: Pen) => { limb(c, [[-0.18, 0.62], [-0.1, 0.35], [-0.16, 0.1], [0, -0.05]], 0.2, 0.11); dot(c, 0.02, -0.06, 0.1, 0.085); shape(c, [[0.06, -0.14], [0.22, -0.08], [0.36, 0], [0.33, 0.04], [0.08, 0.02]]); c.fillStyle = p.cut; dot(c, 0.04, -0.07, 0.02); c.fillStyle = p.up; };
const headless = (c: C) => { shape(c, [[-0.13, -0.3], [0.13, -0.3], [0.1, 0], [0.09, 0.18], [-0.09, 0.18], [-0.1, 0]]); limb(c, [[-0.03, -0.3], [-0.03, -0.35]], 0.08); limb(c, [[-0.13, -0.26], [-0.25, -0.08], [-0.17, 0.08]], 0.06, 0.045); limb(c, [[0.13, -0.26], [0.27, -0.38], [0.3, -0.52]], 0.06, 0.045); limb(c, [[-0.05, 0.15], [-0.09, 0.34], [-0.07, 0.52], [-0.14, 0.53]], 0.085, 0.05); limb(c, [[0.05, 0.15], [0.08, 0.34], [0.06, 0.52], [0.14, 0.53]], 0.085, 0.05); limb(c, [[0.02, 0.14], [0.16, 0.08]], 0.045, 0.035); };
const frog = (c: C) => { dot(c, 0, 0, 0.2, 0.28); dot(c, 0, -0.3, 0.13, 0.12); for (const s of [-1, 1]) { limb(c, [[0.12 * s, -0.14], [0.36 * s, -0.2], [0.32 * s, -0.38]], 0.09, 0.06); limb(c, [[0.12 * s, 0.18], [0.4 * s, 0.1], [0.3 * s, 0.38]], 0.1, 0.06); } };
const goat = (c: C) => { shape(c, [[-0.34, -0.08], [0.18, -0.12], [0.24, 0.02], [0.1, 0.12], [-0.3, 0.1]]); limb(c, [[0.16, -0.04], [0.32, -0.2]], 0.13, 0.1); limb(c, [[0.3, -0.24], [0.14, -0.42], [-0.06, -0.38]], 0.06, 0.03); for (const x of [0.12, -0.24]) limb(c, [[x, 0.06], [x + 0.03, 0.34]], 0.07, 0.045); limb(c, [[0.18, 0.02], [0.3, 0.2]], 0.07, 0.04); limb(c, [[-0.3, 0.02], [-0.4, 0.26]], 0.07, 0.04); };
const bag = (c: C, p: Pen, x: number, y: number) => { c.fillRect(x - 0.17, y, 0.34, 0.2); c.strokeStyle = p.up; c.lineWidth = 0.032; c.beginPath(); c.ellipse(x, y + 0.004, 0.115, 0.125, 0, Math.PI, 2 * Math.PI); c.stroke(); cut(c, p.cut, 0.01, [[x - 0.155, y + 0.035], [x + 0.155, y + 0.035]], [[x - 0.155, y + 0.168], [x + 0.155, y + 0.168]]); };
const hShape = (c: C, x: number, y: number, s: number) => { c.fillRect(x - s * 0.5, y - s * 0.6, s * 0.3, s * 1.2); c.fillRect(x + s * 0.2, y - s * 0.6, s * 0.3, s * 1.2); c.fillRect(x - s * 0.4, y - s * 0.15, s * 0.8, s * 0.3); };

// ---- Pillar 43 ----
export const P43 = { h: 3.7, head: 1.84, shaft: 1.24, headH: 1.78, thick: 0.44 };
/** Middles of the carvings that the star reading names, metres from the top left. */
export const SPOTS = { vulture: [0.6, 1.24], ibis: [1.46, 1.14], scorpion: [0.88, 2.28], neck: [1.12, 2.98], fox: [0.64, 3.12], disc: [1.13, 0.9] } satisfies Record<string, P2>;
export const EYE_OF_VULTURE: P2 = [SPOTS.vulture[0] + 0.2 * 0.78, SPOTS.vulture[1] - 0.6 * 0.78];
const vees = (c: C, y: number, h: number, down: boolean, n = 29) => { const w = 1.62 / n; c.beginPath(); for (let i = 0; i < n; i++) { const x = 0.11 + (i + 0.5) * w; c.moveTo(x - w * 0.36, down ? y : y + h); c.lineTo(x, down ? y + h : y); c.lineTo(x + w * 0.36, down ? y : y + h); } c.stroke(); };
export const pillar43: Draw = (c, ink) => {
  pen(c, ink, 'bags', (p) => { for (const x of [0.32, 0.88, 1.44]) bag(c, p, x, 0.3); });
  pen(c, ink, 'beasts', (p) => { at(c, 0.58, 0.22, 0.3, () => ibis(c, p)); at(c, 1.15, 0.22, 0.33, () => goat(c)); at(c, 1.69, 0.24, 0.27, () => frog(c)); });
  pen(c, ink, 'marks', (p) => { c.strokeStyle = p.up; c.lineWidth = 0.013; vees(c, 0.545, 0.05, true); vees(c, 0.7, 0.045, false); for (let i = 0; i < 11; i++) c.fillRect(0.14 + i * 0.146, 0.622, 0.1, 0.045); });
  pen(c, ink, 'vulture', (p) => at(c, ...SPOTS.vulture, 0.78, () => vulture(c, p)));
  pen(c, ink, 'disc', () => dot(c, ...SPOTS.disc, 0.092));
  pen(c, ink, 'ibis', (p) => { at(c, ...SPOTS.ibis, 0.74, () => ibis(c, p), { flip: true }); });
  pen(c, ink, 'snake', () => limb(c, [[1.16, 1.12], [1.2, 1.22], [1.12, 1.3], [1.2, 1.4], [1.14, 1.5], [1.21, 1.6]], 0.045, 0.02));
  pen(c, ink, 'signs', () => { hShape(c, 1.34, 1.64, 0.1); hShape(c, 1.5, 1.64, 0.1); });
  pen(c, ink, 'scorpion', (p) => at(c, ...SPOTS.scorpion, 0.8, () => scorpion(c, p)));
  pen(c, ink, 'neck', (p) => at(c, SPOTS.neck[0] - 0.04, SPOTS.neck[1] - 0.12, 0.62, () => birdNeck(c, p), { flip: true }));
  pen(c, ink, 'fox', (p) => at(c, ...SPOTS.fox, 0.5, () => fox(c, p), { flip: true }));
  pen(c, ink, 'headless', () => at(c, 1.36, 3.12, 0.5, () => headless(c)));
};
/** Keeps only some groups of a drawing, in a colour each. */
export const only = (d: Draw, colours: Record<string, string>): Draw => (c) => d(c, (g) => (colours[g] ? { up: colours[g]!, cut: '#000' } : null));

// ---- the twins: side and front ----
export const TWIN = { h: 5.5, head: 2.15, shaft: 1.3, headH: 1.1, thick: 0.56 };
const BELT = 3.62;
/** Side with the front of the body to the right. */
export const twinSide = (withFox: boolean): Draw => (c, ink) => {
  const l = (TWIN.head - TWIN.shaft) / 2, r = l + TWIN.shaft;
  pen(c, ink, 'arm', () => { limb(c, [[l + 0.62, 1.16], [l + 0.5, 1.7], [l + 0.34, 2.36], [l + 0.42, 2.72]], 0.17, 0.15); limb(c, [[l + 0.4, 2.7], [l + 0.75, 2.98], [r - 0.2, 3.22], [r + 0.1, 3.3]], 0.15, 0.17); });
  if (withFox) pen(c, ink, 'fox', (p) => at(c, l + 0.86, 2.42, 0.62, () => fox(c, p)));
  pen(c, ink, 'belt', (p) => { c.fillRect(l, BELT, TWIN.shaft, 0.2); c.fillStyle = p.cut; for (let i = 0; i < 6; i++) if (i % 2) hShape(c, l + 0.13 + i * 0.21, BELT + 0.1, 0.13); else { c.strokeStyle = p.cut; c.lineWidth = 0.026; c.beginPath(); c.arc(l + 0.13 + i * 0.21, BELT + 0.1, 0.05, 0.9, 5.4); c.stroke(); } c.fillStyle = p.up; });
};
/** The narrow front: stole, hands meeting over the belly, belt, fox pelt. Middle of the canvas is the middle of the body. */
export const twinFront = (neck: boolean): Draw => (c, ink) => {
  const m = TWIN.thick / 2;
  pen(c, ink, 'stole', () => { for (const s of [-1, 1]) c.fillRect(m + s * 0.115 - 0.04, 1.42, 0.08, 1.54); });
  if (neck) pen(c, ink, 'neck', () => { hShape(c, m, 1.52, 0.13); dot(c, m, 1.71, 0.045); c.strokeStyle = c.fillStyle; c.lineWidth = 0.03; c.beginPath(); c.arc(m, 1.72, 0.085, 0.3, Math.PI - 0.3); c.stroke(); });
  pen(c, ink, 'hands', () => { for (const s of [-1, 1]) for (let i = 0; i < 5; i++) limb(c, [[m + s * 0.27, 3.07 + i * 0.094], [m + s * 0.14, 3.1 + i * 0.094], [m + s * (i === 0 ? 0.11 : 0.035), 3.12 + i * 0.096]], 0.058, 0.044); });
  pen(c, ink, 'belt', (p) => { c.fillRect(0, BELT, TWIN.thick, 0.2); c.fillStyle = p.cut; c.fillRect(m - 0.075, BELT + 0.03, 0.15, 0.14); c.fillStyle = p.up; c.fillRect(m - 0.045, BELT + 0.055, 0.09, 0.09); });
  pen(c, ink, 'pelt', (p) => { shape(c, [[m - 0.11, BELT + 0.2], [m + 0.11, BELT + 0.2], [m + 0.13, BELT + 0.5], [m + 0.06, BELT + 0.62], [m - 0.06, BELT + 0.62], [m - 0.13, BELT + 0.5]]); limb(c, [[m, BELT + 0.55], [m + 0.015, BELT + 0.9], [m - 0.01, BELT + 1.22]], 0.09, 0.055); limb(c, [[m - 0.1, BELT + 0.45], [m - 0.15, BELT + 0.8]], 0.055, 0.035); limb(c, [[m + 0.1, BELT + 0.45], [m + 0.15, BELT + 0.8]], 0.055, 0.035); cut(c, p.cut, 0.014, [[m - 0.05, BELT + 0.26], [m - 0.055, BELT + 0.52]], [[m + 0.05, BELT + 0.26], [m + 0.055, BELT + 0.52]]); });
};
// ---- the lesser pillars ----
export const LESSER = { h: 3.9, head: 1.6, shaft: 0.96, headH: 0.86, thick: 0.38 };
export const lesser: Draw[] = [
  (c, ink) => { pen(c, ink, 'a', (p) => { at(c, 0.8, 0.44, 0.95, () => fox(c, p)); at(c, 0.82, 1.5, 0.66, () => crane(c, p)); snake(c, 0.8, 2.2, 3.1, 0.07); }); },
  (c, ink) => { pen(c, ink, 'a', (p) => { at(c, 0.8, 0.43, 1, () => boar(c, p)); at(c, 0.8, 1.35, 0.66, () => boar(c, p)); at(c, 0.8, 1.95, 0.6, () => fox(c, p)); }); },
  (c, ink) => { pen(c, ink, 'a', () => { for (const x of [0.5, 0.7, 0.9, 1.1]) snake(c, x, 1.1, 2.5, 0.06); }); pen(c, ink, 'b', (p) => at(c, 0.8, 0.43, 0.7, () => crane(c, p))); },
  (c, ink) => { pen(c, ink, 'a', (p) => { at(c, 0.5, 0.43, 0.62, () => crane(c, p)); at(c, 1.05, 0.43, 0.62, () => crane(c, p)); at(c, 0.82, 1.62, 0.8, () => fox(c, p)); at(c, 0.8, 2.4, 0.62, () => scorpion(c, p)); }); },
];
