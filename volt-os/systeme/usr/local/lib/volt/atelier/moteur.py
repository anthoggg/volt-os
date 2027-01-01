"""Réglages, projets câblés et automate OpenPLC (facultatif : l'Atelier a son propre automate)."""
import datetime, json, os, shutil, socket, subprocess, threading, time

import projets

IMAGE = "ghcr.io/autonomy-logic/openplc-runtime:v4.4.1"
EDITEUR = "/opt/openplc/OpenPLC-Editor.AppImage"
NOM = "openplc"
REGLAGES = os.path.expanduser("~/.config/volt/atelier.json")
PROJETS = os.path.expanduser("~/Projets/Automates")
PRISE = os.path.join(os.environ.get("XDG_RUNTIME_DIR", "/tmp"), "volt-poste.sock")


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
