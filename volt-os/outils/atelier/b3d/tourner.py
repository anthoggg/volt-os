"""Blender et la page placent le centre d'une image 360° vers +X : on décale pour que le fond du hall soit derrière le poste.
Lecture par Blender, écriture RGBE directe (Blender ajoute sinon une correction de couleur)."""
import bpy, numpy as np, sys
def lire(a):
    i = bpy.data.images.load(a); W, H = i.size; p = np.empty(W * H * 4, np.float32); i.pixels.foreach_get(p); return p.reshape(H, W, 4)[::-1, :, :3]
def ecrire(b, p):
    H, W = p.shape[:2]; m = np.maximum(p.max(-1), 1e-32); mant, e = np.frexp(m); s = mant * 256 / m; o = np.zeros((H, W, 4), np.uint8); o[..., :3] = np.clip(p * s[..., None], 0, 255); o[..., 3] = np.clip(e + 128, 0, 255); o[m < 1e-30] = 0
    with open(b, "wb") as f:
        f.write(b"#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n" + f"-Y {H} +X {W}\n".encode())
        for y in range(H):
            f.write(bytes([2, 2, W >> 8, W & 255]))
            for c in range(4):
                l = o[y, :, c]; x = 0; out = bytearray()
                while x < W:
                    r = 1
                    while x + r < W and r < 127 and l[x + r] == l[x]: r += 1
                    if r > 3: out += bytes([128 + r, l[x]]); x += r; continue
                    d = x; 
                    while x < W and x - d < 128 and not (x + 3 < W and l[x] == l[x + 1] == l[x + 2] == l[x + 3]): x += 1
                    out += bytes([x - d]) + l[d:x].tobytes()
                f.write(out)
if __name__ == "__main__":
    for a in sys.argv[1:]:
        x, y, k = a.split(":"); k = int(k); p = np.roll(lire(x), -lire(x).shape[1] // 4, 1)
        if k > 1: H, W = p.shape[:2]; p = p.reshape(H // k, k, W // k, k, 3).mean((1, 3))
        ecrire(y, p); q = lire(y); print(y, p.mean(), q.mean(), p.max(), q.max())
