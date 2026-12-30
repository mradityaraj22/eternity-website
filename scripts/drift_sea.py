"""Draw the picture of The Drift Limit: one glowing ion above a sea made of its own measurements.

Front to back is time (6,000 rounds, about 8 hours). Left to right are the 14 circuits, longest wait on the right.
The height of the water is the average outcome around that moment. Light, colours and the ion are artistic.

Run: uv run --with numpy --with scipy --with pillow python scripts/drift_sea.py ../drift-limit/data/ramsey-outcomes.txt out.jpg [scale]
"""
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d, map_coordinates

src, out, scale = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
W, H = int(2400 * scale), int(1600 * scale)

rows = [line.split() for line in open(src) if not line.startswith("#")]
shots = np.array([[1.0 if c == "0" else -1.0 for c in bits] for _, bits in rows])   # shortest wait first
swell = gaussian_filter1d(shots, 95, axis=1, mode="nearest")
ripple = gaussian_filter1d(shots, 16, axis=1, mode="nearest") - gaussian_filter1d(shots, 60, axis=1, mode="nearest")
swell -= np.where(np.arange(14)[:, None] < 8, swell.mean(1, keepdims=True), swell[8:].mean())

# A fine grid: smooth steps from one circuit to the next.
NZ, NX = 1400, 3000
def grid(a, order):
    z = np.linspace(0, 13, NZ)[:, None] * np.ones(NX)
    x = np.linspace(0, a.shape[1] - 1, NX)[None, :] * np.ones((NZ, 1))
    return map_coordinates(a, [z, x], order=order, mode="nearest").astype(np.float32)
sea = 0.66 * gaussian_filter(grid(swell, 1), (60, 6)) + 0.075 * gaussian_filter(grid(ripple, 1), (30, 2))

NEAR, FAR = 1.2, 44.0                         # the water: 8 hours between these distances
def height(x, z):
    d = np.clip((z - NEAR) / (FAR - NEAR), 0, 2) ** 0.78
    d = 1 - np.abs(1 - np.mod(d, 2))                             # mirrored beyond the end
    side = 0.5 + 0.5 * np.tanh((x + 0.10 * z) / (1.6 + 0.42 * z))   # calm on the left, restless on the right
    far = np.exp(-np.maximum(z - 20, 0) / 45)
    return map_coordinates(sea, [(0.12 + 0.88 * side) * (NZ - 1), d * (NX - 1)], order=1, mode="nearest") * far

CAM, HORIZON, FOCAL = 2.5, 0.405, 0.92
ION = np.array([0.60, 0.335])                 # place in the picture, x and y from 0 to 1

def lerp(stops, t):
    p = np.array([s[0] for s in stops]); c = np.array([[int(s[1][i:i + 2], 16) / 255 for i in (1, 3, 5)] for s in stops]) ** 2.2
    return np.stack([np.interp(t, p, c[:, k]) for k in range(3)], -1)

def sky(px, py):
    """Colour of the sky at a place in the picture (0 to 1). py above the horizon only."""
    up = np.clip((HORIZON - py) / HORIZON, 0, 1.6)
    c = lerp([(0, "#d99a86"), (0.10, "#c07a80"), (0.30, "#8a4d6c"), (0.62, "#542f55"), (1.0, "#2c1a3c"), (1.6, "#1d1029")], up)
    bands = np.sin(px * 5.1 + 2.2 * np.sin(px * 2.3 + up * 9) + up * 26) * np.exp(-up * 1.2)
    c = c * (1 + 0.09 * bands)[..., None]
    r2 = ((px - ION[0]) * W / H) ** 2 + ((py - ION[1])) ** 2
    glow = 0.50 * np.exp(-r2 / 0.030) + 0.42 * np.exp(-r2 / 0.0035)
    return c + glow[..., None] * np.array([1.0, 0.62, 0.42])

ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
px, py = (xs + 0.5) / W, (ys + 0.5) / H
img = sky(px, py)

