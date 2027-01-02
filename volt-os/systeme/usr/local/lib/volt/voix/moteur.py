"""Le modificateur de voix, en direct. Méthode : on coupe la voix en petits grains calés sur chaque vibration des cordes vocales,
puis on les repose plus serrés (plus aigu) ou plus espacés (plus grave). Étirer chaque grain change la « taille » de la gorge.
Seul numpy est nécessaire. Retard ajouté : environ 40 millièmes de seconde."""
import numpy as np

FS, BLOC = 48000, 480
TMAX, TMIN, TSOUFFLE = 686, 100, 250                  # 70 à 480 Hz
DEC = 4


def passe(bas, haut, n=401):
    """Filtre FIR : ne garde que de bas à haut (en Hz)."""
    t = np.arange(n) - (n - 1) / 2
    s = lambda f: 2 * f / FS * np.sinc(2 * f / FS * t)
    h = (s(min(haut, FS / 2 - 100)) - (s(bas) if bas > 0 else 0)) * np.blackman(n)
    return h.astype(np.float32)


def salle(duree, sombre=.5, avance=.012, graine=1):
    """Écho d'une pièce : du bruit qui s'éteint, de plus en plus sourd."""
    r, n = np.random.default_rng(graine), int(duree * FS)
    t = np.arange(n) / FS
    b = r.standard_normal(n) * np.exp(-6.9 * t / duree)
    k = int(3 + sombre * 24)
    lent = np.convolve(b, np.hanning(k + 2)[1:-1], "same") / np.sqrt(k)
    m = np.minimum(1, t / duree * 2.2 + sombre * .5)
    b = b * (1 - m) + lent * m
    h = np.zeros(n + int(avance * FS))
    h[int(avance * FS):] = b
    for d, g in ((.011, .6), (.017, -.5), (.026, .45), (.037, -.35)):
        h[int(d * FS * (.6 + duree * .5))] += g * 6
    return (h / np.sqrt(np.sum(h ** 2))).astype(np.float32)


class Convolue:
    """Un filtre ou un écho long, appliqué bloc par bloc."""
    def __init__(self, h):
        self.p = int(np.ceil(len(h) / BLOC))
        self.H = np.fft.rfft(np.pad(h, (0, self.p * BLOC - len(h))).reshape(self.p, BLOC), 2 * BLOC, axis=1).astype(np.complex64)
        self.X = np.zeros_like(self.H)
        self.i, self.avant = 0, np.zeros(BLOC, np.float32)

    def __call__(self, x):
        self.i = (self.i - 1) % self.p
        self.X[self.i] = np.fft.rfft(np.concatenate((self.avant, x)))
        self.avant = x.astype(np.float32)
        k = self.p - self.i
        y = np.einsum("ij,ij->j", self.X[self.i:], self.H[:k]) + np.einsum("ij,ij->j", self.X[:self.i], self.H[k:])
        return np.fft.irfft(y)[BLOC:]


NEUTRE = dict(couches=[(1., 1., 1.)], chant=1., fixe=0., tremble=(0., 0.), rauque=0., flou=0., souffle=0., sature=0., anneau=(0., 0.), bande=None, salle=None, echo=None, hache=(0., 0.), monte=0., bruit=0., bits=0)
# couches : (hauteur, taille de la gorge, volume). Hauteur 2 = une octave plus aigu ; gorge 1,2 = plus petite.
VOIX = {
    "normal": ("Ma voix", "Sans effet", {}),
    "soldat": ("Le soldat", "Très grave et rauque, entre les dents", dict(couches=[(.70, .84, 1.)], chant=.6, rauque=.55, sature=1.6, bande=(70, 5200))),
    "mage": ("Le vieux mage", "Grave et lent, dans une grande salle", dict(couches=[(.80, .88, 1.)], chant=1.15, tremble=(4.6, .022), rauque=.16, salle=(1.9, .6, .22))),
    "raleur": ("Le râleur", "Nerveux, il s'emballe quand tu hausses le ton", dict(couches=[(1.20, 1.07, 1.)], chant=1.9, monte=.35, rauque=.10, sature=.5, bande=(140, 9000))),
    "masque": ("Le méchant masqué", "Profond, derrière un casque", dict(couches=[(.66, .80, 1.), (.655, .76, .5)], chant=.55, sature=.8, bande=(60, 3800), salle=(.35, .2, .30), bruit=.012)),
    "geant": ("Le géant", "Énorme et lourd", dict(couches=[(.58, .68, 1.)], chant=.8, salle=(1.1, .8, .16))),
    "souris": ("La souris", "Petite voix de dessin animé", dict(couches=[(1.75, 1.34, 1.)], chant=1.2)),
    "ecureuil": ("L'écureuil", "Encore plus haut, très vif", dict(couches=[(2.1, 1.5, 1.)], chant=1.3)),
    "helium": ("Hélium", "Comme après un ballon", dict(couches=[(1.12, 1.55, 1.)])),
    "robot": ("Le robot", "Une seule note, métallique", dict(couches=[(1., 1., 1.)], fixe=105., anneau=(52., .25), salle=(.12, .0, .35), bande=(120, 7500))),
    "demon": ("Le démon", "Plusieurs voix à la fois", dict(couches=[(.62, .78, 1.), (.50, .72, .8), (.93, .9, .35)], chant=.8, rauque=.45, sature=1.5, salle=(1.5, .7, .24))),
    "martien": ("L'extraterrestre", "Aigu et ondulant", dict(couches=[(1.35, 1.22, 1.), (1.37, 1.3, .5)], chant=.4, tremble=(7.5, .06), anneau=(34., .35))),
    "fantome": ("Le fantôme", "Un souffle dans le noir", dict(couches=[(1., .93, 1.)], souffle=1., salle=(2.6, .3, .5))),
    "radio": ("La vieille radio", "Années quarante, qui grésille", dict(bande=(380, 2900), sature=2.2, bruit=.006, chant=1.1)),
    "talkie": ("Le talkie-walkie", "Court et saturé", dict(bande=(480, 2500), sature=4., bits=6, bruit=.004)),
    "presentateur": ("Le présentateur", "Chaud et posé", dict(couches=[(.88, .94, 1.)], sature=.6, chant=1.12)),
    "salle": ("La cathédrale", "Ta voix dans une immense salle", dict(salle=(3.2, .5, .38))),
    "sousleau": ("Sous l'eau", "Étouffé, avec des vagues", dict(couches=[(.95, .9, 1.)], bande=(60, 650), tremble=(2.2, .05), hache=(3.1, .35))),
}


