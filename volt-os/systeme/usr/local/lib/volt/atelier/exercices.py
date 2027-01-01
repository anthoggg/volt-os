"""Les exercices du poste virtuel. Le programme est à écrire dans OpenPLC ; ici on regarde seulement si la machine fait ce qui est demandé."""


class Exercice:
    nom = but = ""
    regles, indices, criteres = [], [], []
    taux = 0.17

    def __init__(self):
        self.recommencer()

    def recommencer(self):
        self.fait = [False] * len(self.criteres)
        self.erreur, self.vu, self.avant = "", None, {}
        self.debut()

    def debut(self):
        pass

    @property
    def reussi(self):
        return all(self.fait)

    def rate(self, pourquoi):
        self.erreur = pourquoi
        self.fait = [False] * len(self.criteres)
        self.debut()

    def regarder(self, p, c, s, dt):
        """p : le poste, c : les capteurs, s : les sorties."""
        if self.reussi:
            return
        t = p.t
        nouveaux = [q for i, q in p.evenements if self.vu is not None and i > self.vu]
        self.vu = t
        etat = {**c, **s}
        self.monte = {n for n, v in etat.items() if v and self.avant and not self.avant.get(n)}
        self.tombe = {n for n, v in etat.items() if not v and self.avant.get(n)}
        self.avant = etat
        self.suivre(p, t, c, s, nouveaux, dt)


class AllerRetour(Exercice):
    nom = "1. Aller-retour"
    but = "Un appui sur S1 : le vérin sort jusqu'au bout, puis il rentre."
    regles = ["S1 est un bouton à impulsion : un appui bref doit suffire.", "1Y1 commande un distributeur monostable : il faut le garder à 1 pendant toute la sortie.",
              "Si on garde le doigt sur S1, le vérin ne fait qu'un seul cycle."]
    criteres = ["3 cycles complets, un par appui", "S1 gardé enfoncé : un seul cycle"]
    indices = ["Le bouton est relâché avant la fin de la course. Qu'est-ce qui doit se souvenir de la demande ?",
               "Cherche deux choses : ce qui fait démarrer la sortie, et le capteur qui doit l'arrêter.",
               "Pour le doigt qui reste sur S1, regarde le bloc R_TRIG dans « Standard Function Blocks »."]

    def debut(self):
        self.demande, self.pris, self.n, self.tenu, self.fin = None, True, 0, False, None

    def suivre(self, p, t, c, s, nouveaux, dt):
        if "BpDepart" in self.monte:
            self.demande, self.pris, self.tenu, self.fin = t, False, True, None
        if not c["BpDepart"]:
            self.tenu = False
        for e in nouveaux:
            if e == "part":
                if self.demande is None or self.pris or t - self.demande > 1:
                    return self.rate("Le vérin est parti sans nouvel appui sur S1.")
                self.pris = True
            elif e == "demi-tour":
                return self.rate("Le vérin est rentré avant d'atteindre 1S2.")
            elif e == "rentre" and self.pris:
                self.n += 1
                self.fin = t if self.tenu else None
        self.fait[0] = self.fait[0] or self.n >= 3
        if self.fin is not None and self.tenu and t - self.fin > 1:
            self.fait[1] = True


class PieceEtVoyant(Exercice):
    nom = "2. Pas de pièce, pas de cycle"
    but = "Le cycle ne part que s'il y a une pièce devant le vérin. Le voyant vert dit « prêt »."
    regles = ["S1 lance un cycle seulement si B1 voit une pièce et si le vérin est rentré.", "H1 (vert) est allumé quand la machine est prête : vérin rentré et pièce présente. Sinon il est éteint.",
              "Pour l'essai sans pièce, clique sur « Vider le magasin »."]
    criteres = ["2 cycles avec une pièce", "Magasin vide : S1 ne fait rien", "H1 dit toujours la vérité"]
    indices = ["Garde ton programme de l'exercice 1. Il ne manque que des conditions au départ.", "H1 ne dépend que de deux capteurs, et il n'a pas besoin de mémoire."]

    def debut(self):
        self.n, self.vide, self.on, self.off, self.faux, self.avec = 0, None, 0.0, 0.0, 0.0, False
        self.etait = (True, True)

    def suivre(self, p, t, c, s, nouveaux, dt):
        pret = c["VerinRentre"] and c["PiecePresente"]
        if "BpDepart" in self.monte:
            # ce que la machine montrait juste avant l'appui : l'automate peut déjà avoir fait partir le vérin
            rentre, piece = self.etait
            self.avec, self.vide = rentre and piece, (t if rentre and not piece else None)
        for e in nouveaux:
            if e == "part":
                if self.vide is not None:
                    return self.rate("Le vérin est parti alors qu'il n'y avait pas de pièce.")
            elif e == "rentre" and self.avec:
                self.n += 1
        self.etait = (c["VerinRentre"], c["PiecePresente"])
        if self.vide is not None and t - self.vide > 1:
            self.fait[1], self.vide = True, None
        self.fait[0] = self.fait[0] or self.n >= 2
        if bool(s["VoyantVert"]) == bool(pret):
            self.faux = 0
            self.on, self.off = self.on + (dt if pret else 0), self.off + (0 if pret else dt)
        else:
            self.faux += dt
            if self.faux > 0.4:
                self.on = self.off = 0
                self.fait[2] = False
                self.erreur = "H1 est allumé alors que la machine n'est pas prête." if s["VoyantVert"] else "La machine est prête, mais H1 est éteint."
        self.fait[2] = self.fait[2] or (self.on > 1 and self.off > 1)


