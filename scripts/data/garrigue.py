"""Paints today's towns and roads out of Malta's satellite colour, for ħal-saflieni: bright or grey ground becomes scrub and red fields.
  python3 scripts/data/garrigue.py     (after place.py hal-saflieni; run once)"""
import numpy as np
from PIL import Image, ImageFilter
rng = np.random.default_rng(3)
for name, cell in (('near', 26), ('far', 14)):
    f = f'public/data/places/hal-saflieni/{name}.jpg'; im = Image.open(f).convert('RGB'); a = np.asarray(im).astype(float); h, w, _ = a.shape
    lum = a.mean(2); sat = a.max(2) - a.min(2); blue = a[..., 2] > a[..., 0] * 1.12
    built = ((lum > 118) | ((sat < 34) & (lum > 60))) & ~blue
    m = Image.fromarray((built * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(3)); m = np.asarray(m).astype(float) / 255
    sea = np.asarray(Image.fromarray(((blue & (lum < 110)) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.5))).astype(float) / 255; m = np.clip(m * 1.6, 0, 1) * (1 - np.clip(sea * 1.5, 0, 1))
    def soft(n):
        s = Image.fromarray((rng.random((h // n + 2, w // n + 2)) * 255).astype('uint8')).resize((w, h), Image.BICUBIC); return np.asarray(s).astype(float)[..., None] / 255
    p, q, t = soft(cell), soft(6), soft(2); scrub = np.array([104, 96, 62]) * (1 - p) + np.array([138, 116, 80]) * p; scrub = scrub * (0.72 + 0.36 * q) * (0.86 + 0.28 * t) + np.array([26, 2, -8]) * (soft(cell) > 0.66)
    out = a * (1 - m[..., None]) + scrub * m[..., None]; Image.fromarray(np.clip(out, 0, 255).astype('uint8')).save(f, quality=84)
