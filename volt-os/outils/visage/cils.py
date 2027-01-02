"""À lancer après curseurs.py : range chaque cil (position le long de la paupière, distance à la racine) et repère la vraie langue."""
import json, struct, numpy as np
from collections import Counter, deque
z = np.load("/tmp/tete.npz", allow_pickle=True); P, T, E, noms = z["P"], z["T"], z["E"], list(z["noms"]); b = open("page/tete.bin", "rb").read(); n = struct.unpack("<I", b[:4])[0]; d = json.loads(b[4:4 + n]); corps = b[4 + n:]
g = {a: (x // 3, (x + k) // 3) for a, x, k in d["groupes"]}; t = T[slice(*g["cils"])]; vo = {}
for tr in t:
    for a, c in ((0, 1), (1, 2), (2, 0)): vo.setdefault(int(tr[a]), set()).add(int(tr[c])); vo.setdefault(int(tr[c]), set()).add(int(tr[a]))
ar = Counter(tuple(sorted(map(int, x))) for tr in t for x in ((tr[0], tr[1]), (tr[1], tr[2]), (tr[2], tr[0]))); bo = {}
for (a, c), k in ar.items():
    if k == 1: bo.setdefault(a, set()).add(c); bo.setdefault(c, set()).add(a)
peau = P[np.unique(T[slice(*g["peau"])])]; vus, res = set(), []
def sauts(dep):
    q = deque(dep); h = {i: 0 for i in dep}
    while q:
        i = q.popleft()
        for j in vo[i]:
            if j not in h: h[j] = h[i] + 1; q.append(j)
    return h
k0 = 0
for s in sorted(vo):
    if s in vus: continue
    c = list(sauts([s])); vus |= set(c); tour = [next(i for i in c if i in bo)]; prec = None
    while True:
        suiv = [j for j in bo[tour[-1]] if j != prec]; prec = tour[-1]; j = suiv[0]
        if j == tour[0]: break
        tour.append(j)
    L = len(tour); assert L == 46, L; R = [P[i] for i in tour]; an = [float(np.dot(a, b) / np.linalg.norm(a) / np.linalg.norm(b)) for a, b in ((R[i - 1] - R[i], R[(i + 1) % L] - R[i]) for i in range(L))]   # -1 : tout droit
    o = max(range(L), key=lambda o: sum(an[(o + q) % L] for q in (0, 5, 23, 28))); f = lambda a, n: [tour[(o + a + i) % L] for i in range(n + 1)]; co = [f(0, 5), f(23, 5)]; lg = [f(5, 18), f(28, 18)]
    dist = [np.mean([np.min(np.linalg.norm(peau - P[i], axis=1)) for i in l]) for l in lg]; rac = lg[int(np.argmin(dist))]; v = sauts(rac); u = sauts(min(co, key=lambda l: np.mean([P[i][0] for i in l]))); mv, mu = max(v.values()), max(u.values())
    for i in c: res.append([i, round(u[i] / mu, 4), round(v[i] / mv, 3), k0 % 3])
    k0 += 1
print("cartes de cils", k0, "racine/pointe", dist)
m = E[noms.index("jawOpen")]; li = np.unique(T[slice(*g["langue"])]); dp = np.linalg.norm(m[li], axis=1); print("bouge avec la mâchoire", np.percentile(dp, [0, 10, 30, 50, 70, 90, 100]).round(2)); bas = li[dp > .5 * dp.max() * .6]; print(len(li), len(bas), P[bas].min(0).round(2), P[bas].max(0).round(2))
d["cils"] = res; d["bas"] = [int(i) for i in bas]; h = json.dumps(d, separators=(",", ":")).encode(); h += b" " * (-(4 + len(h)) % 4); open("page/tete.bin", "wb").write(struct.pack("<I", len(h)) + h + corps); print(len(h))