class Automatique(Exercice):
    nom = "3. Marche automatique"
    but = "Commutateur sur AUTO : un appui sur S1 lance la production, et les cycles s'enchaînent tout seuls."
    regles = ["S3 = 1 : AUTO. Après un appui sur S1, le vérin recommence tant qu'il y a des pièces.", "S3 = 0 : MANU. Un appui, un cycle, comme avant.",
              "Si on repasse en MANU pendant un cycle, le cycle se termine, puis la machine s'arrête.", "Magasin vide : le vérin attend. Il repart tout seul quand on remplit."]
    criteres = ["5 cycles à la suite en AUTO, un seul appui", "Retour en MANU : le cycle finit, puis arrêt", "Magasin vide puis rempli : ça repart tout seul"]
    indices = ["Il y a deux mémoires : « la production est en marche » et « le vérin doit sortir ».", "La première se met à 1 avec S1 en AUTO. Qu'est-ce qui la remet à 0 ?",
               "La deuxième peut démarrer de deux façons : un appui, ou la production en marche avec une pièce."]

    def debut(self):
        self.n, self.manu, self.vide = 0, None, 0.0

    def suivre(self, p, t, c, s, nouveaux, dt):
        if "BpDepart" in self.monte:
            self.n, self.manu, self.vide = 0, None, 0.0
        if "ModeAuto" in self.tombe:
            self.manu = [None] if self.n and p.pos > 0.02 else None
        for e in nouveaux:
            if e == "part":
                if self.manu and self.manu[0] is not None:
                    return self.rate("La machine est repartie alors que le commutateur est sur MANU.")
                if self.vide > 1.2 and c["ModeAuto"]:
                    self.fait[2] = True
                self.vide = 0.0
            elif e == "demi-tour":
                return self.rate("Le vérin est rentré avant d'atteindre 1S2.")
            elif e == "rentre":
                if c["ModeAuto"]:
                    self.n += 1
                if self.manu:
                    self.manu[0] = t
        if self.manu and self.manu[0] is not None and t - self.manu[0] > 1.5:
            self.fait[1], self.manu = True, None
        if c["ModeAuto"] and self.n and p.piece is None and not p.magasin:
            self.vide += dt
        self.fait[0] = self.fait[0] or self.n >= 5


class ArretUrgence(Exercice):
    nom = "4. Arrêt d'urgence"
    but = "AU coupe tout. Après, rien ne repart sans réarmement."
    regles = ["AU est un contact NF : il vaut 1 quand tout va bien, 0 quand on a frappé dessus.", "Dès que AU tombe à 0 : plus de sortie du vérin, et H2 (rouge) s'allume.",
              "Quand on déverrouille AU, rien ne bouge, même si on appuie sur S1.", "Il faut réarmer avec S2. Ensuite S1 marche à nouveau et H2 est éteint.",
              "Sur une vraie machine, l'arrêt d'urgence coupe aussi l'énergie par un relais de sécurité câblé. Le programme seul ne suffit jamais."]
    criteres = ["AU pendant la sortie : 1Y1 retombe aussitôt", "H2 allumé pendant l'arrêt", "AU déverrouillé sans réarmer : S1 ne fait rien", "S2 puis S1 : la machine repart"]
    indices = ["Il te faut une mémoire « machine en défaut ».", "Elle se met à 1 quand ArretOK passe à 0. Quand a-t-elle le droit de revenir à 0 ?", "Toutes les conditions de sortie du vérin doivent regarder cette mémoire."]

    def debut(self):
        self.phase, self.tc, self.rouge, self.essai, self.arme = "marche", None, 0.0, None, None

    def suivre(self, p, t, c, s, nouveaux, dt):
        if "ArretOK" in self.tombe:
            self.phase, self.tc, self.rouge, self.essai, self.arme = "arret", (t if p.pos > 0.02 and self.sortait else None), 0.0, None, None
        self.sortait = bool(s["SortirVerin"])
        if self.phase == "marche":
            return
        if self.tc is not None and t - self.tc > 0.3:
            self.tc = None
            if s["SortirVerin"]:
                return self.rate("AU est enclenché, mais 1Y1 est resté à 1.")
            self.fait[0] = True
        if not c["ArretOK"]:
            self.rouge = self.rouge + dt if s["VoyantRouge"] else 0
            self.fait[1] = self.fait[1] or self.rouge > 0.5
            self.phase = "arret"
        elif self.phase == "arret":
            self.phase = "deverrouille"
        if self.phase == "deverrouille":
            if "part" in nouveaux:
                return self.rate("Le vérin est parti avant le réarmement.")
            if "BpDepart" in self.monte:
                self.essai = t
            if self.essai and t - self.essai > 0.8:
                self.fait[2], self.essai = True, None
            if "BpRearmement" in self.monte:
                self.phase = "rearme"
        elif self.phase == "rearme" and "rentre" in nouveaux:
            self.fait[3] = not s["VoyantRouge"] or self.fait[3]
            self.phase = "marche"
    sortait = False


