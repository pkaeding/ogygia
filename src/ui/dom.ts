type Child = Node | string | null | undefined | false;
type Props = Record<string, unknown>;
/** Makes an element: h('button.primary', { onclick }, 'Go'). */
export function h<K extends keyof HTMLElementTagNameMap>(spec: K | `${K}.${string}`, props?: Props | null, ...kids: (Child | Child[])[]): HTMLElementTagNameMap[K] {
  const [tag, ...cls] = spec.split('.'), e = document.createElement(tag as K);
  if (cls.length) e.className = cls.join(' ');
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v as EventListener); else if (k in e && !k.includes('-') && k !== 'list') (e as unknown as Props)[k] = v; else e.setAttribute(k, String(v));
  }
  e.append(...(kids.flat().filter((c) => c !== null && c !== undefined && c !== false) as (Node | string)[]));
  return e;
}
export const paras = (list: readonly string[]): HTMLElement[] => list.map((t) => h('p', null, t));
