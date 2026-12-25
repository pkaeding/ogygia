/** The eleven churches lifted out of the rock, each when a chosen clock says it was cut. Plain blocks at their true places, near enough. */
import * as THREE from 'three';
import { CHURCHES, stands, type Clock } from '../../core/lalibela';
import { dress } from '../../engine/dress';
import { merge } from '../../engine/stones';
import { plan } from '../../core/lalibela';
import { moulded, slab } from '../kailasa/temple';

/** The two crowds of churches, moved in to less than half their distance from St George, and drawn half as big again, so that all eleven fit in one look. */
const closer = (c: (typeof CHURCHES)[number]): [number, number] => { const [a, b] = c.id === 'giyorgis' ? [0, 0] : c.z < -100 ? [262, -216] : [447, 20]; return [a * 0.45 + (c.x - a) * 1.55, b * 0.45 + (c.z - b) * 1.55]; };
export interface Rising { group: THREE.Group; set: (clock: Clock, year: number) => number }
export function rising(height: (x: number, z: number) => number): Rising {
  const group = new THREE.Group(), all = CHURCHES.map((c) => {
    const [w, d, h] = c.size, [X, Z] = closer(c), half = [w / 2, d / 2] as const, p = c.id === 'giyorgis' ? plan() : ([[-half[0], half[1]], [half[0], half[1]], [half[0], -half[1]], [-half[0], -half[1]]] as const), parts: THREE.BufferGeometry[] = [moulded(p, [[1.2, -30], [1.2, 0.6, 0.8], [0.3, 0.7, 0.7], [0.3, h * 0.45, 0.95], [0.6, h * 0.47], [0.6, h * 0.52, 1.1], [0.2, h * 0.54, 0.8], [0.2, h * 0.92], [0.6, h * 0.94], [0.6, h, 1.15], [-0.6, h, 1.05], [-0.65, h - 0.3, 0.7]])];
    if (c.id !== 'giyorgis') for (const [n, along, off, turn] of [[Math.round(w / 3.2), w, half[1] + 0.22, 0], [Math.round(d / 3.2), d, half[0] + 0.22, 1]] as const) for (const s of [-1, 1]) for (let i = 0; i < n; i++) for (const [y, k] of [[h * 0.12, 0.26], [h * 0.62, 0.18]] as const) { const u = ((i + 0.5) / n - 0.5) * along, g = slab(turn ? 0.12 : 0.95, h * k, turn ? 0.95 : 0.12, turn ? s * off : u, y, turn ? u : s * off, 0.22); parts.push(g); }
    const m = new THREE.MeshStandardMaterial({ color: '#c26f50', roughness: 0.9, vertexColors: true }); dress(m, { grain: { contrast: 0.3, size: 3, bump: 0.03, streaks: 0.3 } }); const mesh = new THREE.Mesh(merge(parts), m); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.scale.setScalar(1.5);
    // The bed each one stands in: a dark square of shadow in the rock.
    const g = [[0, 0], [-half[0], 0], [half[0], 0], [0, -half[1]], [0, half[1]]].map(([x, z]) => height(X + x! * 1.5, Z + z! * 1.5)), low = Math.min(...g); mesh.position.set(X, low, Z); group.add(mesh); return { c, mesh, m, low };
  });
  const fort = new THREE.Color('#6e8fa8'), church = new THREE.Color('#cf6f4d'), fresh = new THREE.Color('#ffb25e');
  const set = (clock: Clock, year: number) => { let n = 0; for (const { c, mesh, m, low } of all) { const k = stands(c, clock, year), e = k * k * (3 - 2 * k); mesh.position.y = low - (1 - e) * (c.size[2] * 1.5 + 2.5) - 0.1; mesh.visible = k > 0; if (k > 0) n++; m.color.copy(clock === 'phillipson' && c.old && year < 1000 ? fort : church); if (k > 0 && k < 1) m.color.lerp(fresh, 0.55); } return n; };
  return { group, set };
}
