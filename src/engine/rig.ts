/** The camera: drag to look round a point, pinch or scroll to move in, WASD or arrows to walk, double-click to go somewhere. */
import * as THREE from 'three';
import { clamp, smooth } from '../core/vec';
export class Rig {
  readonly camera = new THREE.PerspectiveCamera(50, 1, 0.15, 60000);
  /** Point we look at. */ focus = new THREE.Vector3();
  floor: (x: number, z: number) => number = () => -Infinity;
  /** Farthest you may go from the middle, metres. */ reach = 2500;
  /** Smallest gap between camera and ground. */ clearance = 1.5;
  minDist = 0.6; maxDist = 6000;
  private keys = new Set<string>(); private pointers = new Map<number, { x: number; y: number }>();
  private flight: { from: THREE.Vector3; to: THREE.Vector3; f0: THREE.Vector3; f1: THREE.Vector3; t: number; s: number; lift: number; done?: () => void } | null = null;
  private spin = new THREE.Vector2(); private pinch = 0; private off = new AbortController();
  /** Called when the visitor takes the camera themselves. */ onTake: () => void = () => {};
  private taken = false; calm = false;
  constructor(el: HTMLElement) {
    const on = <K extends keyof HTMLElementEventMap>(k: K, f: (e: HTMLElementEventMap[K]) => void, o: AddEventListenerOptions = {}) => el.addEventListener(k, f, { ...o, signal: this.off.signal });
    on('pointerdown', (e) => { el.setPointerCapture(e.pointerId); this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.pinch = 0; });
    on('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId); if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (this.pointers.size === 1) { if (e.buttons & 2 || e.shiftKey) this.pan(dx, dy); else { this.take(); this.spin.set(dx, dy); this.turn(dx * 0.0045, dy * 0.0035); } }
      else if (this.pointers.size === 2) { const [a, b] = [...this.pointers.values()], d = Math.hypot(a!.x - b!.x, a!.y - b!.y); if (this.pinch) this.zoom(this.pinch / d); this.pinch = d; this.pan(dx / 2, dy / 2); }
    });
    const up = (e: PointerEvent) => { this.pointers.delete(e.pointerId); this.pinch = 0; };
    on('pointerup', up); on('pointercancel', up); on('contextmenu', (e) => e.preventDefault());
    on('wheel', (e) => { e.preventDefault(); this.zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0016)); }, { passive: false });
    on('keydown', (e) => { const k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'q', 'e', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', '+', '-', '='].includes(k)) { this.keys.add(k); this.take(); e.preventDefault(); } });
    on('keyup', (e) => { this.keys.delete(e.key.toLowerCase()); }); on('blur', () => this.keys.clear());
  }
  get flying(): boolean { return this.flight !== null; }
  private take(): void { this.flight = null; if (!this.taken) { this.taken = true; this.onTake(); } }
  /** Turns the eye about the focus. */
  turn(yaw: number, pitch: number): void {
    const o = this.camera.position.clone().sub(this.focus), s = new THREE.Spherical().setFromVector3(o);
    s.theta -= yaw; s.phi = clamp(s.phi - pitch, 0.06, Math.PI - 0.25); this.camera.position.copy(this.focus).add(o.setFromSpherical(s)); this.settle();
  }
  zoom(k: number): void {
    this.take(); const o = this.camera.position.clone().sub(this.focus), d = clamp(o.length() * k, this.minDist, this.maxDist);
    // Pushing in at the nearest point walks forward instead of stopping dead.
    if (k < 1 && o.length() * k < this.minDist) { const f = o.clone().normalize().multiplyScalar(-this.minDist * 0.4); this.focus.add(f); this.camera.position.add(f); } else this.camera.position.copy(this.focus).add(o.setLength(d));
    this.settle();
  }
  private pan(dx: number, dy: number): void { this.take(); const d = this.camera.position.distanceTo(this.focus) * 0.0016; this.walk(-dx * d, dy * d); }
  private walk(right: number, forward: number, up = 0): void {
    const f = this.focus.clone().sub(this.camera.position).setY(0).normalize(), m = new THREE.Vector3(-f.z, 0, f.x).multiplyScalar(right).addScaledVector(f, forward); m.y = up;
    const g0 = this.floor(this.focus.x, this.focus.z); this.focus.add(m); const r = Math.hypot(this.focus.x, this.focus.z); if (r > this.reach) { this.focus.sub(m); return; }
    const g1 = this.floor(this.focus.x, this.focus.z), rise = Number.isFinite(g0) && Number.isFinite(g1) ? g1 - g0 : 0; this.focus.y += rise; m.y += rise; this.camera.position.add(m); this.settle();
  }
  private settle(): void { const p = this.camera.position, g = this.floor(p.x, p.z) + this.clearance; if (p.y < g) p.y = g; this.camera.lookAt(this.focus); }
  jump(eye: THREE.Vector3, focus: THREE.Vector3): void { this.flight = null; this.taken = false; this.camera.position.copy(eye); this.focus.copy(focus); this.settle(); }
  fly(eye: THREE.Vector3, focus: THREE.Vector3, seconds?: number, done?: () => void): void {
    const d = eye.distanceTo(this.camera.position);
    if (this.calm) { this.jump(eye, focus); done?.(); return; }
    this.taken = false;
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
    if (k.size) {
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
