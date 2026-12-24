"""Real ground for a place: heights (Copernicus DEM, 30 m) and colour (Sentinel-2, 10 m).

  python3 scripts/data/place.py <id> <lat> <lon> [months e.g. 6,7,8] [year]
  SCENES=S2B_57NVH_20220127_0_L2A,... uses just these, first on top: for when the clearest scenes all miss the place

Writes public/data/places/<id>/: near.bin, far.bin (uint16 grids, row by row from the north-west),
near.jpg, far.jpg and ground.json. Needs: pip install rasterio mgrs pyproj numpy pillow
"""
import json, math, os, re, sys, urllib.request
import numpy as np, rasterio, mgrs
from rasterio.warp import reproject, Resampling, transform_bounds
from rasterio.windows import from_bounds
from rasterio.transform import from_origin
from rasterio.merge import merge
from PIL import Image, ImageFilter

os.environ.setdefault('AWS_NO_SIGN_REQUEST', 'YES')
os.environ.setdefault('GDAL_DISABLE_READDIR_ON_OPEN', 'EMPTY_DIR')
CA = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
if os.path.exists(CA): os.environ.setdefault('CURL_CA_BUNDLE', CA)

pid, lat, lon = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
months = [int(m) for m in sys.argv[4].split(',')] if len(sys.argv) > 4 else [5, 6, 7, 8]
year = int(sys.argv[5]) if len(sys.argv) > 5 else 2023
NEAR, FAR, NN, NF, PN, PF = 6000, 48000, 257, 385, 768, 1024
out = f'public/data/places/{pid}'; os.makedirs(out, exist_ok=True)
# A flat local map centred on the place, so that metres are metres.
crs = rasterio.crs.CRS.from_proj4(f'+proj=aeqd +lat_0={lat} +lon_0={lon} +datum=WGS84 +units=m')

def grid(size, n):  # samples on the corners of the grid, so cells are centred on the samples
    s = size / (n - 1); return from_origin(-size / 2 - s / 2, size / 2 + s / 2, s, s)
def pixels(size, n): return from_origin(-size / 2, size / 2, size / n, size / n)

def dem():
    w, s, e, n = transform_bounds(crs, 'EPSG:4326', *[v * FAR * 0.52 for v in (-1, -1, 1, 1)])
    got = []
    for la in range(math.floor(s), math.floor(n) + 1):
        for lo in range(math.floor(w), math.floor(e) + 1):
            name = f"Copernicus_DSM_COG_10_{'N' if la >= 0 else 'S'}{abs(la):02d}_00_{'E' if lo >= 0 else 'W'}{abs(lo):03d}_00_DEM"
            try: got.append(rasterio.open(f'/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{name}/{name}.tif'))
            except rasterio.errors.RasterioIOError: pass  # open sea has no tile
    if not got: return None, None
    return merge(got, bounds=(w, s, e, n))
src, tr = dem()
def heights(size, n):
    o = np.zeros((n, n), np.float32)
    if src is not None:
        reproject(src[0], o, src_transform=tr, src_crs='EPSG:4326', dst_transform=grid(size, n), dst_crs=crs,
                  resampling=Resampling.average if size / n > 60 else Resampling.cubic, dst_nodata=0)
    return o
