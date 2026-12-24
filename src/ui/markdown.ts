/** Just enough Markdown for our own credits file: headings, paragraphs, links and tables. */
import { h } from './dom';
function inline(text: string): (Node | string)[] {
  const out: (Node | string)[] = []; let last = 0;
  for (const m of text.matchAll(/\[([^\]]+)\]\((https?:[^)\s]+)\)|`([^`]+)`/g)) { out.push(text.slice(last, m.index)); out.push(m[3] ? h('code', null, m[3]) : h('a', { href: m[2], target: '_blank', rel: 'noopener' }, m[1]!)); last = m.index + m[0].length; }
  out.push(text.slice(last)); return out;
}
export function markdown(src: string): HTMLElement {
  const box = h('div.credits'), cells = (l: string) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  for (const part of src.trim().split(/\n{2,}|\n(?=\|)(?<!\|\n)|(?<=^#.*)\n/m)) {
    const lines = part.split('\n').filter(Boolean); if (!lines.length) continue;
    const head = /^(#+) (.*)$/.exec(lines[0]!);
    if (head) { box.append(h('h2', null, head[2]!)); lines.shift(); }
    if (lines[0]?.startsWith('|')) { const [top, , ...rows] = lines; box.append(h('div.scroll', { tabIndex: 0, role: 'region', 'aria-label': 'Credits table' }, h('table', null, h('thead', null, h('tr', null, cells(top!).map((c) => h('th', null, ...inline(c))))), h('tbody', null, rows.map((r) => h('tr', null, cells(r).map((c) => h('td', null, ...inline(c))))))))); }
    else if (lines.length) box.append(h('p', null, ...inline(lines.join(' '))));
  }
  return box;
}
