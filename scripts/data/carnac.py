"""After place.py carnac: takes trees, houses and roads off the land, gives the sea a floor, and cuts a finer sheet for the Gulf.

  python3 scripts/data/place.py carnac 47.5964 -3.0679 5,6,7 2023 && python3 scripts/data/carnac.py

Writes gulf.bin (321 x 321 heights, 8 km wide, metres above today's sea), gulf.jpg and gulf.json, and changes near.* and far.*.
The floor of the Gulf is NOT a survey. It is read from how dark the water looks from space (Sentinel-2), squeezed between
the shore and the 23 m that is published as the greatest depth. Good for the shape of the drowned land, not for sailing.
Needs: pip install rasterio numpy pillow scipy
"""
import json, os
import numpy as np, rasterio
from PIL import Image
from rasterio.transform import from_origin
from rasterio.warp import Resampling, reproject
from scipy import ndimage as nd
os.environ.setdefault('AWS_NO_SIGN_REQUEST', 'YES')
CA = '/root/.ccr/ca-bundle.crt'
if os.path.exists(CA): os.environ.setdefault('CURL_CA_BUNDLE', CA)
out = 'public/data/places/carnac'; meta = json.load(open(f'{out}/ground.json'))
crs = rasterio.crs.CRS.from_proj4(f"+proj=aeqd +lat_0={meta['lat']} +lon_0={meta['lon']} +datum=WGS84 +units=m")
DEM = '/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N47_00_W003_00_DEM/Copernicus_DSM_COG_10_N47_00_W003_00_DEM.tif'
TCI = '/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/30/T/WT/2023/5/S2B_30TWT_20230526_0_L2A/TCI.tif'
CX, CZ, SIZE, N, PX = 11000, 3400, 8000, 321, 1024

def wild(rgb, sea):
    """Paints out what is pale or red: roofs, roads, bare fields, boats. Fills from the green round about."""
    a = rgb.astype(np.float32); lo, hi = a.min(2), a.max(2)
    bad = ((a[..., 0] > a[..., 1] * 1.02) | (hi > 118) | ((hi - lo < 16) & (hi > 60))) & ~sea | (sea & (lo > 88))
    bad = nd.binary_dilation(bad, iterations=2); w = (~bad).astype(np.float32); o = a.copy()
    for s in (3, 9, 30):
        k = nd.gaussian_filter(w, s); f = np.stack([nd.gaussian_filter(a[..., c] * w, s) / np.maximum(k, 1e-3) for c in range(3)], 2)
        use = bad & (k > .06); o[use] = f[use]; bad = bad & ~use
    o[bad & ~sea] = (52, 62, 40); o[bad & sea] = (24, 52, 58)
    return np.clip(o, 0, 255).astype(np.uint8)
def floor(asl, cell, dark=None):
    """Depth under the sea: deeper away from shore, and deeper where the water is darker."""
    sea = nd.binary_opening(asl < .4, iterations=1); off = nd.distance_transform_edt(sea) * cell
    d = np.minimum(1, off / 260) ** .8 * (16 if dark is None else 1 + 20 * dark) + np.minimum(off / 900, 1) * (4 if dark is None else 0)
    d = nd.gaussian_filter(d, 45 / cell); return np.where(sea, -np.maximum(d, .25), np.maximum(asl, .5)), sea
bare = lambda h, cell: nd.gaussian_filter(nd.percentile_filter(h, 25, size=max(3, int(110 / cell) | 1)), 40 / cell)
def write(h, path):
    lo, hi = float(h.min()), float(h.max()); step = max(.002, (hi - lo) / 65535); np.round((h - lo) / step).astype('<u2').tofile(path); return round(lo, 3), step

# ---- the two sheets every place has ----
for key in ('near', 'far'):
    k = meta[key]; h = np.fromfile(f'{out}/{key}.bin', '<u2').reshape(k['n'], k['n']) * k['step'] + k['min']; cell = k['size'] / (k['n'] - 1); land = h > .4
    b = np.where(land, np.maximum(bare(h, cell) if key == 'near' else nd.gaussian_filter(h, .7) * .8, .5), h); h2, sea = floor(b, cell); k['min'], k['step'] = write(h2, f'{out}/{key}.bin')
    if key == 'near': meta['elevation'] = round(float(h2[k['n'] // 2, k['n'] // 2]), 1)
    p = Image.open(f'{out}/{key}.jpg').convert('RGB'); m = np.asarray(Image.fromarray(sea).resize(p.size, Image.NEAREST)); Image.fromarray(wild(np.asarray(p), m)).save(f'{out}/{key}.jpg', quality=82, optimize=True, progressive=True)
json.dump(meta, open(f'{out}/ground.json', 'w'), indent=1)

# ---- the Gulf ----
s = SIZE / (N - 1); h = np.zeros((N, N), np.float32); rgb = np.zeros((3, PX, PX), np.uint8)
with rasterio.open(DEM) as f: reproject(rasterio.band(f, 1), h, dst_transform=from_origin(CX - SIZE / 2 - s / 2, -CZ + SIZE / 2 + s / 2, s, s), dst_crs=crs, resampling=Resampling.cubic)
with rasterio.open(TCI) as f:
    for b in (1, 2, 3): reproject(rasterio.band(f, b), rgb[b - 1], dst_transform=from_origin(CX - SIZE / 2, -CZ + SIZE / 2, SIZE / PX, SIZE / PX), dst_crs=crs, resampling=Resampling.average)
rgb = np.moveaxis(rgb, 0, 2); v = nd.median_filter(rgb[..., 1].astype(np.float32) * .6 + rgb[..., 2] * .4, 9); v = np.asarray(Image.fromarray(v).resize((N, N), Image.BILINEAR))
sea0 = h < .4; lo, hi = np.percentile(v[sea0], (6, 88)); dark = nd.gaussian_filter(np.clip((hi - v) / (hi - lo), 0, 1), 1.2) ** 1.3
low = np.where(sea0, h, np.minimum(h, nd.gaussian_filter(nd.percentile_filter(h, 30, size=3), .8))); g, sea = floor(low, s, dark)
# Low necks where the satellite only shows dark water: the islands were joined to the land when their stones went up (see the sources in
# src/content/places/carnac.ts), so the floor must allow it. Where exactly the necks ran is our guess.
zz, xx = np.mgrid[0:N, 0:N] * s; xx += CX - SIZE / 2; zz += CZ - SIZE / 2
for x0, z0, x1, z1 in ((10900, 2380, 10440, 1900), (10440, 1900, 10350, 1250), (10990, 2700, 11080, 2960)):
    t = np.clip(((xx - x0) * (x1 - x0) + (zz - z0) * (z1 - z0)) / ((x1 - x0) ** 2 + (z1 - z0) ** 2), 0, 1); d = np.hypot(xx - x0 - t * (x1 - x0), zz - z0 - t * (z1 - z0))
    g = np.where(sea, np.maximum(g, -4.4 - (d / 105) ** 2 * 1.4 - (d / 170) ** 4 * 4), g)
gmin, gstep = write(g, f'{out}/gulf.bin'); big = np.asarray(Image.fromarray(sea).resize((PX, PX), Image.NEAREST))
Image.fromarray(wild(rgb, big)).save(f'{out}/gulf.jpg', quality=80, optimize=True, progressive=True)
json.dump({'x': CX, 'z': CZ, 'size': SIZE, 'n': N, 'min': gmin, 'step': gstep}, open(f'{out}/gulf.json', 'w'))
print(meta['elevation'], gmin, float(g.max()), {f: os.path.getsize(f'{out}/{f}') for f in os.listdir(out)})
