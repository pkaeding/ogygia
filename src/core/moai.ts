/**
 * How a standing statue walks: a weight rocking from side to side on a rounded base, pulled by ropes near the top.
 * Small tilts swing like a pendulum. Past the edge of the base only the shape holds it, and past `tipDeg` nothing does.
 */
import { DEG, clamp, smooth } from './vec';

/** The trial reported by Lipo and Hunt in 2012 and again in 2025: a 4.35 tonne copy, 18 people on three ropes, 100 m in 40 minutes. */
export const TRIAL = { tonnes: 4.35, people: 18, ropes: 3, metres: 100, minutes: 40 } as const;
export const G = 9.81;
/** One statue. Shares of the height come from the average of 887 moai: 4.05 m tall, 1.6 m wide at the foot. */
export interface Figure { height: number; /** Half the width of the foot, metres. */ half: number; /** Height of the balance point. */ mid: number; /** Foot in front of the balance point. */ toe: number; kg: number; /** Radius of the rounded base, metres. */ round: number }
export const figure = (height: number, kg: number): Figure => ({ height, half: (height * 1.6) / 4.05 / 2, mid: height * 0.46, toe: height * 0.135, kg, round: height * 1.25 });
export const COPY = figure(3.05, TRIAL.tonnes * 1000);

const reach = (f: Figure): number => Math.hypot(f.half, f.mid);
/** Turning speed squared of a slender block about its foot: 3g / 4R, after Housner 1963. */
export const spring = (f: Figure): number => (3 * G) / (4 * reach(f));
/** Sideways tilt, degrees, at which the balance point passes the edge and it goes over. */
export const tipDeg = (f: Figure): number => Math.atan2(f.half, f.mid) / DEG;
/** Forward lean, degrees, at which it falls on its face. */
export const faceDeg = (f: Figure): number => Math.atan2(f.toe, f.mid) / DEG;
/** Pull towards upright at a tilt (radians): grows like a pendulum's on the rounded base, then fades to nothing at the tipping point. */
export function righting(f: Figure, tilt: number): number {
  const a = Math.abs(tilt), edge = Math.sin(tipDeg(f) * DEG - a), roll = ((f.round - f.mid) / reach(f)) * Math.sin(a);
  return Math.sign(tilt) * Math.min(roll, edge);
}
/** Time of one small swing there and back, seconds. */
export const swing = (f: Figure): number => (2 * Math.PI) / Math.sqrt((spring(f) * (f.round - f.mid)) / reach(f));
/** Turning push of a rope crew, radians per second squared. A person leaning on a rope pulls about 350 newtons. */
export const heave = (f: Figure, people: number, newtons = 350): number => (people * newtons * f.height * 0.8) / ((4 / 3) * f.kg * reach(f) ** 2);
/** How well a forward lean turns rocking into walking: nothing when upright, full from six degrees. */
export const stride = (lean: number): number => smooth(1.5, 6, lean);

export type Fate = 'up' | 'side' | 'face';
const PULL = 0.45, LOSS = 0.9, TURN = 13;
export class Walker {
  /** Sideways tilt, radians, plus to its left as you face it. */ tilt = 0; private rate = 0;
  /** Forward fall, radians. */ pitch = 0; private drop = 0;
  /** Twist to one side, radians. */ yaw = 0; private want = 0;
  gone = 0; steps = 0; seconds = 0; fate: Fate = 'up'; private peak = 0; private side = 0; private rope: [number, number] = [0, 0]; last = 0;
  constructor(readonly f: Figure = COPY, public lean = 9, readonly crew = 6) {}
  /** Which ropes are tight just now: left, right, 0..1. */
  get ropes(): [number, number] { return [this.rope[0] / PULL, this.rope[1] / PULL]; }
  get tiltDeg(): number { return this.tilt / DEG; }
  /** Degrees reached on the latest swing. */ get reachDeg(): number { return this.peak / DEG; }
  pull(side: -1 | 1): void { if (this.fate === 'up') this.rope[side < 0 ? 0 : 1] = PULL; }
  /** What a crew that knows the rhythm does: pull the way it is already going, and rest when it swings enough. */
  keepTime(aim = 5.5): void {
    if (this.fate !== 'up' || this.rope[0] > 0 || this.rope[1] > 0) return;
    if (Math.abs(this.tilt) < 0.004 && Math.abs(this.rate) < 0.02) { this.pull(1); return; }
    const s = Math.sign(this.rate) as -1 | 1; if (this.tilt * s <= 0 && Math.abs(this.last) < aim) this.pull(s);
  }
  step(dt: number): void {
    const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n; for (let i = 0; i < n; i++) this.tick(h);
  }
  private tick(h: number): void {
    const f = this.f, up = this.fate === 'up'; if (up && (this.rate || this.tilt || this.rope[0] || this.rope[1])) this.seconds += h;
    if (this.fate === 'face') { this.drop += spring(f) * Math.sin(this.pitch + 0.12) * h; this.pitch += this.drop * h; if (this.pitch > 1.5) { this.pitch = 1.5; this.drop = 0; } this.tilt *= 1 - 3 * h; return; }
    const pushing = heave(f, this.crew) * ((this.rope[1] > 0 ? 1 : 0) - (this.rope[0] > 0 ? 1 : 0)); this.rope = [Math.max(0, this.rope[0] - h), Math.max(0, this.rope[1] - h)];
    if (this.fate === 'side') { this.rate += -spring(f) * righting(f, this.tilt) * h; this.tilt = clamp(this.tilt + this.rate * h, -1.5, 1.5); return; }
    const was = this.tilt; this.rate += (pushing - spring(f) * righting(f, was)) * h; this.tilt += this.rate * h; this.peak = Math.max(this.peak, Math.abs(this.tilt));
    this.yaw += (this.want - this.yaw) * Math.min(1, h * 5);
    if (was !== 0 && Math.sign(was) !== Math.sign(this.tilt)) this.land(Math.sign(was));
    if (Math.abs(this.tilt) > tipDeg(f) * DEG) { this.fate = 'side'; this.rope = [0, 0]; }
    if (Math.abs(this.rate) < 0.004 && Math.abs(this.tilt) < 0.002 && !pushing) { this.rate = 0; this.tilt = 0; }
  }
  /** The weight comes down off one edge. If it leaned forward enough, the free side has swung ahead. */
  private land(from: number): void {
    const deg = this.peak / DEG; this.last = deg; this.peak = 0; this.rate *= LOSS;
    if (deg < 1.5) return;
    if (this.lean > faceDeg(this.f) - deg * 0.12) { this.fate = 'face'; this.pitch = 0; this.drop = 0.12; this.rope = [0, 0]; return; }
    const turn = TURN * DEG * clamp(deg / 7, 0, 1.3) * stride(this.lean); this.want = from * turn;
    if (from !== this.side) { const d = this.f.half * Math.sin(turn); this.gone += d; if (d > 0.01) this.steps++; } this.side = from;
  }
  /** Minutes this pace would need for 100 metres, or null if it is not moving. */
  get minutes(): number | null { return this.gone > 0.2 ? ((TRIAL.metres / this.gone) * this.seconds) / 60 : null; }
}
/** Share of the old palm forest still standing: whole until people came about 1200, gone by about 1650. */
export const palmsLeft = (year: number): number => 1 - smooth(1200, 1650, year);
