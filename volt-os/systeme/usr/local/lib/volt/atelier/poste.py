"""La mécanique du poste virtuel : un vérin pousse des pièces, une soufflette éjecte les mauvaises.
Ici, aucune commande automatique : sans programme dans l'automate, rien ne bouge."""
import collections, random

ENTREES = [("VerinRentre", "1S1", "vérin rentré"), ("VerinSorti", "1S2", "vérin sorti"), ("BpDepart", "S1", "bouton départ cycle"), ("BpRearmement", "S2", "bouton réarmement"),
           ("ArretOK", "AU", "arrêt d'urgence, contact NF : 1 = pas d'arrêt"), ("PiecePresente", "B1", "pièce devant le vérin"), ("PieceMauvaise", "B2", "pièce mauvaise au contrôle"), ("ModeAuto", "S3", "commutateur : 0 = MANU, 1 = AUTO")]
SORTIES = [("SortirVerin", "1Y1", "distributeur 5/2 monostable : 1 = sortir, 0 = rentrer"), ("Soufflette", "2Y1", "jet d'air qui éjecte la pièce"),
           ("VoyantVert", "H1", "voyant vert"), ("VoyantRouge", "H2", "voyant rouge"), ("VoyantOrange", "H3", "voyant orange")]
T_SORTIE, T_RENTREE = 0.60, 0.50          # secondes pour une course complète
CHUTE = 0.35                              # temps pour qu'une pièce descende du magasin
TAPIS = 0.25                              # vitesse du tapis, longueur 0 à 1
B2, BUSE = 0.20, 0.38                     # le contrôle, puis la soufflette 0,7 s plus loin


class Poste:
    def __init__(self, hasard=None):
        self.hasard = hasard or random.Random()
        self.t = 0.0
        self.pos, self.vitesse = 0.0, 0.0
        self.magasin, self.chute, self.piece = 12, 0.0, self._piece()
        self.tapis, self.bons, self.rebut = [], [], []
        self.s1 = self.s2 = self.au = self.auto = False
        self.sans_air = self.capteur_coupe = False
        self.taux = 0.17
        self.evenements = collections.deque(maxlen=400)
        self.sorties = dict.fromkeys((n for n, _, _ in SORTIES), 0)
        self.debut, self.cycles = None, collections.deque(maxlen=400)
        self._butee = "rentre"

    def _piece(self):
        return {"mauvaise": self.hasard.random() < getattr(self, "taux", 0.17), "x": 0.0, "y": 0.0}

    def noter(self, quoi):
        self.evenements.append((self.t, quoi))

    def capteurs(self):
        return {"VerinRentre": self.pos <= 0.02, "VerinSorti": self.pos >= 0.98 and not self.capteur_coupe, "BpDepart": self.s1, "BpRearmement": self.s2, "ArretOK": not self.au,
                "PiecePresente": self.piece is not None and self.chute <= 0 and self.pos <= 0.05, "PieceMauvaise": any(p["mauvaise"] and abs(p["x"] - B2) < 0.045 for p in self.tapis), "ModeAuto": self.auto}

    def remplir(self, n=12):
        self.magasin = n
        if self.piece is None and n:
            self._descendre()

    def vider(self):
        self.magasin = 0
        if self.pos <= 0.05:
            self.piece = None

    def _descendre(self):
        self.magasin -= 1
        self.piece, self.chute = self._piece(), CHUTE

    def raz(self):
        self.bons, self.rebut = [], []
        self.cycles.clear()

    def avancer(self, dt, sorties):
        """Fait vivre la mécanique pendant dt secondes."""
        self.t += dt
        s = self.sorties = {n: int(bool(sorties.get(n))) for n, _, _ in SORTIES}
        avant = self.pos
        if s["SortirVerin"] and not self.sans_air:
            self.pos = min(1.0, self.pos + dt / T_SORTIE)
        else:                                   # le ressort du distributeur fait rentrer la tige
            self.pos = max(0.0, self.pos - dt / T_RENTREE) if not self.sans_air else self.pos
        self.vitesse = (self.pos - avant) / dt if dt else 0
        if avant <= 0.02 < self.pos:
            self.debut = self.t
            self._butee = ""
            self.noter("part")
        if avant < 0.98 <= self.pos:
            self._butee = "sorti"
            self.noter("sorti")
            if self.piece is not None:
                p, self.piece = self.piece, None
                p["x"] = 0.0
                self.tapis.append(p)
        if avant > 0.02 >= self.pos:
            self.noter("rentre" if self._butee == "sorti" else "demi-tour")
            if self.debut is not None and self._butee == "sorti":
                self.cycles.append((self.t, self.t - self.debut))
            self._butee = "rentre"
        self.chute = max(0.0, self.chute - dt)
        if self.piece is None and self.magasin and self.pos <= 0.02:
            self._descendre()
        for p in list(self.tapis):
            p["x"] += TAPIS * dt
            if s["Soufflette"] and not self.sans_air and abs(p["x"] - BUSE) < 0.06:
                self.tapis.remove(p)
                self.rebut.append(p)
                self.noter("soufflee-mauvaise" if p["mauvaise"] else "soufflee-bonne")
            elif p["x"] >= 1:
                self.tapis.remove(p)
                self.bons.append(p)
                self.noter("bac-mauvaise" if p["mauvaise"] else "bac-bonne")

    def cadence(self):
        """Pièces par heure, sur les dix derniers cycles."""
        c = [t for t, _ in self.cycles if self.t - t < 120][-11:]
        return 0 if len(c) < 2 else round(3600 * (len(c) - 1) / (c[-1] - c[0]))

    def temps_de_cycle(self):
        c = [d for _, d in self.cycles][-10:]
        return sum(c) / len(c) if c else 0.0
