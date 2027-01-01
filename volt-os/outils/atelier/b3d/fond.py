"""Arrière-plan flou (profondeur de champ) et petite image HDR pour les reflets."""
import os; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import bpy, numpy as np; from PIL import Image
i = bpy.data.images.load(R + "/sortie/hall_m.hdr"); a = np.empty(i.size[0] * i.size[1] * 4, np.float32); i.pixels.foreach_get(a); a = a.reshape(i.size[1], i.size[0], 4)[::-1, :, :3]; H, W = a.shape[:2]
r = 5.5; k = 8; yy, xx = np.mgrid[-k:k + 1, -k:k + 1]; d = np.clip(r + .5 - np.hypot(xx, yy), 0, 1); d /= d.sum(); K = np.zeros((H, W)); K[:2 * k + 1, :2 * k + 1] = d; K = np.roll(K, (-k, -k), (0, 1)); f = np.fft.rfft2(K); q = np.minimum(a, 16); b = np.stack([np.fft.irfft2(np.fft.rfft2(q[..., c]) * f, (H, W)) for c in range(3)], -1)
# reflets du sol adoucis : ils ne sont justes que pour un seul point de vue
y0 = int(H * .535); L = b.mean(-1); sat = (b.max(-1) - b.min(-1)) / np.maximum(b.max(-1), 1e-4); med = np.median(L, 1)
for y in range(y0, H):
    k = min(1, (y - y0) / (H * .05)); base = np.median(med[max(y0, y - 30):y + 31]); w = np.clip((sat[y] - .18) / .2, 0, 1); f_ = 1 - k * .72 * (1 - w); b[y] = b[y] * ((base + (L[y] - base) * f_) / np.maximum(L[y], 1e-4))[:, None]
b = np.clip(b, 0, 8); Image.fromarray((np.sqrt(b / 8) * 255).round().astype("uint8")).save(R + "/tex/fond.webp", quality=93, method=6); print(b.mean())
