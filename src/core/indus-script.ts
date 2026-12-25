/**
 * How ordered is a row of signs? One ruler for any system of signs.
 *
 * Published, for the real inscriptions (Yadav and others, PLoS ONE, 2010; Farmer, Sproat and Witzel, 2004): 417 signs in Mahadevan's list;
 * the commonest makes up 10% of all signs and the commonest 69 make up 80%; lines are 4.6 signs long on average and 17 at most;
 * 82 signs open most lines, and only 23 close them. A guesser who knows only how common each sign is does as well as with 68.82 equal choices. Told the sign before, 26.69.
 *
 * We may not copy the inscriptions themselves, so the practice seals here are MADE UP by a small machine tuned to those figures.
 */
import { rng, type Rng } from './rng';
export const PUBLISHED = { signs: 417, first: 0.1, common: 69, commonShare: 0.8, mean: 4.6, longest: 17, openers: 82, closers: 23, alone: 68.82, told: 26.69 } as const;
export type Line = readonly number[];
const TEXTS = 1600;

/** Running total of a list of weights, for quick draws. */
const heap = (w: readonly number[]): number[] => { let s = 0; const a = w.map((x) => (s += x)); return a.map((x) => x / s); };
const draw = (c: readonly number[], r: Rng): number => { const v = r(); let a = 0, b = c.length - 1; while (a < b) { const m = (a + b) >> 1; if (c[m]! < v) a = m + 1; else b = m; } return a; };
/** Line lengths with a mean near 4.6 and never above 17. */
const lengthOf = (r: Rng): number => Math.min(PUBLISHED.longest, 2 + Math.floor(-Math.log(1 - r()) * 3.1));

/** Settings of the machine that makes practice seals, found by trial until its counts met the published ones. */
export const TUNED = { drop: 1.468003666313289, flat: 7.866134683509676, jar: 0.911764181623567, open: 0.971859701784767, wide: 0.5056886147359968, close: 6.901613131353218, few: 0.1643307122130675, habit: 0.8401428244360524, end: 0.7480480107301326 };
/** Practice seals. Sign 0 is the commonest and mostly closes a line. */
export function practice(seed = 'seals', texts = TEXTS, k: typeof TUNED = TUNED): Line[] {
  const r = rng(seed), n = PUBLISHED.signs, common = Array.from({ length: n }, (_, i) => 1 / (i + k.flat) ** k.drop);
  const middle = heap(common.map((w, i) => (i === 0 ? w * k.jar : w))), open = heap(common.map((w, i) => (i === 0 ? 0 : i % 5 === 1 ? w * k.open : w * k.wide))), close = heap(common.map((w, i) => (i === 0 ? w * k.close : i % 6 === 2 ? w * 1.9 : w * k.few)));
  // Every sign has a few favourites that like to come after it.
  const after = Array.from({ length: n }, () => Array.from({ length: 4 }, () => draw(middle, r))), shy = heap([5, 3, 1.6, 1]);
  return Array.from({ length: texts }, () => {
    const L = lengthOf(r), t: number[] = [draw(open, r)];
    while (t.length < L - 1) t.push(r() < k.habit ? after[t[t.length - 1]!]![draw(shy, r)]! : draw(middle, r));
    if (L > 1) t.push(r() < k.end ? draw(close, r) : draw(middle, r)); return t;
  });
}
/** The same signs, just as many of each, in no order at all. */
export function shuffled(lines: readonly Line[], seed = 'shuffle'): Line[] {
  const r = rng(seed), all = lines.flat(); for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [all[i], all[j]] = [all[j]!, all[i]!]; }
  let k = 0; return lines.map((l) => l.map(() => all[k++]!));
}
/** A die with 417 sides. */
export function dice(seed = 'dice', texts = TEXTS): Line[] { const r = rng(seed); return Array.from({ length: texts }, () => Array.from({ length: lengthOf(r) }, () => Math.floor(r() * PUBLISHED.signs))); }
/** One long pattern, over and over: every sign has one follower. */
export function clockwork(texts = TEXTS): Line[] { return Array.from({ length: texts }, (_, i) => Array.from({ length: 5 }, (_, k) => (i * 5 + k) % 69)); }
/**
 * Labels for a storehouse that nobody ever speaks: where from, who for, what, how many, a closing mark. No language in it.
 * It was built on purpose to score like the seals, which is what critics of the test said could be done.
 */