meta = {'id': pid, 'lat': lat, 'lon': lon}
for key, size, n in (('near', NEAR, NN), ('far', FAR, NF)):
    h = heights(size, n); lo, hi = float(h.min()), float(h.max()); step = max(0.02, (hi - lo) / 65535)
    np.round((h - lo) / step).astype('<u2').tofile(f'{out}/{key}.bin')
    meta[key] = {'size': size, 'n': n, 'min': round(lo, 3), 'step': step}
    if key == 'near': meta['elevation'] = round(float(h[n // 2, n // 2]), 1)

S3 = 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/'
def get(u): return urllib.request.urlopen(u, timeout=60).read().decode()
def scenes(tile):
    z, b, sq = int(tile[:-3]), tile[-3], tile[-2:]
    found = []
    for y in (year, year + 1):
        for m in months:
            x = get(f'{S3}?list-type=2&delimiter=/&prefix=sentinel-s2-l2a-cogs/{z}/{b}/{sq}/{y}/{m}/')
            for p in re.findall(r'<CommonPrefixes><Prefix>([^<]+)</Prefix>', x):
                try: j = json.loads(get(f"{S3}{p}{p.rstrip('/').split('/')[-1]}.json"))
                except Exception: continue
                pr = j['properties']; gap = pr.get('s2:nodata_pixel_percentage') or 0; found.append((pr.get('eo:cloud_cover', 100) + gap, p, gap))
    return sorted(found)
def tiles():
    m = mgrs.MGRS(); seen = {}
    for d in ((0, 0), (-1, -1), (-1, 1), (1, -1), (1, 1), (0, 1), (1, 0), (0, -1), (-1, 0)):
        la = lat + d[0] * FAR / 2 / 111000; lo = lon + d[1] * FAR / 2 / (111000 * math.cos(math.radians(lat)))
        t = m.toMGRS(la, lo, MGRSPrecision=0); seen.setdefault(t.decode() if isinstance(t, bytes) else t, 0)
    return list(seen)
pics = {k: np.zeros((3, n, n), np.uint8) for k, n in (('near', PN), ('far', PF))}
used = []
named = [n for n in os.environ.get('SCENES', '').split(',') if n]
for t in ['named'] if named else tiles():
    if (pics['far'].max(0) > 0).all() and (pics['near'].max(0) > 0).all(): break
    found = [] if named else scenes(t); picks = found[:2]
    if named: picks = [(0, f"sentinel-s2-l2a-cogs/{int(n[4:-15][:-3])}/{n[4:-15][-3]}/{n[4:-15][-2:]}/{n[-14:-10]}/{int(n[-10:-8])}/{n}/", 0) for n in named]
    # Where a tile is cut by the edge of the satellite's path, the two best share one path. The clearest from the other path fills the hole.
    if picks and picks[0][2] > 5: picks += sorted((f for f in found if abs(f[2] - picks[0][2]) > 15), key=lambda f: f[0] - f[2])[:2]
    for cloud, p, _ in picks:
        with rasterio.open(f'/vsicurl/{S3}{p}TCI.tif') as f:
            for key, size, n in (('near', NEAR, PN), ('far', FAR, PF)):
                a = np.zeros((3, n, n), np.uint8)
                b = transform_bounds(crs, f.crs, *[v * size * 0.52 for v in (-1, -1, 1, 1)])
                try: win = from_bounds(*b, f.transform).intersection(rasterio.windows.Window(0, 0, f.width, f.height))
                except rasterio.errors.WindowError: continue
                k = max(1, win.width / (n * 1.5)); shape = (3, int(win.height / k), int(win.width / k))
                raw = f.read(window=win, out_shape=shape, resampling=Resampling.average)
                wt = f.window_transform(win) * rasterio.Affine.scale(win.width / shape[2], win.height / shape[1])
                reproject(raw, a, src_transform=wt, src_crs=f.crs, src_nodata=0, dst_transform=pixels(size, n), dst_crs=crs, resampling=Resampling.cubic)
                # Not the last pixels before a hole: they are half empty, and come out black.
                a[:, np.asarray(Image.fromarray(a.max(0)).filter(ImageFilter.MinFilter(5))) == 0] = 0
                hole = pics[key].max(0) == 0; pics[key][:, hole] = a[:, hole]
        used.append(p.rstrip('/').split('/')[-1]); print(p, f'cloud+gaps {cloud:.1f}')
for key in pics: Image.fromarray(np.moveaxis(pics[key], 0, 2)).save(f'{out}/{key}.jpg', quality=82, optimize=True, progressive=True)
meta['scenes'] = used
json.dump(meta, open(f'{out}/ground.json', 'w'), indent=1)
print(meta, {f: os.path.getsize(f'{out}/{f}') for f in os.listdir(out)})
