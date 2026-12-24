/** Still water that shows what stands over it: the scene is drawn a second time from below, small, and only while such water is in view. */
import * as THREE from 'three';
import { water } from '../../engine/ground';

export interface Mirror { mesh: THREE.Mesh; /** Things not worth drawing twice. */ skip: THREE.Object3D[]; on: boolean; /** Height of the water, metres. */ level: number }
/** `shape` lies flat; the mirror plane is at height y. */
export function mirrorWater(shape: THREE.BufferGeometry, y: number, size: number, deep = '#16302a'): Mirror {
  const mesh = water(y, { size: 1, deep, clear: 0.97 }), m = mesh.material as THREE.MeshStandardMaterial, rt = new THREE.WebGLRenderTarget(size, size, { type: THREE.HalfFloatType });
  mesh.geometry.dispose(); mesh.geometry = shape; const uM = { value: new THREE.Matrix4() }, uT = { value: rt.texture }, uOn = { value: 0 }, before = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r); Object.assign(s.uniforms, { uM, uT, uOn });
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uT; uniform mat4 uM; uniform float uOn;')
      .replace('airColour(rf), fr * .9)', 'mix(airColour(rf), seen, uOn), max(fr * .95, uOn * .42))').replace('{ vec3 v = wv / wd;', '{ vec4 mq = uM * vec4(vWorld, 1.0); vec2 mu = mq.xy / mq.w + wn.xz * vec2(.045, .11) / (1.0 + wd * .004); vec3 seen = texture2D(uT, clamp(mu, .002, .998)).rgb; vec3 v = wv / wd;');
  };
  m.customProgramCacheKey = () => 'mirror-water';
  const out: Mirror = { mesh, skip: [], on: true, level: y }, eye = new THREE.PerspectiveCamera(), p = new THREE.Vector3(), q = new THREE.Vector3(), t = new THREE.Vector3(), n = new THREE.Vector3(0, 1, 0), plane = new THREE.Plane(), clip = new THREE.Vector4(), k = new THREE.Vector4(); let busy = false;
  mesh.onBeforeRender = (renderer, scene, camera) => {
    const y = out.level;
    uOn.value = out.on ? 1 : 0; if (busy || !out.on || !(camera as THREE.PerspectiveCamera).isPerspectiveCamera || renderer.shadowMap.needsUpdate) return;
    p.setFromMatrixPosition(camera.matrixWorld); if (p.y <= y) return;
    const rot = new THREE.Matrix4().extractRotation(camera.matrixWorld); t.set(0, 0, -1).applyMatrix4(rot).add(p); t.y = 2 * y - t.y; q.copy(p); q.y = 2 * y - q.y;
    eye.position.copy(q); eye.up.set(0, 1, 0).applyMatrix4(rot).reflect(n); eye.lookAt(t); eye.updateMatrixWorld(); eye.projectionMatrix.copy((camera as THREE.PerspectiveCamera).projectionMatrix);
    uM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
    // Cut away everything under the water, by tilting the near plane onto it.
    plane.setFromNormalAndCoplanarPoint(n, new THREE.Vector3(0, y + 0.02, 0)).applyMatrix4(eye.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant); const e = eye.projectionMatrix.elements;
    k.set((Math.sign(clip.x) + e[8]!) / e[0]!, (Math.sign(clip.y) + e[9]!) / e[5]!, -1, (1 + e[10]!) / e[14]!); clip.multiplyScalar(2 / clip.dot(k)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w;
    busy = true; const old = renderer.getRenderTarget(), auto = renderer.shadowMap.autoUpdate, was = out.skip.map((o) => o.visible); mesh.visible = false; for (const o of out.skip) o.visible = false; renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, eye); renderer.setRenderTarget(old); renderer.shadowMap.autoUpdate = auto; mesh.visible = true; out.skip.forEach((o, i) => { o.visible = was[i]!; }); busy = false;
  };
  mesh.addEventListener('dispose' as never, () => rt.dispose()); return out;
}
/** Flat pieces for a pond or a moat: rectangles of [x0, x1, z0, z1], turned with the temple by the caller. */
export function sheets(list: readonly [number, number, number, number][]): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = []; for (const [a, b, c, d] of list) { const o = pos.length / 3; pos.push(a, 0, c, b, 0, c, b, 0, d, a, 0, d); nor.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0); uv.push(0, 0, 1, 0, 1, 1, 0, 1); idx.push(o, o + 2, o + 1, o, o + 3, o + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
