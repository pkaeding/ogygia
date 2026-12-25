/** The camera: drag to look round a point, pinch or scroll to move in, WASD or arrows to walk, double-click to go somewhere. */
import * as THREE from 'three';
import { clamp, smooth } from '../core/vec';
import { sight, Walker, type Hollow } from '../core/walk';
/** A hollow given in a group's own metres, for a rig that works in the world's. */
export function indoors(group: THREE.Object3D, air: Hollow): Hollow { const m = group.matrixWorld, v = new THREE.Vector3(), back = new THREE.Matrix4(); group.updateWorldMatrix(true, true); back.copy(m).invert(); return (x, y, z) => { v.set(x, y, z).applyMatrix4(back); return air(v.x, v.y, v.z); }; }
export class Rig {
  readonly camera = new THREE.PerspectiveCamera(50, 1, 0.15, 60000);
  /** Point we look at. */ focus = new THREE.Vector3();
  floor: (x: number, z: number) => number = () => -Infinity;
  /** Farthest you may go from the middle, metres. */ reach = 2500;
  /** Smallest gap between camera and ground. */ clearance = 1.5;
  minDist = 0.6; maxDist = 6000;
  /** Inside a hollow the eye stands still while you look round, and rock is solid: you walk, follow the steps, and duck. Null out of doors. */
  get hollow(): Hollow | null { return this.air; }
  set hollow(f: Hollow | null) { if (f === this.air) return; this.air = f; this.walker = null; this.goal = null; }
  private air: Hollow | null = null; private walker: Walker | null = null; private goal: { x: number; z: number; left: number } | null = null; private tap = { t: 0, x: 0, y: 0, moved: 0 };
  private keys = new Set<string>(); private pointers = new Map<number, { x: number; y: number }>();
  private flight: { from: THREE.Vector3; to: THREE.Vector3; f0: THREE.Vector3; f1: THREE.Vector3; t: number; s: number; lift: number; done?: () => void } | null = null;
  private spin = new THREE.Vector2(); private pinch = 0; private off = new AbortController();
  /** Called when the visitor takes the camera themselves. */ onTake: () => void = () => {};
  private taken = false; calm = false;
  constructor(el: HTMLElement) {
    const on = <K extends keyof HTMLElementEventMap>(k: K, f: (e: HTMLElementEventMap[K]) => void, o: AddEventListenerOptions = {}) => el.addEventListener(k, f, { ...o, signal: this.off.signal });
    on('pointerdown', (e) => { el.setPointerCapture(e.pointerId); this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.pinch = 0; this.tap.moved = this.pointers.size > 1 ? 99 : 0; });
    on('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId); if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; this.tap.moved += Math.abs(dx) + Math.abs(dy);
      if (this.pointers.size === 1) { if (e.buttons & 2 || e.shiftKey) this.pan(dx, dy); else { this.take(); this.spin.set(dx, dy); this.turn(dx * 0.0045, dy * 0.0035); } }
      else if (this.pointers.size === 2) { const [a, b] = [...this.pointers.values()], d = Math.hypot(a!.x - b!.x, a!.y - b!.y); if (this.pinch) this.zoom(this.pinch / d); this.pinch = d; this.pan(dx / 2, dy / 2); }
    });
    const up = (e: PointerEvent) => { this.pointers.delete(e.pointerId); this.pinch = 0; };
    // Two taps on the same spot, indoors: walk there. Made by hand, as not every phone tells of a double tap.
    on('pointerup', (e) => { up(e); const now = performance.now(), k = this.tap; if (k.moved > 12) return; if (now - k.t < 400 && Math.hypot(e.clientX - k.x, e.clientY - k.y) < 30) { k.t = 0; const b = el.getBoundingClientRect(); this.walkTo(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2); } else { k.t = now; k.x = e.clientX; k.y = e.clientY; } }); on('pointercancel', up); on('contextmenu', (e) => e.preventDefault());
    on('wheel', (e) => { e.preventDefault(); this.zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0016)); }, { passive: false });
    on('keydown', (e) => { const k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'q', 'e', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', '+', '-', '='].includes(k)) { this.keys.add(k); this.take(); e.preventDefault(); } });
    on('keyup', (e) => { this.keys.delete(e.key.toLowerCase()); }); on('blur', () => this.keys.clear());
  }
  /** True once the visitor has set off on foot indoors. */ get walking(): boolean { return this.walker !== null; }
  get flying(): boolean { return this.flight !== null; }
  private take(): void {
    // Taking over half way into a room: be in the room, not in the rock on the way to it.
    if (this.flight && this.air) { this.camera.position.copy(this.flight.to); this.focus.copy(this.flight.f1); }
    this.flight = null; this.goal = null; if (!this.taken) { this.taken = true; this.onTake(); }
  }
  /** Turns the eye about the focus. */
  turn(yaw: number, pitch: number): void {
    if (this.air) { this.gaze(yaw, pitch); return; }
    const o = this.camera.position.clone().sub(this.focus), s = new THREE.Spherical().setFromVector3(o);
    s.theta -= yaw; s.phi = clamp(s.phi - pitch, 0.06, Math.PI - 0.25); this.camera.position.copy(this.focus).add(o.setFromSpherical(s)); this.settle();
  }
  zoom(k: number): void {
    this.take(); if (this.air) { this.go(0, -Math.log(k) * 2.2); return; }
    const o = this.camera.position.clone().sub(this.focus), d = clamp(o.length() * k, this.minDist, this.maxDist);
    // Pushing in at the nearest point walks forward instead of stopping dead.
    if (k < 1 && o.length() * k < this.minDist) { const f = o.clone().normalize().multiplyScalar(-this.minDist * 0.4); this.focus.add(f); this.camera.position.add(f); } else this.camera.position.copy(this.focus).add(o.setLength(d));
    this.settle();
  }
  /** Indoors: turns the head, with the view held under the finger. */
  private gaze(yaw: number, pitch: number): void {
    const p = this.camera.position, o = this.focus.clone().sub(p), s = new THREE.Spherical().setFromVector3(o); s.radius = Math.max(s.radius, 0.5); s.theta += yaw; s.phi = clamp(s.phi - pitch, 0.08, Math.PI - 0.08);
    this.focus.copy(p).add(o.setFromSpherical(s)); this.camera.lookAt(this.focus);
  }
  /** Indoors: steps along the ground, or along the look when it is steep. */
  private go(right: number, forward: number, up = 0): number {
    const p = this.camera.position, d = this.focus.clone().sub(p), w = (this.walker ??= new Walker(this.air!, p)), u = d.clone().normalize(), steep = smooth(0.5, 0.8, Math.abs(u.y)), l = Math.hypot(u.x, u.z) || 1, fx = u.x / l, fz = u.z / l, on = forward * (1 - steep * (1 - l));
    const got = w.move(fx * on - fz * right, forward * u.y * steep + up, fz * on + fx * right); this.focus.copy(p).add(d); this.camera.lookAt(this.focus); return got;
  }
  /** Indoors: sets off for the spot under a tap. */
  private walkTo(x: number, y: number): void {
    if (!this.air) return; this.take(); const c = this.camera; c.updateMatrixWorld(); const d = new THREE.Vector3(x, y, 0.5).unproject(c).sub(c.position).normalize(), far = sight(this.air, c.position, d) - 0.5;
    if (far > 0.2) this.goal = { x: c.position.x + d.x * far, z: c.position.z + d.z * far, left: far * 1.6 + 1 };
  }
  private pan(dx: number, dy: number): void { this.take(); if (this.air) { this.go(-dx * 0.006, dy * 0.006); return; } const d = this.camera.position.distanceTo(this.focus) * 0.0016; this.walk(-dx * d, dy * d); }
  private walk(right: number, forward: number, up = 0): void {
    const f = this.focus.clone().sub(this.camera.position).setY(0).normalize(), m = new THREE.Vector3(-f.z, 0, f.x).multiplyScalar(right).addScaledVector(f, forward); m.y = up;
    const g0 = this.floor(this.focus.x, this.focus.z); this.focus.add(m); const r = Math.hypot(this.focus.x, this.focus.z); if (r > this.reach) { this.focus.sub(m); return; }
    const g1 = this.floor(this.focus.x, this.focus.z), rise = Number.isFinite(g0) && Number.isFinite(g1) ? g1 - g0 : 0; this.focus.y += rise; m.y += rise; this.camera.position.add(m); this.settle();
  }
  private settle(): void { const p = this.camera.position, g = this.floor(p.x, p.z) + this.clearance; if (p.y < g) p.y = g; this.camera.lookAt(this.focus); }
  jump(eye: THREE.Vector3, focus: THREE.Vector3): void { this.flight = null; this.walker = null; this.goal = null; this.taken = false; this.camera.position.copy(eye); this.focus.copy(focus); this.settle(); }
  fly(eye: THREE.Vector3, focus: THREE.Vector3, seconds?: number, done?: () => void): void {
    const d = eye.distanceTo(this.camera.position);
    if (this.calm) { this.jump(eye, focus); done?.(); return; }
    this.taken = false; this.walker = null; this.goal = null;
    this.flight = { from: this.camera.position.clone(), to: eye.clone(), f0: this.focus.clone(), f1: focus.clone(), t: 0, s: seconds ?? clamp(1.6 + Math.log10(1 + d) * 1.3, 1.6, 6), lift: d > 12 ? d * 0.12 : 0, done };
  }
  update(dt: number): void {
    const f = this.flight;
    if (f) {
      f.t = Math.min(1, f.t + dt / f.s); const k = smooth(0, 1, smooth(-0.05, 1.05, f.t)), g = smooth(0, 0.85, f.t);
      this.camera.position.lerpVectors(f.from, f.to, k); this.camera.position.y += Math.sin(Math.PI * k) * f.lift; this.focus.lerpVectors(f.f0, f.f1, g); this.settle();
      if (f.t >= 1) { this.flight = null; f.done?.(); }
      return;
    }
    const k = this.keys;
    if (this.goal) {
      const g = this.goal, p = this.camera.position, x = g.x - p.x, z = g.z - p.z, l = Math.hypot(x, z), s = Math.min(l, dt * 2); g.left -= s; const d = this.focus.clone().sub(p), w = (this.walker ??= new Walker(this.air!, p));
      const got = l > 0.05 ? w.move((x / l) * s, 0, (z / l) * s) : 0; this.focus.copy(p).add(d); this.camera.lookAt(this.focus); if (got < s * 0.2 || g.left < 0) this.goal = null;
    }
    if (k.size && this.air) {
      const has = (...n: string[]) => (n.some((x) => k.has(x)) ? 1 : 0), v = dt * 2;
      this.go((has('d') - has('a')) * v, (has('w', 'arrowup', '+', '=') - has('s', 'arrowdown', '-')) * v, (has('e') - has('q')) * v * 0.6); const t = has('arrowleft') - has('arrowright'); if (t) this.gaze(t * dt * 1.4, 0);
    } else if (k.size) {
      const v = clamp(this.camera.position.distanceTo(this.focus), 6, 900) * dt * 0.75, has = (...n: string[]) => (n.some((x) => k.has(x)) ? 1 : 0);
      this.walk((has('d') - has('a')) * v, (has('w', 'arrowup') - has('s', 'arrowdown')) * v, (has('e') - has('q')) * v);
      const t = has('arrowleft') - has('arrowright'); if (t) this.turn(t * dt * 1.2, 0);
      const z = has('+', '=') - has('-'); if (z) this.zoom(Math.exp(-z * dt * 1.5));
    }
    if (!this.pointers.size && this.spin.lengthSq() > 0.02 && !this.calm) { this.turn(this.spin.x * 0.0045, this.spin.y * 0.0035); this.spin.multiplyScalar(Math.exp(-dt * 7)); }
  }
  /** True while a panel covers the right side (or, on a tall screen, the bottom half), so the middle of the view moves out from under it. */ aside = true;
  private size = { w: 1, h: 1 };
  resize(w = this.size.w, h = this.size.h): void {
    this.size = { w, h }; const c = this.camera; c.aspect = w / h; c.fov = w < h ? 64 : 50;
    if (this.aside && w > 900) c.setViewOffset(w, h, Math.min(0.17 * w, 230), 0, w, h); else if (this.aside && w < h) c.setViewOffset(w, h, 0, h * 0.2, w, h); else c.clearViewOffset();
    c.updateProjectionMatrix();
  }
  dispose(): void { this.off.abort(); }
}
