/** Addresses: #/  #/place/giza/sphinx  #/thread/serpents  #/workshop/circles  #/places  #/about */
export interface Route { kind: 'globe' | 'place' | 'thread' | 'workshop' | 'page'; id: string; stop?: string }
const PAGES = ['places', 'threads', 'workshops', 'logbook', 'about'];
export function parse(hash: string): Route {
  const [a = '', b = '', c] = hash.replace(/^#\/?/, '').split('/').map((s) => { try { return decodeURIComponent(s); } catch { return ''; } });
  if ((a === 'place' || a === 'thread' || a === 'workshop') && /^[a-z0-9-]+$/.test(b)) return { kind: a, id: b, ...(c && /^[a-z0-9-]+$/.test(c) ? { stop: c } : {}) };
  return PAGES.includes(a) ? { kind: 'page', id: a } : { kind: 'globe', id: '' };
}
export const link = (r: Route): string => (r.kind === 'globe' ? '#/' : r.kind === 'page' ? `#/${r.id}` : `#/${r.kind}/${r.id}${r.stop ? `/${r.stop}` : ''}`);
