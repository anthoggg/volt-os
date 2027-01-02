"""Le son en direct : vrai micro → moteur → « Micro Volt », un micro virtuel que les applications voient comme un autre."""
import array, fcntl, os, subprocess, termios, threading, time
import numpy as np
from moteur import BLOC, FS, Moteur

SORTIE, MICRO = "volt_voix", "volt_micro"


def pactl(*a):
    try:
        r = subprocess.run(["pactl", *a], capture_output=True, text=True, timeout=6, env={**os.environ, "LC_ALL": "C"})
        return r.stdout.strip() if r.returncode == 0 else None
    except (OSError, subprocess.TimeoutExpired):
        return None


def attente(tuyau):
    """Octets qui attendent déjà dans un tuyau."""
    a = array.array("i", [0])
    fcntl.ioctl(tuyau.fileno(), termios.FIONREAD, a)
    return a[0]


def vrais_micros():
    """[(nom, description)] sans les réécoutes de haut-parleurs ni le micro virtuel."""
    l, nom = [], None
    for x in (pactl("list", "sources") or "").splitlines():
        x = x.strip()
        if x.startswith("Name: "):
            nom = x[6:]
        elif x.startswith("Description: ") and nom:
            if not nom.endswith(".monitor") and not nom.startswith("volt_"):
                l.append((nom, x[13:]))
            nom = None
    return l


class Direct:
    def __init__(self):
        self.moteur, self.verrou = Moteur(), threading.Lock()
        self.modules, self.ecoute, self.avant, self.p = [], None, None, None
        self.entree = self.sortie = 0.
        self.actif, self.erreur, self.essai = False, "", None
        self.pire = 0.
        self.sautes = 0

    def voix(self, nom, hauteur=1., gorge=1.):
        m = Moteur(nom, hauteur, gorge)               # un moteur neuf, échangé d'un coup : pas de bruit entre deux voix
        m.x, m.n, m.moy, m.f0, m.voise = self.moteur.x.copy(), len(self.moteur.x), self.moteur.moy, 0., False
        with self.verrou:
            self.moteur = m

    def demarrer(self, micro=None, par_defaut=True):
        if self.actif:
            return True
        self.nettoyer()
        d = pactl("get-default-source") or ""
        micros = [n for n, _ in vrais_micros()]
        source = micro if micro in micros else d if d in micros else (micros or [None])[0]
        if not source:
            self.erreur = "Aucun micro trouvé."
            return False
        a = pactl("load-module", "module-null-sink", f"sink_name={SORTIE}", f"rate={FS}", "channels=1", "channel_map=mono", "sink_properties='device.description=\"Sortie du modificateur de voix\"'")
        b = pactl("load-module", "module-remap-source", f"master={SORTIE}.monitor", f"source_name={MICRO}", "channels=1", "channel_map=mono", "source_properties='device.description=\"Micro Volt\"'")
        self.modules = [x for x in (b, a) if x]
        if not a or not b:
            self.erreur = "Le micro virtuel n'a pas pu être créé."
            self.nettoyer()
            return False
        if par_defaut:
            self.avant = d if d in micros else source
            pactl("set-default-source", MICRO)
        f = ["--raw", "--format=float32le", f"--rate={FS}", "--channels=1"]
        try:
            lit = subprocess.Popen(["parec", *f, "--latency-msec=5", "--client-name=Volt voix", f"--device={source}"], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, bufsize=0)
            ecrit = subprocess.Popen(["pacat", "--playback", *f, "--latency-msec=15", "--client-name=Volt voix", f"--device={SORTIE}"], stdin=subprocess.PIPE, stderr=subprocess.DEVNULL, bufsize=0)
            # Quelqu'un écoute toujours Micro Volt : sinon le système l'endort entre deux appels, et le début de l'appel est muet
            veille = subprocess.Popen(["parec", *f, "--client-name=Volt voix", f"--device={MICRO}"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        except OSError:
            self.erreur = "Il manque parec et pacat (paquet pulseaudio-utils)."
            self.nettoyer()
            return False
        self.p, self.actif, self.erreur = (lit, ecrit, veille), True, ""
        threading.Thread(target=self.boucle, args=(lit, ecrit), daemon=True).start()
        return True

    def boucle(self, lit, ecrit):
        n, reste = BLOC * 4, b""
        os.set_blocking(ecrit.stdin.fileno(), True)
        try:
            while self.actif:
                b = lit.stdout.read(n - len(reste))
                if not b:
                    break
                reste += b
                if len(reste) < n:
                    continue
                x, reste = np.frombuffer(reste, np.float32), b""
                if attente(lit.stdout) > 5 * n:       # le PC a pris du retard : on saute ce morceau pour ne pas le garder
                    self.sautes += 1
                    continue
                t = time.perf_counter()
                with self.verrou:
                    y = self.moteur.traiter(np.nan_to_num(x)).astype(np.float32)
                self.pire = max(self.pire * .999, time.perf_counter() - t)
                self.entree, self.sortie = max(float(np.abs(x).max()), self.entree * .9), max(float(np.abs(y).max()), self.sortie * .9)
                if self.essai is not None:
                    self.essai.append(y)
                if attente(ecrit.stdin) <= 2 * n:
                    ecrit.stdin.write(y.tobytes())
                else:
                    self.sautes += 1
        except (OSError, ValueError):
            pass
        if self.actif:
            self.erreur = "Le micro s'est arrêté."
            self.arreter()

    def ecouter(self, oui):
        """S'entendre : le micro virtuel rejoué dans le casque."""
        if self.ecoute:
            pactl("unload-module", self.ecoute)
            self.ecoute = None
        if oui and self.actif:
            self.ecoute = pactl("load-module", "module-loopback", f"source={MICRO}", "latency_msec=40", "source_dont_move=true")

    def essayer(self, duree, fin):
        """Enregistre en mémoire quelques secondes transformées, puis les rejoue."""
        def f():
            self.essai = []
            time.sleep(duree)
            l, self.essai = self.essai, None
            fin("rejoue")
            if l:
                try:
                    subprocess.run(["pacat", "--playback", "--raw", "--format=float32le", f"--rate={FS}", "--channels=1", "--client-name=Volt voix"], input=np.concatenate(l).tobytes(), timeout=duree + 6, stderr=subprocess.DEVNULL)
                except (OSError, subprocess.TimeoutExpired):
                    pass
            fin("fini")
        threading.Thread(target=f, daemon=True).start()

    def arreter(self):
        self.actif = False
        if self.p:
            for p in self.p:
                try:
                    p.kill()
                    p.wait(2)
                except (OSError, subprocess.TimeoutExpired):
                    pass
            self.p = None
        self.ecouter(False)
        if self.avant:
            pactl("set-default-source", self.avant)
            self.avant = None
        self.nettoyer()
        self.entree = self.sortie = 0.

    def nettoyer(self):
        """Retire aussi ce qu'un arrêt brutal aurait laissé."""
        for l in (pactl("list", "short", "modules") or "").splitlines():
            if f"sink_name={SORTIE}" in l or f"source_name={MICRO}" in l or f"source={MICRO}" in l:
                pactl("unload-module", l.split("\t")[0])
        self.modules = []
