"""The Eye of the Sahara needs more land than other places: colour that does not burn out on white sand, and two wider sheets.

  python3 scripts/data/place.py richat 21.124 -11.402 12,1,2 2023 && python3 scripts/data/richat.py

Rewrites near.jpg and far.jpg (finer, from the raw bands), and writes wide.bin/jpg (200 km) and coast.bin/jpg (1,400 km, to the Atlantic).
"""
import json, math, os, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np, rasterio, mgrs
from rasterio.warp import reproject, Resampling, transform_bounds
from rasterio.windows import from_bounds, Window
from rasterio.transform import from_origin
from PIL import Image, ImageFilter  # and scipy
os.environ.setdefault('AWS_NO_SIGN_REQUEST', 'YES'); os.environ.setdefault('GDAL_DISABLE_READDIR_ON_OPEN', 'EMPTY_DIR')
CA = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
if os.path.exists(CA): os.environ.setdefault('CURL_CA_BUNDLE', CA)
LAT, LON = 21.124, -11.402
out = 'public/data/places/richat'; crs = rasterio.crs.CRS.from_proj4(f'+proj=aeqd +lat_0={LAT} +lon_0={LON} +datum=WGS84 +units=m')
S3 = 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/'
def get(u):
    for _ in range(4):
        try: return urllib.request.urlopen(u, timeout=60).read().decode()
        except Exception as e: err = e
    raise err
def box(size): return transform_bounds(crs, 'EPSG:4326', *[v * size * 0.51 for v in (-1, -1, 1, 1)])

