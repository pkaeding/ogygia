/** The massive offering: dig it out bed by bed, or bury it again. Own axes, y = 0 at the court floor, middle over the pit. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { BEDS, PIT, depth } from '../../core/la-venta';
import { stone } from '../../engine/dress';
import { people } from '../../engine/scatter';
import { block, boulder, merge, put, solid, tint } from '../../engine/stones';

const { a: A, b: B } = PIT, HUE: Record<string, string> = { bricks: '#b06a44', red: '#a33f28', yellow: '#d0a045', pink: '#c48a78', olive: '#7d7a42', mosaic: '#8a8648', green: '#6c7148', floor: '#8d6c49' };
const kind = (id: string) => (id.startsWith('green') ? 'green' : id);
/** Our reading of the pattern from pictures, on a grid 23 wide and 30 long: # is green stone. The left half; the right is its mirror. */
const FACE = [
  '...........#', '.##########.', '.##########.', '.##......##.', '.##.####.##.', '.##.####.##.', '.##.####.##.', '.##......##.', '.##.........', '.##.#######.', '.##.#######.', '....##......', '.##.##.####.', '.##.##.####.', '.##.##.##...', '.##.##.##.#.', '.##.##.##.#.', '.##.##.##...', '.##.##.####.', '.##.##.####.', '....##......', '.##.#######.', '.##.#######.', '............', '..#...#...#.', '.###.###.###', '.###.###.###', '..#...#...#.', '..#...#...#.', '............',
];
export function mosaic(): THREE.Mesh {
  const r = rng('mosaic'), list: THREE.BufferGeometry[] = [], cw = 4.6 / 23, ch = 6.1 / 30;
  FACE.forEach((row, j) => { for (let i = 0; i < 23; i++) if (row[i < 12 ? i : 22 - i] === '#') list.push(tint(block(cw * 0.93, 0.13, ch * 0.93, r, { round: 0.18, rough: 0.003, parts: 1 }).translate((i - 11) * cw + between(r, -0.006, 0.006), between(r, -0.006, 0.006), (j - 14.5) * ch + between(r, -0.006, 0.006)), between(r, 0.72, 1.25))); });
  return solid(merge(list), stone({ colour: '#4f8468', rough: 0.42, contrast: 0.5, size: 0.35, bump: 0.003 }));
}
export interface Treasure { group: THREE.Group; set: (n: number) => void }
export function treasure(amount: number): Treasure {
  const r = rng('treasure'), group = new THREE.Group(); group.position.set(PIT.u, 0, PIT.w);
  // Walls, with each bed showing as a stripe.
  const walls: THREE.BufferGeometry[] = [], c = new THREE.Color(); let from = 0;
  for (const b of BEDS.slice(1)) for (let s = 0; s < 4; s++) { const len = s % 2 ? A : B, off = s % 2 ? B : A, n = 24, g = new THREE.PlaneGeometry(len * 2, b.to - from, n, 1).translate(0, -(from + b.to) / 2, -off), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const wob = 0.05 * Math.sin(p.getX(i) * 1.3 + from * 5) + 0.03 * Math.sin(p.getX(i) * 3.1 + s); if (p.getY(i) < -0.2 && p.getY(i) > -6.5) p.setY(i, p.getY(i) + wob * (kind(b.id) === 'green' ? 0.4 : 1)); p.setZ(i, p.getZ(i) - 0.02 * Math.sin(p.getX(i) * 2.1 + p.getY(i) * 3)); } g.rotateY([Math.PI / 2, 0, -Math.PI / 2, Math.PI][s]!); g.computeVertexNormals(); walls.push(tint(g.toNonIndexed(), c.set(HUE[kind(b.id)]!).multiplyScalar(between(r, 0.92, 1.06)))); if (s === 3) from = b.to; }
  const skin = stone({ colour: '#ffffff', contrast: 0.4, size: 1.4, bump: 0.02, streaks: 0.25 }); group.add(solid(merge(walls), skin));
  // The rough green blocks: one shape, three thousand times.
  const rough = [0, 1].map(() => tint(block(0.4, 0.13, 0.24, r, { round: 0.3, rough: 0.012, parts: 2 }), 1)), green = stone({ colour: '#5f8f6c', rough: 0.6, contrast: 0.55, size: 0.4, bump: 0.006 }), o = new THREE.Object3D();
  const paint = (m: THREE.InstancedMesh, i: number) => { const k = between(r, 0.6, 1.25); m.setColorAt(i, c.setRGB(k * between(r, 0.85, 1.15), k, k * between(r, 0.88, 1.08))); };
  const nx = 31, nz = 58, bed = (flip: number) => { const m = new THREE.InstancedMesh(rough[flip]!, green, nx * nz); let i = 0; for (let j = 0; j < nz; j++) for (let k = 0; k < nx; k++) { o.position.set(-A + ((k + 0.5 + (j % 2) * 0.4 - 0.2) / nx) * 2 * A + between(r, -0.05, 0.05), -0.02 + between(r, -0.02, 0.02), -B + ((j + 0.5) / nz) * 2 * B + between(r, -0.04, 0.04)); o.rotation.set(between(r, -0.08, 0.08), between(r, -0.3, 0.3) + flip * 3.14, between(r, -0.08, 0.08)); o.scale.set(between(r, 0.85, 1.15), 1, between(r, 0.85, 1.15)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); paint(m, i++); } m.receiveShadow = true; m.castShadow = true; m.frustumCulled = false; return m; };
  const beds = [bed(0), bed(1)]; group.add(...beds);
  // Ends of the layers still showing in the walls.
  const per: [number, number, number][] = []; for (let l = 1; l <= PIT.layers; l++) { const y = -(BEDS[5 + l]!.to - PIT.thick * 0.5); for (let x = -A + 0.2; x < A; x += 0.44) for (const s of [-1, 1]) per.push([x + between(r, -0.05, 0.05), y, s * (B - 0.02)]); for (let z = -B + 0.2; z < B; z += 0.44) for (const s of [-1, 1]) per.push([s * (A - 0.02), y, z + between(r, -0.05, 0.05)]); }
  const ends = new THREE.InstancedMesh(rough[0]!, green, per.length); per.forEach(([x, y, z], i) => { o.position.set(x, y - 0.065, z); o.rotation.set(0, Math.abs(z) > B - 0.1 ? 0 : 1.571, 0); o.scale.set(between(r, 0.7, 1.05), between(r, 0.6, 0.9), between(r, 0.6, 1.1)); o.updateMatrix(); ends.setMatrixAt(i, o.matrix); paint(ends, i); }); ends.receiveShadow = true; ends.computeBoundingSphere(); group.add(ends);
  // What has been taken out lies in a heap; the rest is under a flat bed of clay.
  const HEAP = 1500, heap = new THREE.InstancedMesh(rough[1]!, green, HEAP); for (let i = 0; i < HEAP; i++) { const k = i / HEAP, R = 0.6 + 4.6 * Math.sqrt(k), q = Math.sqrt(r()) * R, t = r() * 6.283, h = 2.5 * Math.sqrt(k) * (1 - q / R) ** 0.9; o.position.set(16.8 + Math.sin(t) * q * 0.72, h, Math.cos(t) * q * 1.5 - 7); o.rotation.set(between(r, -0.6, 0.6), r() * 6, between(r, -0.6, 0.6)); o.scale.setScalar(between(r, 1, 1.5)); o.updateMatrix(); heap.setMatrixAt(i, o.matrix); paint(heap, i); } heap.castShadow = heap.receiveShadow = true; heap.computeBoundingSphere(); group.add(heap);
  const flat = solid(tint(new THREE.PlaneGeometry(2 * A, 2 * B, 1, 1).rotateX(-Math.PI / 2)), stone({ colour: '#ffffff', contrast: 0.6, size: 1.6, bump: 0.03 })); flat.castShadow = false; group.add(flat);
  const face = mosaic(); group.add(face); const bricks: THREE.BufferGeometry[] = []; for (let j = 0; j < 40; j++) for (let k = 0; k < 24; k++) if ((j < 2 || j > 37 || k < 2 || k > 21) && r() > 0.03) bricks.push(tint(block(0.58, 0.2, 0.42, r, { round: 0.15, rough: 0.012, parts: 1 }).translate(-A + 0.32 + ((k + (j % 2) * 0.3) * 2 * (A - 0.5)) / 23.6, PIT.lift - 0.2, -B + 0.25 + (j * 2 * (B - 0.25)) / 39), between(r, 0.8, 1.15)));
  const top = new THREE.Group(); top.add(solid(merge(bricks), stone({ colour: HUE.bricks, contrast: 0.4, size: 0.8, bump: 0.01 })), solid(put(block(2 * A - 0.3, PIT.lift + 0.02, 2 * B - 0.3, r, { round: 0.1, rough: 0.012, parts: 8 }), 0, -0.03, 0), stone({ colour: '#ae7048', contrast: 0.5, size: 1.6, bump: 0.02 }))); group.add(top);
  // Diggers go down with the floor; watchers stay above.
  const crew = people([{ x: -3.6, y: 0, z: -4.5, turn: 40 }, { x: 2.4, y: 0, z: -6.6, turn: 250 }, { x: -4.9, y: 0, z: 0.8, turn: 120 }, { x: 4.4, y: 0, z: -2.2, turn: 300 }], '#d8c9a6'), above = people([{ x: -9.2, y: 0, z: -7, turn: 100 }, { x: -8.8, y: 0, z: -5.6, turn: 80 }, { x: 2.5, y: 0, z: -11, turn: 180 }, { x: 10.6, y: 0, z: -4.6, turn: 270 }], '#c2a878'); group.add(crew, above);
  const baskets = solid(merge([0, 1, 2, 3].map((i) => tint(new THREE.CylinderGeometry(0.28, 0.2, 0.34, 9, 1, true).translate(-3 + i * 2.2, 0.17, -5.4 + (i % 2) * 3).toNonIndexed(), 1))), stone({ colour: '#a8834e', contrast: 0.5, size: 0.2, bump: 0.01 })); (baskets.material as THREE.Material).side = THREE.DoubleSide; crew.add(baskets); void boulder; void amount;
  const set = (n: number) => {
    const i = Math.min(BEDS.length, Math.floor(n + 1e-6)), f = Math.min(1, Math.max(0, n - i)), next = BEDS[Math.min(i, BEDS.length - 1)]!, isGreen = kind(next.id) === 'green', d = depth(isGreen ? i : n);
    top.visible = i < 1; top.position.y = -f * PIT.lift * (i < 1 ? 1 : 0); const now = i >= BEDS.length ? 'floor' : kind(next.id);
    flat.visible = i >= 1; flat.position.y = -(isGreen ? BEDS[i]!.to : Math.max(0, d)) - 0.0; ((flat.material as THREE.MeshStandardMaterial).color).set(HUE[now === 'mosaic' ? 'olive' : now]!);
    // The mosaic lies on the olive clay once the pink has gone.
    face.visible = i >= 4 && i < 6; face.position.y = -(BEDS[4]!.to) - 0.04 + (i === 4 ? -0.08 * (1 - f) : 0) + (i === 5 ? f * 0.8 : 0); if (i === 5) flat.position.y = -BEDS[4]!.to - 0.02;
    beds.forEach((m, k) => { const l = i - 6 + ((k + i) % 2), ok = l >= 0 && l < PIT.layers && i >= 5; m.visible = ok; if (!ok) return; m.position.y = -BEDS[6 + l]!.to + 0.01; m.count = l === i - 6 ? Math.round((1 - f) * nx * nz) : nx * nz; });
    heap.count = Math.round((Math.min(PIT.layers, Math.max(0, n - 6)) / PIT.layers) * HEAP); heap.visible = heap.count > 0; const stand = i < 1 ? PIT.lift : -Math.max(0, depth(n)); crew.position.y = stand; crew.visible = true; ends.visible = i > 5;
  };
  set(0); return { group, set };
}
