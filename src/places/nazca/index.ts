import * as THREE from 'three';
import { AT, bearingOf, FIELDS, HERE, job, LINES, NICKELL, skyTest, type Sky as SkyKind } from '../../core/nazca';
import { FIGURES, lengthOf, type P } from '../../core/nazca-figures';
import { between, rng } from '../../core/rng';
import { dayText } from '../../core/time';
import { bearing, fromBearing, sunLocal, sunriseHour } from '../../core/sky';
import { smooth, turnDiff } from '../../core/vec';
import { dress } from '../../engine/dress';
import type { Build, Toy } from '../../engine/kit';
import { people, type Spot } from '../../engine/scatter';
import { tint } from '../../engine/stones';
import { CORE, Desert, pebbles, setDown } from './lay';
import { hiddenOnes } from './hidden';
import { airliner, balloon, tower, WELL, WELL_LEVELS, wells } from './things';

/** Bearings of the tops of the figures: our choice, apart from the condor and the spider, turned to miss the lines beside them. */
const TURN = { hummingbird: 104, monkey: 8, spider: 20, condor: 336, hands: 250, tree: 262 };
const HANDS = { x: 2076, z: -486 }, TREE = { x: 2008, z: -452 }, TOWER = { x: 2126, z: -470 }, RAY = { x: -106, z: -128 }, SUNLINE = 1;

