"""Prépare la tête (ICT-FaceKit, licence MIT) : un fichier compact avec la forme, 53 expressions, 40 façons de changer le visage et l'ombre des creux."""
import json, numpy as np
from numba import njit, prange
D = "/home/claude/ict-vgl/ict-facekit/FaceXModel/"; z = np.load("/tmp/ict.npz", allow_pickle=True); B, E, I, noms = z["B"].astype(np.float64), z["E"].astype(np.float64), z["I"][:40].astype(np.float64), [str(x) for x in z["exp"]]
quads = [[int(x.split("/")[0]) - 1 for x in l.split()[1:]] for l in open(D + "generic_neutral_mesh.obj") if l.startswith("f ")]
PARTS = {"peau": [(0, 11247)], "orbite": [(13294, 14061)], "bouche": [(11248, 13293)], "langue": [(14062, 17038)], "dents": [(17039, 21450)], "blanc": [(21451, 22220), (23021, 23790)], "iris": [(22221, 23020), (23791, 24590)], "cils": [(25351, 26718)]}
garde, groupe = [], {}; neuf = np.full(len(B), -1); part = {}
for n, l in PARTS.items():
    for a, b in l:
        for v in range(a, b + 1): neuf[v] = len(garde); garde.append(v); part[v] = n
garde = np.array(garde); tri = {n: [] for n in PARTS}
for q in quads:
    if any(neuf[v] < 0 for v in q): continue
    q2 = [int(neuf[v]) for v in q]; n = part[q[0]]; tri[n] += [(q2[0], q2[k], q2[k + 1]) for k in range(1, len(q2) - 1)]
ordre, idx = [], []
for n, l in tri.items(): ordre.append([n, sum(map(len, idx)) * 3, len(l) * 3]); idx.append(np.array(l))
T = np.concatenate(idx).astype(np.uint16); P = B[garde]; E, I = E[:, garde], I[:, garde]; print(len(P), "points", len(T), "triangles")

# --- ombre des creux : chaque point est-il visible depuis 240 directions ?
@njit(cache=True)
def voir(P, T, N, d, u, v, K, demi):
    zb = np.full((K, K), -1e9); X = (P @ u / demi + 1) * K / 2; Y = (P @ v / demi + 1) * K / 2; Z = P @ d
    for t in range(len(T)):
        a, b, c = T[t]; x0, y0, x1, y1, x2, y2 = X[a], Y[a], X[b], Y[b], X[c], Y[c]; den = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2)
        if abs(den) < 1e-9: continue
        for j in range(max(0, int(min(y0, y1, y2))), min(K - 1, int(max(y0, y1, y2)) + 1) + 1):
            for i in range(max(0, int(min(x0, x1, x2))), min(K - 1, int(max(x0, x1, x2)) + 1) + 1):
                l0 = ((y1 - y2) * (i - x2) + (x2 - x1) * (j - y2)) / den; l1 = ((y2 - y0) * (i - x2) + (x0 - x2) * (j - y2)) / den; l2 = 1 - l0 - l1
                if l0 >= -.001 and l1 >= -.001 and l2 >= -.001:
                    w = l0 * Z[a] + l1 * Z[b] + l2 * Z[c]
                    if w > zb[j, i]: zb[j, i] = w
    r = np.zeros(len(P))
    for p in range(len(P)):
        n = N[p] @ d
        if n <= .02: continue
        q = P[p] + N[p] * .12; i = int((q @ u / demi + 1) * K / 2 + .5); j = int((q @ v / demi + 1) * K / 2 + .5)
        if 0 <= i < K and 0 <= j < K and q @ d >= zb[j, i] - .06: r[p] = n
        elif not (0 <= i < K and 0 <= j < K): r[p] = n
    return r
def normales(P, T):
    N = np.zeros_like(P); F = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); [np.add.at(N, T[:, k], F) for k in range(3)]; return N / np.maximum(1e-9, np.linalg.norm(N, axis=1))[:, None]
def ombre(P, n=240):
    N = normales(P, T); tot = np.zeros(len(P)); pos = np.zeros(len(P)); g = np.pi * (3 - 5 ** .5); c = P.mean(0)
    for k in range(n):
        y = 1 - 2 * (k + .5) / n; r = (1 - y * y) ** .5; d = np.array([np.cos(g * k) * r, y, np.sin(g * k) * r]); u = np.cross(d, [0, 1, .01]); u /= np.linalg.norm(u); v = np.cross(d, u); tot += voir(P - c, T.astype(np.int64), N, d, u, v, 420, 24.); pos += np.maximum(0, N @ d)
    return np.clip(tot / np.maximum(pos, 1e-6), 0, 1)
ao = ombre(P); ouv = P + E[noms.index("jawOpen")] * .9; ao2 = ombre(ouv); print("ombre", ao.min(), ao.mean(), ao2.mean())
# --- le fichier : tout en entiers, avec une échelle par morceau
corps, tete = bytearray(), {"points": len(P), "groupes": ordre, "exp": [], "iden": []}
def mettre(a):
    while len(corps) % 4: corps.append(0)
    d = len(corps); corps.extend(a.tobytes()); return d
def q16(a): s = float(np.abs(a).max()) / 32767 or 1; return np.round(a / s).astype(np.int16), s
a, s = q16(P); tete["pos"] = [mettre(a), s]; tete["tri"] = [mettre(T), T.size]; tete["ao"] = [mettre(np.round(ao * 255).astype(np.uint8)), mettre(np.round(ao2 * 255).astype(np.uint8))]
for n, e in zip(noms, E):
    i = np.nonzero(np.abs(e).max(1) > 2.5e-3)[0].astype(np.uint16); a, s = q16(e[i]); tete["exp"].append([n, len(i), mettre(i), mettre(a), s])
for k, e in enumerate(I): a, s = q16(e); tete["iden"].append([mettre(a), s])
lm = json.load(open(D + "vertex_indices.json"))["idx_to_landmark_verts"]; tete["reperes"] = [int(neuf[v]) for v in lm]; J = json.dumps(tete, separators=(",", ":")).encode(); J += b" " * (-len(J) % 4)
with open("page/tete.bin", "wb") as f: f.write(len(J).to_bytes(4, "little") + J + corps)
import os; print(os.path.getsize("page/tete.bin") / 1e6, "Mo"); np.savez("/tmp/tete.npz", P=P, T=T, E=E, I=I, noms=noms, lm=tete["reperes"], ordre=json.dumps(ordre), ao=ao)
