/** A stone head on a raft of logs, up the creek and up the bank. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { clamp, lerp, smooth } from '../../core/vec';
import { CREEK, LOG, WATER, haulers, sunk } from '../../core/la-venta';
import { stone } from '../../engine/dress';
import { people, type Spot } from '../../engine/scatter';
import { block, merge, put, solid, tint } from '../../engine/stones';

const LAND = { x: CREEK.x1 + 6, z: CREEK.z1 + 1.2 }, UP = { x: 74, z: 183 };
export interface Raft { group: THREE.Group; set: (journey: number, logs: number) => void; load: (g: THREE.BufferGeometry, m: THREE.Material, tonnes: number, high: number, deep: number) => void; tick: (t: number, calm: boolean) => void; /** Where the sled is now. */ where: () => THREE.Vector3 }
export function raft(height: (x: number, z: number) => number): Raft {
  const r = rng('raft'), group = new THREE.Group(), boat = new THREE.Group(), sled = new THREE.Group(), cargo = new THREE.Group(), wood = stone({ colour: '#8d7654', contrast: 0.5, size: 0.7, bump: 0.02, streaks: 0.2 }); group.add(boat, sled);
  const MAX = 30, trunk = new THREE.CylinderGeometry(LOG.thick / 2, LOG.thick / 2 * 1.04, LOG.long, 10, 3).rotateZ(Math.PI / 2).toNonIndexed(); tint(trunk); const logs = new THREE.InstancedMesh(trunk, wood, MAX), o = new THREE.Object3D(), c = new THREE.Color(); for (let i = 0; i < MAX; i++) { o.position.set(between(r, -0.5, 0.5), 0, (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (LOG.thick + 0.02)); o.rotation.x = r() * 6; o.updateMatrix(); logs.setMatrixAt(i, o.matrix); logs.setColorAt(i, c.setScalar(between(r, 0.75, 1.2))); } logs.castShadow = logs.receiveShadow = true; logs.frustumCulled = false; boat.add(logs);
  const beams = [-4.6, 0, 4.6].map((x) => { const b = solid(tint(new THREE.CylinderGeometry(0.14, 0.14, 1, 8).rotateX(Math.PI / 2).toNonIndexed()), wood); b.position.set(x, 0.4, 0); boat.add(b); return b; });
  const poler = people([{ x: 5.6, y: 0.3, z: 1.4, turn: 90 }, { x: 5.4, y: 0.3, z: -1.5, turn: 90 }, { x: -5.4, y: 0.3, z: 1.2, turn: 90 }, { x: -5.7, y: 0.3, z: -1, turn: 90 }, { x: 3.2, y: 0.3, z: 0.3, turn: 90 }], '#cdbb94'); boat.add(poler);
  const poles = solid(merge([[5.6, 1.75], [5.4, -1.85], [-5.4, 1.55], [-5.7, -1.35]].map(([x, z], i) => put(tint(new THREE.CylinderGeometry(0.03, 0.035, 5, 6).toNonIndexed()), x!, 1.1, z!, 0, i % 2 ? 12 : -12, -14))), wood); boat.add(poles);
  sled.add(solid(merge([...[-0.75, 0.75].map((z) => tint(block(4.4, 0.4, 0.34, r, { round: 0.3, rough: 0.02 }).translate(0, 0, z))), ...[-1.5, -0.5, 0.5, 1.5].map((x) => tint(block(0.26, 0.2, 2.1, r, { round: 0.3 }).translate(x, 0.38, 0)))]), wood), cargo);
  // Rollers and greased logs laid as a road up the bank.
  const road: THREE.BufferGeometry[] = [], dx = UP.x - LAND.x, dz = UP.z - LAND.z, L = Math.hypot(dx, dz), way = (k: number): [number, number] => [LAND.x + dx * k, LAND.z + dz * k], head = (Math.atan2(dz, dx) * 180) / Math.PI;
  for (let k = 0.05; k < 1; k += 0.9 / L) { const [x, z] = way(k); road.push(put(tint(new THREE.CylinderGeometry(0.11, 0.13, 3.4, 6).rotateX(Math.PI / 2).toNonIndexed(), between(r, 0.7, 1.15)), x, height(x, z) + 0.04, z, head)); } group.add(solid(merge(road), wood));
  const haul = people(Array.from({ length: 240 }, (): Spot => ({ x: 0, y: 0, z: 0 })), '#c9b48a'); haul.frustumCulled = false; group.add(haul); const rope = [0, 1].map(() => { const m = solid(new THREE.BufferGeometry(), stone({ colour: '#c7a86c', contrast: 0.4, size: 0.2 })); m.frustumCulled = false; group.add(m); return m; });
  let tonnes = 24, depthOf = 0.3, now = { j: 0, n: 16 }, afloat = 0, lie = 1;
  const load: Raft['load'] = (g, m, t, high, deep) => { cargo.clear(); const x = solid(g, m); x.rotation.set(-Math.PI / 2, 0, 0); const w = new THREE.Group(); w.add(x); w.rotation.y = Math.PI / 2; w.position.set(0, 0.5 + deep * 0.44, 0); w.rotation.y = -Math.PI / 2; w.position.x = -high / 2; cargo.add(w); tonnes = t; lie = high; set(now.j, now.n); };
  const set = (j: number, n: number) => {
    now = { j, n }; const s = sunk(n, tonnes), drowned = s > 1; logs.count = n; for (const b of beams) b.scale.z = n * (LOG.thick + 0.02); const half = n * LOG.thick * 0.5; void half;
    depthOf = drowned ? -2.6 : LOG.thick / 2 - s * LOG.thick; const water = clamp(j / 50, 0, 1), land = drowned ? 0 : clamp((j - 50) / 50, 0, 1), k = lerp(0, 0.93, water);
    boat.position.set(lerp(CREEK.x0 - 70, LAND.x + 9, k), WATER + depthOf, lerp(CREEK.z0 - 14, LAND.z + 1.4, k)); boat.rotation.y = -(Math.atan2(CREEK.z0 - CREEK.z1, CREEK.x0 - CREEK.x1)) + Math.PI; afloat = land > 0 ? 0 : 1;
    if (land <= 0) { boat.add(sled); sled.position.set(0, 0.32, 0); sled.rotation.set(0, 0, 0); } else {
      group.add(sled); const [x, z] = way(lerp(0.02, 0.86, land)), [x1, z1] = way(lerp(0.02, 0.86, land) + 0.03), deck = WATER - 0.25, y = Math.max(deck, height(x, z)), y1 = Math.max(deck, height(x1, z1)), run = Math.hypot(x1 - x, z1 - z); sled.position.set(x, y + 0.2, z); sled.rotation.order = 'YZX'; sled.rotation.set(0, -Math.atan2(dz, dx), Math.atan2(y1 - y, run));
      const many = Math.min(240, haulers(tonnes)), ux = dx / L, uz = dz / L; const pts: THREE.Vector3[][] = [[], []];
      for (let i = 0; i < many; i++) { const file = i % 4, back = 5 + Math.floor(i / 4) * 1.15, side = (file < 2 ? -1 : 1) * (0.62 + (file % 2) * 0.75), px = x + ux * back - uz * side, pz = z + uz * back + ux * side; o.position.set(px, Math.max(WATER - 0.9, height(px, pz)), pz); o.rotation.set(0, -Math.atan2(dz, dx) + Math.PI / 2, 0); o.rotation.x = 0; o.scale.setScalar(0.92 + ((i * 7) % 10) * 0.012); o.updateMatrix(); haul.setMatrixAt(i, o.matrix); }
      haul.count = many; haul.instanceMatrix.needsUpdate = true; for (const f of [0, 1]) { const s1 = f ? 1 : -1; for (let q = 0; q <= 12; q++) { const b = 2 + (q / 12) * (4 + (many / 4) * 1.15), px = x + ux * b - uz * s1 * lerp(0.7, 1, Math.min(1, q / 2)), pz = z + uz * b + ux * s1 * lerp(0.7, 1, Math.min(1, q / 2)); pts[f]!.push(new THREE.Vector3(px, Math.max(WATER - 0.7, height(px, pz)) + lerp(0.6, 1.02, Math.min(1, q / 2)), pz)); } rope[f]!.geometry.dispose(); rope[f]!.geometry = tint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts[f]!), 40, 0.04, 5).toNonIndexed()); }
    }
    haul.visible = land > 0; for (const x of rope) x.visible = land > 0; void smooth; void lie;
  };
  const tick = (t: number, calm: boolean) => { if (!afloat || calm) return; boat.position.y = WATER + depthOf + Math.sin(t * 0.9) * 0.03; boat.rotation.z = Math.sin(t * 0.7) * 0.006; };
  return { group, set, load, tick, where: () => sled.getWorldPosition(new THREE.Vector3()) };
}