export function labels(seed = 'labels', texts = TEXTS, k = LABELS): Line[] {
  const r = rng(seed), zipf = (n: number, s: number) => heap(Array.from({ length: n }, (_, i) => 1 / (i + 2) ** s)), town = zipf(60, k.town), house = zipf(160, k.house), goods = zipf(120, k.goods), few = zipf(12, 0.8), mark = zipf(5, 1.6);
  return Array.from({ length: texts }, () => { const a = draw(town, r), t = [a]; if (r() < 0.9) t.push(60 + ((draw(house, r) + a * 7) % 160)); if (r() < 0.8) t.push(220 + draw(goods, r)); if (r() < 0.75) t.push(340 + draw(few, r)); t.push(352 + draw(mark, r)); return t; });
}
/** How lopsided the towns, owners and goods are, found by trial. */
export const LABELS = { town: 1.4, house: 1.4, goods: 2.2 };

export interface Order { /** Equal choices the next sign amounts to, knowing only how common each sign is. */ alone: number; /** The same, told the sign before. */ told: number }
/**
 * The ruler: learn from three lines in five, set the one dial on the fourth, then guess the signs of the fifth.
 * What is quoted is perplexity: how many equal choices the guess amounts to. The dial says how far to trust a pair seen only a few times,
 * so that a small sample does not look more ordered than it is, and pure chance does not look worse than chance.
 */
export function order(lines: readonly Line[], signs: number = PUBLISHED.signs): Order {
  const one = new Float64Array(signs).fill(0.5), pair = new Map<number, number>(), from = new Float64Array(signs); let total = signs * 0.5;
  lines.forEach((l, i) => { if (i % 5 > 2) return; l.forEach((s, k) => { one[s]!++; total++; if (k) { const p = l[k - 1]!, key = p * signs + s; pair.set(key, (pair.get(key) ?? 0) + 1); from[p]!++; } }); });
  const guess = (fold: number, trust: number): number => { let a = 0, n = 0; lines.forEach((l, i) => { if (i % 5 !== fold) return; for (let k = 1; k < l.length; k++) { const s = l[k]!, p = l[k - 1]!, u = one[s]! / total, c = from[p]!; a -= Math.log(((pair.get(p * signs + s) ?? 0) + trust * u) / (c + trust)); n++; } }); return Math.exp(a / n); };
  let best = 1e9, dial = 1e9; for (let t = 0.01; t < 1e6; t *= 2) { const g = guess(3, t); if (g < best) { best = g; dial = t; } }
  return { alone: guess(4, 1e12), told: guess(4, dial) };
}
export interface Count { signs: number; mean: number; longest: number; first: number; commonShare: number; openers: number; closers: number }
/** Who comes first, who comes last, and how common the common ones are. Openers and closers: the fewest signs that do 80% of that work. */
export function count(lines: readonly Line[], common: number = PUBLISHED.common): Count {
  const tally = (list: number[]) => { const m = new Map<number, number>(); for (const s of list) m.set(s, (m.get(s) ?? 0) + 1); return [...m.values()].sort((a, b) => b - a); }, all = tally(lines.flat()), sum = all.reduce((a, b) => a + b, 0);
  const most = (v: number[]) => { let s = 0, k = 0; const goal = v.reduce((a, b) => a + b, 0) * 0.8; while (s < goal) s += v[k++]!; return k; };
  return { signs: all.length, mean: sum / lines.length, longest: Math.max(...lines.map((l) => l.length)), first: all[0]! / sum, commonShare: all.slice(0, common).reduce((a, b) => a + b, 0) / sum, openers: most(tally(lines.map((l) => l[0]!))), closers: most(tally(lines.map((l) => l[l.length - 1]!))) };
}
/** Words in the order they were written. Only the 417 commonest are kept, as if they were signs. */
export function fromWords(sentences: readonly string[], texts = TEXTS): Line[] {
  const all = sentences.map((s) => s.toLowerCase().match(/[a-z’']+/g) ?? []), n = new Map<string, number>(); for (const w of all.flat()) n.set(w, (n.get(w) ?? 0) + 1);
  const rank = new Map([...n].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, PUBLISHED.signs).map(([w], i) => [w, i]));
  return all.map((l) => l.flatMap((w) => rank.get(w) ?? [])).filter((l) => l.length > 1).slice(0, texts);
}
/** What the ruler says, worked out ahead and checked in the tests. English: the words of this site. */
export const SCORES = { dice: { alone: 435, told: 435 }, shuffled: { alone: 87, told: 87 }, seals: { alone: 69, told: 27 }, english: { alone: 161, told: 123 }, labels: { alone: 73, told: 28 }, clockwork: { alone: 72, told: 1 } } as const;
