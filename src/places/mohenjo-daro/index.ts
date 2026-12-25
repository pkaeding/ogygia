import * as THREE from 'three';
import { CITADEL, flattened, LENGTH, lie, PLAIN, RIVER, SLICE, STOREY, TOWN, topOf, toRiver } from '../../core/mohenjo-daro';
import { SCORES } from '../../core/indus-script';
import { between, rng } from '../../core/rng';
import { dress } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build } from '../../engine/kit';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { solid } from '../../engine/stones';
import { citadel } from './citadel';
import { NOTES, Ride } from './ride';
import { seals, type Read, type System } from './seals';
import { slice } from './slice';
import { awning, boat, cart, jar, ox } from './things';
import { ruins, town } from './town';

const TODAY = ['fire'], WHAT: Record<System, string> = {
  dice: `Roll a die with 417 sides, one for each sign. Knowing the last roll is no help. ${SCORES.dice.told} beads: any sign can come next.`,
  shuffled: `Our practice seals with every sign thrown back in a sack and drawn at random. Some signs are common, so a good guesser does better: ${SCORES.shuffled.told} beads.`,
  seals: `Practice seals, made to match the counts published for the real ones. Look at the last sign, and only about ${SCORES.seals.told} choices are left for the next. That is far from chance.`,
  english: `The 417 commonest words on this site, in the order we wrote them: ${SCORES.english.told} beads. Real language is not neat. It lets you say almost anything.`,
  labels: `Storehouse labels we invented: which town, whose, what, how many, a closing mark. Nobody speaks them. They score ${SCORES.labels.told}, and the seals ${SCORES.seals.told}. That is the trouble with this test.`,
  clockwork: 'One pattern, over and over. Once you know a sign, you know the next. One bead.',
};
export const build: Build = (kit) => {
  const { r, quality, rig } = kit, low = quality.tier === 'low', amount = quality.amount;
  kit.land({ core: 1500, near: ['#8b8a55', '#ab9869'], rock: '#9a7f58', gain: 1.5, cover: 0.78, shape: lie });
  kit.haze(9000, 420, PLAIN); kit.clouds(0.25);
  const river = water(RIVER, { deep: '#4d5a45', clear: 0.92, size: 7000 }); river.geometry.dispose(); river.geometry = new THREE.PlaneGeometry(7000, 7000, 50, 50).rotateX(-Math.PI / 2); kit.add(river);
  const T = town(low), C = citadel(), old = ruins(T.plots), life = new THREE.Group(), cut = slice(); old.visible = false; kit.add(T.floor, T.then, C.group, old, life, cut.group, cut.flood);

  // ---- the street at first light ----
  const pots: Spot[] = [], pot = (x: number, z: number, size = 1, y = 0) => pots.push({ x, y, z, size, turn: r() * 360 });
  for (const [x, z] of [[4.4, 7], [4.3, 7.6], [3.9, 7.2], [-4.4, -6], [-4.35, -6.6], [4.35, -14], [4.4, 22], [4.3, 22.7], [4.45, 23.2], [-4.4, 30], [4.4, -27], [-4.4, -20]] as const) pot(x, z, between(r, 0.8, 1.35));
  for (const [x, z, s] of [[-12.2, 9.2, 1], [-12, 10, 0.9], [-9.3, 13.6, 1.5], [-9.4, 12.7, 1.3], [-10.1, 13.9, 1.1], [-16.3, 13.7, 1.6], [-16.2, 12.7, 1.2], [-14.6, 11.4, 0.8]] as const) pot(x, z, s); for (const [x, z, s] of [[-18.7, 5.6, 0.9], [-18.2, 5.7, 0.7]] as const) pot(x, z, s, STOREY + 0.15); for (const [x, z, s] of [[-20, 13.4, 1.2], [-19.5, 13.7, 1], [-17.4, 7.2, 0.9]] as const) pot(x, z, s, STOREY);
  const painted = dress(new THREE.MeshStandardMaterial({ roughness: 0.85, vertexColors: true })); 
  const hide = dress(new THREE.MeshStandardMaterial({ roughness: 0.95, vertexColors: true })), team = (x: number, z: number, turn: number) => { const g = new THREE.Group(), a = solid(cart(), hide), beast = ox(); g.add(a); for (const s of [-0.55, 0.55]) { const b = solid(s < 0 ? beast : beast.clone(), hide); b.position.set(3.0 - 0.3, 0, s); g.add(b); } g.position.set(x, 0, z); g.rotation.y = (-turn * Math.PI) / 180; life.add(g); }; team(1.9, 1.5, -91); team(-0.6, -58, 88);
  const rag = dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: THREE.DoubleSide })), hang = (x: number, y: number, z: number, turn: number, w: number, d: number, c: string) => { const m = solid(awning(w, d, Math.round(x * 7 + z), c), rag); m.position.set(x, y, z); m.rotation.y = (-turn * Math.PI) / 180; life.add(m); }; hang(4.75, 2.75, 8, 90, 3.2, 1.7, '#8a3b2c'); hang(-4.75, 2.7, -6.5, -90, 3, 1.6, '#3f5d6b'); hang(4.75, 2.7, -13.5, 90, 3.4, 1.6, '#a6793a'); hang(4.75, 2.8, 23, 90, 3, 1.8, '#465a3c'); hang(-4.75, 2.7, -22, -90, 3, 1.6, '#9a4a35');
  // Mats with things for sale, and washing over the parapets.
  for (const [x, z, c] of [[3.7, 9.6, '#c9b27c'], [3.6, -13, '#b89a62'], [-3.7, -6.4, '#c4ac78'], [3.6, 22.9, '#b89a62'], [-3.6, -21.5, '#c9b27c']] as const) { const mat = solid(new THREE.PlaneGeometry(1.3, 2.6).rotateX(-Math.PI / 2).toNonIndexed(), dress(new THREE.MeshStandardMaterial({ color: c, roughness: 1 }), { grain: { contrast: 0.4, size: 0.12, bump: 0.004 } })); mat.position.set(x, 0.03, z); life.add(mat); for (let i = 0; i < 9; i++) pot(x + between(r, -0.5, 0.5), z + between(r, -1.1, 1.1), between(r, 0.25, 0.55), 0.04); }
  life.add(many(jar(), painted, pots, { shade: 0.14 }));
  const folk: [number, number, number, number?][][] = [
    [[3.4, 6.2, 270], [-2.2, 3.4, 170], [0.3, -12, 180], [-3.0, -8, 90], [2.8, -20, 200], [-1, -34, 10], [1.6, -44, 180], [-2.2, 17.5, 350], [3.3, 18.4, 250], [-15.4, 9.9, 80], [-15.9, 12.2, 60], [-18.6, 8.7, 160, STOREY], [-17.9, 4.7, 60, STOREY + 0.1]],
    [[-0.9, 5.4, 190], [0.9, 13, 185], [2.9, -3, 260], [-1.8, -18, 0], [1.2, -26, 175], [-3, -29, 120], [-3.3, 36, 180], [-9.7, 8.3, 250], [-8, 0.7, 270], [-24, 0.6, 90], [2.2, -72, 180]],
    [[3.7, 6.5, 280], [-0.3, 5.9, 200], [-2.7, -6, 100], [2.2, -9, 10], [-0.6, -24, 185], [3.1, -31, 270], [3.2, -38, 10], [-2, 42, 175], [-10.2, 7.7, 230], [0, -64, 0]],
  ]; folk.forEach((f, i) => life.add(people(f.map(([x, z, turn, y = 0]) => ({ x, y, z, turn })), ['#d9cbb0', '#b0522f', '#5f6f78'][i])));
  // Smoke of the first fires, over the roofs.
  { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const x = c.getContext('2d')!, q = rng('smoke'); for (let i = 0; i < 60; i++) { const t = i / 60, u = 64 + Math.sin(t * 5) * 18 * t + between(q, -14, 14) * t, v = 246 - t * 236, R = 9 + 30 * t, g = x.createRadialGradient(u, v, 0, u, v, R); g.addColorStop(0, `rgba(255,255,255,${0.13 * (1 - t)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 256); }
    const m = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), color: '#d8cdc4', transparent: true, opacity: 0.65, depthWrite: false }); m.userData.plain = true; for (const [a, z, h] of [[14, -26, 17], [-17, -30, 14], [30, 12, 18], [-34, 28, 16], [12, -62, 20], [-26, -74, 22], [52, -48, 20], [-60, -20, 20], [70, 30, 22], [-90, 60, 24], [26, 70, 20]] as const) { const s = new THREE.Sprite(m); s.position.set(a, 5 + h / 2, z); s.scale.set(h * 0.5, h, 1); life.add(s); } }

  // ---- the river, its boats and its green banks ----
  const hull = boat(), reed = dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: THREE.DoubleSide })), boats = new THREE.Group(); for (const [x, z, t] of [[-24, 220, 12], [2, 217, -8], [-56, 236, 20], [40, 214, -14], [-6, 262, 160], [150, 196, -40], [-120, 262, 10]] as const) { const m = solid(hull, reed); m.position.set(x, RIVER + 0.12, z); m.rotation.y = (-t * Math.PI) / 180; boats.add(m); } kit.add(boats);
  if (!quality.calm) kit.tick((_, t) => boats.children.forEach((b, i) => { b.position.y = RIVER + 0.12 + Math.sin(t * 0.8 + i) * 0.05; b.rotation.z = Math.sin(t * 0.6 + i * 2) * 0.012; }));
  const quay: Spot[] = [[-16, 208, 20], [-13, 209, 200], [-9, 206, 150], [7, 205, 10], [9, 202, 300], [-30, 211, 0], [-34, 208, 90], [14, 200, 180]].map(([x, z, turn]) => ({ x: x!, y: Math.max(RIVER, kit.height(x!, z!)), z: z!, turn: turn! })); const crew = people(quay, '#c98f52'); kit.add(crew);
  const goods: Spot[] = Array.from({ length: 26 }, () => { const x = between(r, -22, 14), z = between(r, 196, 205); return { x, y: kit.height(x, z), z, size: between(r, 1, 1.7), turn: r() * 360 }; }); kit.add(many(jar(), painted, goods));
  const green = (n: number, box: [number, number, number, number], near = 999) => spots(n, box, r, (x, z) => { const y = kit.height(x, z), d = toRiver(x, z); return y > RIVER + 0.4 && d < near && !(x > TOWN.x0 - 10 && x < TOWN.x1 + 80 && z > TOWN.z0 - 10 && z < TOWN.z1 + 12) && !(x > CITADEL.x0 - 14 && x < CITADEL.x1 + 14 && z > CITADEL.z0 - 14 && z < CITADEL.z1 + 14) && Math.hypot(x + 4, z - 245) > 40 ? y - 0.1 : null; });
  kit.add(trees(green(amount * 700, [-1000, -700, 900, 900]), 'round', '#5c6d38'), trees(green(amount * 260, [-500, -300, 500, 600], 170), 'palm'), grass(green(amount * 5000, [-160, 160, 260, 320], 110), { height: 1.7, colour: '#7f8c48' }), grass(green(amount * 5000, [180, -60, 330, 130], 300), { height: 0.8, colour: '#8a9150' }));

  // ---- the carver's board, on a sunny roof ----
  const board = seals(), at = { x: -18.95, y: STOREY + 0.45, z: 10.4 }; board.group.position.set(at.x, at.y, at.z); life.add(board.group); life.add(people([{ x: at.x - 0.05, y: STOREY - 0.5, z: at.z - 0.95, turn: 0 }], '#9d5a3a'));
  const ride = new Ride(kit); life.add(ride.group); kit.tick((dt) => ride.tick(dt));

  // ---- today: how far a burst would reach ----
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 160, 1, true).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: '#ff7a2c', transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })), wash = new THREE.Mesh(new THREE.CircleGeometry(1, 96).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ff6a24', transparent: true, opacity: 0.3, depthWrite: false })); for (const m of [ring, wash]) { (m.material as THREE.Material).userData.plain = true; m.position.set(26, 0.5, 4); m.visible = false; kit.add(m); }
  let tons = 0; const burst = () => { const on = tons > 0 && TODAY.includes(stop), R = flattened(tons / 1000); ring.visible = wash.visible = on; ring.scale.set(R, 5 + R * 0.035, R); wash.scale.setScalar(R); };

  // ---- which city we are in ----
  let stop = ''; const over = (x: number, z: number): number => (ride.riding && stop === 'water' ? -Infinity : x > TOWN.x0 && x < TOWN.x1 && z > TOWN.z0 && z < TOWN.z1 ? -1 : x > CITADEL.x0 && x < CITADEL.x1 && z > CITADEL.z0 && z < CITADEL.z1 ? CITADEL.y - 1 : kit.height(x, z) - 0.6);
  kit.tick(() => { if (rig.floor !== over) rig.floor = over; });
  kit.arrive((s) => { if (stop === 'water' && s !== 'water') ride.stop(); stop = s; const now = TODAY.includes(s); old.visible = C.now.visible = now; T.then.visible = life.visible = C.then.visible = boats.visible = crew.visible = !now; cut.flood.visible = s === 'rise'; burst(); });
  let years = 3, dug = false, sum = 0; const seal = { read: 'plain' as Read, system: 'seals' as System };
  return [
    { kind: 'button', id: 'pour', label: 'Pour a jar and ride with it', stops: ['water'], press: () => (quality.calm ? ride.to(4) : ride.pour()), note: () => (ride.riding ? '' : 'Follow the yellow leaf. Drag to look round, and the water goes on without you.') },
    { kind: 'slider', id: 'ride', label: 'How far the water has run', stops: ['water'], min: 0, max: Math.floor(LENGTH), step: 1, value: 0, show: (v) => `${v} m`, set: (v) => { ride.to(v); }, note: () => (ride.riding ? NOTES[ride.where] : 'Or take it slowly, by hand.') },
    { kind: 'choice', id: 'read', label: 'Look for a rule', stops: ['signs'], value: 'plain', options: [{ id: 'plain', label: 'As pressed' }, { id: 'common', label: 'How common' }, { id: 'first', label: 'Who comes first' }, { id: 'last', label: 'Who comes last' }], set: (v) => { seal.read = v as Read; board.read(seal.read); }, note: () => ({ plain: 'Twenty practice sealings, a little larger than life. Read each line from the right.', common: 'The redder, the commoner. On the real seals one sign, a jar with two handles, is every tenth sign you meet.', first: 'Gold: the sign that opens each line. Many different signs can do this job. In the real lines about 82 signs do most of it.', last: 'Teal: the sign that closes each line. The jar again and again. In the real lines just 23 signs do most of the closing.' })[seal.read] },
    { kind: 'choice', id: 'system', label: 'You see one sign. How many choices for the next?', stops: ['signs'], value: 'seals', options: [{ id: 'dice', label: 'Dice' }, { id: 'shuffled', label: 'Shuffled seals' }, { id: 'english', label: 'English words' }, { id: 'seals', label: 'Seals' }, { id: 'labels', label: 'Made-up labels' }, { id: 'clockwork', label: 'Clockwork' }], set: (v) => { seal.system = v as System; board.choose(seal.system); }, note: () => WHAT[seal.system] },
    { kind: 'slider', id: 'years', label: 'The river comes, the city rises', stops: ['rise'], min: 0, max: SLICE.times, step: 0.5, value: years, show: (v) => (v % 1 ? 'Flood' : v ? `Raised ${v} time${v > 1 ? 's' : ''}` : 'The first floor'), set: (v) => { years = v; cut.set(v); }, note: () => { sum = topOf(Math.floor(years)) - topOf(0); return dug ? 'Put the earth back to go on building.' : years % 1 ? 'Brown water over the floor. Nobody drowns in a slow flood. You move upstairs, and wait, and think about where to put the next floor.' : `The floor is ${sum.toFixed(1)} m above the plain. The old walls are left where they stood, and the well has ${Math.round(sum / 0.077)} more rows of bricks.`; } },
    { kind: 'toggle', id: 'dig', label: 'Now dig it all away', stops: ['rise'], value: false, set: (v) => { dug = v; cut.dig(v); }, note: () => (dug ? 'This is what the diggers of the 1920s left behind. It looks like a tower. It is a hole in the ground, with the ground taken away.' : 'What is left if you take away the earth, and leave the well?') },
    { kind: 'slider', id: 'bomb', label: 'Size of the burst', stops: ['fire'], min: 0, max: 15000, step: 100, value: 0, show: (v) => (v ? `${v.toLocaleString('en-GB')} tonnes of TNT` : 'none'), set: (v) => { tons = v; burst(); }, note: () => (tons ? `Inside the orange ring, ${Math.round(flattened(tons / 1000)).toLocaleString('en-GB')} metres out from the middle, most houses should be flat.${flattened(tons / 1000) > 300 ? ' Every wall you can see here is inside it, and still standing, some of them taller than you.' : ''}` : 'Davenport thought that a great burst ended the city. Choose one, and see what it ought to have done. Hiroshima was about 15,000 tonnes.') },
  ];
};
