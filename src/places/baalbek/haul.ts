/** Dragging a stone of 800 tonnes with capstans: the fan of ropes, the people going round, and what happens when a rope goes. */
import * as THREE from 'three';
import { ADAM, BAR, BEDS, LEVER, STEP, TRI, pull, type Bed, type Rig } from '../../core/baalbek';
import { between, rng } from '../../core/rng';
import { DEG, clamp } from '../../core/vec';
import type { Kit, Toy } from '../../engine/kit';
import { many, people } from '../../engine/scatter';
import { block, merge, put, solid, tint } from '../../engine/stones';
import { capstan, megalith, plain, pole, pulley } from './parts';

/** Open ground south-west of the temple; the pull goes towards the great wall. */
export const HAUL = { x: -178, z: 158, y: -8, turn: 22 };
const MOST = 12, LONG = 19.1, HIGH = 0.86, RUN = 15, FAST = 25, SHOWN = 8;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export function hauling(kit: Kit, rock: THREE.Material): { group: THREE.Group; toys: Toy[] } {
  const r = rng('haul'), low = kit.quality.tier === 'low', group = new THREE.Group(), rig: Rig = { ...ADAM };
  group.position.set(HAUL.x, HAUL.y, HAUL.z); group.rotation.y = -HAUL.turn * DEG;
  // The block, resting on two long runners. Forward is -z.
  const load = new THREE.Group(); group.add(load);
  const stone = solid(megalith(LONG, TRI.high, TRI.deep, r, low ? 12 : 20), rock); stone.rotation.y = Math.PI / 2; stone.position.y = HIGH + 0.3; load.add(stone);
  const timber = plain(), oak = new THREE.Color('#8a6a45'), rope = new THREE.Color('#c9ac74'), hold: THREE.BufferGeometry[] = [];
  for (const x of [-1.35, 0, 1.35]) hold.push(tint(new THREE.BoxGeometry(0.5, 0.3, LONG + 1.2).translate(x, HIGH + 0.15, 0).toNonIndexed(), oak));
  const W = TRI.deep / 2 + 0.05, y0 = HIGH + 0.1, y1 = HIGH + 0.3 + TRI.high + 0.04;
  for (const z of [-8.2, -7.9, -3, 3, 7.9, 8.2]) for (const [a, b] of [[V(-W, y0, z), V(-W, y1, z)], [V(-W, y1, z), V(W, y1, z)], [V(W, y1, z), V(W, y0, z)]] as const) hold.push(tint(pole(a, b, 0.07), rope));
  for (const y of [1.7, 2.3, 2.9]) for (const s of [1, -1]) hold.push(tint(pole(V(s * W, y, 8.6), V(s * W, y, -LONG / 2 - 0.1), 0.07), rope)); for (const y of [1.7, 2.3, 2.9]) hold.push(tint(pole(V(-W, y, 8.8 + 0.8), V(W, y, 9.6), 0.07), rope), tint(pole(V(-W, y, -LONG / 2 - 0.08), V(W, y, -LONG / 2 - 0.08), 0.07), rope));
  load.add(solid(merge(hold), timber), people([{ x: 0.3, y: y1, z: -7, turn: 180 }, { x: -0.8, y: y1, z: 5, turn: 0 }], '#8c3f2a'));
  // The road: sleepers and rails.
  const road: THREE.BufferGeometry[] = []; for (let z = 26; z > -31; z -= 0.8) road.push(tint(new THREE.BoxGeometry(5.6 + between(r, -0.3, 0.4), 0.16, 0.36).translate(between(r, -0.1, 0.1), 0.06, z).toNonIndexed(), oak.clone().multiplyScalar(between(r, 0.65, 1)))); for (const x of [-1.5, 0, 1.5]) for (let z = 21; z > -31; z -= 6.5) road.push(tint(new THREE.BoxGeometry(0.42, 0.2, 6.4).translate(x, 0.24, z).toNonIndexed(), oak.clone().multiplyScalar(between(r, 0.8, 1.15)))); group.add(solid(merge(road), timber));
  const rollers = new THREE.InstancedMesh(tint(new THREE.CylinderGeometry(0.26, 0.26, 5, 10).rotateZ(Math.PI / 2).toNonIndexed(), oak.clone().multiplyScalar(1.15)), timber, 26), beams = solid(merge([-1.35, 0, 1.35].map((x) => tint(new THREE.BoxGeometry(0.52, 0.52, LONG + 2.4).translate(x, 0.6, 0).toNonIndexed(), oak.clone().multiplyScalar(0.8)))), timber); rollers.castShadow = true; rollers.frustumCulled = false; group.add(rollers); load.add(beams);
  const fat = solid(tint(new THREE.BoxGeometry(4.2, 0.03, 52).translate(0, 0.36, -4), new THREE.Color('#d9c47c')), plain(0.22)); group.add(fat);
  // The fan of capstans.
  const spot = (i: number): { x: number; z: number; a: number } => { const near = i % 2 === 0, k = Math.floor(i / 2), side = [0.5, -0.5, 1.5, -1.5, 2.5, -2.5][k]!, a = (near ? side * 11.6 : (side + 0.5) * 11.6) * DEG, R = near ? 37 : 47; return { x: Math.sin(a) * R, z: -Math.cos(a) * R, a }; };
  const at = Array.from({ length: MOST }, (_, i) => spot(i)), cap = capstan(), o = new THREE.Object3D();
  const post = (g: THREE.BufferGeometry, m: THREE.Material) => many(g, m, at.map((c) => ({ x: c.x, y: 0, z: c.z, turn: (c.a / DEG), size: 1 })), { shade: 0.1 });
  const frames = post(cap.frame, timber), drums = post(cap.drum, timber), fixed = new THREE.InstancedMesh(pulley(), timber, MOST), moving = new THREE.InstancedMesh(pulley(), timber, MOST);
  const bars = new THREE.InstancedMesh(tint(new THREE.CylinderGeometry(0.055, 0.075, BAR + 0.75, 6).rotateZ(Math.PI / 2).translate((BAR + 0.75) / 2, 0, 0).toNonIndexed(), oak), timber, MOST * 8), stake = post(merge([-0.45, 0.45].map((x) => tint(pole(V(x, 0, 3.75), V(x * 0.9, 1.3, 3.95), 0.1), oak))), timber);
  const crew = people(Array.from({ length: MOST * 32 }, (_, i) => ({ x: i, y: 0, z: 0, size: 1 })), '#a8713f'), tail = people(Array.from({ length: MOST }, (_, i) => ({ x: at[i]!.x * 1.055 + 0.4, y: 0, z: at[i]!.z * 1.055, size: 1 })), '#5f6b3c');
  const cord = new THREE.InstancedMesh(tint(new THREE.CylinderGeometry(1, 1, 1, 5).toNonIndexed(), rope), timber, MOST * (SHOWN + 3)), sag = new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => V(Math.sin(i * 1.7) * 1.1 + between(r, -0.4, 0.4), 0.09 + (i % 3 === 1 ? 0.12 : 0), i * 1.7 - 4))), loose = new THREE.InstancedMesh(tint(new THREE.TubeGeometry(sag, 60, 0.05, 5).toNonIndexed(), rope), timber, MOST);
  for (const m of [cord, loose, bars, crew, fixed, moving, frames, drums, stake, tail]) { m.frustumCulled = false; m.castShadow = true; group.add(m); }
  group.add(people([{ x: 5.5, y: 0, z: -3 }, { x: -6, y: 0, z: 6 }, { x: 4.6, y: 0, z: 8 }, { x: -5, y: 0, z: -9 }, { x: 7, y: 0, z: 13 }], '#b9a176'));
  const spare: THREE.BufferGeometry[] = []; for (let i = 0; i < 9; i++) spare.push(put(new THREE.CylinderGeometry(0.26, 0.26, 5, 8).rotateZ(Math.PI / 2).toNonIndexed(), -9 + (i % 3) * 0.1, 0.26 + Math.floor(i / 4) * 0.46, 12 + (i % 4) * 0.56 + Math.floor(i / 4) * 0.28)); group.add(solid(tint(merge(spare), oak.clone().multiplyScalar(1.05)), timber), solid(put(block(2, 1.1, 1.4, r), 9, 0, 9, 20), rock));

  let s = 0, going = false, phase = 0, message = '', since = 99; const gone: number[] = Array.from({ length: MOST }, () => Infinity), a = V(0, 0, 0), b = V(0, 0, 0), up = V(0, 1, 0), d = V(0, 0, 0);
  const wide = () => 0.022 + rig.rope / 1000 / 2; // a little thicker than life, to be seen
  const lay = () => {
    load.position.z = -s; const front = -s - LONG / 2 - 0.2, bed = rig.bed;
    rollers.visible = bed === 'rollers'; beams.visible = !rollers.visible; fat.visible = bed === 'grease';
    for (let i = 0; i < 26; i++) { const first = -s - LONG / 2 - 1.5, z0 = -s / 2 - 11 + i * 0.98; let z = z0; while (z < first) z += 25.5; o.position.set(0, 0.6, z); o.rotation.set(-s / 2 / 0.26, 0, 0); o.scale.set(1, 1, 1); o.updateMatrix(); rollers.setMatrixAt(i, o.matrix); }
    rollers.instanceMatrix.needsUpdate = true;
    const none = new THREE.Matrix4().makeScale(0, 0, 0), n = rig.capstans, th = wide(); let c = 0, m = 0;
    const rod = (from: THREE.Vector3, to: THREE.Vector3, w: number) => { d.subVectors(to, from); const l = d.length(); o.position.copy(from).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(up, d.normalize()); o.scale.set(w, l, w); o.updateMatrix(); cord.setMatrixAt(c++, o.matrix); };
    for (let i = 0; i < MOST; i++) {
      const p = at[i]!, on = i < n, broken = gone[i]! <= since, hook = V(clamp(p.x / 16, -1, 1) * (TRI.deep / 2 - 0.3), 1.8 + (i % 3) * 0.6, front), post3 = V(p.x - Math.sin(p.a) * 3.9, 1.1, p.z + Math.cos(p.a) * 3.9), dir = V(0, 0, 0).subVectors(post3, hook), far = dir.length(); dir.normalize(); const mv = hook.clone().addScaledVector(dir, Math.min(6 + (i % 2) * 3, far * 0.4));
      for (const [g, q] of [[fixed, post3], [moving, mv]] as const) { o.position.copy(q); if (broken && g === moving) o.position.y = 0.3; o.quaternion.setFromUnitVectors(V(0, 0, 1), dir); o.scale.setScalar(1.15); o.updateMatrix(); g.setMatrixAt(i, on ? o.matrix : none); }
      if (on && !broken) { rod(hook, mv, th * 1.9); const k = Math.min(rig.falls, SHOWN), side = V(dir.z, 0, -dir.x).normalize(); for (let j = 0; j < k; j++) { const x = (Math.floor(j / 2) - (Math.ceil(k / 2) - 1) / 2) * 0.13, y = j % 2 ? 0.3 : -0.3; a.copy(mv).addScaledVector(side, x); a.y += y; b.copy(post3).addScaledVector(side, x); b.y += y; rod(a, b, th); } rod(b, V(p.x + Math.cos(p.a) * 0.28, 0.5, p.z + Math.sin(p.a) * 0.28), th); }
      const flop = V((mv.x + post3.x) / 2, 0, (mv.z + post3.z) / 2); o.position.copy(flop); o.position.addScaledVector(dir, -7); o.quaternion.setFromUnitVectors(V(0, 0, 1), V(dir.x, 0, dir.z).normalize()); o.scale.set(th / 0.05, 1, 1); o.updateMatrix(); loose.setMatrixAt(i, on && broken ? o.matrix : none);
      for (const g of [frames, drums, stake, tail]) { o.position.set(p.x, 0, p.z); o.scale.setScalar(on ? 1 : 0); o.rotation.set(0, -p.a, 0); if (g === drums) o.rotation.y = -p.a - (broken ? 0 : phase); if (g === tail) { o.position.set(p.x * 1.055 + 0.5, 0, p.z * 1.055); if (broken) o.rotation.z = 1.4; } o.updateMatrix(); g.setMatrixAt(i, o.matrix); }
      const nb = rig.men / 4; for (let k = 0; k < 8; k++) { const f = (k / nb) * Math.PI * 2 + phase + i; o.position.set(p.x, 1.2, p.z); o.rotation.set(0, -f, 0); o.scale.setScalar(1); o.updateMatrix(); bars.setMatrixAt(i * 8 + k, on && k < nb ? o.matrix : none);
        for (let j = 0; j < 4; j++) { const R = 1.15 + j * 0.47, g = f - 0.33 / R * 1.1, down = broken ? clamp((since - gone[i]!) * 3, 0, 1) : 0, x = p.x + Math.cos(g) * R * (1 + down * 0.5), z = p.z + Math.sin(g) * R * (1 + down * 0.5); o.position.set(x, down * 0.15, z); o.rotation.set(0, 0, 0); o.rotation.order = 'YXZ'; o.rotation.y = -g; o.rotation.x = 0.2 + down * (1.15 + (m % 3) * 0.1); o.scale.setScalar(0.95 + ((m * 7) % 5) * 0.02); o.updateMatrix(); crew.setMatrixAt(m++, on && k < nb ? o.matrix : none); o.rotation.order = 'XYZ'; } }
    }
    while (c < MOST * (SHOWN + 3)) cord.setMatrixAt(c++, none);
    for (const g of [cord, loose, bars, crew, fixed, moving, frames, drums, stake, tail]) g.instanceMatrix.needsUpdate = true;
  };
  const mend = () => { gone.fill(Infinity); since = 99; going = false; };
  const t1 = (v: number) => (v < 10 ? v.toFixed(1) : Math.round(v).toLocaleString('en-GB'));
  const sums = () => { const p = pull(rig); return `${p.people} people. It takes about ${t1(p.need)} tonnes of pull to shift it; you have ${t1(p.have)}. Each rope carries ${t1(p.strain)} tonnes and breaks at ${t1(p.holds)}.`; };
  const change = () => { mend(); message = ''; lay(); };
  const heave = () => {
    const p = pull(rig); mend();
    if (s >= RUN) { s = 0; }
    if (p.result === 'snap') { since = 0; for (let i = 0; i < rig.capstans; i++) gone[i] = 0.35 + (i ? 0.45 + i * 0.16 : 0); message = 'A rope parts. Its share of the load jumps to the others, and they go too. Try thicker rope, more capstans, or more turns through the pulleys.'; }
    else if (p.result === 'stuck') message = `Nothing. You are ${t1(p.need - p.have)} tonnes short.`;
    else { going = true; message = `It creeps: ${t1(p.speed)} metres an hour, shown ${FAST} times faster. At this pace the 860 metres from the quarry are ${t1(860 / p.speed)} hours of pulling, not counting the days spent moving the capstans.`; }
    lay();
  };
  kit.tick((dt) => {
    if (!group.visible) return;
    if (since < 6) { since += dt; phase += dt * (since < 0.35 ? 0.3 : 0); lay(); return; }
    if (!going) return;
    const p = pull(rig); s = Math.min(RUN, s + (p.speed / 3600) * FAST * dt); phase += dt * (STEP / BAR) * 3; if (s >= RUN) { going = false; message = 'Pulleys closed up. Now dig up every capstan, carry it forward, and start again.'; } lay();
  });
  lay();
  const stops = ['capstans'];
  return { group, toys: [
    { id: 'capstans', kind: 'slider', label: 'Capstans', min: 1, max: MOST, step: 1, value: rig.capstans, stops, show: (v) => `${v}`, set: (v) => { rig.capstans = v; change(); } },
    { id: 'men', kind: 'slider', label: 'People at each', min: 8, max: 32, step: 4, value: rig.men, stops, show: (v) => `${v}`, set: (v) => { rig.men = v; change(); } },
    { id: 'falls', kind: 'slider', label: 'Ropes through the pulleys', min: 1, max: 8, step: 1, value: rig.falls, stops, show: (v) => (v === 1 ? 'no pulleys' : `${v} times the pull, 1/${v} the speed`), set: (v) => { rig.falls = v; change(); } },
    { id: 'rope', kind: 'slider', label: 'Thickness of rope', min: 20, max: 60, step: 4, value: rig.rope, stops, show: (v) => `${v} mm`, set: (v) => { rig.rope = v; change(); } },
    { id: 'bed', kind: 'choice', label: 'Under the stone', value: rig.bed, stops, options: (Object.keys(BEDS) as Bed[]).map((id) => ({ id, label: BEDS[id].name })), set: (v) => { rig.bed = v as Bed; change(); }, note: sums },
    { id: 'heave', kind: 'button', label: 'Heave', stops, press: heave, note: () => message || `Every bar is ${LEVER} times longer than its drum is thick, so ${LEVER} times the push.` },
  ] };
}