class Panne(Exercice):
    nom = "5. Capteur en panne"
    but = "Le vérin sort, mais 1S2 ne répond pas. La machine doit s'en rendre compte toute seule."
    regles = ["Si 1S2 n'arrive pas 2 secondes après le début de la sortie, c'est un défaut : 1Y1 retombe.", "H2 clignote tant que le défaut n'est pas réarmé.",
              "Une fois la panne réparée, S2 efface le défaut. S1 relance un cycle normal.", "Crée la panne avec « Débrancher 1S2 » ou « Couper l'air »."]
    criteres = ["1Y1 retombe environ 2 s après", "H2 clignote", "Réparé, S2, S1 : un cycle complet"]
    indices = ["Un bloc TON compte le temps pendant qu'une condition reste vraie. Laquelle ?", "Le défaut est une mémoire, comme à l'exercice 4. Tu peux utiliser la même, ou une deuxième.",
               "Pour clignoter, deux temporisations peuvent se relancer l'une l'autre."]

    def debut(self):
        self.t1, self.defaut, self.ch, self.repare = None, False, [], 0

    def suivre(self, p, t, c, s, nouveaux, dt):
        panne = p.sans_air or p.capteur_coupe
        if "SortirVerin" in self.monte:
            self.t1 = t
        if panne and self.t1 is not None:
            d = t - self.t1
            if not s["SortirVerin"]:
                self.t1 = None
                if 1.5 <= d <= 3:
                    self.fait[0] = self.defaut = True
                    self.ch = []
                elif d > 0.3:
                    return self.rate(f"1Y1 est retombé au bout de {d:.1f} s. Il faut environ 2 s.".replace(".", ",", 1))
            elif d > 3.5:
                return self.rate("1S2 ne répond pas depuis plus de 3 secondes, et 1Y1 est toujours à 1.")
        if self.defaut:
            if "VoyantRouge" in self.monte | self.tombe:
                self.ch = [x for x in self.ch if t - x < 4] + [t]
            e = [b - a for a, b in zip(self.ch, self.ch[1:])]
            if len(e) >= 3 and all(0.1 <= x <= 1.5 for x in e[-3:]):
                self.fait[1] = True
            if not panne and "BpRearmement" in self.monte:
                self.repare = 1
            if self.repare and "rentre" in nouveaux and not panne:
                self.fait[2] = True


class Tri(Exercice):
    nom = "6. Trier les pièces"
    but = "B2 repère les pièces mauvaises. La soufflette doit les envoyer au rebut, et elles seules."
    regles = ["B2 passe à 1 quand une pièce mauvaise passe devant le contrôle.", "La soufflette 2Y1 est plus loin sur le tapis : la pièce y arrive environ 0,7 s après B2.",
              "Un jet court suffit. S'il dure trop longtemps, il emporte aussi la pièce suivante.", "Dans cet exercice, environ une pièce sur trois est mauvaise."]
    criteres = ["3 pièces mauvaises au rebut", "5 pièces bonnes dans le bac, sans aucune erreur"]
    taux = 0.35
    indices = ["Un bloc retarde un signal, un autre fabrique une impulsion de durée fixe. Les deux sont dans « Standard Function Blocks ».", "Regarde ce que fait TON, puis TP. L'un peut lancer l'autre.",
               "B2 est court : il retombe avant la fin du délai. Il faut garder l'information."]

    def debut(self):
        self.m = self.b = 0

    def suivre(self, p, t, c, s, nouveaux, dt):
        for e in nouveaux:
            if e == "soufflee-bonne":
                return self.rate("Une pièce bonne est partie au rebut.")
            if e == "bac-mauvaise":
                return self.rate("Une pièce mauvaise est arrivée dans le bac des bonnes.")
            self.m += e == "soufflee-mauvaise"
            self.b += e == "bac-bonne"
        self.fait = [self.m >= 3, self.b >= 5]


TOUS = [AllerRetour, PieceEtVoyant, Automatique, ArretUrgence, Panne, Tri]
