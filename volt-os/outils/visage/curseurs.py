"""Des curseurs qui ont un sens (mâchoire, nez, lèvres…), trouvés dans les 40 directions du modèle. Ajoutés à l'en-tête de tete.bin."""
import json, numpy as np
z = np.load("/tmp/tete.npz", allow_pickle=True); P, I, lm = z["P"], z["I"], list(z["lm"]); D = I[:, lm]; X, Y, Z = 0, 1, 2
m = lambda *t: sum(s * D[:, i, a] for s, i, a in t); S = {
 "machoire": m((1, 12, X), (-1, 4, X)), "pommettes": m((1, 15, X), (-1, 1, X)), "longueur": m((1, 27, Y), (-1, 8, Y)), "menton": m((1, 57, Y), (-1, 8, Y)), "mentonAvant": m((1, 8, Z), (-.5, 4, Z), (-.5, 12, Z)),
 "nezLarge": m((1, 35, X), (-1, 31, X)), "nezLong": m((1, 27, Y), (-1, 33, Y)), "nezAvant": m((1, 30, Z), (-.5, 31, Z), (-.5, 35, Z)), "levres": m((1, 51, Y), (-1, 62, Y), (1, 66, Y), (-1, 57, Y)), "boucheLarge": m((1, 54, X), (-1, 48, X)),
 "yeuxGrands": m((.5, 37, Y), (.5, 38, Y), (-.5, 40, Y), (-.5, 41, Y), (.5, 43, Y), (.5, 44, Y), (-.5, 46, Y), (-.5, 47, Y)), "yeuxLarges": m((1, 45, X), (-1, 42, X), (1, 39, X), (-1, 36, X)), "yeuxEcart": m((1, 42, X), (-1, 39, X)), "yeuxPente": m((1, 36, Y), (-1, 39, Y), (1, 45, Y), (-1, 42, Y)), "sourcils": m((.5, 19, Y), (.5, 24, Y), (-.5, 37, Y), (-.5, 44, Y)), "arcade": m((.5, 19, Z), (.5, 24, Z), (-1, 27, Z))}
n = list(S); M = np.array([S[k] for k in n]); sd = np.linalg.norm(M, axis=1); Mn = M / sd[:, None]; print(dict(zip(n, sd.round(2))))
def trouver(cible, lam=.35):
    t = np.zeros(len(n)); [t.__setitem__(n.index(k), v) for k, v in cible.items()]; w = np.linalg.solve(Mn.T @ Mn + lam * np.eye(40), Mn.T @ t); return w
V = {k: trouver({k: 2.2}) for k in n}; V["homme"] = trouver({"machoire": 1.6, "longueur": .9, "menton": 1., "mentonAvant": .8, "nezLarge": .9, "nezLong": .9, "nezAvant": .8, "levres": -1.2, "yeuxGrands": -.7, "sourcils": -1.6, "arcade": 1.4, "pommettes": .3}); V["femme"] = -V["homme"] * .9 + trouver({"levres": .7, "yeuxGrands": .6})
for k, w in V.items(): r = Mn @ w; print(f"{k:12} |w| {np.linalg.norm(w):.2f}  ", {a: round(float(b), 1) for a, b in zip(n, r) if abs(b) > .5})
b = open("page/tete.bin", "rb").read(); L = int.from_bytes(b[:4], "little"); t = json.loads(b[4:4 + L]); t["curseurs"] = {k: [round(float(x), 3) for x in w] for k, w in V.items()}; J = json.dumps(t, separators=(",", ":")).encode(); J += b" " * (-len(J) % 4); open("page/tete.bin", "wb").write(len(J).to_bytes(4, "little") + J + b[4 + L:])
