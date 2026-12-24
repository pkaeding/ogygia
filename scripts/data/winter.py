"""Turns a farmed valley's satellite colour to a cold winter morning: greenhouses and bare plough become pale grass.
Hedges, woods and the river keep their places. Run once, after place.py.
  python3 scripts/data/winter.py <id>"""
import sys
import numpy as np
from PIL import Image, ImageFilter
d = f'public/data/places/{sys.argv[1]}/'
for f in ('near.jpg', 'far.jpg'):
    im = Image.open(d + f).convert('RGB'); a = np.asarray(im).astype(float); lum = a.mean(2, keepdims=True)
    warm = np.clip((a[..., :1] - a[..., 1:2] + 6) / 30, 0, 1); white = np.clip((lum - 105) / 40, 0, 1); k = np.maximum(warm, white)
    k = np.asarray(Image.fromarray((k[..., 0] * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1))).astype(float)[..., None] / 255
    grass = np.array([76, 84, 58.]) * (.86 + .28 * np.clip(lum / 120, 0, 1)); o = a * (1 - k) + grass * k
    g = o.mean(2, keepdims=True); o = g + (o - g) * .62; o = np.clip(g / 60, .35, 1) * 8 + o * np.array([1.06, 1.0, 1.04])
    Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)).save(d + f, quality=84, optimize=True, progressive=True)
