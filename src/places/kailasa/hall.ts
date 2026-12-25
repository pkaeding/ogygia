/** The pillared hall inside the temple, its size our guess: sixteen pillars in fours, and the shrine beyond. Metres from the middle of its floor. */
import * as THREE from 'three';
import { HALL } from '../../core/kailasa';
import { box } from '../../core/nets';
import { people } from '../../engine/scatter';
import { flames, lights, rock, shell, thing, type Hollow, type Lamp, type Lights, type P3 } from '../derinkuyu/cave';

export interface Inside { group: THREE.Group; air: Hollow; light: Lights }
const A = HALL.w / 2, B = HALL.d / 2, H = HALL.h;
/** Negative where there is air. */
const air: Hollow = (x, y, z) => {
  const X = Math.abs(x), Z = Math.abs(z), row = Math.max(Z, X) ;
  let d = box(x, y - H / 2, z, A, H / 2, B, 0.03);
  // Beams from pillar to pillar, and the great lotus in the middle of the ceiling.
  const beam = Math.max(H - 0.42 - y, Math.min(Math.abs(Math.abs(Z - 4.8) - 1.4), Math.abs(Math.abs(X - 4.8) - 1.4)) - 0.42); d = Math.max(d, -beam);
  const ring = Math.hypot(x, z); if (ring < 2.1 && y > H - 0.6) d = Math.min(d, Math.max(ring - 1.9, y - H - 0.12 + 0.05 * Math.cos(ring * 9) + 0.03 * Math.cos(Math.atan2(z, x) * 16) * (ring > 0.7 ? 1 : 0)));
  // Doors on the west, north and south, with bright day at the end of each; the shrine on the east.
  d = Math.min(d, Math.max(box(x + A + 1.4, y - 1.65, z, 1.6, 1.65, 1.15, 0.04)), box(x, y - 1.5, Z - B - 1.2, 1.05, 1.5, 1.4, 0.04));
  d = Math.min(d, box(x - A - 0.9, y - 1.45, z, 1.1, 1.45, 0.85, 0.04), box(x - A - 3.4, y - 1.7, z, 1.6, 1.7, 1.9, 0.04), box(x - A - 5.6, y - 1.25, z, 0.8, 1.25, 0.62, 0.04), box(x - A - 8, y - 1.9, z, 1.9, 1.9, 1.9, 0.04));
  // Niches in the walls.
  d = Math.min(d, box(X - 4.8, y - 1.75, Z - B, 0.75, 1.1, 0.35, 0.05), box(x + A, y - 1.75, Z - 4.8, 0.35, 1.1, 0.75, 0.05));
  if (row < A) { // pillars: square shafts, a pot-shaped head, brackets
    const px = Math.abs(X - 4.8) - 1.4, pz = Math.abs(Z - 4.8) - 1.4, s = Math.max(Math.abs(px), Math.abs(pz)), r = Math.hypot(px, pz); const w = y < 0.55 ? 0.68 : y < 0.75 ? 0.6 : y < 2.5 ? 0.53 - 0.03 * (Math.abs(y - 1.65) < 0.07 ? 1 : 0) : 9;
    const p = y < 2.5 ? s - w : y < 3.55 ? r - (0.5 + 0.17 * Math.sin(((y - 2.5) / 1.05) * Math.PI) + 0.018 * Math.cos(Math.atan2(pz, px) * 16)) : y < 3.85 ? s - 0.62 : Math.min(Math.max(Math.abs(px) - 1.05 + (H - 0.42 - y) * 0.7, Math.abs(pz) - 0.42), Math.max(Math.abs(pz) - 1.05 + (H - 0.42 - y) * 0.7, Math.abs(px) - 0.42)); d = Math.max(d, -p);
  }
  // The linga on its base: a plain sign of Shiva, still honoured.
  const u = x - A - 8.2; if (Math.abs(u) < 2) { d = Math.max(d, -Math.max(Math.hypot(u, z) - (y < 0.55 ? 0.95 : 0.8), y - 0.72)); const q = Math.max(y - 1.25, 0); d = Math.max(d, -(Math.hypot(u, z, q) - 0.34)); }
  return d + 0.008 * Math.sin(x * 7 + y * 3) * Math.sin(z * 6 - y * 5);
};
export function hall(low: boolean): Inside {
  const lamps: Lamp[] = [{ at: [A + 7.3, 1.05, 0.95], power: 2.6, flame: true }, { at: [A - 0.75, 0.75, 1.55], power: 1.5, flame: true }, { at: [A - 0.75, 0.75, -1.55], power: 1.5, flame: true }, { at: [-A + 0.4, 2.0, 0], power: 15 }, { at: [0, 1.9, B - 0.4], power: 14 }, { at: [0, 1.9, 0.4 - B], power: 8 }], light = lights(lamps, '#1c1714'); light.uTint.value.setRGB(1, 0.74, 0.5); light.uCold.value.set(-A - 0.6, 2.2, 0, 1.1);
  const group = new THREE.Group(), skin = rock(light, { colour: '#86725d', soot: [3.6, 6.4] });
  group.add(shell(air, [-A - 3.2, -0.3, -B - 2.8], [A + 10.2, H + 0.5, B + 2.8], low ? 0.16 : 0.115, lamps, skin), flames(lamps.filter((l) => l.flame).map((l) => l.at), light, 0.9));
  const day = (w: number, h: number, x: number, z: number, turn: number, c: number) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5 * c, 1.32 * c, 1.08 * c), side: THREE.DoubleSide }); m.userData.plain = true; const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, h / 2, z); p.rotation.y = turn; group.add(p); };
  day(2.4, 3.4, -A - 2.85, 0, Math.PI / 2, 1.1); day(2.2, 3.1, 0, B + 2.45, 0, 1); day(2.2, 3.1, 0, -B - 2.45, 0, 0.6);
  const who = people([{ x: 5.6, y: 0, z: 1.3, turn: 90 }, { x: 5.2, y: 0, z: -0.2, turn: 80 }], '#a0492c'); who.material = thing(light); who.castShadow = false; who.frustumCulled = false; group.add(who);
  return { group, air, light };
}
export type { P3 };
