"""Fait tourner le poste virtuel, le relie à l'automate OpenPLC et répond à Jarvis."""
import datetime, json, os, shutil, socket, subprocess, threading, time

import exercices, modbus, poste, projets

IMAGE = "ghcr.io/autonomy-logic/openplc-runtime:v4.4.1"
EDITEUR = "/opt/openplc/OpenPLC-Editor.AppImage"
NOM = "openplc"
REGLAGES = os.path.expanduser("~/.config/volt/atelier.json")
PROJETS = os.path.expanduser("~/Projets/Automates")
PRISE = os.path.join(os.environ.get("XDG_RUNTIME_DIR", "/tmp"), "volt-poste.sock")
E, S = [n for n, _, _ in poste.ENTREES], [n for n, _, _ in poste.SORTIES]


def charger():
    try:
        with open(REGLAGES, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return {}


def enregistrer(r):
    os.makedirs(os.path.dirname(REGLAGES), exist_ok=True)
    with open(REGLAGES + ".part", "w", encoding="utf-8") as f:
        json.dump(r, f, ensure_ascii=False)
    os.replace(REGLAGES + ".part", REGLAGES)


def preparer_projets(dossier=PROJETS, config=os.path.expanduser("~/.config/open-plc-editor")):
    """Crée les deux projets déjà câblés, sans jamais toucher à un projet qui existe, et les montre sur la page d'accueil de l'éditeur."""
    faits = []
    for langage, nom in (("ld", "Poste-Ladder"), ("st", "Poste-ST")):
        if not os.path.exists(os.path.join(dossier, nom)):
            projets.projet(dossier, nom, langage)
            faits.append(nom)
    liste = os.path.join(config, "User", "History", "projects.json")
    try:
        connus = json.load(open(liste, encoding="utf-8")) if os.path.exists(liste) else []
    except ValueError:
        return faits
    la = {p.get("path") for p in connus}
    m = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    plus = [{"name": n, "path": os.path.join(dossier, n), "projectFilePath": os.path.join(dossier, n, "project.json"), "createdAt": m, "lastOpenedAt": m}
            for n in ("Poste-Ladder", "Poste-ST") if os.path.join(dossier, n) not in la]
    if plus and (faits or not connus):
        os.makedirs(os.path.dirname(liste), exist_ok=True)
        with open(liste, "w", encoding="utf-8") as f:
            json.dump(connus + plus, f, indent=2)
    return faits


class Automate:
    """L'automate est un conteneur podman, sans droits d'administrateur. Il ne tourne que pendant que l'Atelier est ouvert."""
    def __init__(self):
        self.etat, self.detail = "attente", ""
        self.lance = False

    @staticmethod
    def podman(*a, delai=90):
        return subprocess.run(["podman", *a], capture_output=True, text=True, timeout=delai)

    @staticmethod
    def repond():
        try:
            socket.create_connection(("127.0.0.1", 8443), 0.5).close()
            return True
        except OSError:
            return False

    def demarrer(self):
        threading.Thread(target=self._demarrer, daemon=True).start()

    def _demarrer(self):
        if self.repond():
            self.etat = "pret"
            return
        if not shutil.which("podman") or not os.path.exists(EDITEUR):
            self.etat = "absent"
            return
        self.etat = "demarre"
        try:
            if self.podman("container", "exists", NOM).returncode == 0:
                r = self.podman("start", NOM)
            elif self.podman("image", "exists", IMAGE).returncode:
                self.etat = "absent"
                return
            else:
                r = self.podman("run", "-d", "--name", NOM, "--network", "host", "-v", "openplc-donnees:/var/run/runtime", IMAGE)
            self.lance = r.returncode == 0
            self.detail = r.stderr.strip()[-300:]
            for _ in range(60):
                if not self.lance or self.repond():
                    break
                time.sleep(1)
        except (OSError, subprocess.TimeoutExpired) as e:
            self.detail = str(e)
        self.etat = "pret" if self.repond() else "panne"

    def arreter(self):
        if self.lance:
            subprocess.Popen(["podman", "stop", "-t", "5", NOM], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)


class Moteur:
    def __init__(self, port=5020):
        self.poste, self.ilot = poste.Poste(), modbus.Ilot(len(E), len(S))
        self.ilot.entrees[E.index("ArretOK")] = 1
        self.ilot.servir(port)
        self.verrou, self.fini = threading.RLock(), False
        self.reglages = charger()
        self.reussis = set(self.reglages.get("reussis", []))
        self.choisir(min(self.reglages.get("exercice", 0), len(exercices.TOUS) - 1))
        self.journal, self.relie = [], False
        self.relacher = 0.0
        threading.Thread(target=self.tourner, daemon=True).start()
        threading.Thread(target=self.ecouter, daemon=True).start()

    # --- exercices
    def choisir(self, i):
        with self.verrou:
            self.numero, self.exo = i, exercices.TOUS[i]()
            self.poste.taux = self.exo.taux
            self.reglages["exercice"] = i
            enregistrer(self.reglages)

    def noter(self, quoi):
        self.journal.append((datetime.datetime.now().strftime("%H:%M:%S"), quoi))
        del self.journal[:-60]

    # --- la boucle
    def tourner(self):
        avant, gagne = time.monotonic(), None
        au, sans_air, coupe = False, False, False
        while not self.fini:
            time.sleep(0.01)
            m = time.monotonic()
            dt, avant = min(m - avant, 0.05), m
            with self.verrou:
                p = self.poste
                if self.relacher and m > self.relacher:
                    p.s1, self.relacher = False, 0.0
                relie = self.ilot.relie()
                if relie != self.relie:
                    self.relie = relie
                    self.noter("Automate relié" if relie else "Automate perdu : sorties à 0")
                sorties = dict(zip(S, self.ilot.sorties)) if relie else {}
                vus = p.evenements[-1] if p.evenements else None
                p.avancer(dt, sorties)
                for t, e in ([p.evenements[-1]] if p.evenements and p.evenements[-1] is not vus else []):
                    if e == "bac-mauvaise":
                        self.noter("Pièce mauvaise dans le bac des bonnes")
                    elif e == "soufflee-bonne":
                        self.noter("Pièce bonne envoyée au rebut")
                c = p.capteurs()
                self.ilot.entrees[:] = [int(bool(c[n])) for n in E]
                if p.au != au:
                    au = p.au
                    self.noter("Arrêt d'urgence" if au else "Arrêt d'urgence déverrouillé")
                if p.sans_air != sans_air or p.capteur_coupe != coupe:
                    sans_air, coupe = p.sans_air, p.capteur_coupe
                    self.noter("Panne : air coupé" if sans_air else "Panne : 1S2 débranché" if coupe else "Panne réparée")
                if relie:
                    self.exo.regarder(p, c, p.sorties, dt)
                    if self.exo.reussi and self.exo is not gagne:
                        gagne = self.exo
                        self.reussis.add(self.numero)
                        self.reglages["reussis"] = sorted(self.reussis)
                        enregistrer(self.reglages)
                        self.noter(f"Exercice {self.numero + 1} réussi")

    def appuyer(self, duree=0.3):
        with self.verrou:
            self.poste.s1, self.relacher = True, time.monotonic() + duree

    # --- Jarvis : trois ordres connus, rien d'autre
    def resume(self):
        with self.verrou:
            p = self.poste
            return {"relie": self.relie, "au": p.au, "auto": p.auto, "bonnes": sum(not x["mauvaise"] for x in p.bons), "melangees": sum(x["mauvaise"] for x in p.bons), "rebut": len(p.rebut),
                    "cadence": p.cadence(), "magasin": p.magasin, "panne": p.sans_air or p.capteur_coupe, "cycles": len(p.cycles), "exercice": self.exo.nom, "sorties": dict(p.sorties), "capteurs": {n: int(bool(x)) for n, x in p.capteurs().items()}}

    def ecouter(self):
        try:
            if os.path.exists(PRISE):
                os.unlink(PRISE)
            s = socket.socket(socket.AF_UNIX)
            s.bind(PRISE)
            os.chmod(PRISE, 0o600)
            s.listen(4)
        except OSError:
            return
        while not self.fini:
            c, _ = s.accept()
            with c:
                try:
                    c.settimeout(2)
                    ordre = c.recv(40).decode("ascii", "ignore").strip()
                    t0 = self.poste.t
                    if ordre == "depart":
                        self.appuyer()
                        time.sleep(0.8)
                    elif ordre == "arret":
                        with self.verrou:
                            self.poste.au = True
                    with self.verrou:
                        parti = any(t >= t0 and e == "part" for t, e in self.poste.evenements)
                    c.sendall(json.dumps({**self.resume(), "parti": parti}).encode())
                except OSError:
                    pass

    def arreter(self):
        self.fini = True
        self.ilot.arreter()
        try:
            os.unlink(PRISE)
        except OSError:
            pass
