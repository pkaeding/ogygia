"""Bare ground for Serpent Mound, and the snake itself, from the lidar survey of Ohio (USGS 3DEP, public domain).
Run after place.py, which it corrects: Copernicus heights include the treetops.

  python3 scripts/data/serpent.py [cache folder]

Rewrites near.bin and far.bin; adds bluff.bin (the ground without the snake, 3 m) and serpent.bin (height of the snake, and how far along it
each spot lies, 0.5 m); prints the numbers that src/core/serpent-mound.ts needs.
"""
import json, os, sys
import numpy as np, rasterio
from rasterio.merge import merge
from rasterio.transform import from_origin
from rasterio.warp import Resampling, reproject
from scipy.interpolate import RBFInterpolator, splev, splprep
from scipy.ndimage import distance_transform_edt, gaussian_filter, map_coordinates
os.environ.update(AWS_NO_SIGN_REQUEST='YES', GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR')
if os.path.exists('/root/.ccr/ca-bundle.crt'): os.environ.setdefault('CURL_CA_BUNDLE', '/root/.ccr/ca-bundle.crt')
cache = sys.argv[1] if len(sys.argv) > 1 else '/tmp/serpent'; os.makedirs(cache, exist_ok=True)
out = 'public/data/places/serpent-mound'; meta = json.load(open(f'{out}/ground.json'))
B = '/vsicurl/https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/'
P = 'OH_Statewide_Phase3_2021_B21'
crs = rasterio.crs.CRS.from_proj4(f"+proj=aeqd +lat_0={meta['lat']} +lon_0={meta['lon']} +datum=WGS84 +units=m")
def grid(name, files, size, n, how):
    f = f'{cache}/{name}.npy'
    if os.path.exists(f): return np.load(f)
    s = size / (n - 1); o = np.full((n, n), np.nan, np.float32); t = from_origin(-size / 2 - s / 2, size / 2 + s / 2, s, s)
    for x in files:
        with rasterio.open(x) as d:
            a = np.full((n, n), np.nan, np.float32); reproject(rasterio.band(d, 1), a, dst_transform=t, dst_crs=crs, dst_nodata=np.nan, resampling=how)
            a[a < -100] = np.nan; o = np.where(np.isnan(o), a, o)
    np.save(f, o); return o
lidar = [f'{B}1m/Projects/{P}/TIFF/USGS_1M_17_x{x}y{y}_{P}.tif' for x in (28, 29) for y in (432, 433)]
third = [f'{B}13/TIFF/current/{t}/USGS_13_{t}.tif' for t in ('n40w084', 'n39w084')]
fine = grid('fine', lidar, 1200, 2401, Resampling.cubic)       # 0.5 m
near = grid('near', lidar, 6000, 257, Resampling.average)
far = grid('far', third, 48000, 385, Resampling.average)
print('holes', [int(np.isnan(a).sum()) for a in (fine, near, far)])

# ---- the snake: a line drawn by eye along its back, then moved onto the ridge ----
BODY = [(-33,8),(-35.5,9.5),(-35,13),(-32,14.5),(-28,13.5),(-25.7,10),(-28,4.5),(-32,2.3),(-36.5,3.5),(-39.4,8),(-39,14),(-36,18.5),(-30,20.3),(-24,18.8),(-20.7,14),(-19.8,8),(-19,3),(-16,-0.5),(-11,-1.5),(-5,1.5),(1,6),(7,8),(12.5,5.5),(15.3,-0.5),(12,-6.5),(6,-10.5),(0,-14),(-2.5,-19),(-0.5,-24),(5,-26.8),(14,-25.5),(21,-24.3),(25.5,-28),(26.5,-33),(23,-38),(16,-40),(8,-39.3),(1,-42),(-2.5,-48),(0,-53),(7,-56),(14,-58.5),(17.4,-64),(14,-70.5),(8,-72.5),(1,-70),(-7,-67),(-13,-70),(-17,-75.5),(-14.5,-81),(-11.5,-86),(-14,-91.5),(-21,-97.5),(-29,-103)]
JAWS = [[(-29,-103),(-32,-110),(-38,-118.5),(-45.5,-126)], [(-29,-103),(-40,-102),(-48,-105),(-56,-108)], [(-46,-126),(-44.5,-117),(-48.5,-111),(-56,-108)]]
a = np.linspace(0, 2 * np.pi, 41); OVAL = [(-66.5 + 15.7 * np.cos(t) * np.cos(.42) - 6.2 * np.sin(t) * np.sin(.42), -124.3 + 15.7 * np.cos(t) * np.sin(.42) + 6.2 * np.sin(t) * np.cos(.42)) for t in a]
S = 0.5; at = lambda f, x, z: map_coordinates(f, [(np.asarray(z) + 600) / S, (np.asarray(x) + 600) / S], order=1)
def spline(pts, step=0.5, s=0):
    p = np.array(pts, float); k = min(3, len(p) - 1); tck, _ = splprep(p.T, s=s, k=k); q = np.array(splev(np.linspace(0, 1, 4000), tck)).T
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]; n = int(d[-1] / step) + 1; v = np.linspace(0, d[-1], n); return np.c_[np.interp(v, d, q[:, 0]), np.interp(v, d, q[:, 1])], d[-1]
broad = fine - gaussian_filter(fine, 14)
def ride(pts):  # slide each point sideways to the crest
    q, _ = spline(pts)
    for _ in range(4):
        t = np.gradient(q, axis=0); t /= np.hypot(*t.T)[:, None] + 1e-9; n = np.c_[-t[:, 1], t[:, 0]]; off = np.linspace(-1.8, 1.8, 25)
        h = np.array([at(broad, q[:, 0] + n[:, 0] * o, q[:, 1] + n[:, 1] * o) for o in off]); w = np.exp((h - h.max(0)) * 25); m = (w * off[:, None]).sum(0) / w.sum(0); m = gaussian_filter(m, 3, mode='nearest'); q = q + n * m[:, None]
    return q