def heights(size, n):
    w, s, e, nn = box(size); cell = size / (n - 1); dst = from_origin(-size / 2 - cell / 2, size / 2 + cell / 2, cell, cell); o = np.zeros((n, n), np.float32); has = np.zeros((n, n), bool)
    def one(t):
        la, lo = t; name = f"Copernicus_DSM_COG_10_{'N' if la >= 0 else 'S'}{abs(la):02d}_00_{'E' if lo >= 0 else 'W'}{abs(lo):03d}_00_DEM"
        try:
            with rasterio.open(f'/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{name}/{name}.tif') as f:
                k = max(1, int(cell / 30 / 2)); shape = (f.height // k, f.width // k); a = f.read(1, out_shape=shape, resampling=Resampling.average)
                b = np.full((n, n), np.nan, np.float32); reproject(a, b, src_transform=f.transform * rasterio.Affine.scale(f.width / shape[1], f.height / shape[0]), src_crs=f.crs, dst_transform=dst, dst_crs=crs, resampling=Resampling.average if cell > 60 * k else Resampling.bilinear, dst_nodata=np.nan)
                return b
        except rasterio.errors.RasterioIOError: return None  # open sea has no tile
    ts = [(la, lo) for la in range(math.floor(s), math.floor(nn) + 1) for lo in range(math.floor(w), math.floor(e) + 1)]
    with ThreadPoolExecutor(12) as ex:
        for b in ex.map(one, ts):
            if b is not None: ok = ~np.isnan(b) & ~has; o[ok] = b[ok]; has |= ok
    return o, has

def best(tile, keep):
    z, b, sq = int(tile[:-3]), tile[-3], tile[-2:]; found = []
    for y, m in ((2023, 1), (2023, 12), (2023, 2)):
        for p in re.findall(r'<CommonPrefixes><Prefix>([^<]+)</Prefix>', get(f'{S3}?list-type=2&delimiter=/&prefix=sentinel-s2-l2a-cogs/{z}/{b}/{sq}/{y}/{m}/')):
            try: pr = json.loads(get(f"{S3}{p}{p.rstrip('/').split('/')[-1]}.json"))['properties']
            except Exception: continue
            gap = pr.get('s2:nodata_pixel_percentage') or 0; found.append((pr.get('eo:cloud_cover', 100) + gap * .5, p, gap))
        if any(f[0] < 2 for f in found): break
    found.sort(); picks = found[:1]
    if picks and picks[0][2] > 3: picks += sorted((f for f in found[1:] if abs(f[2] - picks[0][2]) > 10), key=lambda f: f[0])[:keep]
    return [p for _, p, _ in picks]
def colour(size, n, land=None):
    w, s, e, nn = box(size); m = mgrs.MGRS(); seen = set(); st = 0.3 if size < 3e5 else 0.4
    for la in np.arange(s, nn + st, st):
        for lo in np.arange(w, e + st, st): t = m.toMGRS(float(la), float(lo), MGRSPrecision=0); seen.add(t.decode() if isinstance(t, bytes) else t)
    pic = np.zeros((3, n, n), np.float32); wt = np.zeros((n, n), np.float32); used = []; dst = from_origin(-size / 2, size / 2, size / n, size / n)
    def one(tile):
        got = []
        try: ps = best(tile, 1)
        except Exception as x: print(tile, x); return got
        for p in ps:
            try:
                bands = []
                for k in ('B04', 'B03', 'B02'):
                    with rasterio.open(f'/vsicurl/{S3}{p}{k}.tif') as f:
                        b = transform_bounds(crs, f.crs, *[v * size * 0.51 for v in (-1, -1, 1, 1)]); win = from_bounds(*b, f.transform).intersection(Window(0, 0, f.width, f.height)); q = max(1, size / n / 10 / 1.5); shape = (max(1, int(win.height / q)), max(1, int(win.width / q)))
                        raw = f.read(1, window=win, out_shape=shape, resampling=Resampling.average, masked=False).astype(np.float32); a = np.zeros((n, n), np.float32)
                        reproject(raw, a, src_transform=f.window_transform(win) * rasterio.Affine.scale(win.width / shape[1], win.height / shape[0]), src_crs=f.crs, src_nodata=0, dst_transform=dst, dst_crs=crs, resampling=Resampling.cubic if q < 3 else Resampling.bilinear, dst_nodata=0); bands.append(a)
                a = np.stack(bands); ok = Image.fromarray(((a.min(0) > 0) * 255).astype(np.uint8)); r = 5 if size < 1e6 else 3
                got.append((p, a, np.asarray(ok.filter(ImageFilter.MinFilter(r)).filter(ImageFilter.GaussianBlur(4 if size > 1e5 else 1)), np.float32) / 255 * (a.min(0) > 0)))
            except (rasterio.errors.WindowError, rasterio.errors.RasterioIOError) as x: print(p, x)
        return got
    with ThreadPoolExecutor(10) as ex:
        for got in ex.map(one, sorted(seen)):
            for i, (p, a, k) in enumerate(got): k = k * (1 if i == 0 else .05); pic += a * k; wt += k; used.append(p.rstrip('/').split('/')[-1])
    pic /= np.maximum(wt, 1e-6); v = np.clip(pic / 10000, 0, None)
    # Soft shoulder: white sand keeps its shape. Then the usual screen curve.
    v = v * 1.35; v = v / (1 + (v / 1.25) ** 3) ** (1 / 3); v = np.where(v < .0031308, 12.92 * v, 1.055 * np.maximum(v, 1e-6) ** (1 / 2.4) - .055)
    v[:, wt < 1e-3] = np.array([.35, .3, .22])[:, None]
    if land is not None: v = np.where(np.asarray(Image.fromarray((land * 255).astype(np.uint8)).resize((n, n), Image.BILINEAR))[None] > 110, v, np.array([.035, .13, .2])[:, None, None])
    return np.clip(v * 255, 0, 255).astype(np.uint8), used
def mend(a, land=None):
    """Fills the slits the satellite left between its strips from the pixels either side, and evens out the open sea."""
    from scipy import ndimage
    v = np.moveaxis(a, 0, 2).astype(np.float32); hole = (np.abs(v - np.array([89, 76, 56])).max(2) < 14) | (v.max(2) < 3); lab, _ = ndimage.label(hole, np.ones((3, 3))); size = np.bincount(lab.ravel()); size[0] = 0; hole = ndimage.binary_dilation(size[lab] > 25, iterations=4)
    if land is not None: hole &= ndimage.binary_dilation(land, iterations=6)
    for sigma in (40, 14, 5, 2):  # broad colour first, then finer
        w = ndimage.gaussian_filter((~hole).astype(np.float32), sigma); b = np.stack([ndimage.gaussian_filter(v[..., k] * ~hole, sigma) for k in range(3)], 2) / np.maximum(w, 1e-4)[..., None]; k = np.clip(w * 6 - .2, 0, 1)[..., None] if sigma < 40 else 1.0; v = np.where(hole[..., None], b * k + v * (1 - k), v)
    r = np.random.default_rng(1); v += hole[..., None] * ndimage.gaussian_filter(r.normal(0, 1, hole.shape), 1.2)[..., None] * 9
    if land is not None: near = np.clip(ndimage.gaussian_filter(land.astype(np.float32), 5) * 2.4, 0, 1)[..., None]; near = np.where(land[..., None], 1, near); v = v * near + np.array([10, 34, 52]) * (1 - near)
    return np.moveaxis(np.clip(v, 0, 255).astype(np.uint8), 2, 0)
def dry(h, px):
    """Everything but the ocean: salt pans below sea level stay land."""
    from scipy import ndimage
    lab, _ = ndimage.label(np.abs(h) <= .7); return np.asarray(Image.fromarray(((lab != lab[h.shape[0] // 2, 0]) * 255).astype(np.uint8)).resize((px, px), Image.BILINEAR)) > 100
def save(key, a, q): Image.fromarray(np.moveaxis(a, 0, 2)).save(f'{out}/{key}.jpg', quality=q, optimize=True, progressive=True)
meta = json.load(open(f'{out}/ground.json')); used = set(); want = sys.argv[1:] or ['near', 'far', 'wide', 'coast']
extra = json.load(open(f'{out}/wide.json')) if os.path.exists(f'{out}/wide.json') else {}
for key, size, n, q in (('near', 6000, 768, 82), ('far', 48000, 2048, 78)):
    if key in want: a, u = colour(size, n); save(key, a, q); used |= set(u)
for key, size, n, px in (('wide', 200000, 257, 1024), ('coast', 1400000, 385, 1024)):
    if key not in want: continue
    h, land = heights(size, n); lo, hi = float(h.min()), float(h.max()); step = max(.05, (hi - lo) / 65535); np.round((h - lo) / step).astype('<u2').tofile(f'{out}/{key}.bin')
    extra[key] = {'size': size, 'n': n, 'min': round(lo, 3), 'step': step}; a, u = colour(size, px, land if key == 'coast' else None); save(key, mend(a, dry(h, px) if key == 'coast' else None), 78); used |= set(u); print(key, lo, hi, len(u))
json.dump(extra, open(f'{out}/wide.json', 'w'), indent=1); meta['scenes'] = sorted(set(meta['scenes']) | (used if len(used) < 40 else set(sorted(used)[:0]))); json.dump(meta, open(f'{out}/ground.json', 'w'), indent=1)
print({f: os.path.getsize(f'{out}/{f}') for f in os.listdir(out)})
