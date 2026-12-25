import * as THREE from 'three';
import { AVENUE, above, BULL } from './above';
import { tomb, tombAir, TOMB_VIEW } from './burial';
import { gauge, type Tool } from './edge';
import { move, type Means, type Move } from './move';
import { scan, type By, type Scan } from './scan';
import { glow } from './skin';
import { vaults } from './vaults';
import { air, baskets, bow, BOX, DEEP, GALLERY, glimmer, hands, HERO, lean, line, nearest, pose, roomAhead, SAND, skin, STUCK, swing, VIEWS, winch, within, type P3 } from '../../core/serapeum';
import type { Build, Toy } from '../../engine/kit';
import { indoors } from '../../engine/rig';
import { flames } from '../derinkuyu/cave';

type Slider = Extract<Toy, { kind: 'slider' }>; type Choice = Extract<Toy, { kind: 'choice' }>;
const BELOW = ['tunnel', 'box', 'edge', 'names', 'blank'];
/** Views from outside a cut-away model, for wide and for tall screens. */
const OUT: Record<string, { wide: [P3, P3]; tall: [P3, P3] }> = {
  move: { wide: [[-9.5, 14, 13], [-1.2, -1.2, -1.6]], tall: [[-7, 21, 17], [-0.6, -0.5, -0.6]] },
  scan: { wide: [[-66, 41, 76], [-36, -3, -2]], tall: [[-146, 38, 17], [-52, -9, -1]] },
};
export const build: Build = (kit) => {
  const { quality, rig } = kit, low = quality.tier === 'low', calm = quality.calm;
  kit.land({ core: 620, near: ['#b8945c', '#c9a870'], rock: '#a88a5e', gain: 0.92, cover: 0.93, levels: [{ x: -20, z: 20, r: 110, y: 0, soft: 60 }, { x: AVENUE.x + 70, z: AVENUE.z + 14, w: 170, d: 60, y: 0, soft: 40 }, { x: 367, z: 366, w: 150, d: 140, y: 13, soft: 40 }] });
  kit.haze(26000, 900, 0); kit.clouds(0.18); rig.reach = 2400;
  const up = above(kit, low); kit.add(up.group);

  // ---- below ----
  const down = new THREE.Group(); down.position.y = -DEEP; down.updateMatrixWorld(true); kit.scene.add(down); const night = new THREE.Mesh(new THREE.SphereGeometry(900, 16, 12), new THREE.MeshBasicMaterial({ color: '#030406', side: THREE.BackSide })); night.material.userData.plain = true; kit.scene.add(night);
  const light = glow(), V = vaults(light, low), G = gauge(light), L = light.uL.value; down.add(V.group); V.group.add(G.group);
  const T = tomb(low); down.add(T.group); let M: Move | null = null, S: Scan | null = null;
  const fire = (l: typeof light) => { const q = flames(Array.from({ length: 6 }, () => [0, -99, 0] as P3), l, 1), o = new THREE.Matrix4(); return { mesh: q, put: (hide: number[], size: number) => { l.uL.value.forEach((v, i) => { const s = v.w > 0 && !hide.includes(i) ? size * (l === light && i === 1 && stop === 'tunnel' ? 1 + Math.max(0, far - 9) / 11 : 1) : 0.0001; q.setMatrixAt(i, o.makeScale(s, s, s).setPosition(v.x, v.y, v.z)); }); q.instanceMatrix.needsUpdate = true; } }; }, F1 = fire(light), F2 = fire(T.light); V.group.add(F1.mesh); T.group.add(F2.mesh);

  // ---- state ----
  let stop = '', mm = 0.00508, tool: Tool = 'edge', far = 6, tale = 'amasis', at = 0.2, means: Means = 'timber', swept = 1, sandy = 0.96; const mine = new THREE.Vector3(), side = new THREE.Vector3(), swing_ = { a: 0.35 };
  /** The visitor's own lamp, held out to the right and a little low; it goes where they go. */
  const carry = () => {
    const c = rig.camera; mine.copy(rig.focus).sub(c.position).setY(0).normalize(); side.set(-mine.z, 0, mine.x); const y = c.position.y + DEEP, power = stop === 'edge' ? 0.5 : stop === 'blank' ? 0.4 : stop === 'names' ? 0.5 : stop === 'tunnel' ? 1.3 : 1.1;
    if (stop === 'edge') L[0]!.set(4.62, -0.75, 6.35, power); else L[0]!.set(c.position.x + mine.x * 0.34 + side.x * 0.36, y - 0.3, c.position.z + mine.z * 0.34 + side.z * 0.36, power); light.uMe.value.set(c.position.x, y, c.position.z, stop === 'edge' ? 0 : 1);
  };
  const person = (x: number, y: number, z: number, turn: number) => { V.walker.position.set(x, y, z); V.walker.rotation.y = turn; V.walker.visible = true; light.uYou.value.set(x, y, z, 1); const a = turn; L[1]!.set(x + Math.sin(a) * 0.4 + Math.cos(a) * 0.2, y + 1.16, z + Math.cos(a) * 0.4 - Math.sin(a) * 0.2, 0.9); };
  const send = () => { const x = VIEWS.tunnel!.eye[0] + far; person(x, 0, -0.45, far > 9 ? -Math.PI / 2 : Math.PI / 2 + 0.05); };
  const sweep = () => { const a = swing_.a * Math.PI; L[2]!.set(STUCK.x - Math.cos(a) * 2.7, 1.25, STUCK.boxZ + BOX.wide / 2 + 0.22 + Math.sin(a) * 1.5, 1.7); };
  const read = () => { const i = ['amasis', 'cambyses', 'darius', 'khabash'].indexOf(tale), p = V.known[Math.max(0, i)]!; L[2]!.set(p[0] + 0.62, p[1] - 0.05, p[2] + 0.62, 0.5); };
  const lamps = () => {
    for (let i = 1; i < 6; i++) L[i]!.set(0, -99, 0, 0); V.walker.visible = false; light.uYou.value.set(0, -99, 0, 0); G.group.visible = stop === 'edge'; light.uAmb.value = stop === 'edge' ? 0.03 : 0.014;
    if (stop === 'tunnel') { send(); L[2]!.set(-52.6, 0.12, 1.25, 1.4); L[3]!.set(-32.4, 0.12, -1.25, 2.2); L[4]!.set(-2.6, 0.12, 1.25, 3.2); L[5]!.set(47.5, 0.12, -1.25, 5); }
    if (stop === 'box') { person(1.86, -2.2, -5.0, -0.75); L[2]!.set(-2.2, -1.6, -8.4, 0.8); L[3]!.set(-1.3, 0.12, 1.2, 1.0); L[4]!.set(1.5, 0.12, 1.25, 0.8); }
    if (stop === 'edge') { L[1]!.set(5.62, -0.2, 6.35, 0.16); L[2]!.set(5.0, 0.2, 4.7, 0.25); }
    if (stop === 'names') { read(); L[3]!.set(-111.6, 0.5, -3.3, 0.5); person(-110.8, 0, -2.5, 2.6); }
    if (stop === 'blank') { sweep(); person(-89.6, 0, -0.5, 2.5); L[1]!.w = 0.28; }
    F1.put(stop === 'edge' ? [0, 1] : [0], stop === 'edge' ? 0.6 : 1);
  };
  const shine = () => G.show(mm, tool);
  const hop = (e: readonly number[], l: readonly number[], fly = false) => { const a = new THREE.Vector3(...(e as P3)), b = new THREE.Vector3(...(l as P3)); a.y -= DEEP; b.y -= DEEP; if (fly && !calm) rig.fly(a, b, 2.6); else rig.jump(a, b); };
  kit.arrive((s) => {
    if (!s) return; const was = stop; stop = s; const below = BELOW.includes(s), under = below || s === 'move' || s === 'scan' || s === 'burial';
    if (s === 'move' && !M) { M = move(low); down.add(M.group); } if (s === 'scan' && !S) { S = scan(low); down.add(S.group); }
    kit.ground.group.visible = up.group.visible = !under; down.visible = night.visible = under; V.group.visible = below; T.group.visible = s === 'burial'; if (M) M.group.visible = s === 'move'; if (S) S.group.visible = s === 'scan'; up.scene(s);
    rig.hollow = below ? indoors(V.group, s === 'edge' ? within : air) : s === 'burial' ? indoors(T.group, tombAir) : null; rig.clearance = under ? 0.05 : 0.5; rig.minDist = under ? 0.3 : 0.6; rig.floor = under ? () => -DEEP - 3 : (x, z) => kit.height(x, z); const tall = rig.camera.aspect < 1;
    if (below) { const v = VIEWS[s]!; hop(v.eye, v.look); lamps(); if (s === 'edge') shine(); }
    if (s === 'burial') { hop(TOMB_VIEW.eye, TOMB_VIEW.look); T.lamp(held.value / 100); F2.put([], 1); }
    if (s in OUT) { const o = OUT[s]![tall ? 'tall' : 'wide']; hop(o[0], o[1]); if (s === 'move') M!.set(at, means); if (s === 'scan') { S!.sweep(swept); S!.by('name'); } }
    if (s === 'sand') { up.sand(sandy); } if (s === 'apis') { up.sand(0); up.mark('none'); marksToy.value = 'none'; } void was;
    if (below || s === 'burial') polish();
  });
  const polish = () => { V.polish.value = stop === 'box' ? rub.value / 100 : HERO.shine; };
  kit.tick((dt, t) => {
    if (stop === 'apis') up.turn(dt, calm);
    if (BELOW.includes(stop)) { light.uT.value = calm ? 0 : t; carry(); if (stop === 'edge') G.face(rig.camera); } if (stop === 'burial') T.light.uT.value = calm ? 0 : t; if (M && stop === 'move') M.light.uT.value = calm ? 0 : t; if (S && stop === 'scan') S.uT.value = calm ? 0 : t;
  });

  // ---- toys ----
  const show = (v: number) => (v < 0.01 ? `${(v * 1000).toFixed(v < 0.00995 ? 1 : 0)} thousandths of a mm` : v < 1 ? `${v < 0.1 ? v.toFixed(3) : v.toFixed(2)} mm` : `${v.toFixed(1)} mm`), size = (v: number) => 10 ** v;
  const error: Slider = { kind: 'slider', id: 'gap', label: 'How large is the gap?', stops: ['edge'], min: -3, max: 1, step: 0.02, value: Math.log10(0.00508), show: (v) => show(size(v)), set: (v) => { mm = size(v); shine(); }, note: () => { const g = glimmer(mm), near = nearest(mm), like = Math.abs(Math.log10(near.mm / mm)) < 0.16 ? ` ${near.what}` : ''; return tool === 'edge' ? `${g ? (g < 0.25 ? 'A thread of light, if your eyes are good.' : 'Light shows under the steel.') : 'No light. The eye calls this perfect.'}${like} ${bow(mm) > 40 ? 'A wall that curved so much from end to end would look bent.' : `If the whole wall curved evenly, this gap under a 15 cm edge would mean ${bow(mm) < 10 ? bow(mm).toFixed(1) : Math.round(bow(mm))} mm of curve along its 3.17 metres.`}` : `Across the 15 cm arm of the square that is ${lean(mm) < 0.01 ? lean(mm).toFixed(4) : lean(mm).toFixed(2)}° away from a true right angle.${like}`; } };
  const held: Slider = { kind: 'slider', id: 'low', label: 'Lower your lamp', stops: ['burial'], min: 0, max: 100, step: 1, value: 100, show: (v) => (v > 85 ? 'Held high' : v < 6 ? 'On the sand' : `${(0.17 + 1.65 * (v / 100)).toFixed(1)} m up`), set: (v) => { T.lamp(v / 100); F2.put([], 1); }, note: () => (held.value < 25 ? 'There. Bare feet, walking to the door. A low light is still how archaeologists look for marks like these.' : 'Look at the floor as the light comes down.') };
  const marksToy: Choice = { kind: 'choice', id: 'marks', label: 'Look for the marks', stops: ['apis'], value: 'none', options: [{ id: 'none', label: 'None' }, { id: 'brow', label: 'Brow' }, { id: 'back', label: 'Back' }, { id: 'tail', label: 'Tail' }, { id: 'tongue', label: 'Tongue' }, { id: 'all', label: 'All' }], set: (v) => up.mark(v), note: () => ({ none: 'A black bull calf had to carry every one of them.', brow: 'A white mark on the forehead. The copies of Herodotus say a square; his editors, looking at the statues, say a triangle.', back: 'The likeness of an eagle. Egyptian figures show a vulture with its wings spread.', tail: 'The hairs of the tail are double.', tongue: 'A knot under the tongue. Some read it as a scarab.', all: 'When one was found, Egypt put on its best clothes and feasted.' })[marksToy.value] ?? '' };
  const rub: Slider = { kind: 'slider', id: 'polish', label: 'Rub the stone', stops: ['box'], min: 0, max: 100, step: 1, value: Math.round(HERO.shine * 100), show: (v) => (v < 15 ? 'As pounded' : v < 45 ? 'Ground flat' : v < 80 ? 'Fine grit' : 'Polished'), set: polish, note: () => (rub.value < 15 ? 'Rough stone throws light everywhere, so it looks pale and gives nothing back.' : rub.value > 80 ? 'Nothing has been added. The stone is only smoother, and now it holds your lamp.' : 'The first ghost of a reflection.') };
  const kinds: Choice = { kind: 'choice', id: 'kind', label: 'Try another stone', stops: ['box'], value: '0', options: [{ id: '0', label: 'Black' }, { id: '1', label: 'Grey' }, { id: '2', label: 'Red granite' }], set: (v) => { V.kind.value = Number(v); } };
  const walk: Slider = { kind: 'slider', id: 'walk', label: 'Send a friend ahead', stops: ['tunnel'], min: 3, max: 140, step: 1, value: far, show: (v) => `${v} m`, set: (v) => { far = v; if (stop === 'tunnel') { send(); F1.put([0], 1); } }, note: () => (far > 130 ? 'That spark is a person with a lamp. They have reached the far end, and have passed twenty-eight doors.' : `There are still ${Math.round(GALLERY.to - VIEWS.tunnel!.eye[0] - far)} metres of gallery beyond them.`) };
  const tales: Choice = { kind: 'choice', id: 'tale', label: 'Hold the lamp to a name', stops: ['names'], value: tale, options: [{ id: 'amasis', label: 'Amasis' }, { id: 'cambyses', label: 'Cambyses' }, { id: 'darius', label: 'Darius' }, { id: 'khabash', label: 'Khabash' }], set: (v) => { tale = v; if (stop === 'names') { read(); F1.put([0], 1); if (rig.camera.aspect < 1) hop(VIEWS.names!.eye, [L[2]!.x - 0.62, 1.7, -4.2], true); } }, note: () => ({ amasis: 'Year 23, about 547 BC: a bull dies in one month and is buried two months later, after some seventy days. The king gives a red granite box.', cambyses: 'Year 6, 524 BC. Herodotus says this Persian king stabbed the Apis. Here his name stands on its burial, and on a granite box.', darius: 'Year 4, 518 BC: the burial of a bull that was born in the fifth year of Cambyses.', khabash: 'Year 2 of a rebel king hardly known from anything else. The words are on the lid of a box, and not on a stela; our slab stands in for it.' })[tale] ?? '' };
  const lampToy: Slider = { kind: 'slider', id: 'rake', label: 'Swing the lamp', stops: ['blank'], min: 0, max: 100, step: 1, value: 35, show: (v) => (v < 25 ? 'From the left' : v > 75 ? 'From the right' : 'In front'), set: (v) => { swing_.a = 0.02 + (v / 100) * 0.96; if (stop === 'blank') { sweep(); F1.put([0], 1); } } };
  const way: Choice = { kind: 'choice', id: 'means', label: 'How shall we pull?', stops: ['move'], value: means, options: [{ id: 'timber', label: 'Greased timber' }, { id: 'rollers', label: 'Rollers' }, { id: 'levers', label: 'Rollers, turned with levers' }, { id: 'winch', label: 'Two winches' }], set: (v) => { means = v as Means; M?.set(at, means); }, note: () => { if (means === 'winch') return `Mariette is said to have found two winches down here, each with eight levers. By our sum sixteen people on them pull like ${winch(16).toFixed(0)} tonnes. On good rollers, that is about enough.`; const n = hands(means); return `The box without its lid is ${BOX.tonnes} tonnes. By a modern trial, that takes ${n} people${means === 'levers' ? ', close round the stone.' : `: three abreast, a line ${Math.round(line(n))} metres long.`}`; } };
  const go: Slider = { kind: 'slider', id: 'go', label: 'Bring in the box', stops: ['move'], min: 0, max: 100, step: 1, value: 20, show: (v) => ({ along: 'Along the gallery', turn: 'Round the corner', in: 'Over the sand', down: v === 100 ? 'At rest' : 'Down with the sand' })[pose(v / 100).part], set: (v) => { at = v / 100; M?.set(at, means); }, note: () => { const p = pose(at); return p.part === 'along' ? 'It fills most of the passage: a third of a metre is left on each side, and nobody can stand beside it.' : p.part === 'turn' ? `From corner to corner it measures ${swing.toFixed(1)} metres and the gallery is ${GALLERY.half * 2}. It can turn only here, with its nose in the doorway.` : p.part === 'in' ? `Now the pullers run out of floor. There is room for ${roomAhead(p)} in front of it. The rest must pull by a rope round a post.` : `${baskets(((at - 0.8) / 0.2) || 0).toLocaleString('en-GB')} baskets of sand carried out, of ${baskets(1).toLocaleString('en-GB')}. That is ${Math.round(SAND.tonnes)} tonnes of sand to set down ${BOX.tonnes} of stone, without one rope.`; } };
  const scanner: Slider = { kind: 'slider', id: 'scan', label: 'Run the scanner', stops: ['scan'], min: 0, max: 100, step: 1, value: 100, show: (v) => `${Math.round((v / 100) * 198)} m`, set: (v) => { swept = v / 100; S?.sweep(swept); }, note: () => `These points are only our own model. A real scan, with a point on every millimetre, would hold about ${Math.round(skin)} million for each box.` };
  const by: Choice = { kind: 'choice', id: 'by', label: 'Colour the boxes by', stops: ['scan'], value: 'name', options: [{ id: 'name', label: 'What they say' }, { id: 'stone', label: 'Stone' }], set: (v) => S?.by(v as By), note: () => (by.value === 'name' ? 'Gold: three name a king. Pink: one has empty name rings. Blue: the other twenty-one in our model say nothing. Which rooms are which is our guess.' : 'Dark stone, grey granite, red granite. Which box is which is our guess.') };
  const dig: Slider = { kind: 'slider', id: 'dig', label: 'Take the sand away', stops: ['sand'], min: 0, max: 100, step: 1, value: 4, show: (v) => (v < 6 ? 'As he found it' : v > 95 ? 'Down to the road' : `${v}% gone`), set: (v) => { sandy = 1 - v / 100; up.sand(sandy); }, note: () => (sandy > 0.9 ? 'One head in the sand.' : sandy < 0.1 ? 'The road that Strabo walked.' : 'And another. And another.') };
  void BULL; return [dig, marksToy, walk, rub, kinds, error, { kind: 'choice', id: 'tool', label: 'Hold up', stops: ['edge'], value: 'edge', options: [{ id: 'edge', label: 'A straight edge' }, { id: 'square', label: 'A square' }], set: (v) => { tool = v as Tool; shine(); if (stop === 'edge') hop(VIEWS.edge!.eye, tool === 'square' ? [5.7, -0.08, 5.88] : VIEWS.edge!.look, true); } }, tales, lampToy, way, go, held, scanner, by];
};