# March every ray below the horizon down to the water.
low = py > HORIZON - 0.03
dx = ((px[low] - 0.5) * W / H / FOCAL).astype(np.float32)
dy = ((HORIZON - py[low]) / FOCAL).astype(np.float32)
z0, z1 = np.full(dx.shape, NEAR * 0.6, np.float32), np.full(dx.shape, np.nan, np.float32)
z = z0.copy(); alive = np.ones(dx.shape, bool); step = 1.022
while alive.any() and z[alive].min() < 170:
    i = np.flatnonzero(alive)
    zn = z[i] * step + 0.004
    below = CAM + dy[i] * zn < height(dx[i] * zn, zn)
    hit = i[below]
    a, b = z[hit].copy(), zn[below].copy()
    for _ in range(9):
        m = (a + b) / 2
        under = CAM + dy[hit] * m < height(dx[hit] * m, m)
        b = np.where(under, m, b); a = np.where(under, a, m)
    z1[hit] = (a + b) / 2
    z[i] = zn; alive[hit] = False
    alive &= z < 170
ok = ~np.isnan(z1)
idx = np.flatnonzero(low.ravel())[ok]
zz, dxx, dyy = z1[ok], dx[ok], dy[ok]
xx, yy = dxx * zz, CAM + dyy * zz
e = 0.012 * np.maximum(zz, 1) ** 0.9
nx = -(height(xx + e, zz) - height(xx - e, zz)) / (2 * e)
nz = -(height(xx, zz + 2 * e) - height(xx, zz - 2 * e)) / (4 * e)
n = np.stack([nx, np.ones_like(nx), nz], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
v = np.stack([dxx, dyy, np.ones_like(dxx)], -1); v /= np.linalg.norm(v, axis=-1, keepdims=True)
cos = np.clip(-(v * n).sum(-1), 0.0, 1)
r = v + 2 * cos[:, None] * n
r[:, 1] = np.abs(r[:, 1]) + 1e-3
rz = np.maximum(r[:, 2], 0.12)
qx = 0.5 + r[:, 0] / rz * FOCAL * H / W
qy = HORIZON - np.minimum(r[:, 1] / rz, 1.9) * FOCAL
fresnel = 0.06 + 0.94 * (1 - cos) ** 3.2
mirror = sky(qx, np.minimum(qy, HORIZON))
deep = lerp([(-0.7, "#1a0d26"), (0.0, "#3a1c40"), (0.7, "#7d3d62")], yy)
c = deep * (1 - fresnel)[:, None] + mirror * fresnel[:, None] * 0.96
# the ion's light on the slopes that face it
L = np.stack([(ION[0] - 0.5) * W / H / FOCAL * 24 - xx, np.full_like(xx, CAM + (HORIZON - ION[1]) / FOCAL * 24) - yy, 24 - zz], -1)
L /= np.linalg.norm(L, axis=-1, keepdims=True)
half = L - v; half /= np.linalg.norm(half, axis=-1, keepdims=True)
spec = np.clip((half * n).sum(-1), 0, 1)
c += (0.9 * spec ** 260 + 0.16 * spec ** 30)[:, None] * np.array([1.0, 0.66, 0.46])
haze = np.clip((zz - 14) / 110, 0, 1)[:, None] ** 0.8
c = c * (1 - haze) + sky(px.ravel()[idx], np.full(idx.shape, HORIZON - 0.004)) * haze
img.reshape(-1, 3)[idx] = c

# The ion itself: a small bright point.
r = np.hypot((px - ION[0]) * W / H, py - ION[1])
img += (1.5 * np.exp(-(r / 0.0050) ** 2) + 0.30 * np.exp(-(r / 0.020) ** 2))[..., None] * np.array([1.0, 0.93, 0.82])
img = gaussian_filter(img, (0.6 * scale, 0.6 * scale, 0))
img = np.clip(img, 0, None); img = img / (1 + 0.18 * img)
rng = np.random.default_rng(1)
srgb = np.clip(img, 0, 1) ** (1 / 2.2) + rng.normal(0, 0.011, (H, W, 1))
Image.fromarray((np.clip(srgb, 0, 1) * 255).astype(np.uint8)).save(out, quality=88, subsampling=0)
print(out, W, H, round(float(ok.mean()), 4))