export const build: Build = (kit) => {
  const { r, quality } = kit; kit.rig.reach = 4200;
  kit.land({ core: CORE, near: ['#8a6249', '#9d7759'], rock: '#94765a', gain: 0.98, cover: 0.62, levels: WELL_LEVELS });
  // The pampa is flat for kilometres, and the shared skin repeats every thirty metres. Turn and stretch a second copy over the first, so that no pattern shows, and calm it: this is raked gravel, with no tufts.
  for (const c of kit.ground.group.children) { const m = (c as THREE.Mesh).material as THREE.Material, key = m.customProgramCacheKey(); if (key.endsWith('nazca')) continue; const before = m.onBeforeCompile; m.onBeforeCompile = (s, r2) => { before.call(m, s, r2); s.fragmentShader = s.fragmentShader.replace('n2 = texture2D(uNoise, p * .031 + .4).r', 'n2 = mix(.5, texture2D(uNoise, p * .0173 + .4).r * .5 + texture2D(uNoise, mat2(.8, .6, -.6, .8) * p * .0117).r * .5, .7)').replace('mid * .03 *', 'mid * .008 *').replace('float slope =', 'sat = max(sat + (sat - vec3(.371, .265, .183)) * .55 * smoothstep(3200., 2600., max(abs(p.x), abs(p.y))), sat * .6); float slope ='); }; m.customProgramCacheKey = () => `${key}nazca`; }
  kit.haze(26000, 900, -100); kit.clouds(0.12);
  const land = new Desert(kit), h = (x: number, z: number) => land.at(x, z);

  // ---- the lines ----
  const swept = Desert.fill();
  for (const f of FIELDS) land.field(f, swept);
  for (const l of LINES) land.line([l.a, l.b], (t) => l.w + (l.v - l.w) * t, { bank: 0.24, rim: 0.9, into: swept });
  // Narrow lines that no satellite here can see: we add a sheaf at the place where many of them meet.
  const sheaf = rng('sheaf'); for (let i = 0; i < 17; i++) { const a = (i / 17) * 6.283 + between(sheaf, -0.13, 0.13), far = between(sheaf, 380, 1050), end: P = [RAY.x + Math.sin(a) * far, RAY.z - Math.cos(a) * far]; if (end[1] < -640) continue; land.line([[RAY.x + Math.sin(a) * 13, RAY.z - Math.cos(a) * 13], end], 1.1, { into: swept }); }
  const down = (id: keyof typeof FIGURES, x: number, z: number, scale = 1) => setDown(FIGURES[id].line, x, z, TURN[id], scale), figure = (id: keyof typeof FIGURES, x: number, z: number) => land.line(down(id, x, z), 0.55, { closed: FIGURES[id].closed, into: swept });
  figure('hummingbird', AT.hummingbird.x, AT.hummingbird.z); figure('spider', AT.spider.x, AT.spider.z); figure('monkey', AT.monkey.x, AT.monkey.z); figure('hands', HANDS.x, HANDS.z); figure('tree', TREE.x, TREE.z);
  const trail: P[] = [[250, -1030], [300, -1062], [352, -1112], [398, -1150], [431, -1168], [470, -1140], [520, -1096], [566, -1070]]; land.line(trail, 0.7, { into: swept, rim: 0.3 });
  kit.add(land.mesh(swept));
  const scatter = pebbles(kit, land); kit.tick(() => { const c = kit.rig.camera.position; scatter(c, kit.rig.focus, Math.hypot(c.x - WELL.x, c.z - WELL.z) < 130); });

  // ---- make a figure ----
  let grown: number = NICKELL.long, crew = 40, share = 100; const bird = new THREE.Group(); kit.add(bird);
  let track: P[] = [], paint: THREE.Mesh | null = null, cords: THREE.Mesh | null = null;
  const stakeG = tint(new THREE.CylinderGeometry(0.07, 0.05, 1.5, 6).translate(0, 0.7, 0), new THREE.Color('#e8cf9d')), stakes = new THREE.InstancedMesh(stakeG, dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })), NICKELL.points); stakes.castShadow = true; stakes.frustumCulled = false; bird.add(stakes);
  const gang = people(Array.from({ length: 60 }, (_, i) => ({ x: 0, y: -999, z: i }))); gang.frustumCulled = false; bird.add(gang);
  const o = new THREE.Object3D(), along = (path: P[], t: number): { p: P; turn: number } => { const k = Math.min(path.length - 2, Math.max(0, Math.floor(t * (path.length - 1)))), a = path[k]!, b = path[k + 1]!, f = t * (path.length - 1) - k; return { p: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], turn: Math.atan2(b[0] - a[0], -(b[1] - a[1])) }; };
  const even = (line: readonly P[], closed: boolean, step = 1): P[] => { const src = closed ? [...line, line[0]!] : [...line], out: P[] = [src[0]!]; let left = step; for (let i = 1; i < src.length; i++) { let a = src[i - 1]!; const b = src[i]!; let d = Math.hypot(b[0] - a[0], b[1] - a[1]); while (d >= left) { const f = left / d; a = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; out.push(a); d -= left; left = step; } left -= d; } return out; };
  const lay = () => {
    for (const m of [paint, cords]) if (m) { bird.remove(m); m.geometry.dispose(); (m.material as THREE.Material).dispose(); }
    track = even(down('condor', AT.condor.x, AT.condor.z, grown / NICKELL.long), true, grown / 134);
    paint = land.mesh(land.line(track, 0.55, { keep: grown === NICKELL.long && !paint })); const c = land.line(track, 0.14, { bank: 0, rim: 0.02, keep: false }); for (let i = 0; i < c.col.length; i += 3) { c.col[i] = 0.95; c.col[i + 1] = 0.9; c.col[i + 2] = 0.78; } for (let i = 1; i < c.pos.length; i += 3) c.pos[i]! += 0.12; cords = land.mesh(c, true); bird.add(paint, cords); show();
  };
  const show = () => {
    if (!paint || !cords) return; const j = job(grown, crew), all = j.hours, now = (share / 100) * all, staked = Math.min(1, now / j.stakeHours), done = Math.max(0, Math.min(1, (now - j.stakeHours) / j.sweepHours)), seg = paint.geometry.index!.count / 42;
    paint.geometry.setDrawRange(0, Math.round(seg * done) * 42); cords.geometry.setDrawRange(Math.round(seg * done) * 42, Math.max(0, Math.round(seg * staked) - Math.round(seg * done)) * 42); cords.visible = share < 100; stakes.visible = share < 100;
    const n = Math.round(NICKELL.points * staked); stakes.count = n; for (let i = 0; i < n; i++) { const { p } = along(track, i / NICKELL.points); o.position.set(p[0], h(p[0], p[1]), p[1]); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.updateMatrix(); stakes.setMatrixAt(i, o.matrix); } stakes.instanceMatrix.needsUpdate = true;
    // The crew stands where the work has got to.
    const front = done > 0 ? done : staked, m = Math.min(60, crew); for (let i = 0; i < 60; i++) { const w = Math.min(0.999, Math.max(0, front - 0.012 + (i / m) * Math.min(0.16, m * 0.004))), { p, turn } = along(track, w), side = i % 2 ? 1 : -1, off = i < m && share < 100 ? 0 : -999; o.position.set(p[0] + Math.cos(turn) * side, h(p[0], p[1]) + off, p[1] + Math.sin(turn) * side); o.rotation.set(0, -turn + side * 1.57, 0); o.updateMatrix(); gang.setMatrixAt(i, o.matrix); } gang.instanceMatrix.needsUpdate = true;
  };
  lay();

  // ---- people, tower, balloon, airliner, wells, hidden figures ----
  const H = AT.hummingbird, stand = (x: number, z: number, turn = 0): Spot => ({ x, y: h(x, z), z, turn });
  kit.add(people([stand(H.x + 33, H.z + 5.6, 70), stand(H.x + 31.6, H.z + 9.6, 110), stand(H.x - 30, H.z + 6, 90), stand(176, -262, 60), stand(174.6, -261.2, 64), stand(TOWER.x - 6, TOWER.z + 4, 270), stand(TOWER.x - 7, TOWER.z + 5.4, 250), stand(1120, 672, 80), stand(1123, 675, 300), stand(1118, 664, 120), stand(449, -1184, 60), stand(451, -1181, 40), stand(HANDS.x - 26, HANDS.z + 16, 90), stand(TREE.x + 14, TREE.z - 30, 200)]));
  const look = tower(); look.position.set(TOWER.x, h(TOWER.x, TOWER.z), TOWER.z); look.rotation.y = 0.35; kit.add(look, people([{ x: TOWER.x - 0.9, y: look.position.y + 12.05, z: TOWER.z + 0.7, turn: 270 }, { x: TOWER.x - 0.7, y: look.position.y + 12.05, z: TOWER.z - 0.8, turn: 262 }]));
  const bag = balloon(r), bagAt = new THREE.Vector3(1576, h(1576, 834) + 90, 834); bag.position.copy(bagAt); kit.add(bag); kit.tick((_, t) => { if (!quality.calm && bag.visible) bag.position.set(bagAt.x + Math.sin(t * 0.07) * 14, bagAt.y + Math.sin(t * 0.21) * 1.6, bagAt.z + Math.cos(t * 0.05) * 9); });
  const jet = airliner(); jet.position.set(1440, h(1440, 668), 668); jet.rotation.y = Math.PI / 2; jet.visible = false; kit.add(jet);
  const { stream, flow } = wells(kit); kit.tick((_, t) => { if (stream.visible && !quality.calm) flow(t); });
  const hidden = hiddenOnes(kit, land);
  const moon = new THREE.DirectionalLight('#a9bfe8', 0); moon.position.set(-500, 900, -500); kit.add(moon);

  // ---- walk the monkey ----
  const M = AT.monkey, route = even(down('monkey', M.x, M.z), false, 0.5), path = land.mesh(land.line(route, 0.5, { bank: 0, rim: 0.02, keep: false }), true), lamp = 48; (path.material as THREE.MeshBasicMaterial).color.set('#ffb35c'); path.visible = false; kit.add(path);
  const walkers = people(Array.from({ length: lamp }, () => ({ x: 0, y: 0, z: 0 })), '#8d5a3a'); walkers.frustumCulled = false; walkers.visible = false; kit.add(walkers);
  const spark = document.createElement('canvas'); spark.width = spark.height = 64; { const c = spark.getContext('2d')!, g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,240,205,1)'); g.addColorStop(0.16, 'rgba(255,190,96,.9)'); g.addColorStop(0.45, 'rgba(255,130,40,.22)'); g.addColorStop(1, 'rgba(255,110,20,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }
  const flames = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(lamp * 3), 3)), new THREE.PointsMaterial({ map: new THREE.CanvasTexture(spark), size: 5.2, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); flames.frustumCulled = false; flames.visible = false; kit.add(flames);
  let walked = 62, walking = false; const metres = lengthOf(FIGURES.monkey.line), fires = flames.geometry.getAttribute('position');
  const walk = () => {
    const t = walked / 100, seg = path.geometry.index!.count / 42; path.geometry.setDrawRange(0, Math.round(seg * t) * 42);
    for (let i = 0; i < lamp; i++) { const w = t - (i * 4.4) / metres, on = w >= 0, { p, turn } = along(route, Math.max(0, Math.min(0.9999, w))), y = h(p[0], p[1]) + (on ? 0 : -99); o.position.set(p[0], y, p[1]); o.rotation.set(0, Math.PI - turn, 0); o.scale.setScalar(1); o.updateMatrix(); walkers.setMatrixAt(i, o.matrix); fires.setXYZ(i, p[0], y + 1.75, p[1]); }
    walkers.instanceMatrix.needsUpdate = true; fires.needsUpdate = true;
  };
  walk();

  // ---- Orion on the spider: our own fit, belt on waist ----
  const ORION: [number, number][] = [[88.79, 7.41], [81.28, 6.35], [83, -0.3], [84.05, -1.2], [85.19, -1.94], [78.63, -8.2], [86.94, -9.67], [83.78, 9.93]], fit = setDown(ORION.map(([ra, dec]): P => [(84.05 - ra) * 2.25, (dec + 1.2) * 2.25]), AT.spider.x, AT.spider.z, TURN.spider);
  const joined = Desert.fill(); for (const [a, b] of [[0, 1], [0, 4], [1, 2], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6], [0, 7], [1, 7]] as const) land.line([fit[a]!, fit[b]!], 0.3, { bank: 0.1, rim: 0.02, into: joined, keep: false });
  const hunter = new THREE.Group(), web = land.mesh(joined, true); (web.material as THREE.MeshBasicMaterial).color.set('#4f8dff'); for (let i = 1; i < joined.pos.length; i += 3) (web.geometry.getAttribute('position') as THREE.BufferAttribute).setY((i - 1) / 3, joined.pos[i]! + 0.6);
  hunter.add(web, new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(fit.flatMap(([x, z]) => [x, h(x, z) + 1.2, z]), 3)), new THREE.PointsMaterial({ map: new THREE.CanvasTexture(spark), color: '#b9d4ff', size: 7, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))); hunter.visible = false; kit.add(hunter);

  // ---- the lines against the sky ----
  const lit = Desert.fill(), span: [number, number][] = []; for (const l of LINES) { const from = lit.col.length / 3; land.line([l.a, l.b], Math.max(6, l.w), { bank: 0.1, rim: 0.02, into: lit, keep: false }); span.push([from, lit.col.length / 3]); }
  const beams = land.mesh(lit, true); beams.visible = false; kit.add(beams);
  const ringM = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false }); ringM.userData.plain = true; const ring = new THREE.Mesh(new THREE.BufferGeometry(), ringM); ring.visible = false; ring.renderOrder = 3; ring.frustumCulled = false; kit.add(ring);
  let kind: SkyKind = 'sun', loose = 2, result = skyTest(kind, loose, 500);
  const test = () => {
    result = skyTest(kind, loose, 500); const c = beams.geometry.getAttribute('color') as THREE.BufferAttribute, tone = (name: string) => (/Sun/.test(name) ? [1, 0.4, 0.03] : /Moon/.test(name) ? [0.7, 0.85, 1] : [0.08, 0.36, 1]);
    result.hits.forEach((hit, i) => { const t = hit ? tone(hit.name) : [0.11, 0.075, 0.07]; for (let k = span[i]![0]; k < span[i]![1]; k++) c.setXYZ(k, t[0]!, t[1]!, t[2]!); }); c.needsUpdate = true;
    const pos: number[] = [], col: number[] = [], wedge = (a0: number, a1: number, r0: number, r1: number, t: number[]) => { const n = Math.max(1, Math.ceil((a1 - a0) / 2)), at = (a: number, q: number) => { const [x, , z] = fromBearing(a), X = RAY.x + x * q, Z = RAY.z + z * q; return [X, h(X, Z) + 3, Z]; }; for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n, [p, q, s, u] = [at(a, r0), at(a, r1), at(b, r0), at(b, r1)]; pos.push(...p!, ...q!, ...s!, ...s!, ...q!, ...u!); for (let k = 0; k < 6; k++) col.push(...t); } };
    wedge(0, 360, 402, 406, [0.75, 0.7, 0.62]); for (const t of result.list) { wedge(t.az - loose, t.az + loose, 250, 400, tone(t.name)); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); ring.geometry.dispose(); ring.geometry = g;
  };
  test();

  // ---- the stops ----
  let where = 'ground', height = 1.7, day = 275;
  const rise = () => { const t = smooth(4, 170, height), eye = new THREE.Vector3(H.x + 46.8 - 44 * t, 0, H.z + 13.6 + (28 + height * 0.18) * t), aim = new THREE.Vector3(H.x + 27 - 25 * smooth(2, 60, height), 0, H.z + 7 - 7 * smooth(2, 60, height)); eye.y = h(H.x + 46, H.z + 13) + height; aim.y = h(H.x + 27, H.z + 7) + Math.max(0, 0.7 - height * 0.05); if (kit.rig.camera.aspect < 1) eye.sub(aim).multiplyScalar(1 + 0.25 * t).add(aim); kit.rig.jump(eye, aim); };
  const eve = () => { const m = { day, year: 500 }; kit.setMoment({ day, hour: 24 - (sunriseHour(day, 500, HERE.lat, 1.3) ?? 6) }); return bearing(sunLocal({ ...m, hour: 24 - (sunriseHour(day, 500, HERE.lat) ?? 6) }, HERE.lat)).az; };
  const lineWest = bearingOf(LINES[SUNLINE]!) + 180;
  const heights = [[2, 'A strip of pale dirt between two rows of stones. It could be a footpath.'], [16, 'The height of Reiche’s tower. The path has bends in it, and they answer each other.'], [60, 'As high as a low hill. There is no mistaking wings.'], [125, 'About as high as Condor I rose, on smoke, in 1975. Now it is a bird.'], [1e9, 'Nobody who made this could stand here, as far as we know.']] as const;
  const toys: Toy[] = [
    { kind: 'slider', id: 'rise', label: 'Rise', stops: ['ground'], min: 1.7, max: 200, step: 0.1, value: 1.7, show: (v) => `${v < 10 ? v.toFixed(1) : Math.round(v)} m up`, set: (v) => { height = v; rise(); }, note: () => heights.find(([m]) => height <= m)![1] },
    { kind: 'toggle', id: 'jet', label: 'Park an airliner on it', stops: ['air'], value: false, set: (v) => { jet.visible = v; }, note: () => (jet.visible ? 'True size, 38 m from nose to tail. The clearing is a kilometre long and 50 to 60 m wide. The ground is loose gravel over soft dust.' : '') },
    { kind: 'slider', id: 'work', label: 'Work done', stops: ['make'], min: 0, max: 100, step: 1, value: 45, show: (v) => { const d = (job(grown, crew).hours * v) / 100; return d < 8 ? `hour ${d.toFixed(0)}` : `day ${Math.ceil(d / 8)}`; }, set: (v) => { share = v; show(); }, note: () => { const j = job(grown, crew); return share / 100 < j.stakeHours / j.hours ? 'Stakes and cord first. Each stake is one point carried over from the sketch.' : 'Now pick up the stones along the cord, and pile them at the sides.'; } },
    { kind: 'slider', id: 'crew', label: 'People', stops: ['make'], min: 2, max: 60, step: 1, value: crew, show: (v) => `${v}`, set: (v) => { crew = v; show(); }, note: () => { const j = job(grown, crew); return `${j.stakeHours < 1 ? 'Under an hour' : `${j.stakeHours.toFixed(1)} hours`} to stake, about ${j.days < 1.5 ? `${j.hours.toFixed(0)} hours` : `${Math.round(j.days)} days`} in all.`; } },
    { kind: 'slider', id: 'size', label: 'Size', stops: ['make'], min: 20, max: 200, step: 2, value: grown, show: (v) => `${v} m long`, set: (v) => { grown = v; lay(); }, note: () => `The same ${NICKELL.points} stakes do for any size. Only the walking and sweeping grow: ${(job(grown, crew).line / 1000).toFixed(1)} km of line.` },
    { kind: 'slider', id: 'day', label: 'Evening of', stops: ['sunset'], min: 92, max: 275, step: 1, value: day, show: dayText, set: (v) => { day = v; eve(); }, note: () => { const off = turnDiff(eve(), lineWest); return Math.abs(off) < 1.6 ? `The Sun goes down ${Math.abs(off).toFixed(1)}° from the end of the line. Your thumb at arm’s length covers about 2°.` : `The Sun goes down ${Math.abs(off).toFixed(0)}° to the ${off > 0 ? 'right' : 'left'} of the line.`; } },
    { kind: 'toggle', id: 'orion', label: 'Lay Orion on the spider', stops: ['spider'], value: false, set: (v) => { hunter.visible = v; kit.sky.showFigures(v ? ['Ori'] : []); }, note: () => (hunter.visible ? 'This is our own fit, belt on waist. A spider has eight legs and a body. Orion has eight stars in our drawing. Turn it another way, and other stars would sit on other legs.' : '') },
    { kind: 'choice', id: 'sky', label: 'What may a line point at?', stops: ['stars'], value: kind, options: [{ id: 'sun', label: 'Sun' }, { id: 'moon', label: '+ Moon' }, { id: 'ten', label: '+ 10 stars' }, { id: 'twenty', label: '+ 20 stars' }], set: (v) => { kind = v as SkyKind; test(); }, note: () => `${result.count} of ${LINES.length} lines hit something. Lines laid at random would score about ${result.byLuck.toFixed(result.byLuck < 10 ? 1 : 0)}.` },
    { kind: 'slider', id: 'loose', label: 'How near is a hit?', stops: ['stars'], min: 0.5, max: 5, step: 0.5, value: loose, show: (v) => `within ${v}°`, set: (v) => { loose = v; test(); }, note: () => (result.chance > 0.2 ? 'Luck does this well more than one time in five.' : result.chance > 0.05 ? `Luck does this well about ${Math.round(result.chance * 100)} times in 100.` : `Luck does this well only about ${Math.max(1, Math.round(result.chance * 100))} time${result.chance < 0.015 ? '' : 's'} in 100, if each line were laid without a thought for its neighbours. But many run side by side.`) },
    { kind: 'slider', id: 'walk', label: 'Follow the line', stops: ['walk'], min: 0, max: 100, step: 1, value: walked, show: (v) => `${Math.round((metres * v) / 100)} m`, set: (v) => { walking = false; walked = v; walk(); }, note: () => (walked < 100 ? `${Math.round((metres * walked) / 100 / 66)} minutes at a slow walk. You never cross your own path.` : `${Math.round(metres / 66)} minutes from the heart of the spiral to the way out. You never crossed your own path.`) },
    { kind: 'button', id: 'go', label: 'Walk it from the start', stops: ['walk'], press: () => { if (quality.calm) { walked = 100; walk(); } else { walked = 0; walking = true; } } },
    { kind: 'toggle', id: 'under', label: 'See the water under the ground', stops: ['water'], value: false, set: (v) => { stream.visible = v; }, note: () => (stream.visible ? 'A stone-lined gallery brings water from under the dry riverbed to a tank in the open.' : '') },
    { kind: 'toggle', id: 'machine', label: 'Show what is there', stops: ['hidden'], value: false, set: (v) => { hidden.visible = v; }, note: () => (hidden.visible ? 'Three figures, each about 9 m tall, in the style of those found. We drew these ones.' : 'There are three figures on this slope. Can you find them?') },
  ];
  const put = (id: string, v: never) => { const t = toys.find((x) => x.id === id) as { value: unknown; set: (v: never) => void }; t.value = v; t.set(v); };
  kit.tick((dt) => { if (!walking) return; walked = Math.min(100, walked + dt * 2.6); walk(); if (walked >= 100) walking = false; });
  kit.arrive((stop) => {
    if (stop === where && stop !== 'ground') return; where = stop; const night = stop === 'stars' || stop === 'walk' || stop === 'spider';
    height = 1.7; (toys.find((t) => t.id === 'rise') as { value: number }).value = 1.7;
    beams.visible = ring.visible = stop === 'stars'; path.visible = walkers.visible = flames.visible = stop === 'walk'; bag.visible = stop === 'air'; walking = false; moon.intensity = night ? 0.55 : 0;
    put('work', (stop === 'make' ? 45 : 100) as never); put('jet', false as never); put('under', false as never); put('machine', false as never); put('orion', false as never); put('walk', 62 as never); if (stop === 'sunset') { day = 275; (toys.find((t) => t.id === 'day') as { value: number }).value = 275; }
  });
  return toys;
};
