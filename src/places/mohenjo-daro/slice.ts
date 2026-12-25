import * as THREE from 'three';
import { PLAIN, SLICE, topOf } from '../../core/mohenjo-daro';
import { between, rng } from '../../core/rng';
import { water } from '../../engine/ground';
import { people } from '../../engine/scatter';
import { brick, earth, Mason } from './bricks';

/** One plot at the edge of the city, cut open to the south. After each flood the people fill the rooms and build on top. */
export function slice(): { group: THREE.Group; flood: THREE.Mesh; set: (v: number) => void; dig: (on: boolean) => void } {
  const S = SLICE, r = rng('slice'), group = new THREE.Group(), W = S.wide / 2, T = S.thick, layers: THREE.Group[] = [], rings: THREE.Mesh[] = [], bricks = brick({ colour: '#b98063', worn: 0.35 }), fresh = brick(), deep = new THREE.Group(); group.position.set(S.x, 0, S.z); group.add(deep);
  const soils = ['#8d6d4c', '#a98a62', '#7c6146', '#9b7b57', '#b0916a', '#84684b', '#a1825c'], wellX = 0.6;
  for (let k = 0; k < S.times; k++) {
    const g = new THREE.Group(), y0 = topOf(k), y1 = topOf(k + 1), e = new Mason(r, 0), b = new Mason(r, 0.1), silt = new Mason(r, 0.05), xs = [-W + 0.5, -W + 3.6 + (k % 3) * 0.5, -1.7 - (k % 2) * 0.4, 3.2 + (k % 2) * 0.7, W - 1.1];
    e.box(-W, y0, -T, W, y1, 0, { skip: 'b' }); silt.box(-W, y0, -T, W, y0 + 0.13, 0.012, { shade: 1.25, skip: 'bnt' });
    for (const x of xs) b.box(x, y0 + 0.13, -T, x + 0.5, y0 + 0.13 + between(r, 0.36, 0.6), 0.05, { skip: 'bn' }); b.box(xs[1]!, y0 + 0.1, -1, xs[2]!, y0 + 0.17, 0.035, { skip: 'bn' });
    for (let i = 0; i < 6; i++) { const x = between(r, -W + 0.6, W - 0.6); b.box(x, y0 + between(r, 0.2, 0.5), -0.2, x + between(r, 0.1, 0.24), y0 + between(r, 0.55, 0.62), 0.03, { shade: 0.8 }); }
    g.add(e.mesh(earth(soils[k]!)), silt.mesh(earth('#c9b48c')), b.mesh(bricks)); layers.push(g); deep.add(g);
    const w = new Mason(r, 0.05); w.ring(wellX, 0.12, 0.55, 0.9, y0, y1, { n: 26, cap: false, shade: 0.9 + (k % 2) * 0.14 }); const m = w.mesh(bricks); rings.push(m); group.add(m);
  }
  // The house of the day, moved up each time.
  const home = new THREE.Group(), b = new Mason(r), d = 0.45, h = 2.5; b.wall('x', -W, W, -T, -T + d, 0, h + 0.5, [[4, 1.5, 0.5, 0.5], [11, 1.5, 0.5, 0.5]]); b.wall('z', -T, 0, -W, -W + d, 0, h + 0.4, [[4, 1.5, 0.5, 0.5]]); b.wall('z', -T, 0, W - d, W, 0, h + 0.4, [[4, 0, 0.95, 1.95]]); b.wall('z', -T + d, -0.1, -2.6, -2.6 + d, 0, h, [[3.6, 0, 0.95, 1.95]]); b.wall('x', -W + d, -2.6, -4.2, -4.2 + d, 0, h, [[2.4, 0, 0.95, 1.95]]);
  b.box(-W + d, h, -T + d, -2.2, h + 0.2, -3.9, { skip: '' }); home.add(b.mesh(fresh), people([{ x: 2.3, y: 0, z: -1.2, turn: 250 }, { x: -5, y: 0, z: -1.6, turn: 120 }, { x: 4.8, y: 0, z: -3.4, turn: 200 }], '#b6673a')); const lip = new Mason(r); lip.ring(wellX, 0.12, 0.55, 0.9, 0, 0.72, { n: 26 }); const curb = lip.mesh(fresh); group.add(home, curb);
  // Dug out: a few old walls at the foot, and the well standing alone.
  const bare = new THREE.Group(), o = new Mason(r, 0.12); for (const [x, q] of [[-W, 1.6], [-3.6, 2.3], [3.4, 1.2], [W - 0.5, 1.9]] as const) for (let z = -T; z < -0.3; z += 1.6) o.box(x, PLAIN, z, x + 0.5, PLAIN + q * between(r, 0.4, 1), z + 1.6); for (let x = -W; x < W - 1; x += 1.7) if (Math.abs(x - 1) > 1.6) o.box(x, PLAIN, -T, x + 1.7, PLAIN + between(r, 0.7, 2.6), -T + 0.5); bare.add(o.mesh(brick({ colour: '#b98063', worn: 1 })), people([{ x: 2.6, y: PLAIN, z: 1.2, turn: 280 }], '#7d8a92')); group.add(bare);
  const flood = water(-20, { deep: '#6b5a3e', clear: 0.9, size: 5200 }); flood.geometry.dispose(); flood.geometry = new THREE.PlaneGeometry(5200, 5200, 40, 40).rotateX(-Math.PI / 2);
  let level = 3, out = false;
  const draw = () => { const n = Math.floor(level), wet = level > n; layers.forEach((g, k) => { g.visible = !out && k < n; }); rings.forEach((g, k) => { g.visible = out ? true : k < n; }); const top = out ? topOf(S.times) : topOf(n); home.visible = !out; home.position.y = top; curb.position.y = top; bare.visible = out; flood.position.y = out ? -30 : wet ? top + 0.2 : n ? top - 0.85 : -30; };
  draw(); return { group, flood, set: (v) => { level = v; draw(); }, dig: (on) => { out = on; draw(); } };
}
