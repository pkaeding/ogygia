"""Pohnpei is nearly always under cloud, so one satellite picture will not do. This lays a dozen fairly clear
Sentinel-2 passes over each other and keeps, for each pixel, one of the darker ones: cloud is bright, forest is not.
  python3 scripts/data/pohnpei.py        (after place.py; rewrites near.jpg and far.jpg, adds the scenes to ground.json)"""
import json, os, re, urllib.request
import numpy as np, rasterio
from concurrent.futures import ThreadPoolExecutor
from rasterio.warp import reproject, Resampling, transform_bounds
from rasterio.windows import from_bounds, Window
from rasterio.transform import from_origin
from PIL import Image, ImageFilter
os.environ.update(AWS_NO_SIGN_REQUEST='YES', GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR')
if os.path.exists('/root/.ccr/ca-bundle.crt'): os.environ.setdefault('CURL_CA_BUNDLE', '/root/.ccr/ca-bundle.crt')
out = 'public/data/places/nan-madol'; meta = json.load(open(f'{out}/ground.json')); S3 = 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/'
crs = rasterio.crs.CRS.from_proj4(f"+proj=aeqd +lat_0={meta['lat']} +lon_0={meta['lon']} +datum=WGS84 +units=m")
get = lambda u: urllib.request.urlopen(u, timeout=60).read().decode()
def listing(tile):
    found = []; paths = []
    for y in range(2019, 2026):
        for m in range(1, 13): paths += re.findall(r'<CommonPrefixes><Prefix>([^<]+)</Prefix>', get(f'{S3}?list-type=2&delimiter=/&prefix=sentinel-s2-l2a-cogs/57/N/{tile}/{y}/{m}/'))
    def one(p):
        try: q = json.loads(get(f"{S3}{p}{p.rstrip('/').split('/')[-1]}.json"))['properties']; return (q.get('eo:cloud_cover', 100) / max(1, 100 - (q.get('s2:nodata_pixel_percentage') or 0)), p)
        except Exception: return None
    with ThreadPoolExecutor(12) as ex: found = [x for x in ex.map(one, paths) if x]
    return sorted(found)
def read(p, size, n):
    a = np.zeros((3, n, n), np.uint8)
    try:
        with rasterio.open(f'/vsicurl/{S3}{p}TCI.tif') as f:
            b = transform_bounds(crs, f.crs, *[v * size * .52 for v in (-1, -1, 1, 1)]); win = from_bounds(*b, f.transform).intersection(Window(0, 0, f.width, f.height)); k = max(1, win.width / (n * 1.5)); shape = (3, int(win.height / k), int(win.width / k))
            raw = f.read(window=win, out_shape=shape, resampling=Resampling.average); wt = f.window_transform(win) * rasterio.Affine.scale(win.width / shape[2], win.height / shape[1])
            reproject(raw, a, src_transform=wt, src_crs=f.crs, src_nodata=0, dst_transform=from_origin(-size / 2, size / 2, size / n, size / n), dst_crs=crs, resampling=Resampling.cubic)
    except Exception: return None
    a[:, np.asarray(Image.fromarray(a.max(0)).filter(ImageFilter.MinFilter(5))) == 0] = 0
    return a
picks = [p for t, n in (('VH', 60), ('WH', 10)) for _, p in listing(t)[:n]]
for key, size, n in (('far', 48000, 1024), ('near', 6000, 768)):
    with ThreadPoolExecutor(10) as ex: got = [a for a in ex.map(lambda p: read(p, size, n), picks) if a is not None and (a.max(0) > 0).any()]
    st = np.stack(got).astype(np.float32); lum = st.sum(1); lum[lum == 0] = np.inf; order = np.argsort(lum, 0); have = np.isfinite(lum).sum(0)
    # The darkest are cloud shadow, the brightest cloud: average three from the lower middle.
    im = np.zeros((3, n, n), np.float32)
    for q in (.22, .3, .38):
        i = np.take_along_axis(order, np.clip((have * q).astype(int), 0, len(got) - 1)[None], 0)[0]; im += np.take_along_axis(st, i[None, None], 0)[0] / 3
    # What cloud is left sits on the mountains: paint it as forest.
    h = np.fromfile(f'{out}/{key}.bin', '<u2').reshape(meta[key]['n'], -1) * meta[key]['step'] + meta[key]['min']; h = np.asarray(Image.fromarray(h.astype(np.float32)).resize((n, n), Image.BILINEAR))
    lum = im.sum(0); cloud = np.clip((lum - 95) / 45, 0, 1) * np.clip((h - 60) / 60, 0, 1); im = im * (1 - cloud) + np.array([22, 42, 21], np.float32)[:, None, None] * cloud
    # Glint makes the deep sea grey and patchy, in stripes from pass to pass: paint it one deep blue.
    deep = np.clip((im[2] - im[1] + 3) / 6, 0, 1) * np.clip((300 - im.sum(0)) / 60, 0, 1); im = im * (1 - deep) + np.array([9, 32, 48], np.float32)[:, None, None] * deep
    Image.fromarray(np.moveaxis(np.clip(im, 0, 255).astype(np.uint8), 0, 2)).save(f'{out}/{key}.jpg', quality=82, optimize=True, progressive=True); print(key, len(got), have.min(), have.max())
meta['scenes'] = [p.rstrip('/').split('/')[-1] for p in picks]; json.dump(meta, open(f'{out}/ground.json', 'w'), indent=1)
