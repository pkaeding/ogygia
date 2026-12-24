"""Prints heights round a place and draws a shaded close-up, for deciding where things go.
  python3 scripts/data/look.py <id> [half-width m] [out.png]"""
import json, sys
import numpy as np
from PIL import Image, ImageDraw
pid, half = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 500
d = f'public/data/places/{pid}'; g = json.load(open(f'{d}/ground.json')); k = g['near'] if half <= 3000 else g['far']; key = 'near' if half <= 3000 else 'far'
h = np.fromfile(f'{d}/{key}.bin', '<u2').reshape(k['n'], k['n']) * k['step'] + k['min'] - g['elevation']
ax = np.linspace(-half, half, 11); idx = lambda v: int(round((v / k['size'] + .5) * (k['n'] - 1)))
print('z\\x ' + ' '.join(f'{x:6.0f}' for x in ax))
for z in ax: print(f'{z:5.0f} ' + ' '.join(f'{h[idx(z), idx(x)]:6.0f}' for x in ax))
if len(sys.argv) > 3:
    S = 800; p = Image.open(f'{d}/{key}.jpg'); s = p.size[0]; m = lambda v: (v / k['size'] + .5) * s
    a = np.asarray(p.crop((m(-half), m(-half), m(half), m(half))).resize((S, S), Image.BICUBIC)).astype(float) * 1.6
    i0, i1 = idx(-half), idx(half); c = Image.fromarray(h[i0:i1 + 1, i0:i1 + 1].astype(np.float32)).resize((S, S), Image.BICUBIC); c = np.asarray(c)
    gy, gx = np.gradient(c, 2 * half / S); sh = np.clip(.75 - .6 * gx - .6 * gy, .2, 1.5)
    o = Image.fromarray(np.clip(a * sh[..., None], 0, 255).astype(np.uint8)); w = ImageDraw.Draw(o)
    for v in ax: q = (v / (2 * half) + .5) * S; w.line((q, 0, q, S), fill=(255, 255, 255, 60)); w.line((0, q, S, q), fill=(255, 255, 255)); w.text((q + 2, 2), f'{v:.0f}', fill=(255, 255, 0)); w.text((2, q + 2), f'{v:.0f}', fill=(255, 255, 0))
    o.save(sys.argv[3])
