import * as THREE from 'three';
import { DENSE, FACE, FLOOR, GUESS, HALL, heap, hill, PIT, PLINTH, RATES, ROOF, ROOM, stage, total, work, X0, X1, ZW } from '../../core/kailasa';
import { between, rng } from '../../core/rng';
import { smooth } from '../../core/vec';
import type { Build, Toy } from '../../engine/kit';
import { indoors } from '../../engine/rig';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { boulder, merge, put, solid, tint } from '../../engine/stones';
import { dancer, elephant, lion, nandi, ravana } from './beasts';
import { hall, type Inside } from './hall';
import { cliffs, hillside, inPit, land, mountain, neighbours, PATCH } from './land';
import { arch, basalt, temple, WHITE } from './temple';

const TODAY = new Set(['rim', 'court', 'bearers', 'ravana', 'snow']), RATE = { dhavalikar: RATES.dhavalikar, tomb: RATES.tomb, slow: RATES.slow, stone: RATES.stone } as const;
const SLIM: Record<string, [[number, number, number], [number, number, number]]> = { ravana: [[2.2, 3.4, 22.9], [1.5, 2.5, 13]], bearers: [[22, 1.9, 20.6], [9.5, 3.3, 11.5]] };
export const build: Build = (kit) => {
  const { quality, rig } = kit, low = quality.tier === 'low', calm = quality.calm; let drawing = true; WHITE.value = 0;
  kit.land({
    core: 800, near: ['#8a7750', '#a08a5e'], rock: '#7d6c58', gain: 1.45, cover: 0.66,
    shape: (x, z, y) => { if (x < PATCH.x0 || x > PATCH.x1 || Math.abs(z) > PATCH.z) return y; const true_ = (inPit(x, z) ? 0 : land(x, z, y - FLOOR)) + FLOOR; if (!drawing) return true_; const e = Math.min(x - PATCH.x0, PATCH.x1 - x, PATCH.z - Math.abs(z)); return land(x, z, y - FLOOR) + FLOOR - 9 * smooth(8, 18, e) - 60 * smooth(20, 38, e); },
  });
  drawing = false; kit.haze(26000, 900, FLOOR); kit.clouds(0.22); rig.reach = 3000;
  const all = new THREE.Group(), work_ = new THREE.Group(); all.position.y = FLOOR; kit.scene.add(all); const outside = new THREE.Group(); all.add(outside);
  const slope = hillside(kit, low), rockLeft = mountain(kit, low); outside.add(slope, cliffs(low), neighbours(), rockLeft.group, work_);

  // ---- the temple ----
  const t = temple(), skin = basalt({ plaster: 0.3 }), built = new THREE.Group(); outside.add(built);
  const dark = basalt({ colour: '#17120e', plaster: -1, contrast: 0.2 }); built.add(solid(merge(t.solid), skin), solid(merge(t.dark), dark));
  { const k = new THREE.InstancedMesh(arch(), skin, t.kudu.length); t.kudu.forEach((m, i) => k.setMatrixAt(i, m)); k.castShadow = false; k.receiveShadow = true; k.computeBoundingSphere(); built.add(k); }
  const step = low ? 0.088 : 0.042; for (const kind of [0, 1]) built.add(many(dancer(step, kind), skin, t.figures.filter((_, i) => i % 2 === kind), { shade: 0.08, seed: kind + 3, shadow: false }));
  // Elephants shoulder to shoulder round the plinth, with a lion now and then, all but their front halves still in the rock.
  { const herd: Spot[] = [], pride: Spot[] = []; const r = rng('herd'); let n = 0; const run = (x0: number, z0: number, x1: number, z1: number, turn: number) => { const l = Math.hypot(x1 - x0, z1 - z0), c = Math.max(1, Math.round(l / 2.15)); for (let i = 0; i < c; i++) { const u = (i + 0.5) / c; (n++ % 4 === 2 ? pride : herd).push({ x: x0 + (x1 - x0) * u, y: 1.2, z: z0 + (z1 - z0) * u, turn: turn + between(r, -3, 3), size: between(r, 0.97, 1.03) }); } };
    for (const s of [1, -1]) { const turn = s > 0 ? 0 : 180; run(-7.4, s * 8.3, -2.2, s * 8.3, turn); run(5.2, s * 8.3, 10.6, s * 8.3, turn); run(11.6, s * 12.5, 34.8, s * 12.5, turn); if (s < 0) run(-1.1, -12.1, 4.1, -12.1, 180); run(11.5, s * 9.4, 11.5, s * 12.4, 90); } run(34.9, -12.4, 34.9, 12.4, -90); run(-12.1, -2.9, -12.1, 2.9, 90);
    built.add(many(elephant(3.35, low ? 0.175 : 0.09, { half: true }), skin, herd, { shade: 0.1, seed: 4 }), many(lion(3.3, low ? 0.155 : 0.08), skin, pride, { shade: 0.1, seed: 5 })); }
  built.add(many(elephant(3.9, low ? 0.085 : 0.06, { broken: true }), skin, [{ x: -29.2, y: 0, z: 13.5, turn: 90 }, { x: -29.2, y: 0, z: -13.5, turn: 90 }], { shade: 0.03 }), many(lion(2.1, low ? 0.1 : 0.06, true), skin, [[-3.9, 45], [7.1, -45]].flatMap(([x, a]) => [1, -1].map((s) => ({ x: x!, y: ROOF - 0.9, z: s * 5.4, turn: s > 0 ? a! : 180 - a! }))), { shade: 0.03 }));
  { const n = solid(nandi(low ? 0.08 : 0.05), skin); n.position.set(-21.5, PLINTH + 0.7, 0); built.add(n); }
  let relief: THREE.Mesh | null = null; const mountainKing = () => { if (!relief) { relief = solid(ravana(low ? 0.05 : 0.034), basalt({ plaster: 0.2, chisel: 0.25, size: 1.2, contrast: 0.4 })); relief.position.set(1.5, 0.35, 12.95); built.add(relief); } };

  // ---- people ----
  const pr = rng('people'), g = (x: number, z: number) => (inPit(x, z) ? 0 : land(x, z, kit.ground.raw(x, z) - FLOOR)), who = (at: [number, number, number][], c: string) => people(at.map(([x, z, turn]) => ({ x, z, y: g(x, z), turn })), c);
  const today = new THREE.Group(); outside.add(today); today.add(who([[-30.4, 17, 100], [-31, 16, 80], [-13.5, 17.5, 60], [9.5, 13.4, 200], [14.6, 15.6, 200], [15.7, 16, 170], [-16, -15, 20], [6, 15.7, 20], [-35, 8, 90]], '#9c3f2b'), who([[29.5, 25.9, 0], [28.3, 26.3, 340], [-4.5, 15.9, 0], [-24.5, 16.6, 100], [4, 19.6, 200], [-12, 14, 90]], '#c9a24a'), who([[-33.6, 12.2, 120], [-20, 17.3, 90], [46, -12, 80], [18, -17, 40]], '#4c6d7c'));
  // Surveyors with cords, the day before the first cut.
  const survey = new THREE.Group(); outside.add(survey); { const cord: THREE.BufferGeometry[] = [], pegs: THREE.BufferGeometry[] = [], run = (x0: number, z0: number, x1: number, z1: number) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(l / 3); for (let i = 0; i < n; i++) { const p = (k: number) => { const x = x0 + ((x1 - x0) * k) / n, z = z0 + ((z1 - z0) * k) / n; return new THREE.Vector3(x, hill(x, z) + 0.75, z); }, a = p(i), b = p(i + 1), d = b.clone().sub(a), q = new THREE.BoxGeometry(0.09, 0.09, d.length()); q.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.normalize()), new THREE.Vector3(1, 1, 1))); cord.push(tint(q.toNonIndexed())); if (i % 2 === 0) pegs.push(tint(new THREE.CylinderGeometry(0.06, 0.05, 1.3, 5).translate(a.x, a.y - 0.45, a.z).toNonIndexed())); } };
    run(X0, -ZW, X1, -ZW); run(X0, ZW, X1, ZW); run(X1, -ZW, X1, ZW); run(X0, 0, X1, 0); run(-14, -15.5, 38, -15.5); run(-14, 15.5, 38, 15.5); run(-14, -15.5, -14, 15.5); run(38, -15.5, 38, 15.5); survey.add(solid(merge(cord), new THREE.MeshStandardMaterial({ color: '#f1e6cc', roughness: 1 })), solid(merge(pegs), new THREE.MeshStandardMaterial({ color: '#6b4a2c', roughness: 1 })));
    const at = (l: [number, number, number][], c: string) => people(l.map(([x, z, turn]) => ({ x, z, y: hill(x, z), turn })), c); survey.add(at([[-38, 21, 90], [-37, 24.6, 60], [-14.8, 14.6, 30], [-13, 17, 200], [2, 24, 20], [20, 1, 80], [-24, -1, 90], [-8, 1.3, 120], [24, 24.4, 0]], '#c98f3c'), at([[-39.5, 22, 250], [-15.6, 16.4, 60], [10, 15, 180], [-30, 23, 70]], '#a8432c')); }
  // Those who cut. Where they stand is worked out again whenever the rock changes.
  const CREW = 260, crew = people(Array.from({ length: CREW }, () => ({ x: 0, y: -9, z: 0 })), '#b98548'), seats: [number, number, number][] = Array.from({ length: 2600 }, () => [between(pr, X0 + 1, X1 - 1), between(pr, -ZW + 1, ZW - 1), pr() * 6.28]); crew.frustumCulled = false; work_.add(crew);
  // The rock taken out, as one heap on the plain. It is a sum, not a find.
  const pile = new THREE.Group(); { const q = new THREE.ConeGeometry(1, 1, low ? 64 : 110, low ? 18 : 34).translate(0, 0.5, 0), p = q.getAttribute('position'); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.05 * Math.sin(Math.atan2(z, x) * 7) + 0.035 * Math.sin(Math.atan2(z, x) * 17 + y * 20); p.setXYZ(i, x * n, Math.min(y, 0.965) * (1 + 0.02 * Math.sin(x * 23) * Math.sin(z * 19)), z * n); } q.computeVertexNormals(); pile.add(solid(tint(q.toNonIndexed()), basalt({ colour: '#94826c', chisel: 0, plaster: -1, contrast: 0.45, size: 1.3, bump: 0.12, streaks: 0, grown: 0 }))); pile.position.set(-120, -4.5, -66); outside.add(pile); }
  const chunks = many(boulder(1, rng('chunk'), { detail: 1 }), basalt({ colour: '#94826c', chisel: 0, plaster: -1 }), Array.from({ length: low ? 500 : 1400 }, () => { const a = pr() * 6.283, d = Math.sqrt(pr()); return { x: Math.cos(a) * d, z: Math.sin(a) * d, y: (1 - d), size: 0.02 * (0.4 + pr()), turn: pr() * 360 }; }), { shade: 0.3 }); chunks.frustumCulled = false; { const m = new THREE.Matrix4(), o = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(); for (let i = 0; i < chunks.count; i++) { chunks.getMatrixAt(i, m); m.decompose(o, q, s); s.y *= 1.4; m.compose(o, q, s); chunks.setMatrixAt(i, m); } } pile.add(chunks);

  // ---- what grows, and what flies ----
  const gr = rng('green'), free = (x: number, z: number) => (x > FACE - 6 && x < X1 + 4 && Math.abs(z) < ZW + 4 ? null : land(x, z, kit.ground.raw(x, z) - FLOOR));
  outside.add(grass(spots(quality.amount * 11000, [28, 24, 78, 62], gr, (x, z) => free(x, z)), { colour: '#a8935a', height: 0.34 }), grass(spots(quality.amount * 6000, [44, -30, 70, 26], gr, (x, z) => free(x, z)), { colour: '#a8935a', height: 0.34 }));
  outside.add(many(boulder(1, gr, { detail: low ? 1 : 2 }), basalt({ colour: '#6f6153', chisel: 0, plaster: -1, contrast: 0.8, size: 1.5, bump: 0.06 }), spots(low ? 220 : 420, [-60, -105, 90, 105], gr, (x, z) => { const y = free(x, z); return y === null || (x > FACE - 10 && x < FACE + 4 && gr() < 0.4) ? null : y - 0.15; }).map((s) => ({ ...s, size: 0.25 + 1.5 * gr() ** 3 })), { shade: 0.25 }));
  outside.add(trees(spots(low ? 40 : 90, [-84, -108, 90, 108], gr, (x, z) => { const y = free(x, z); return y === null || (x > -72 && x < -44) || (x < -44 && Math.abs(z) < 45) || (x > 26 && z > 20 && z < 70) || (x > 40 && Math.abs(z) < 30) ? null : y - 0.2; }).map((s) => ({ ...s, size: between(gr, 0.3, 0.7) })), 'round', '#5d6334'));
  const far = trees(spots(low ? 80 : 320, [-420, -420, -90, 420], gr, (x, z) => (x > -190 && Math.abs(z) < 110 ? null : kit.height(x, z) - FLOOR - 0.3)).map((s) => ({ ...s, size: between(gr, 0.8, 1.5) })), 'round', '#46572c'); outside.add(far);
  const FLOCK = 18, bird = (() => { const v = [[0, 0, 0.16], [0.05, 0, 0], [-0.05, 0, 0], [0, 0, -0.34], [0.04, 0, 0.07], [0.27, 0.07, -0.05], [0.04, 0, -0.06], [-0.04, 0, 0.07], [-0.27, 0.07, -0.05], [-0.04, 0, -0.06]], f = [[0, 1, 2], [1, 3, 2], [4, 5, 6], [7, 9, 8]]; const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(f.flat().flatMap((i) => v[i]!), 3)); q.computeVertexNormals(); return tint(q); })();
  const flock = new THREE.InstancedMesh(bird, new THREE.MeshStandardMaterial({ color: '#4f9a2f', roughness: 0.8, side: THREE.DoubleSide }), FLOCK); flock.frustumCulled = false; outside.add(flock);
  const fly = (time: number) => { const o = new THREE.Object3D(); for (let i = 0; i < FLOCK; i++) { const s = time * 0.23 + i * 0.075 + (i % 5) * 0.02, a = (q: number) => new THREE.Vector3(2 + 34 * Math.cos(q) + (i % 4) * 1.1, 21 + 5 * Math.sin(q * 2 + 1) + (i % 3) * 0.9, 17 * Math.sin(q) + (i % 5) * 0.8); o.position.copy(a(s)); o.lookAt(a(s + 0.02)); o.rotateZ(0.4 * Math.sin(s * 3)); const f = Math.sin(time * 14 + i * 2); o.scale.set(1.25, 1.25 + f * 5, 1.25); o.updateMatrix(); flock.setMatrixAt(i, o.matrix); } flock.instanceMatrix.needsUpdate = true; }; fly(0);

  // ---- the work ----
  let share = 0.45, years = 18, rate: keyof typeof RATE = 'dhavalikar', heaped = false, stop = '', playing = 0; const all_ = total();
  const need = () => work(all_, years, RATE[rate]);
  const place = () => { const n = Math.min(CREW, Math.round(need().cutters)), o = new THREE.Object3D(); let k = 0; for (const [x, z, a] of seats) { if (k >= n || share <= 0 || share >= 1) break; const y = rockLeft.top(x, z), H = hill(x, z); if (y < 0.05 || y > H - 0.4 || Math.abs(rockLeft.top(x + 0.8, z) - y) > 0.45 || Math.abs(rockLeft.top(x, z + 0.8) - y) > 0.45) continue; o.position.set(x, y - 0.05, z); o.rotation.y = a; o.updateMatrix(); crew.setMatrixAt(k++, o.matrix); } crew.count = k; crew.instanceMatrix.needsUpdate = true; };
  const show = (v: number) => { share = v; const p = stage(v); rockLeft.set(p); place(); const h = heap(all_ * Math.max(v, 1e-4)); pile.scale.set(h.r, h.h, h.r); survey.visible = v <= 0; built.visible = v > 0; pile.visible = heaped && v > 0; };
  let room: Inside | null = null;
  kit.arrive((s) => {
    if (!s) return; stop = s; const indoors_ = s === 'hall', now = TODAY.has(s); playing = 0;
    if (indoors_ && !room) { room = hall(low); room.group.position.set(HALL.x, HALL.y, 0); all.add(room.group); room.group.updateWorldMatrix(true, true); } if (room) room.group.visible = indoors_;
    outside.visible = !indoors_; kit.ground.group.visible = !indoors_; today.visible = now; flock.visible = now || s === 'carve'; if (s === 'ravana') mountainKing();
    if (s === 'carve') { show(calm ? 0.45 : 0); playing = calm ? 0 : 1; carve.value = Math.round(share * 100); } else show(now ? 1 : 0);
    WHITE.value = s === 'snow' && white.value ? 1 : 0; if (s !== 'snow') white.value = false;
    rig.hollow = indoors_ ? indoors(room!.group, room!.air) : null; rig.clearance = indoors_ ? 0.05 : s === 'ravana' || s === 'bearers' || s === 'court' ? 0.6 : 1.4; rig.minDist = indoors_ ? 0.25 : 0.6;
    rig.floor = indoors_ ? () => FLOOR + PLINTH + 0.2 : (x, z) => (inPit(x, z) ? FLOOR + Math.max(0, rockLeft.group.visible ? rockLeft.top(x, z) : 0) : kit.height(x, z));
    // A narrow screen needs its own spots down here: stepping back would put the eye inside the cliff.
    const slim = rig.camera.aspect < 1 ? SLIM[s] : undefined; if (slim) { const [e, l] = slim.map(([x, y, z]) => new THREE.Vector3(x, y + FLOOR, z)) as [THREE.Vector3, THREE.Vector3]; if (calm || !rig.flying) rig.jump(e, l); else rig.fly(e, l); }
    if (indoors_) { const e = new THREE.Vector3(...HALL.eye), l = new THREE.Vector3(...HALL.look), o = new THREE.Vector3(HALL.x, HALL.y + FLOOR, 0); rig.jump(e.add(o), l.add(o)); }
  });
  kit.tick((dt, time) => {
    if (room && stop === 'hall') room.light.uT.value = calm ? 0 : time; if (flock.visible && !calm) fly(time);
    if (playing && stop === 'carve' && !rig.flying) { const v = Math.min(0.62, share + dt * 0.075), k = document.querySelector<HTMLInputElement>('[data-toy="carve"]'); if (k) { k.value = String(Math.round(v * 100)); const on = playing; k.dispatchEvent(new Event('input')); playing = on; share = v; } else show(v); if (v >= 0.62) playing = 0; }
  });

  const round = (n: number) => (n >= 10000 ? Math.round(n / 1000) * 1000 : n >= 200 ? Math.round(n / 10) * 10 : Math.round(n)).toLocaleString('en-GB'), few = (n: number) => (n < 10 ? n.toFixed(1).replace(/\.0$/, '') : round(n));
  const carve: Toy & { kind: 'slider' } = { kind: 'slider', id: 'carve', label: 'Take away the mountain', stops: ['carve'], min: 0, max: 100, step: 1, value: 45, show: (v) => (v <= 0 ? 'before the first cut' : v >= 100 ? 'done' : `year ${few(Math.max(0.1, (v / 100) * years))} of ${years}`), set: (v) => { playing = 0; show(v / 100); },
    note: () => { const m = all_ * share; return share <= 0 ? `A hill with a cord round it. Some ${round(all_ * DENSE)} tonnes will leave it, by our model.` : `${round(m * DENSE)} tonnes out, ${round((all_ - m) * DENSE)} to go. ${share < 0.42 ? 'The trenches go down first, on three sides.' : share < 0.62 ? 'The top of the tower is free. Nobody has touched its foot.' : share < 0.9 ? 'The roof of the hall comes out. Below it is still raw rock.' : share < 1 ? 'Last of all, the elephants.' : 'What is left is the temple.'}`; } };
  const time: Toy = { kind: 'choice', id: 'years', label: 'How long did they have?', stops: ['carve'], options: [{ id: '5.5', label: '5½ years' }, { id: '18', label: '18' }, { id: '100', label: '100' }, { id: '200', label: '200' }], value: '18', set: (v) => { years = Number(v); place(); const k = document.querySelector<HTMLInputElement>('[data-toy="carve"]'); if (k) { const s = share, on = playing; k.dispatchEvent(new Event('input')); share = s; playing = on; } }, note: () => `${few(need().hourly)} tonnes in every working hour, if they worked ${GUESS.hours} hours on ${GUESS.days} days a year. Those two are our guesses.` };
  const pace: Toy = { kind: 'choice', id: 'pace', label: 'Rock one cutter frees in a day', stops: ['carve'], options: [{ id: 'dhavalikar', label: '4 cubic feet' }, { id: 'tomb', label: 'Luxor tomb' }, { id: 'slow', label: 'Slow iron' }, { id: 'stone', label: 'Stone hammers' }], value: 'dhavalikar', set: (v) => { rate = v as keyof typeof RATE; place(); }, note: () => { const w = need(), from = { dhavalikar: 'Dhavalikar’s assumption, not a test.', tomb: 'Worked out from day marks in a tomb at Luxor, in softer limestone.', slow: 'Our guess for a bad day in hard basalt.', stone: 'Measured, basalt on basalt.' }[rate]; return `${from} It takes ${round(w.cutters)} cutters at a time, and about ${round(Math.max(1, w.bearers))} to carry. ${w.cutters > ROOM ? `The pit has room for about ${round(ROOM)}.` : w.cutters < CREW ? 'You can see them all.' : `We draw ${CREW} of them.`}`; } };
  const heapToy: Toy = { kind: 'toggle', id: 'heap', label: 'Pile the lost rock on the plain', stops: ['carve'], value: false, set: (v) => { heaped = v; show(share); }, note: () => { const h = heap(all_ * share); return heaped && share > 0 ? `Broken rock takes up more room: a heap ${round(h.h)} metres high and ${round(h.r * 2)} across. Nobody has reported finding it.` : 'All that rock went somewhere.'; } };
  const white: Toy & { kind: 'toggle' } = { kind: 'toggle', id: 'white', label: 'Plaster it white again', stops: ['snow'], value: false, set: (v) => { WHITE.value = v ? 1 : 0; }, note: () => (WHITE.value ? 'Our guess at it fresh: all white, no colours. The real one was painted too.' : 'Pale scraps of old plaster still cling to the rock.') };
  void PIT; void put; return [carve, heapToy, time, pace, white];
};
