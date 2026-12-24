"""Wipes modern roads, fields and towns from a place's satellite colour, leaving old chalk downland.
Keeps the broad light and shade, and some of the real country far off. Run once, after place.py.
  python3 scripts/data/downland.py <id>"""
import sys
import numpy as np
from PIL import Image, ImageFilter
d = f'public/data/places/{sys.argv[1]}/'; rng = np.random.default_rng(5)
for f, rad in (('near.jpg', 26), ('far.jpg', 9)):
    im = Image.open(d + f).convert('RGB'); n = im.size[0]
    soft = np.asarray(im.filter(ImageFilter.GaussianBlur(rad))).astype(float)
    layer = lambda k: np.asarray(Image.fromarray((rng.random((k, k)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC)).astype(float) / 255
    noise = sum(layer(k) * w for k, w in ((12, .35), (40, .35), (110, .3)))[..., None]
    lum = np.clip(soft.mean(2, keepdims=True), 38, 75) * .55 + 50 * .45
    o = lum * (np.array([62, 72, 38.]) / 57.3) * (.72 + .56 * noise) * .88 + soft * .12
    if f == 'far.jpg': o = o * .75 + np.asarray(im.filter(ImageFilter.GaussianBlur(2))).astype(float) * .25
    Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)).save(d + f, quality=82, optimize=True, progressive=True)
