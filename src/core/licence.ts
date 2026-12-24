/** Which photo licences the site may use. Anything not plainly on the list is refused. */
export interface Licence { ok: boolean; /** Must name the author. */ credit: boolean; why?: string }
const no = (why: string): Licence => ({ ok: false, credit: true, why });
/** `short` is the short name as Wikimedia Commons writes it, such as "CC BY-SA 4.0". */
export function licence(short: string): Licence {
  const s = short.trim().toLowerCase().replace(/[\s_]+/g, ' ');
  if (!s) return no('no licence given');
  if (/\b(nc|nd|noncommercial|non-commercial|fair use|permission|copyrighted)\b/.test(s.replace(/-/g, ' ')) || /\bnc\b|\bnd\b/.test(s.replace(/-/g, ' '))) return no('forbids some uses');
  if (/^(cc0|cc0 1\.0|public domain|pd|pd[- ].*|no restrictions)$/.test(s)) return { ok: true, credit: false };
  if (/^cc by(-sa)? (1\.0|2\.0|2\.5|3\.0|4\.0)( [a-z]{2,4})?$/.test(s)) return { ok: true, credit: true };
  return no('not on the list');
}