body = ride(BODY); jaws = [ride(j) for j in JAWS]; oval = ride(OVAL)
length = float(np.hypot(*np.diff(body, axis=0).T).sum()); print('body', round(length, 1), 'jaws', [round(float(np.hypot(*np.diff(j, axis=0).T).sum()), 1) for j in jaws], 'oval round', round(float(np.hypot(*np.diff(oval, axis=0).T).sum()), 1))
o = oval - oval.mean(0); u, sv, vt = np.linalg.svd(o, full_matrices=False); ax = vt[0] if vt[0][0] < 0 else -vt[0]
print('oval middle', oval.mean(0), 'long axis bearing', np.degrees(np.arctan2(ax[0], -ax[1])) % 360, 'long', np.ptp(o @ vt[0]), 'wide', np.ptp(o @ vt[1]))

# How far along: 0 at the inner end of the tail, 0.8 at the neck, jaws to 0.9, oval to 1.
near_line = np.vstack([body, *jaws, oval]); along = np.r_[np.linspace(0, .8, len(body)), np.linspace(.8, .88, len(jaws[0])), np.linspace(.8, .88, len(jaws[1])), np.linspace(.85, .9, len(jaws[2])), np.linspace(.9, 1, len(oval))]
X0, Z0, NX, NZ = -100, -145, 281, 361   # 140 m by 180 m at 0.5 m
xs = X0 + np.arange(NX) * S; zs = Z0 + np.arange(NZ) * S; gx, gz = np.meshgrid(xs, zs)
from scipy.spatial import cKDTree
d, i = cKDTree(near_line).query(np.c_[gx.ravel(), gz.ravel()]); d = d.reshape(gx.shape); along = along[i].reshape(gx.shape)
y = at(fine, gx, gz); HALF = 4.6   # the banks reach this far from the crest
clear = d > HALF
# The ground beneath: a smooth sheet through everything that is not snake.
pts = np.c_[gx[clear], gz[clear]]; val = y[clear]; pick = np.random.default_rng(1).choice(len(pts), 9000, replace=False)
base = RBFInterpolator(pts[pick], val[pick], neighbors=40, smoothing=0.02, kernel='thin_plate_spline')(np.c_[gx.ravel(), gz.ravel()]).reshape(gx.shape); base = gaussian_filter(base, 2)
rise = np.clip(y - base, 0, 2.54) * np.clip((HALF + .6 - d) / 1.2, 0, 1); rise = gaussian_filter(rise, .7)
crest = at_rise = map_coordinates(rise, [(near_line[:, 1] - Z0) / S, (near_line[:, 0] - X0) / S], order=1)
print('crest height: median', np.median(crest), 'range', np.percentile(crest, [5, 95]), 'volume', rise.sum() * S * S, 'cubic metres')
np.stack([np.round(rise * 100).astype(np.uint8), np.round(along * 255).astype(np.uint8)]).tofile(f'{out}/serpent.bin')

