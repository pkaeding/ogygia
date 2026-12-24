/** What a place's builder is given, and what it may give back. */
import type * as THREE from 'three';
import type { Moment } from '../core/sky';
import type { Rng } from '../core/rng';
import type { Ground, GroundLook } from './ground';
import type { Quality } from './quality';
import type { Rig } from './rig';
import type { Sky } from './sky';

interface ToyBase { id: string; label: string; /** Stop ids where it shows; everywhere if left out. */ stops?: string[]; /** One line under the control, read again after each change. */ note?: () => string }
export type Toy =
  | (ToyBase & { kind: 'slider'; min: number; max: number; step: number; value: number; show: (v: number) => string; set: (v: number) => void })
  | (ToyBase & { kind: 'choice'; options: { id: string; label: string }[]; value: string; set: (v: string) => void })
  | (ToyBase & { kind: 'toggle'; value: boolean; set: (v: boolean) => void })
  | (ToyBase & { kind: 'button'; press: () => void });
export interface Kit {
  scene: THREE.Scene; quality: Quality; sky: Sky; rig: Rig; r: Rng;
  ground: Ground;
  /** Builds the land. Must be called once, before anything asks for heights. */
  land(look: GroundLook): void;
  /** Height of the ground, metres on the place's scale (0 is the untouched middle). */
  height(x: number, z: number): number;
  /** Adds things and dresses them in haze. Give a stop list to show them only there. */
  add(...o: THREE.Object3D[]): void;
  /** Runs every frame. */
  tick(f: (dt: number, t: number) => void): void;
  /** Runs when the visitor arrives at a stop, and once at the start. */
  arrive(f: (stop: string) => void): void;
  /** Changes hour, season or year. */
  setMoment(m: Partial<Moment>): void;
  /** Haze: metres you can see before things fade, and how fast it thins with height (metres). */
  haze(see: number, thin?: number, base?: number): void;
  /** 0 clear, 1 overcast. */
  clouds(amount: number): void;
}
export type Build = (kit: Kit) => Toy[] | void | Promise<Toy[] | void>;
