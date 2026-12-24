import type { Toy } from '../engine/kit';
import { h } from './dom';
let n = 0;
export function slider(o: { label: string; min: number; max: number; step: number; value: number; show: (v: number) => string; set: (v: number) => void; id?: string }): HTMLElement & { put: (v: number) => void } {
  const id = `r${++n}`, out = h('output', { htmlFor: id }, o.show(o.value));
  const input = h('input', { type: 'range', id, min: String(o.min), max: String(o.max), step: String(o.step), 'data-toy': o.id, 'aria-valuetext': o.show(o.value) }); input.value = String(o.value);
  const say = (v: number) => { out.textContent = o.show(v); input.setAttribute('aria-valuetext', o.show(v)); };
  input.addEventListener('input', () => { const v = Number(input.value); o.set(v); say(v); });
  return Object.assign(h('div.slider', null, h('label', { htmlFor: id }, o.label), out, input), { put: (v: number) => { input.value = String(v); say(v); } });
}
/** One control for one toy, with its running note. */
export function toy(t: Toy): HTMLElement {
  const note = t.note ? h('p.note', { 'aria-live': 'polite' }, t.note()) : null, after = () => { if (note) note.textContent = t.note!(); };
  let control: HTMLElement;
  if (t.kind === 'slider') control = slider({ ...t, set: (v) => { t.value = v; t.set(v); after(); } });
  else if (t.kind === 'choice') {
    const name = `c${++n}`;
    control = h('fieldset.choice', null, h('legend', null, t.label), t.options.map((o) => h('label', null, h('input', { type: 'radio', name, value: o.id, checked: o.id === t.value, 'data-toy': `${t.id}:${o.id}`, onchange: () => { t.value = o.id; t.set(o.id); after(); } }), h('span', null, o.label))));
  } else if (t.kind === 'toggle') control = h('label.toggle', null, h('input', { type: 'checkbox', checked: t.value, 'data-toy': t.id, onchange: (e: Event) => { t.value = (e.target as HTMLInputElement).checked; t.set(t.value); after(); } }), h('span', null, t.label));
  else control = h('button.act', { type: 'button', 'data-toy': t.id, onclick: () => { t.press(); after(); } }, t.label);
  return h(`div.toy.toy-${t.kind}`, null, control, note);
}
