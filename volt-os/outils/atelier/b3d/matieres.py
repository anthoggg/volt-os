"""Matières répétables : R et V = relief (normale), B = variation de brillance. Béton et fond à part."""
import os; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import numpy as np; from PIL import Image
rng = np.random.default_rng(3)
def bruit(n, f0, f1, ax=1., ay=1.):
    fy, fx = np.meshgrid(np.fft.fftfreq(n) * n, np.fft.fftfreq(n) * n, indexing="ij"); r = np.hypot(fx * ax, fy * ay); g = np.exp(-(r / f1) ** 2) * (1 - np.exp(-(r / max(f0, .01)) ** 2)) / np.maximum(r, 1) ** .5
    a = np.fft.ifft2(np.fft.fft2(rng.standard_normal((n, n))) * g).real; return (a - a.mean()) / a.std()
def sortir(nom, h, k, b, q=92):
    gx, gy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k, (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; l = np.sqrt(gx * gx + gy * gy + 1); im = np.stack([.5 - gx / l * .5, .5 + gy / l * .5, np.clip(.5 + b, 0, 1)], -1); Image.fromarray((np.clip(im, 0, 1) * 255).round().astype("uint8")).save(R + f"/tex/{nom}.webp", quality=q, method=6)
n = 512
br = bruit(n, 30, 260, 14, 1) * .7 + bruit(n, 4, 60, 30, 1) * .5; taches = bruit(n, 1, 5); ray = np.maximum(bruit(n, 20, 200, 20, 1) - 2.6, 0)
sortir("alu", br + ray * 2, .045, br * .07 + taches * .05)
sortir("peint", bruit(n, 18, 46), .05, bruit(n, 1, 6) * .05 + bruit(n, 40, 200) * .015)
sortir("plast", bruit(n, 60, 190), .055, bruit(n, 1, 6) * .05)
sortir("fonte", bruit(n, 40, 200) + bruit(n, 8, 40) * .7, .10, bruit(n, 3, 40) * .07)
y, x = np.mgrid[0:n, 0:n] / n; tr = np.sin(x * 2 * np.pi * 32) * np.sin(y * 2 * np.pi * 32) + .35 * bruit(n, 60, 250); sortir("tapis", tr, .20, bruit(n, 1, 8) * .07)
N = 1024; g, m, p = bruit(N, 1, 6), bruit(N, 4, 40), bruit(N, 60, 500); c = .5 + .10 * g + .07 * m + .035 * p + np.where(bruit(N, 80, 400) > 3.1, -.16, 0); t = np.stack([c * 1.0, c * .995, c * .975], -1); Image.fromarray((np.clip(t, 0, 1) * 255).astype("uint8")).save(R + "/tex/beton.webp", quality=86, method=6)
fis = np.abs(bruit(N, 2, 9)); sortir("beton_r", p * .5 + m * .4, .05, g * .09 + m * .07, 88)
