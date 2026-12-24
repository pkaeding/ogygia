import { LABELS, type Claim, type Label, type Source } from '../content/types';
import { h } from './dom';
/** Each label has a shape as well as a colour. */
const SHAPE: Record<Label, string> = {
  measured: '<circle cx="8" cy="8" r="6" fill="currentColor"/>', accepted: '<circle cx="8" cy="8" r="5.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="8" cy="8" r="2.4" fill="currentColor"/>',
  debated: '<path d="M8 2a6 6 0 0 0 0 12z" fill="currentColor"/><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>', speculative: '<path d="M8 1.2l1.7 5.1 5.1 1.7-5.1 1.7L8 14.8 6.3 9.7 1.2 8l5.1-1.7z" fill="currentColor"/>',
  against: '<circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4.2 11.8l7.6-7.6" stroke="currentColor" stroke-width="1.6"/>',
};
export function badge(l: Label): HTMLElement { const e = h('span.badge', { 'data-label': l, title: LABELS[l].means }); e.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true">${SHAPE[l]}</svg>`; e.append(LABELS[l].name); return e; }
export function source(s: Source): HTMLElement {
  const t = s.url ? h('a', { href: s.url, target: '_blank', rel: 'noopener' }, s.title) : h('cite', null, s.title), rest = [s.by, s.year].filter(Boolean).join(', ');
  return h('li', null, t, rest ? ` (${rest})` : null);
}
export function claim(c: Claim, open = false): HTMLElement {
  return h('details.claim', { open, 'data-claim': c.id }, h('summary', null, badge(c.label), h('span.text', null, c.text)),
    h('div.why', null, h('p', null, c.why), c.by ? h('p.by', null, `Idea: ${c.by}`) : null, h('ul.sources', null, c.sources.map(source))));
}
export const legend = (): HTMLElement => h('dl.legend', null, (Object.keys(LABELS) as Label[]).flatMap((l) => [h('dt', null, badge(l)), h('dd', null, LABELS[l].means)]));
