/** Owns the canvas: one renderer, one stage at a time, and a frame rate that looks after itself. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { AIR } from './dress';
import { pickQuality, type Quality } from './quality';

export interface Stage {
  scene: THREE.Scene; camera: THREE.PerspectiveCamera;
  update(dt: number, t: number): void;
  resize(w: number, h: number): void;
  exposure(): number;
  /** Strength of the glow round bright things. */ bloom?: number;
  dispose(): void;
}
export class Theatre {
  readonly renderer: THREE.WebGLRenderer; readonly quality: Quality;
  stage: Stage | null = null; frames = 0; private stale = true;
  private composer: EffectComposer | null = null; private bloom: UnrealBloomPass | null = null; private pass: RenderPass | null = null;
  private last = 0; private t = 0; private slow = 0; private scale = 1; private exposure = 1;
  constructor(readonly canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.quality = pickQuality(this.renderer.getContext());
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFShadowMap;
    new ResizeObserver(() => this.resize()).observe(canvas);
    this.renderer.setAnimationLoop((now) => this.frame(now));
  }
  show(s: Stage): void { this.stage?.dispose(); this.stage = s; this.makeComposer(); this.resize(); this.frames = 0; this.exposure = s.exposure(); }
  private makeComposer(): void {
    this.composer?.dispose(); this.composer = null; this.bloom = null;
    if (!this.quality.post || !this.stage) return;
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    this.composer = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: this.quality.tier === 'high' ? 4 : 2 }));
    this.pass = new RenderPass(this.stage.scene, this.stage.camera); this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), this.stage.bloom ?? 0.16, 0.7, 1.0);
    this.composer.addPass(this.pass); this.composer.addPass(this.bloom); this.composer.addPass(new OutputPass());
  }
  resize(): void {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight; if (!w || !h) return;
    const dpr = this.quality.dpr * this.scale;
    this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false); this.composer?.setPixelRatio(dpr); this.composer?.setSize(w, h); this.stage?.resize(w, h); this.stale = true;
  }
  private frame(now: number): void {
    const real = (now - this.last) / 1000, dt = Math.min(0.1, real || 0.016); this.last = now;
    const s = this.stage; if (!s || document.hidden) return;
    // While a photograph covers the scene, leave the last picture up. A resize wipes it, so then draw once more.
    if (this.frames && !this.stale && document.querySelector('dialog[open]')) return;
    this.stale = false;
    this.t += dt; if (!this.quality.calm) AIR.uTime.value = this.t;
    // Too slow for two seconds: draw fewer pixels. It never goes back up, so it cannot flicker. Before drawing, because a resize wipes the canvas.
    if (this.frames > 30) { this.slow = real > 1 / 26 ? this.slow + real : Math.max(0, this.slow - real); if (this.slow > 2 && this.scale > 0.55) { this.scale *= 0.8; this.slow = 0; this.resize(); } }
    s.update(dt, this.t);
    this.exposure += (s.exposure() - this.exposure) * Math.min(1, dt * 3); this.renderer.toneMappingExposure = this.exposure;
    if (this.composer) this.composer.render(dt); else this.renderer.render(s.scene, s.camera);
    this.frames++;
  }
}
