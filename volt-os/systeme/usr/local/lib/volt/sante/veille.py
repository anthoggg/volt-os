"""Surveillance légère : une lecture toutes les 5 secondes, une alerte seulement si ça dure. Garde un résumé par minute pendant 3 jours."""
import json, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mesures as M

JEU = os.path.expanduser("~/.config/volt/jeu")      # présent pendant le mode jeu
REGLAGES = os.path.expanduser("~/.config/volt/sante.json")
VERROU = os.path.join(os.environ.get("XDG_RUNTIME_DIR", "/tmp"), "volt-sante.pid")


def reglages():
    try:
        with open(REGLAGES, encoding="utf-8") as f:
            return {"alertes": True, **json.load(f)}
    except (OSError, ValueError):
        return {"alertes": True}


def regler(**k):
    r = {**reglages(), **k}
    os.makedirs(os.path.dirname(REGLAGES), exist_ok=True)
    with open(REGLAGES, "w", encoding="utf-8") as f:
        json.dump(r, f)


def tourne():
    try:
        p = int(open(VERROU).read())
        return b"veille" in open(f"/proc/{p}/cmdline", "rb").read()
    except (OSError, ValueError):
        return False


class Veille:
    """Dit quoi alerter. Séparée de l'affichage pour pouvoir l'essayer."""
    def __init__(self, mes=None, dire=None):
        self.m, self.dire = mes or M.Mesures(), dire or self.notifier
        self.depuis, self.dit, self.frein = {}, {}, None

    @staticmethod
    def notifier(titre, texte):
        subprocess.Popen(["notify-send", "-i", "volt-sante", "-u", "critical" if os.path.exists(JEU) else "normal", "-t", "15000", "-a", "Santé du PC", titre, texte], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    def coupable(self, mem=False):
        self.m.programmes()
        time.sleep(2)
        p = [x for x in self.m.programmes() if x[0] not in ("Santé du PC",)]
        if mem:
            p.sort(key=lambda x: -x[2])
            return f"{p[0][0]} ({M.virgule(p[0][2] / 1000)} Go)" if p else "?"
        return " et ".join(f"{n} ({x:.0f} %)" for n, x, _ in p[:2] if x > 4) or "plusieurs programmes"

    def dure(self, cle, vrai, sec, t, pause=1800):
        """Vrai une seule fois quand la condition tient depuis « sec » secondes, puis silence pendant « pause »."""
        if not vrai:
            self.depuis.pop(cle, None)
            return False
        if t - self.depuis.setdefault(cle, t) < sec or t - self.dit.get(cle, -1e9) < pause:
            return False
        self.dit[cle] = t
        return True

    def regarder(self, m, t):
        if self.dure("chaud", m["temp"] is not None and m["temp"] >= 95, 30, t):
            self.dire(f"Ton PC chauffe : {m['temp']:.0f} °C", f"Ce qui travaille : {self.coupable()}. Surélève l'arrière du PC et dégage les grilles.")
        if self.dure("cpu", m["cpu"] >= 92 and not os.path.exists(JEU), 90, t):   # en jeu, c'est normal. La chaleur, elle, prévient toujours
            self.dire("Ton PC est à fond depuis 1 min 30", f"Ce qui travaille : {self.coupable()}.")
        if self.dure("mem", m["mem"] >= 93 or (m["mem"] >= 85 and m["attente_memory"] >= 15), 15, t, 900):
            self.dire("Il n'y a presque plus de mémoire", f"Le plus gros : {self.coupable(True)}. Ferme ce que tu n'utilises pas.")
        if self.dure("disque", m["libre"] < 5, 60, t, 86400):
            self.dire("Le disque est presque plein", f"Il reste {m['libre_go']:.0f} Go.")
        nv = m["nv"] or {}
        if self.dure("nvidia", (nv.get("temp") or 0) >= 87, 30, t):
            self.dire(f"La carte NVIDIA chauffe : {nv['temp']:.0f} °C", "Baisse la qualité du jeu, ou surélève l'arrière du PC.")


def principal():
    if tourne():
        return
    with open(VERROU, "w") as f:
        f.write(str(os.getpid()))
    os.nice(10)
    v, l = Veille(), []
    os.makedirs(M.ETAT, exist_ok=True)
    while True:
        time.sleep(5)
        m, t = v.m.lire(carte=False), time.monotonic()
        # un trou dans le temps, c'est une mise en veille : on repart de zéro
        if l and m["t"] - l[-1]["t"] > 30:
            v.depuis.clear()
            l = []
        l.append(m)
        if reglages()["alertes"]:
            v.regarder(m, t)
        if len(l) >= 12:
            T = [x["temp"] for x in l if x["temp"] is not None]
            r = {"t": int(m["t"]), "cpu": round(sum(x["cpu"] for x in l) / len(l), 1), "cpu_max": round(max(x["cpu"] for x in l)), "temp": round(sum(T) / len(T), 1) if T else None, "temp_max": round(max(T)) if T else None, "mem": round(m["mem"], 1)}
            l = []
            with open(M.JOURNAL, "a") as f:
                f.write(json.dumps(r) + "\n")
            if os.path.getsize(M.JOURNAL) > 600_000:
                with open(M.JOURNAL) as f:
                    garde = f.readlines()[-4320:]
                with open(M.JOURNAL + ".part", "w") as f:
                    f.writelines(garde)
                os.replace(M.JOURNAL + ".part", M.JOURNAL)


if __name__ == "__main__":
    principal()
