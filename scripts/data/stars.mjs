// Naked-eye stars and constellation figures, cut from Somnium's build of the HYG and Stellarium catalogues.
//   node scripts/data/stars.mjs <path to a somnium checkout>
// stars.bin: 12 bytes a star, brightest first: x y z (int16, J2000 equator, /32767), magnitude (int8, /18),
// colour B-V (int8, /50), then its yearly drift east and north in milliarcseconds (int16 each).
import { readFileSync, writeFileSync } from 'node:fs';
const from = `${process.argv[2]}/public/data`;
const raw = readFileSync(`${from}/stars.bin`), vel = readFileSync(`${from}/velocities.bin`), meta = JSON.parse(readFileSync(`${from}/catalog.json`));
const E = (23.4392911 * Math.PI) / 180, C = Math.cos(E), S = Math.sin(E);
const eq = ([x, y, z]) => [x, C * -z - S * y, S * -z + C * y];
const at = (buf, o) => eq([buf.readFloatLE(o), buf.readFloatLE(o + 4), buf.readFloatLE(o + 8)]);
const n = meta.nakedEye, keep = [], index = new Map();
const lined = new Set(meta.constellations.flatMap((c) => c.lines.flat()));
for (let i = 0; i < raw.length / 16; i++) {
  if (i >= n && !lined.has(i)) continue;
  const p = at(raw, i * 16), d = Math.hypot(...p), mag = raw.readInt16LE(i * 16 + 12) / 1000 + 5 * Math.log10(d / 10);
  const v = i < vel.length / 12 ? at(vel, i * 12) : [0, 0, 0], u = p.map((c) => c / d), h = Math.hypot(u[0], u[1]) || 1e-9;
  const east = [-u[1] / h, u[0] / h, 0], north = [-u[2] * east[1], u[2] * east[0], h], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const mas = 206264806 / d;
  index.set(i, keep.length); keep.push({ u, mag, bv: raw.readInt16LE(i * 16 + 14) / 1000, e: dot(v, east) * mas, n: dot(v, north) * mas });
}
const out = Buffer.alloc(keep.length * 12);
keep.forEach((s, i) => { const o = i * 12; s.u.forEach((c, k) => out.writeInt16LE(Math.round(c * 32767), o + k * 2)); out.writeInt8(Math.max(-128, Math.min(127, Math.round(s.mag * 18))), o + 6); out.writeInt8(Math.max(-128, Math.min(127, Math.round(s.bv * 50))), o + 7); out.writeInt16LE(Math.round(s.e), o + 8); out.writeInt16LE(Math.round(s.n), o + 10); });
writeFileSync('public/data/stars.bin', out);
writeFileSync('public/data/figures.json', JSON.stringify({
  figures: meta.constellations.map((c) => ({ id: c.id, name: c.name, lines: c.lines.map((l) => l.map((i) => index.get(i))) })),
  named: meta.named.filter((s) => s[4] === 1 && index.has(s[0])).map((s) => [index.get(s[0]), s[1]]),
}));
console.log(keep.length, 'stars', out.length, 'bytes', keep.slice(0, 3), Math.max(...keep.map((s) => Math.abs(s.e))));
