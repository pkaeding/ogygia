"""Far mountains for Derinkuyu, beyond the edge of its ground files: heights from the Copernicus DEM (30 m), thinned.
  python3 scripts/data/peaks.py
Writes public/data/places/derinkuyu/peaks.bin: for each peak an N x N grid of uint16 metres above the sea, row by row from the north-west."""
import os, math
import numpy as np, rasterio, rasterio.crs
from rasterio.warp import reproject, Resampling
from rasterio.transform import from_origin
os.environ.setdefault('AWS_NO_SIGN_REQUEST', 'YES'); os.environ.setdefault('GDAL_DISABLE_READDIR_ON_OPEN', 'EMPTY_DIR')
CA = '/root/.ccr/ca-bundle.crt'
if os.path.exists(CA): os.environ.setdefault('CURL_CA_BUNDLE', CA)
LAT, LON, N, SIZE = 38.3735, 34.7345, 97, 34000
crs = rasterio.crs.CRS.from_proj4(f'+proj=aeqd +lat_0={LAT} +lon_0={LON} +datum=WGS84 +units=m')
out = []
for name, x, y, tiles in (('Erciyes', 62100, 17900, ((38, 35),)), ('Hasan', -49600, -27100, ((38, 34), (37, 34), (38, 33), (37, 33)))):
    h = np.zeros((N, N), np.float32); s = SIZE / (N - 1)
    for la, lo in tiles:
        t = f'Copernicus_DSM_COG_10_N{la:02d}_00_E{lo:03d}_00_DEM'
        with rasterio.open(f'/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{t}/{t}.tif') as f:
            a = np.zeros((N, N), np.float32)
            reproject(rasterio.band(f, 1), a, dst_transform=from_origin(x - SIZE / 2 - s / 2, y + SIZE / 2 + s / 2, s, s), dst_crs=crs, resampling=Resampling.average, dst_nodata=0)
            h = np.maximum(h, a)
    i = np.unravel_index(h.argmax(), h.shape); px, py = x - SIZE / 2 + i[1] * s, y + SIZE / 2 - i[0] * s
    print(name, 'top', h.max(), 'at', round(px), round(py), 'bearing', round(math.degrees(math.atan2(px, py)) % 360, 1), 'km', round(math.hypot(px, py) / 1000, 1), 'low', h.min()); out.append(np.round(h).astype('<u2'))
np.concatenate([o.ravel() for o in out]).tofile('public/data/places/derinkuyu/peaks.bin')
