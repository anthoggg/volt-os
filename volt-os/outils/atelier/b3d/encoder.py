"""Lightmaps : débruitage doux, puis racine carrée sur 8 bits (valeur = (t/255)² · 2)."""
import os; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import numpy as np; from PIL import Image; import sys
z = np.load(R + "/sortie/lumiere.npz")
def doux(a, r=2, k=.30, n=2):
    for _ in range(n):
        s = np.zeros_like(a); w = np.zeros(a.shape[:2] + (1,), np.float32); L = a.mean(-1, keepdims=True); plein = (L > 0).astype(np.float32)
        for dy in range(-r, r + 1):
            for dx in range(-r, r + 1):
                b = np.roll(a, (dy, dx), (0, 1)); Lb = np.roll(L, (dy, dx), (0, 1)); d = (Lb - L) / (k * (L + .03)); g = np.exp(-d * d - (dx * dx + dy * dy) / (2. * r * r)) * np.roll(plein, (dy, dx), (0, 1)); s += b * g; w += g
        a = np.where(w > 0, s / np.maximum(w, 1e-6), a).astype(np.float32)
    return a
for n, f, q in (("lm", "lumiere", 92), ("ls", "lumiere_sol", 92)):
    a = doux(z[n].astype(np.float32), 2, .35 if n == "lm" else .25, 2); i = Image.fromarray(np.round(np.sqrt(np.clip(a / 2, 0, 1)) * 255).astype("uint8")); i.save(R + f"/page/{f}.webp", quality=q, method=6); print(n, a.shape, a.mean(), a.max())