# Ground without snake, 3 m.
full = fine.copy(); sx, sz = int((X0 + 600) / S), int((Z0 + 600) / S); w = np.clip(np.minimum.reduce([gx - xs[0], xs[-1] - gx, gz - zs[0], zs[-1] - gz]) / 6, 0, 1); inside = np.where(d < HALF + 1, base, y)
full[sz:sz + NZ, sx:sx + NX] = np.where(d < HALF + 1, base, full[sz:sz + NZ, sx:sx + NX]); full = gaussian_filter(full, 1.6)
bl = full[::6, ::6]; lift = meta['elevation'] = round(float(full[1200, 1200]), 1)
def save(key, h, size):
    lo, hi = float(np.nanmin(h)), float(np.nanmax(h)); step = max(0.004 if key == 'bluff' else 0.02, (hi - lo) / 65535); np.round((h - lo) / step).astype('<u2').tofile(f'{out}/{key}.bin'); return {'size': size, 'n': h.shape[0], 'min': round(lo, 3), 'step': step}
for key, h, size in (('near', near, 6000), ('far', far, 48000)): meta[key] = save(key, h, size)
print('bluff', save('bluff', bl, 1200), 'elevation', lift); json.dump(meta, open(f'{out}/ground.json', 'w'), indent=1)
simple = lambda q, k: [[round(float(a), 1), round(float(b), 1)] for a, b in q[::k]]
json.dump({'body': simple(body, 4), 'jaws': [simple(j, 3) for j in jaws], 'oval': simple(oval, 4)}, open(f'{cache}/line.json', 'w'))

# Woods over the modern fields, roads and quarries: every bright patch takes the colour of the trees around it.
from PIL import Image
for key, blur in (('near', 40), ('far', 30)):
    f = f'{out}/{key}.jpg'; keep = f'{cache}/{key}-sat.jpg'
    if not os.path.exists(keep): Image.open(f).save(keep, quality=95)
    a = np.asarray(Image.open(keep)).astype(np.float32); top = a.max(2); wood = np.clip((62 - top) / 14, 0, 1) * (a[..., 1] >= a[..., 2]); w = gaussian_filter(wood, blur) + 1e-3
    mean = np.stack([gaussian_filter(a[..., c] * wood, blur) / w for c in range(3)], 2); lum = a.mean(2); fine_ = lum - gaussian_filter(lum, 3); g = np.random.default_rng(3).normal(size=top.shape); g = gaussian_filter(g, 1.1) * 9 + gaussian_filter(g, 5) * 40
    new = mean * 1.12 + np.clip(fine_, -14, 14)[..., None] * .18 + g[..., None]; k = gaussian_filter(np.clip((top - 52) / 14, 0, 1), .8)[..., None]
    Image.fromarray(np.clip(a * (1 - k) + new * k, 0, 255).astype(np.uint8)).save(f, quality=80, optimize=True, progressive=True)