class Moteur:
    def __init__(self, nom="normal", hauteur=1., gorge=1.):
        self.x = np.zeros(FS, np.float32)             # la voix reçue ; l'indice 0 correspond à l'échantillon self.base
        self.y = np.zeros(FS, np.float32)
        self.n = len(self.x)                          # nombre d'échantillons reçus (avec une seconde de silence devant)
        self.f0, self.moy, self.voise, self.T = 0., 140., False, TSOUFFLE
        self.marques = [(self.n - 2 * TMAX, TSOUFFLE, False)]
        self.rng = np.random.default_rng(5)
        self.niv_e = self.niv_s = 1e-4
        self.ph = 0
        self.lent = 0.
        self.changer(nom, hauteur, gorge)

    def changer(self, nom, hauteur=1., gorge=1.):
        p = {**NEUTRE, **VOIX.get(nom, VOIX["normal"])[2]}
        self.nom, self.p = nom, p
        self.couches = [(h * hauteur, g * gorge, v) for h, g, v in p["couches"]]
        self.retard = TMAX + int(TMAX / min(1, min(g for _, g, _ in self.couches))) + BLOC
        self.synth = [float(self.n - TMAX)] * len(self.couches)
        self.tour = [0] * len(self.couches)
        self.rien = nom == "normal" and hauteur == gorge == 1
        self.fb = Convolue(passe(*p["bande"])) if p["bande"] else None
        self.fs = Convolue(salle(*p["salle"][:2])) if p["salle"] else None
        self.y[:] = 0

    # --- la hauteur de la voix : à quel décalage la voix se ressemble-t-elle le plus ?
    def hauteur(self):
        b = self.x[-2400:]
        d = b.reshape(-1, DEC).mean(1)
        d = d - d.mean()
        N, W = len(d), 400
        e = float(np.mean(d ** 2))
        if e < 1e-7:
            self.voise, self.f0 = False, 0.
            return
        a = d[:W]
        c = np.correlate(d, a, "valid")[: N - W + 1]  # décalages 0 à 200 (à 12 kHz : 60 Hz et plus)
        s = np.concatenate(([0], np.cumsum(d ** 2)))
        nrm = np.sqrt(s[W] * (s[W:W + len(c)] - s[: len(c)])) + 1e-9
        r = c / nrm
        lo, hi = TMIN // DEC, min(len(r) - 2, TMAX // DEC)
        z = r[lo:hi]
        k = int(np.argmax(z))
        if z[k] < (.38 if self.voise else .5):
            self.voise, self.f0 = False, 0.
            return
        for j in range(1, len(z) - 1):                # le premier sommet presque aussi haut : évite de se tromper d'octave
            if z[j] > .88 * z[k] and z[j] >= z[j - 1] and z[j] >= z[j + 1]:
                k = j
                break
        k += lo
        den = r[k - 1] - 2 * r[k] + r[k + 1]
        k = k + (.5 * (r[k - 1] - r[k + 1]) / den if abs(den) > 1e-6 else 0)
        f = FS / DEC / k
        if self.voise and self.f0 and not .7 < f / self.f0 < 1.43:
            f = f if getattr(self, "saut", 0) > 1 else self.f0
            self.saut = getattr(self, "saut", 0) + 1
        else:
            self.saut = 0
        self.f0 = f if not self.voise or not self.f0 else .5 * f + .5 * self.f0
        self.voise = True
        self.moy += (self.f0 - self.moy) * .01

    def marquer(self):
        """Place une marque par vibration, toujours au même endroit du cycle."""
        base = self.n - len(self.x)
        while True:
            m, T0, v0 = self.marques[-1]
            T = FS / self.f0 if self.voise and self.f0 else TSOUFFLE
            if m + T * 1.25 + max(T, T0) > self.n:
                break
            if self.voise:
                h, r = int(T * .5), int(T * (.20 if v0 else .5))
                c = int(m + T) - base
                if v0:                                # même forme que la vibration d'avant
                    mo = int(m) - base
                    a, b = self.x[mo - h:mo + h], self.x[c - r - h:c + r + h]
                    k = int(np.argmax(np.correlate(b, a, "valid"))) - r
                else:                                 # première vibration : sur le sommet
                    k = int(np.argmax(np.abs(self.x[c - r:c + r + 1]))) - r
                n = m + int(T) + k
            else:
                n = m + int(T)
            self.marques.append((n, T, self.voise))
        if len(self.marques) > 400:
            del self.marques[:200]

    def poser(self):
        base, p = self.n - len(self.x), self.p
        pos = np.array([m[0] for m in self.marques[-90:]])
        fin = self.marques[-1][0]
        ecart = self.lent
        for i, (h, g, vol) in enumerate(self.couches):
            while self.synth[i] <= fin:
                t = self.synth[i]
                j = int(np.argmin(np.abs(pos - t)))
                m, T, v = self.marques[-90:][j]
                self.tour[i] += 1
                gain = vol
                if p["souffle"] > 0:                  # chuchoté : les grains tombent au hasard, à l'endroit ou à l'envers
                    T2 = 70 * (.5 + self.rng.random())
                    gain *= .42 * (1 if self.rng.random() < .5 else -1)
                    T = min(T, 420)
                elif v:
                    f = FS / T
                    f2 = p["fixe"] * h if p["fixe"] else self.moy * (f / self.moy) ** p["chant"] * h
                    if p["monte"]:
                        f2 *= 1 + p["monte"] * ecart
                    if p["tremble"][1]:
                        f2 *= 1 + p["tremble"][1] * np.sin(2 * np.pi * p["tremble"][0] * t / FS)
                    if p["rauque"]:
                        f2 *= 1 + p["rauque"] * .055 * self.rng.standard_normal()
                        gain *= 1 if self.tour[i] % 2 else 1 - .75 * p["rauque"]
                    T2 = FS / min(1400., max(38., f2))
                else:
                    T2 = T * (.75 + .5 * self.rng.random())
                    m = m + int(T * .5 * (self.rng.random() - .5))
                T = int(T)
                a = m - base
                gr = self.x[a - T:a + T]
                if len(gr) == 2 * T:
                    L = int(2 * T / g)
                    q = np.interp(np.linspace(0, 2 * T - 1, L), np.arange(2 * T), gr) * (.5 - .5 * np.cos(np.linspace(0, 2 * np.pi, L)))
                    o = int(t) - base - L // 2
                    if o >= 0 and o + L <= len(self.y):
                        self.y[o:o + L] += q * gain * min(1.5, np.sqrt(T2 * g / T))
                self.synth[i] = t + T2

    def traiter(self, bloc):
        bloc = np.asarray(bloc, np.float32)
        self.x[:-BLOC] = self.x[BLOC:]
        self.x[-BLOC:] = bloc
        self.y[:-BLOC] = self.y[BLOC:]
        self.y[-BLOC:] = 0
        self.n += BLOC
        e = float(np.sqrt(np.mean(bloc ** 2)))
        self.niv_e = max(e, self.niv_e * .97)
        self.lent += (min(1., e / .12) - self.lent) * .08
        if self.rien:
            return bloc
        p = self.p
        self.hauteur()
        self.marquer()
        self.poser()
        i = len(self.y) - self.retard - BLOC
        s = self.y[i:i + BLOC].copy()
        t = (self.ph + np.arange(BLOC)) / FS
        self.ph += BLOC
        ns = float(np.sqrt(np.mean(s ** 2)))          # même volume qu'à l'entrée
        self.niv_s = max(ns, self.niv_s * .97)
        s *= min(4., self.niv_e / (self.niv_s + 1e-5))
        if p["sature"]:
            k = 1 + p["sature"] * 3
            s = np.tanh(s * k * 2.2) / (2.2 * k ** .62)
        if p["bits"]:
            q = 2 ** p["bits"]
            s = np.round(s * q) / q
        if p["anneau"][1]:
            s = s * (1 - p["anneau"][1]) + s * np.sin(2 * np.pi * p["anneau"][0] * t) * p["anneau"][1] * 1.6
        if p["hache"][1]:
            s = s * (1 - p["hache"][1] * (.5 + .5 * np.sin(2 * np.pi * p["hache"][0] * t)))
        if p["bruit"]:
            s = s + self.rng.standard_normal(BLOC) * p["bruit"] * min(1., .15 + self.niv_e * 12)
        if self.fb:
            s = self.fb(s) * 1.25
        if self.fs:
            m = p["salle"][2]
            s = s * (1 - m * .5) + self.fs(s) * m * 1.3
        return np.tanh(s * 1.05) * .95
