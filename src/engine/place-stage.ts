import * as THREE from 'three';
import type { Place, Stop } from '../content/types';
import type { Moment } from '../core/sky';
import { rng } from '../core/rng';
import type { Figures, Stars } from '../core/stars';
import { AIR, dressAll } from './dress';
import { Ground } from './ground';
import type { Build, Kit, Toy } from './kit';
import type { Quality } from './quality';
import { Rig } from './rig';
import { Sky } from './sky';
import type { Stage } from './theatre';

export class PlaceStage implements Stage {
  readonly scene = new THREE.Scene(); readonly sky: Sky; readonly rig: Rig; toys: Toy[] = []; moment: Moment; bloom = 0.14;
  stop = ''; onMoment: () => void = () => {}; /** After each step, for things drawn over the scene. */ onFrame: () => void = () => {};
  private ticks: ((dt: number, t: number) => void)[] = []; private arrivals: ((s: string) => void)[] = [];
  private fade: { from: Moment; to: Moment; t: number } | null = null;
  private constructor(readonly place: Place, readonly ground: Ground, canvas: HTMLElement, stars: Stars, figures: Figures, private quality: Quality) {
    this.sky = new Sky(stars, figures, quality); this.rig = new Rig(canvas); this.rig.calm = quality.calm; this.moment = { ...place.when }; this.scene.add(this.sky.group);
  }
  get camera(): THREE.PerspectiveCamera { return this.rig.camera; }
  static async open(place: Place, build: Build, canvas: HTMLElement, stars: Stars, figures: Figures, quality: Quality): Promise<PlaceStage> {
    const s = new PlaceStage(place, await Ground.load(place.id), canvas, stars, figures, quality);
    AIR.uHaze.value = 1 / 22000; AIR.uFall.value = 1 / 900; AIR.uBase.value = 0; AIR.uClouds.value = 0.35;
    let landed = false;
    const kit: Kit = {
      scene: s.scene, quality, sky: s.sky, rig: s.rig, r: rng(place.id), ground: s.ground,
      land: (look) => { s.ground.build(look, quality); s.scene.add(s.ground.group); landed = true; },
      height: (x, z) => s.ground.height(x, z), add: (...o) => { for (const x of o) { dressAll(x); s.scene.add(x); } },
      tick: (f) => s.ticks.push(f), arrive: (f) => s.arrivals.push(f), setMoment: (m) => s.setMoment(m),
      haze: (see, thin = 900, base = 0) => { AIR.uHaze.value = 1 / see; AIR.uFall.value = 1 / thin; AIR.uBase.value = base; }, clouds: (a) => { AIR.uClouds.value = a; },
    };
    s.sky.set(s.moment, place.lat);
    s.toys = (await build(kit)) ?? [];
    if (!landed) kit.land({});
    s.rig.floor = (x, z) => s.ground.height(x, z);
    return s;
  }
  private spot(p: readonly [number, number, number]): THREE.Vector3 { return new THREE.Vector3(p[0], this.ground.height(p[0], p[2]) + p[1], p[2]); }
  go(stop: Stop, instant = false): void {
    this.stop = stop.id; const eye = this.spot(stop.eye), look = this.spot(stop.look);
    // On a tall screen, step back so the same things fit.
    if (this.camera.aspect < 1 && !stop.stay) eye.sub(look).multiplyScalar(1.25).add(look);
    if (instant) this.rig.jump(eye, look); else this.rig.fly(eye, look);
    const to = { ...this.place.when, ...stop.when };
    if (instant || this.quality.calm) this.setMoment(to); else this.fade = { from: { ...this.moment }, to, t: 0 };
    for (const f of this.arrivals) f(stop.id);
  }
  setMoment(m: Partial<Moment>): void { this.fade = null; this.moment = { ...this.moment, ...m }; this.sky.set(this.moment, this.place.lat); this.onMoment(); }
  get settled(): boolean { return !this.fade && !this.rig.flying; }
  update(dt: number, t: number): void {
    if (this.fade) {
      const f = this.fade; f.t = Math.min(1, f.t + dt / 3.2); const k = f.t * f.t * (3 - 2 * f.t), m = (a: number, b: number) => a + (b - a) * k;
      this.moment = { hour: m(f.from.hour, f.to.hour), day: m(f.from.day, f.to.day), year: m(f.from.year, f.to.year) }; this.sky.set(this.moment, this.place.lat); this.onMoment(); if (f.t >= 1) this.fade = null;
    }
    this.rig.update(dt);
    const d = this.camera.position.distanceTo(this.rig.focus); this.sky.shadowsAt(this.rig.focus, Math.min(900, Math.max(14, d * 1.5)));
    for (const f of this.ticks) f(dt, t);
    this.camera.updateMatrixWorld(); this.onFrame();
  }
  exposure(): number { return this.sky.exposure; }
  resize(w: number, h: number): void { this.rig.resize(w, h); }
  dispose(): void {
    this.rig.dispose(); this.sky.sun.shadow.map?.dispose();
    this.scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); for (const x of m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : []) { (x as THREE.MeshStandardMaterial).map?.dispose(); x.dispose(); } });
  }
}
