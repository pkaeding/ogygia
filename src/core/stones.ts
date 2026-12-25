/** Moving great stones: what each person shifted in real trials, and what it would take to do it with sound. */
const G = 9.81;
export interface Stone { id: string; name: string; tonnes: number; /** Metres, as it lies on the road. */ long: number; high: number }
export const STONES: readonly Stone[] = [
  { id: 'block', name: 'Great Pyramid block', tonnes: 2.5, long: 1.3, high: 0.75 },
  { id: 'pillar', name: 'Göbekli Tepe pillar', tonnes: 10, long: 5.5, high: 0.6 },
  { id: 'sarsen', name: 'Stonehenge, largest', tonnes: 40, long: 9, high: 1.2 },
  { id: 'moai', name: 'Tongariki moai', tonnes: 86, long: 8.7, high: 1.9 },
  { id: 'slab', name: 'Puma Punku slab', tonnes: 131, long: 7.8, high: 1.07 },
  { id: 'trilithon', name: 'Baalbek trilithon', tonnes: 800, long: 19.6, high: 4.34 },
  { id: 'third', name: 'Baalbek, in the quarry', tonnes: 1650, long: 19.6, high: 5.5 },
];
export type WayId = 'cobbles' | 'rollers' | 'timber' | 'wet' | 'levers' | 'ice' | 'balls' | 'sound';
export interface Way { id: WayId; name: string; /** The trial: tonnes, and people. */ tonnes: number; people: number; proof: 'done' | 'shown' | 'sum'; told: string; /** People go round capstans, and do not walk in line. */ capstans?: boolean }
export const WAYS: readonly Way[] = [
  { id: 'cobbles', name: 'Drag it up cobbles', tonnes: 15, people: 250, proof: 'done', told: 'Filmed in Peru: 250 people, a real 15-tonne Inca block, a slope of about 8 degrees.' },
  { id: 'rollers', name: 'Pull it on rollers', tonnes: 32, people: 250, proof: 'done', told: 'Bougon, France, 1979: a 32-tonne copy moved 40 metres. We use 230 people pulling and 20 pushing. Other accounts say anything from 150 to 500.' },
  { id: 'timber', name: 'Slide it on greased timber', tonnes: 40, people: 130, proof: 'done', told: 'For the BBC in the 1990s, about 130 people drew a 40-tonne copy of a Stonehenge upright up a slope of 1 in 20.' },
  { id: 'wet', name: 'Sledge, with water poured', tonnes: 60, people: 172, proof: 'shown', told: 'A tomb painting in Egypt, about 1900 BC: 172 people, one great statue, and somebody pouring water in front. The 60 tonnes is a modern guess.' },
  { id: 'levers', name: 'Turn the rollers with levers', tonnes: 32, people: 30, proof: 'done', told: 'Bougon again, 1997: the same 32-tonne block, a cleverer rig, and about 30 people.' },
  { id: 'ice', name: 'Sledge on wet ice', tonnes: 123, people: 46, proof: 'sum', told: 'China, 1557: a stone of about 123 tonnes went to the Forbidden City by sledge in 28 days of winter. That 46 people were enough is a modern sum, and some engineers think it too low.' },
  { id: 'balls', name: 'Bronze balls and capstans', tonnes: 1250, people: 400, proof: 'done', capstans: true, told: 'Russia, about 1770: the Thunder Stone, 1,250 tonnes or more, 400 people, 6 kilometres, nine months.' },
];
/** Tonnes for each person. */
export const each = (w: Way): number => w.tonnes / w.people;
/** People for a stone, if the trial scales straight up. */
export const crew = (tonnes: number, w: Way): number => Math.max(1, Math.ceil(tonnes / each(w) - 1e-9));
/** Eight abreast, 0.9 m from row to row; or 24 to a capstan, as in Adam's sum for Baalbek, with the capstans in pairs 9 m apart. */
export const ABREAST = 8, ROW = 0.9, ROUND = 24, APART = 9;
export const lineLength = (people: number, capstans = false): number => (capstans ? Math.ceil(people / ROUND / 2) * APART : Math.ceil(people / ABREAST) * ROW);

// ---- sound ----
/** Air at 20 °C, and a middling stone. */
export const AIR = { rho: 1.204, c: 343 }, ROCK = 2500;
const REF = 20e-6;
/** Push of a sound wave that bounces straight back off a flat stone, in pascals, for a level in decibels. Twice the energy in the wave. */
export const push = (db: number): number => { const p = REF * 10 ** (db / 20); return (2 * p * p) / (AIR.rho * AIR.c * AIR.c); };
/** Thickest stone such a wave could hold up, metres. Its width makes no difference. */
export const holds = (db: number): number => push(db) / (ROCK * G);
/** Decibels to hold up a stone this thick. */
export const needs = (thick: number): number => 20 * Math.log10(Math.sqrt((ROCK * G * thick * AIR.rho * AIR.c * AIR.c) / 2) / REF);
/** Watts of sound for each square metre underneath. */
export const watts = (thick: number): number => (ROCK * G * thick * AIR.c) / 2;
/** Loudest a smooth wave can be: its troughs reach a vacuum. Steady level, not peak. */
export const LOUDEST = 20 * Math.log10(101325 / Math.SQRT2 / REF);
/** Level at a distance from several sounds, each of `one` decibels at a metre, in the open. */
export const together = (one: number, n: number, metres: number): number => one + 10 * Math.log10(n) - 20 * Math.log10(metres);
/** The Tibetan story: 19 drums and trumpets, 63 m away. We allow each one the level of a trumpet at full blast. */
export const MONKS = { n: 19, metres: 63, one: 110 };
