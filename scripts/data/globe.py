"""The whole Earth: land and sea floor from the Terrarium tiles (SRTM, GMTED, ETOPO1 and others).

  python3 scripts/data/globe.py

Writes to public/data/globe: relief.jpg (height, 128 is the sea) and shelf.png (the slice from 140 m below the sea
to 10 m above, kept exactly, for drowned coasts). Needs: pip install numpy scipy pillow.
ice.png is not made here: see docs/CREDITS.md. Its edge was softened once with a 3 px Gaussian blur.
"""
import io, os, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
Z, W, H = 4, 4096, 2048
def tile(xy):
    x, y = xy; f = f'.cache/terr/{Z}-{x}-{y}.png'
    if not os.path.exists(f):
        os.makedirs('.cache/terr', exist_ok=True)
        open(f, 'wb').write(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png', timeout=60).read())
    a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32); return x, y, a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
N = 2 ** Z; big = np.zeros((N * 256, N * 256), np.float32)
with ThreadPoolExecutor(8) as ex:
    for x, y, a in ex.map(tile, [(x, y) for x in range(N) for y in range(N)]): big[y * 256:y * 256 + 256, x * 256:x * 256 + 256] = a
lat = np.radians(90 - (np.arange(H) + 0.5) / H * 180); lat = np.clip(lat, -1.4844, 1.4844)
v = (1 - np.arcsinh(np.tan(lat)) / np.pi) / 2 * big.shape[0] - 0.5; u = np.arange(W) + 0.0
v0 = np.clip(np.floor(v).astype(int), 0, big.shape[0] - 2); fv = np.clip(v - v0, 0, 1)[:, None]
h = big[v0] * (1 - fv) + big[v0 + 1] * fv
h[lat <= -1.4843] = np.maximum(h[lat <= -1.4843], 50)  # the tiles stop at 85 degrees south; it is all ice cap beyond
# Low ground that the ocean does not reach (Death Valley, the Qattara, the Caspian shore) is land, not drowned coast.
from scipy.ndimage import label
low, _ = label(h < 0); wrap = np.unique(np.stack([low[:, 0], low[:, -1]], 1), axis=0); ocean = low[H // 2, int(W * (180 - 30) / 360)]
joined = {ocean} | {b for a, b in wrap if a == ocean} | {a for a, b in wrap if b == ocean}
h[(h < 0) & ~np.isin(low, list(joined))] = 2
# Red: 128 is the sea; steps grow with the square of the distance from it.
r = np.where(h >= 0, 128 + 127 * np.sqrt(np.clip(h, 0, 8848) / 8848), 128 - 128 * np.sqrt(np.clip(-h, 0, 11000) / 11000))
g = (np.clip(h, -140, 10) + 140) / 150 * 255
os.makedirs('public/data/globe', exist_ok=True)
def small(a, w, h): return Image.fromarray(np.round(a).astype(np.uint8)).resize((w, h), Image.BOX)
small(r, W, H).save('public/data/globe/relief.jpg', quality=84, optimize=True, progressive=True)
small(g, W, H).save('public/data/globe/shelf.png', optimize=True)
print({f: os.path.getsize('public/data/globe/' + f) // 1024 for f in os.listdir('public/data/globe')}, 'KB', h.min(), h.max())
