/** A block of lava that cracks into columns as it cools, then falls apart into building stone. */
import * as THREE from 'three';
import { columnWidth } from '../../core/gunung-padang';
import { polygonal } from '../../core/masonry';
import { between, rng } from '../../core/rng';
import { clamp, lerp, smooth } from '../../core/vec';
import { stone } from '../../engine/dress';

const W = 4.6, D = 3, H = 3.3;
interface Col { from: number; to: number; c: THREE.Vector3; home: THREE.Matrix4; wall: THREE.Vector3; wait: number; flip: number }
export function lavaBlock(calm: boolean) {
  const group = new THREE.Group(), front = { value: H * 0.42 }, hot = { value: 1 }, mat = stone({ colour: '#77736c', contrast: 0.5, size: 0.8, bump: 0.02 }), before = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, q) => {
    before.call(mat, s, q); s.uniforms.uFront = front; s.uniforms.uHot = hot;
    // Above the front the stone has shrunk and pulled apart; below it, it is still one glowing mass.
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aHome; varying float vUp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvUp = aHome.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vUp; uniform float uFront, uHot;').replace('#include <emissivemap_fragment>', /* glsl */ `#include <emissivemap_fragment>
{ float n = texture2D(uNoise, vWorld.xz * .21 + vWorld.y * .13).r - .5, below = uFront - vUp + n * .22, heat = clamp(.5 + below * 1.25, 0., 1.) * uHot;
  float crust = smoothstep(.42, .72, texture2D(uNoise, vec2(vWorld.x + vWorld.z, vWorld.y) * .43).r) * .45 * (1.0 - smoothstep(.0, 1.6, below) * .5);
  vec3 glow = mix(vec3(.5, .02, .0), vec3(1.0, .22, .02), smoothstep(.15, .6, heat)); glow = mix(glow, vec3(1.0, .5, .09), smoothstep(.72, 1.0, heat));
  float crack = exp(-abs(below) * 9.0) * uHot; totalEmissiveRadiance += glow * heat * heat * (1.0 - crust) * 1.15 + vec3(1.0, .42, .08) * crack * .7; diffuseColor.rgb *= 1.0 - heat * .75; }`);
  };
  const key = mat.customProgramCacheKey(); mat.customProgramCacheKey = () => `${key}lava`;
  let mesh: THREE.Mesh | null = null, cols: Col[] = [], home = new Float32Array(0), gap = new Float32Array(0), speed = 4, fall = 0, state: 'hot' | 'cooling' | 'cold' | 'falling' | 'wall' = 'hot';

  const make = (cmPerDay: number) => {
    speed = cmPerDay; const w = columnWidth(speed), r = rng(`lava${cmPerDay}`), pos: number[] = [], homes: number[] = [], col: number[] = []; cols = [];
    const cells = polygonal({ width: W + 3 * w, height: D + 3 * w, foot: w, top: w, aspect: 1.12, wander: 0.42 }, r).map((s) => ({ at: [s.at[0] - 1.5 * w, s.at[1] - 1.5 * w] as [number, number], poly: s.poly.map(([x, z]) => [x - 1.5 * w, z - 1.5 * w] as [number, number]) })).filter((s) => { const x = (s.at[0] / W - 0.5) * 2, z = (s.at[1] / D - 0.5) * 2; return Math.abs(x) ** 3 + Math.abs(z) ** 3 < 1; });
    const levels = [0, 0.18, 0.36, 0.52, 0.66, 0.8, 0.92, 1];
    for (const s of cells) {
      const from = pos.length / 3, top = H * between(r, 0.965, 1.02) + (w > 0.5 ? between(r, -0.08, 0.08) : 0), t = between(r, 0.82, 1.14), cx = s.at[0] - W / 2, cz = s.at[1] - D / 2, n = s.poly.length;
      let a2 = 0; s.poly.forEach((p, i) => { const q = s.poly[(i + 1) % n]!; a2 += p[0] * q[1] - q[0] * p[1]; }); const poly = a2 > 0 ? [...s.poly].reverse() : s.poly;
      const v = (i: number, k: number) => { const p = poly[(i + n) % n]!; pos.push(p[0] - W / 2, levels[k]! * top, p[1] - D / 2); homes.push(cx, levels[k]! * top, cz, 0); col.push(t, t, t * 0.97); };
      for (let k = 0; k < levels.length - 1; k++) for (let i = 0; i < n; i++) { v(i, k); v(i + 1, k); v(i + 1, k + 1); v(i, k); v(i + 1, k + 1); v(i, k + 1); }
      for (let i = 1; i < n - 1; i++) { v(0, 7); v(i, 7); v(i + 1, 7); v(0, 0); v(i + 1, 0); v(i, 0); }
      cols.push({ from, to: pos.length / 3, c: new THREE.Vector3(cx, H / 2, cz), home: new THREE.Matrix4(), wall: new THREE.Vector3(), wait: 0, flip: r() < 0.5 ? -1 : 1 });
    }
    // Where each column goes in the wall: two lengths long, laid like logs, thick at the foot.
    const rows = Math.max(2, Math.round(Math.sqrt(cols.length / 2 / 1.15))), deep = Math.ceil(cols.length / 2 / rows);
    cols.forEach((c, i) => { const side = i % 2, k = Math.floor(i / 2), row = Math.floor(k / deep), q = k % deep; c.wall.set((side - 0.5) * (H + 0.06) + (row % 2) * 0.22, w * 0.47 + row * w * 0.9, (q - (deep - 1) / 2 + (row % 2) * 0.4) * w * 0.98); c.wait = 0.06 * k * (24 / Math.max(24, cols.length)) * 2 + side * 0.15; });
    home = new Float32Array(pos); gap = new Float32Array(homes);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('aHome', new THREE.BufferAttribute(gap, 4)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
    if (mesh) { mesh.geometry.dispose(); mesh.geometry = g; } else { mesh = new THREE.Mesh(g, mat); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; group.add(mesh); }
    shape();
  };
  /** Pulls each column in where the front has passed, then moves it to the wall as far as it has got. */
  const shape = () => {
    if (!mesh) return; const p = mesh.geometry.getAttribute('position') as THREE.BufferAttribute, a = p.array as Float32Array, v = new THREE.Vector3(), q = new THREE.Quaternion(), lie = new THREE.Quaternion(), at = new THREE.Vector3();
    for (const c of cols) {
      const k = state === 'wall' ? 1 : state === 'falling' ? clamp((fall - c.wait) / 1.1, 0, 1) : 0, e = smooth(0, 1, k); lie.setFromAxisAngle(v.set(0, 0, 1), (c.flip * Math.PI) / 2); q.identity().slerp(lie, e); at.lerpVectors(c.c, c.wall, e); at.y += Math.sin(Math.PI * e) * 1.5; at.z += Math.sin(Math.PI * e) * 0.7;
      for (let i = c.from; i < c.to; i++) {
        const y = home[i * 3 + 1]!, open = 1 - 0.075 * smooth(front.value - 0.12, front.value + 1, y); v.set((home[i * 3]! - c.c.x) * open, y - H / 2, (home[i * 3 + 2]! - c.c.z) * open);
        if (k > 0) v.applyQuaternion(q); v.add(at); a[i * 3] = v.x; a[i * 3 + 1] = v.y; a[i * 3 + 2] = v.z;
      }
    }
    p.needsUpdate = true; mesh.geometry.computeVertexNormals();
  };
  const settle = (s: typeof state) => { state = s; if (s === 'hot') { front.value = H * 0.42; hot.value = 1; } if (s === 'cold' || s === 'wall') { front.value = -0.9; hot.value = 0; } shape(); };
  make(speed);
  return {
    group, front, hot, size: { W, D, H },
    speed: (v: number) => { state = 'hot'; front.value = H * 0.42; hot.value = 1; make(v); },
    cool: () => { if (state === 'falling' || state === 'wall' || state === 'cold') settle('hot'); if (calm) settle('cold'); else { state = 'cooling'; if (front.value < H * 0.5) front.value = H + 0.3; } },
    build: () => { if (calm) settle('wall'); else { settle('cold'); state = 'falling'; fall = 0; } },
    tick: (dt: number) => {
      if (state === 'cooling') { front.value -= dt * 0.75; hot.value = lerp(0, 1, smooth(-0.95, 0.4, front.value)); shape(); if (front.value < -0.9) settle('cold'); }
      if (state === 'falling') { fall += dt; shape(); if (fall > Math.max(...cols.map((c) => c.wait)) + 1.2) settle('wall'); }
    },
    say: () => { const w = columnWidth(speed) * 100, days = (H * 100) / speed; return `Cracks advance ${speed} cm a day: columns ${w < 100 ? `${Math.round(w)} cm` : `${(w / 100).toFixed(1)} m`} wide, and about ${days < 60 ? `${Math.round(days)} days` : `${Math.round(days / 30.4)} months`} to get through this block.`; },
    get state() { return state; }, get count() { return cols.length; },
  };
}
