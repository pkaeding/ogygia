/** Fetches the photographs chosen in photo-picks.json from Wikimedia Commons, with their authors and licences.
 *    node scripts/data/photos.mjs find "search words"    lists candidates, free licences only
 *    node scripts/data/photos.mjs sheet <dir> "words"    the same, and saves small copies to look at
 *    node scripts/data/photos.mjs get                    downloads the picks; writes src/content/photos.json and docs/PHOTOS.md
 *  A pick: { id, place, stop, title: "File:...", caption, alt, at? }. Files with a licence not in src/core/licence.ts are refused. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { licence } from '../../src/core/licence.ts';
const API = 'https://commons.wikimedia.org/w/api.php', UA = { 'User-Agent': 'ogygia-photo-fetch/1.0' }, wait = (ms) => new Promise((r) => setTimeout(r, ms));
const plain = (s = '') => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
async function get(url, tries = 4) { for (let i = 0; ; i++) { const r = await fetch(url, { headers: UA }); if (r.ok) return r; if (i >= tries || (r.status !== 429 && r.status < 500)) throw new Error(`${r.status} ${url}`); await wait(2000 * 2 ** i); } }
async function ask(params, width) {
  const q = new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: String(width), ...params });
  return ((await (await get(`${API}?${q}`)).json()).query?.pages ?? []).filter((p) => p.imageinfo).map((p) => { const i = p.imageinfo[0], m = i.extmetadata ?? {}; return { title: p.title, page: i.descriptionurl, thumb: i.thumburl, w: i.thumbwidth, h: i.thumbheight, full: i.width, mime: i.mime, by: plain(m.Artist?.value), licence: plain(m.LicenseShortName?.value), licenceUrl: m.LicenseUrl?.value, about: plain(m.ImageDescription?.value).slice(0, 160) }; });
}
const find = async (words) => (await ask({ generator: 'search', gsrnamespace: '6', gsrlimit: '30', gsrsearch: `${words} filetype:bitmap` }, 480)).filter((p) => p.mime === 'image/jpeg' && p.full >= 1600 && licence(p.licence).ok);
const [what, a, b] = process.argv.slice(2);
if (what === 'find' || what === 'sheet') {
  const list = (await find(what === 'find' ? a : b)).slice(0, 12); if (what === 'sheet') mkdirSync(a, { recursive: true });
  for (const [i, p] of list.entries()) { console.log(`${String(i).padStart(2, '0')} ${p.title} | ${p.by} | ${p.licence} | ${p.about}`); if (what === 'sheet') { writeFileSync(`${a}/${String(i).padStart(2, '0')}.jpg`, Buffer.from(await (await get(p.thumb)).arrayBuffer())); await wait(250); } }
} else if (what === 'get') {
  const picks = JSON.parse(readFileSync('scripts/data/photo-picks.json', 'utf8')), out = [];
  for (const k of picks) {
    const [p] = await ask({ titles: k.title }, 1280); if (!p) throw new Error(`not found: ${k.title}`);
    const l = licence(p.licence); if (!l.ok) throw new Error(`${k.title}: "${p.licence}" ${l.why}`); if (l.credit && !p.by) throw new Error(`${k.title}: no author to credit`);
    const file = `data/photos/${k.place}/${k.id}.jpg`; mkdirSync(`public/data/photos/${k.place}`, { recursive: true });
    if (!existsSync(`public/${file}`)) { writeFileSync(`public/${file}`, Buffer.from(await (await get(p.thumb)).arrayBuffer())); await wait(400); }
    out.push({ id: k.id, place: k.place, stop: k.stop, caption: k.caption, alt: k.alt, ...(k.at ? { at: k.at } : {}), file, w: p.w, h: p.h, title: p.title.replace(/^File:/, ''), by: p.by, licence: p.licence, ...(p.licenceUrl ? { licenceUrl: p.licenceUrl } : {}), page: p.page }); console.log(k.id, p.licence, '|', p.by);
  }
  writeFileSync('src/content/photos.json', JSON.stringify(out, null, 1) + '\n');
  const cell = (s) => s.replace(/\|/g, '\\|');
  writeFileSync('docs/PHOTOS.md', `# Photographs\nFrom Wikimedia Commons, made smaller. Written by \`scripts/data/photos.mjs\`. Each keeps its own licence.\n\n| Photo | Author | Licence |\n|---|---|---|\n${out.map((p) => `| [${cell(p.title)}](${p.page}) | ${cell(p.by) || 'not named'} | ${p.licenceUrl ? `[${p.licence}](${p.licenceUrl})` : p.licence} |`).join('\n')}\n`);
} else console.log('find, sheet or get');
