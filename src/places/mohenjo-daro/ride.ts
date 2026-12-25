import * as THREE from 'three';
import { along, DRAIN, LENGTH, pace, type Leg } from '../../core/mohenjo-daro';
import type { Kit } from '../../engine/kit';
import { dress } from '../../engine/dress';
import { jar, leaf } from './things';

const v = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]);
/** Where the eye goes, seen from the water, on each part of the way: back along the flow, up, and out from the wall. */
const EYE: Record<Leg, [number, number, number]> = { bath: [0.8, 0.62, 0], chute: [0.2, 0.75, -1.15], lane: [1.0, 0.4, 0], street: [1.2, 0.47, 0], dark: [1.0, 0.5, 0], out: [3.4, 1.9, 0] };
/** The poured water, a leaf that floats on it, and the eye that follows. */
export class Ride {
  readonly group = new THREE.Group(); s = 0; private playing = false; private last = new THREE.Vector3(); private free = false;
  private marks: number[] = []; private stream: THREE.Mesh; private leaf: THREE.Mesh; private pot: THREE.Mesh; private wet: THREE.MeshStandardMaterial;
  constructor(private kit: Kit) {
    for (let s = 0; s < LENGTH; s += s < 62 ? 0.12 : 0.5) this.marks.push(s); this.marks.push(LENGTH);
    this.wet = new THREE.MeshStandardMaterial({ color: '#5d7f86', roughness: 0.12, transparent: true, opacity: 0.82, side: THREE.DoubleSide }); dress(this.wet, { grain: { contrast: 0.35, size: 0.22, bump: 0.012 } });
    this.stream = new THREE.Mesh(this.ribbon(1), this.wet); this.stream.frustumCulled = false; this.stream.receiveShadow = true;
    // The neighbours' water is always in the street drain.
    const always = new THREE.Mesh(this.ribbon(0.92, 17.5), this.wet); always.position.y = -0.02; always.receiveShadow = true;
    this.leaf = new THREE.Mesh(leaf(), dress(new THREE.MeshStandardMaterial({ color: '#d9b23c', roughness: 0.8, side: THREE.DoubleSide, vertexColors: true }))); this.leaf.castShadow = true;
    this.pot = new THREE.Mesh(jar(), dress(new THREE.MeshStandardMaterial({ roughness: 0.85, vertexColors: true }))); this.pot.castShadow = true; this.pot.position.copy(v(along(0).at)).add(new THREE.Vector3(-0.35, 0.05, 0.4));
    this.group.add(this.stream, always, this.leaf, this.pot); this.show(0);
  }
  private ribbon(k: number, from = 0): THREE.BufferGeometry {
    const pos: number[] = [], uv: number[] = [], idx: number[] = []; let side = new THREE.Vector3(1, 0, 0);
    this.marks.forEach((s, i) => { const q = along(Math.max(s, from)), a = v(along(s - 0.15).at), d = v(along(s + 0.15).at).sub(a); d.y = 0; if (d.length() > 0.05) side = side.clone().lerp(new THREE.Vector3(-d.z, 0, d.x).normalize(), i ? 0.45 : 1).normalize(); const p = v(q.at), w = q.wide * 0.5 * k; pos.push(p.x - side.x * w, p.y, p.z - side.z * w, p.x + side.x * w, p.y, p.z + side.z * w); uv.push(0, s, 1, s); if (i) { const o = i * 2; idx.push(o - 2, o - 1, o, o - 1, o + 1, o); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const n = g.getAttribute('normal'); for (let i = 0; i < n.count; i++) if (n.getY(i) < 0) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)); return g;
  }
  private view(s: number): [THREE.Vector3, THREE.Vector3] {
    const eye = new THREE.Vector3(), at = new THREE.Vector3(), n = 9;
    for (let i = 0; i < n; i++) { const q = s + ((i - 4) / 4) * 0.7, b = along(q), [back, up, out] = EYE[b.where], A = v(along(Math.max(0, q - back)).at), P = v(b.at); if (b.where === 'chute') A.lerp(P, 0.8); eye.add(A.setY(Math.max(A.y, P.y - 0.05) + up)).setZ(eye.z + out); at.add(v(along(q + (b.where === 'out' ? 7 : b.where === 'chute' ? 0.35 : 1.5)).at)); }
    return [eye.divideScalar(n), at.divideScalar(n)];
  }
  get where(): Leg { return along(this.s).where; }
  get riding(): boolean { return this.s > 0; }
  private show(s: number): void {
    this.s = s; const k = this.marks.findIndex((m) => m >= s), tail = Math.max(0, k - (s < 62 ? 95 : 60)); this.stream.geometry.setDrawRange(tail * 6, Math.max(0, (k - tail) * 6)); this.stream.visible = s > 0;
    const p = v(along(s).at); this.leaf.position.copy(p).setY(p.y + 0.025); this.leaf.rotation.y = s * 0.7; this.leaf.visible = s > 0; this.pot.rotation.z = s > 0 ? -1.75 : 0; this.pot.position.y = along(0).at[1] + (s > 0 ? 0.2 : 0.02);
    if (this.where === 'dark') this.leaf.scale.setScalar(1.6); else this.leaf.scale.setScalar(1);
  }
  private look(): void { const [e, a] = this.view(this.s); this.kit.rig.jump(e, a); this.last.copy(this.kit.rig.camera.position); }
  /** Puts the water this far along the way, and the eye behind it. */
  to(s: number): void { this.playing = false; this.show(s); if (s > 0) this.look(); }
  pour(): void { this.show(0.05); this.free = false; this.playing = true; this.look(); }
  stop(): void { this.playing = false; this.show(0); }
  tick(dt: number): void {
    if (!this.playing) return; if (this.kit.rig.camera.position.distanceTo(this.last) > 0.02) this.free = true;
    this.show(Math.min(LENGTH, this.s + Math.min(dt, 0.1) * pace(this.where))); if (this.s >= LENGTH) this.playing = false; if (!this.free) this.look();
  }
}
export const NOTES: Record<Leg, string> = {
  bath: 'The floor is brick set on edge, tight as a drum, and it slopes to one corner. Two hundred generations ago, somebody thought about where the water would go.',
  chute: 'Out through the wall and down an open brick chute. Clay pipes did the same job inside some walls.',
  lane: 'Every lane has a drain. Loose bricks lie across the top, so that they can be lifted off and the mud scooped out.',
  street: 'Now you are in the big one, under First Street. Your neighbours’ baths are in here with you.',
  dark: 'Under the paving. The bricks step inward to close over your head. Some drains here were tall enough to walk in.',
  out: 'Out into the sun. We send it to the river. Where the water really went, to a field, a pit or the plain, is still argued over.',
};
export const START = DRAIN.chute;
