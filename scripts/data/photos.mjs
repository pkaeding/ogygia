/** Fetches the photographs chosen in photo-picks.json from Wikimedia Commons, with their authors and licences.
 *    node scripts/data/photos.mjs list "Ahu Tongariki"        names the photos in a Commons category
 *    node scripts/data/photos.mjs look <dir> "File:A.jpg" ..  saves small copies to look at, and prints author and licence
 *    node scripts/data/photos.mjs get                         fetches the picks; writes src/content/photos.json and docs/PHOTOS.md
 *  A pick: { id, place, stop, title: "File:...", caption, alt, at?, by? }. Files with a licence not in src/core/licence.ts are refused.
 *  It reads the ordinary photo pages, which robots.txt allows, one at a time, and takes only standard thumbnail sizes, as Commons asks.
 *  Behind a proxy, set NODE_USE_ENV_PROXY=1. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { licence } from '../../src/core/licence.ts';
const SITE = 'https://commons.wikimedia.org', UA = { 'User-Agent': 'photo-credit-fetch/1.0' }, SMALL = 500, LARGE = 1280, MIDDLE = 960, wait = (ms) => new Promise((r) => setTimeout(r, ms));
const text = (s = '') => s.replace(/<(style|script)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const pageOf = (title) => `${SITE}/wiki/${encodeURIComponent(title.replace(/ /g, '_')).replace(/%3A/g, ':').replace(/%2C/g, ',')}`;
let last = 0;
/** One request at a time, five seconds apart (PACE sets another gap). Told to slow down, it waits half a minute, then three; told a third time, it stops. */
async function get(url, turn = 0) {
  await wait(Math.max(0, last + (Number(process.env.PACE) || 5) * 1000 - Date.now())); last = Date.now();
  const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(40_000) }); if (r.ok) return r;
  const ask = Number(r.headers.get('retry-after')) || 0; if (r.status === 429 && turn < 2 && ask <= 30) { await wait([30_000, 180_000][turn]); return get(url, turn + 1); }
  throw new Error(`${r.status} ${url}${r.status === 429 ? ` (asked to wait ${ask} s)` : ''}`);
}
async function read(title) {
  const s = (await (await get(pageOf(title))).text()).replace(/&#95;/g, '_'), one = (re) => text(re.exec(s)?.[1]);
  const at = s.indexOf('id="fileinfotpl_aut"'), row = at < 0 ? '' : s.slice(at, s.indexOf('</tr>', at)), by = text(/<\/td>\s*<td[^>]*>([\s\S]*)$/.exec(row)?.[1]);
  const all = [...s.matchAll(/class="licensetpl_short"[^>]*>([^<]*)</g)].map((m) => text(m[1])), good = all.filter((x) => licence(x).ok), url = [...s.matchAll(/class="licensetpl_link"[^>]*>([^<]*)</g)].map((m) => text(m[1]));
  const main = s.slice(s.indexOf('class="fullImageLink"')), size = /data-file-width="(\d+)" data-file-height="(\d+)"/.exec(main), orig = /upload\.wikimedia\.org\/wikipedia\/commons\/(\w\/\w\w)\/([^"?]+)/.exec(main);
  const k = all.indexOf(good.at(-1)), w = +size[1], h = +size[2], thumb = (n) => `https://thumb.wikimedia.org/wikipedia/commons/thumb/${orig[1]}/${orig[2]}/${n}px-${orig[2]}`;
  return { title, page: pageOf(title), by, all, licence: good.at(-1) ?? all.join(', '), licenceUrl: k >= 0 ? url[k] : undefined, w, h, thumb, about: one(/<td class="description">([\s\S]*?)<\/td>/).slice(0, 170) };
}
const [what, ...args] = process.argv.slice(2);
if (what === 'list') {
  const s = await (await get(`${SITE}/wiki/Category:${encodeURIComponent(args[0].replace(/ /g, '_'))}`)).text();
  for (const m of s.matchAll(/data-file-width="(\d+)" data-file-height="(\d+)"[\s\S]*?class="galleryfilename[^"]*" title="([^"]+)"/g)) if (+m[1] > MIDDLE && /jpe?g$/i.test(m[3])) console.log(`${text(m[3])} | ${m[1]}x${m[2]}`);
} else if (what === 'look') {
  const [dir, ...titles] = args; mkdirSync(dir, { recursive: true });
  for (const [i, t] of titles.entries()) if (!existsSync(`${dir}/${String(i).padStart(2, '0')}.jpg`)) try { const p = await read(t); writeFileSync(`${dir}/${String(i).padStart(2, '0')}.jpg`, Buffer.from(await (await get(p.thumb(SMALL))).arrayBuffer())); console.log(`${i} ${t} | ${p.w}x${p.h} | ${p.by.slice(0, 60)} | ${p.licence}${licence(p.licence).ok ? '' : ' REFUSED'} | ${p.about}`); } catch (e) { console.log(`${i} ${t} | ${e.message}`); if (/^429/.test(e.message)) break; }
} else if (what === 'get') {
  const had = JSON.parse(readFileSync('src/content/photos.json', 'utf8')), out = [], bad = [];
  for (const k of JSON.parse(readFileSync('scripts/data/photo-picks.json', 'utf8'))) {
    const file = `data/photos/${k.place}/${k.id}.jpg`, ours = { id: k.id, place: k.place, stop: k.stop, caption: k.caption, alt: k.alt, ...(k.at ? { at: k.at } : {}) }, name = k.title.replace(/^File:/, ''), old = had.find((p) => p.file === file && p.title === name);
    if (old && existsSync(`public/${file}`)) { const { at: _, ...rest } = old; out.push({ ...rest, ...ours }); continue; }
    const p = await read(k.title), l = licence(p.licence), by = k.by ?? p.by, size = p.w > LARGE && p.w >= p.h ? LARGE : MIDDLE;
    // One picture we cannot use must not hold up the others: note it, and fail at the end.
    const why = !l.ok ? `"${p.licence}" ${l.why}` : l.credit && !by ? 'no author to credit' : p.w <= size ? `only ${p.w} wide` : ''; if (why) { bad.push(`${k.title}: ${why}`); continue; }
    mkdirSync(`public/data/photos/${k.place}`, { recursive: true }); writeFileSync(`public/${file}`, Buffer.from(await (await get(p.thumb(size))).arrayBuffer()));
    out.push({ ...ours, file, w: size, h: Math.round((size * p.h) / p.w), title: name, by, licence: p.licence, ...(p.licenceUrl ? { licenceUrl: p.licenceUrl } : {}), page: p.page }); console.log(k.id, '|', p.licence, '|', by);
    writeFileSync('src/content/photos.json', JSON.stringify([...out, ...had.filter((x) => !out.some((o) => o.file === x.file))], null, 1) + '\n');
  }
  if (bad.length) throw new Error(`cannot use:\n${bad.join('\n')}`);
  writeFileSync('src/content/photos.json', JSON.stringify(out, null, 1) + '\n');
  const cell = (s) => s.replace(/\|/g, '\\|');
  writeFileSync('docs/PHOTOS.md', `# Photographs\nFrom Wikimedia Commons, made smaller. Written by \`scripts/data/photos.mjs\`. Each keeps its own licence.\n\n| Photo | Author | Licence |\n|---|---|---|\n${out.map((p) => `| [${cell(p.title)}](${p.page}) | ${cell(p.by) || 'not named'} | ${p.licenceUrl ? `[${p.licence}](${p.licenceUrl})` : p.licence} |`).join('\n')}\n`);
} else console.log('list, look or get');
