"""L'Atelier sur le PC : ouvre la page dans sa propre fenêtre, range les projets, parle à OpenPLC et à Jarvis.
Tout reste sur ce PC : le serveur n'écoute que 127.0.0.1, et chaque demande doit montrer le jeton de la fenêtre."""
import http.server, json, os, re, secrets, shutil, signal, socket, subprocess, sys, threading, time

ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ICI)
import modbus, moteur

PAGE = os.path.join(ICI, "page")
PROFIL = os.path.expanduser("~/.local/share/volt/atelier-fenetre")
TYPES = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".webp": "image/webp", ".bin": "application/octet-stream", ".hdr": "application/octet-stream"}
JETON = secrets.token_urlsafe(24)
N_E, N_S = 10, 10
NVIDIA = {"__NV_PRIME_RENDER_OFFLOAD": "1", "__GLX_VENDOR_LIBRARY_NAME": "nvidia", "__EGL_VENDOR_LIBRARY_FILENAMES": "/usr/share/glvnd/egl_vendor.d/10_nvidia.json"}


def nvidia_la():
    return os.path.exists("/proc/driver/nvidia/version") and os.path.exists(NVIDIA["__EGL_VENDOR_LIBRARY_FILENAMES"])


class Atelier:
    def __init__(self):
        self.ilot, self.automate = modbus.Ilot(N_E, N_S), moteur.Automate()
        self.ilot.entrees[4] = 1                       # AU : contact NF
        self.sert, self.etat, self.ordres, self.verrou = False, {}, [], threading.Lock()
        self.fenetre, self.fini, self.relance = None, threading.Event(), False

    # --- OpenPLC, seulement si on le demande
    def openplc(self):
        if not self.sert:
            self.ilot.servir(5020)
            self.sert = True
        if os.path.exists(moteur.EDITEUR):
            moteur.preparer_projets()
        if self.automate.etat != "pret":
            self.automate.demarrer()

    # --- projets : des fichiers .volt dans Projets/Automates
    @staticmethod
    def chemin(nom):
        nom = str(nom).strip()
        if not nom or len(nom) > 80 or nom.startswith(".") or not re.fullmatch(r"[\w .-]+", nom):
            raise ValueError("nom de projet refusé")
        return os.path.join(moteur.PROJETS, nom + ".volt")

    def api(self, quoi, d):
        if quoi == "etat":
            return {"openplc": os.path.exists(moteur.EDITEUR) and bool(shutil.which("podman")), "nvidia": nvidia_la(), "carte": moteur.charger().get("carte", "")}
        if quoi == "prefs":
            r = moteur.charger()
            if d is None:
                return r.get("page", {})
            r["page"] = {k: d.get(k) for k in ("projet", "ex", "reussis", "qual", "mode", "dep", "arm") if k in d}
            moteur.enregistrer(r)
            return {}
        if quoi == "projets":
            os.makedirs(moteur.PROJETS, exist_ok=True)
            return sorted((f[:-5] for f in os.listdir(moteur.PROJETS) if f.endswith(".volt") and not f.startswith(".")), key=str.lower)
        if quoi == "lire":
            with open(self.chemin(d["nom"]), encoding="utf-8") as f:
                return json.load(f)
        if quoi == "ecrire":
            c = self.chemin(d["nom"])
            if not isinstance(d["projet"], dict):
                raise ValueError("projet illisible")
            os.makedirs(moteur.PROJETS, exist_ok=True)
            with open(c + ".part", "w", encoding="utf-8") as f:
                json.dump(d["projet"], f, ensure_ascii=False, indent=1)
            os.replace(c + ".part", c)
            return {}
        if quoi == "supprimer":
            c = self.chemin(d["nom"])
            if subprocess.run(["gio", "trash", c], capture_output=True).returncode:
                os.remove(c)
            return {}
        if quoi == "echange":
            with self.verrou:
                self.etat = d.get("etat") or {}
                o, self.ordres = self.ordres, []
            if d.get("mode") == "api":
                e = [int(bool(x)) for x in d.get("i", [])][:N_E]
                self.ilot.entrees[:len(e)] = e
            relie = self.ilot.relie()
            return {"q": list(self.ilot.sorties) if relie else [0] * N_S, "relie": relie, "api": {"pret": "automate prêt, aucun programme", "demarre": "l'automate démarre…", "absent": "OpenPLC n'est pas installé", "panne": "l'automate ne démarre pas"}.get(self.automate.etat, "non relié"), "ordres": o}
        if quoi == "openplc":
            self.openplc()
            return {}
        if quoi == "editeur":
            if not os.path.exists(moteur.EDITEUR):
                return {"ok": False, "detail": "OpenPLC n'est pas installé : Centre, puis « Ajouter OpenPLC à l'Atelier »."}
            self.openplc()
            subprocess.Popen(["volt-openplc"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
            return {"ok": True}
        if quoi == "carte":                            # "essai" : relance avec la carte NVIDIA, "oui" : elle affiche bien, "" : puce normale
            r = moteur.charger()
            r["carte"] = d.get("v") if d.get("v") in ("essai", "oui") else ""
            moteur.enregistrer(r)
            if r["carte"] != "oui":
                self.relance = True
                threading.Timer(.3, self.fermer_fenetre).start()
            return {}
        raise KeyError(quoi)

    # --- Jarvis : trois ordres connus, rien d'autre. C'est le programme de l'automate qui décide.
    def ecouter(self):
        try:
            if os.path.exists(moteur.PRISE):
                os.unlink(moteur.PRISE)
            s = socket.socket(socket.AF_UNIX)
            s.bind(moteur.PRISE)
            os.chmod(moteur.PRISE, 0o600)
            s.listen(4)
        except OSError:
            return
        while True:
            c, _ = s.accept()
            with c:
                try:
                    c.settimeout(2)
                    ordre, avant = c.recv(40).decode("ascii", "ignore").strip(), self.etat.get("part", 0)
                    if ordre in ("depart", "arret"):
                        with self.verrou:
                            self.ordres.append(ordre)
                        time.sleep(1.1 if ordre == "depart" else .4)
                    c.sendall(json.dumps({**self.etat, "parti": self.etat.get("part", 0) > avant}).encode())
                except OSError:
                    pass

    # --- la fenêtre : Firefox avec un profil à part, sans barre d'adresse
    def fermer_fenetre(self):
        if self.fenetre and self.fenetre.poll() is None:
            self.fenetre.terminate()

    def ouvrir(self, port):
        ff = next((x for x in (shutil.which(n) for n in ("firefox-esr", "firefox")) if x), None)
        if not ff:
            subprocess.run(["zenity", "--error", "--text=Firefox est nécessaire pour ouvrir l'Atelier."], stderr=subprocess.DEVNULL)
            return
        os.makedirs(os.path.join(PROFIL, "chrome"), exist_ok=True)
        prefs = {"toolkit.legacyUserProfileCustomizations.stylesheets": True, "browser.aboutwelcome.enabled": False, "browser.startup.homepage_override.mstone": "ignore", "browser.shell.checkDefaultBrowser": False, "datareporting.policy.dataSubmissionPolicyBypassNotification": True, "termsofuse.bypassNotification": True,
                 "browser.sessionstore.resume_from_crash": False, "browser.sessionstore.max_resumed_crashes": 0, "toolkit.startup.max_resumed_crashes": -1, "browser.tabs.inTitlebar": 0, "browser.warnOnQuit": False, "webgl.force-enabled": True, "browser.cache.disk.enable": False, "network.proxy.type": 0, "signon.rememberSignons": False,
                 "browser.download.useDownloadDir": True, "browser.toolbars.bookmarks.visibility": "never", "browser.privatebrowsing.vpnpromourl": "", "browser.translations.automaticallyPopup": False}
        with open(os.path.join(PROFIL, "user.js"), "w") as f:
            f.writelines(f"user_pref({json.dumps(k)}, {json.dumps(v)});\n" for k, v in prefs.items())
        with open(os.path.join(PROFIL, "chrome", "userChrome.css"), "w") as f:
            f.write("#navigator-toolbox{min-height:0!important;height:0!important;overflow:hidden!important;border:0!important;padding:0!important}#nav-bar,#TabsToolbar,#PersonalToolbar{visibility:collapse!important}#urlbar,#urlbar-container{display:none!important}#sidebar-main,#sidebar-box,#sidebar-splitter{display:none!important}\n")
        taille = os.path.join(PROFIL, "xulstore.json")
        if not os.path.exists(taille):                 # première ouverture : en grand
            with open(taille, "w") as f:
                json.dump({"chrome://browser/content/browser.xhtml": {"main-window": {"screenX": "0", "screenY": "0", "width": "1400", "height": "820", "sizemode": "maximized"}}}, f)
        while not self.fini.is_set():
            carte = moteur.charger().get("carte", "") if nvidia_la() else ""
            self.relance = False
            self.fenetre = subprocess.Popen([ff, "--no-remote", "--profile", PROFIL, "--class", "volt-atelier", "--name", "volt-atelier", f"http://127.0.0.1:{port}/index.html?jeton={JETON}" + ("&carte=essai" if carte == "essai" else "")],
                                            env={**os.environ, **(NVIDIA if carte else {})}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            if carte == "essai":                       # sans réponse de l'utilisateur, on revient à l'affichage normal
                try:
                    self.fenetre.wait(45)
                except subprocess.TimeoutExpired:
                    pass
                if moteur.charger().get("carte") == "essai":
                    self.api("carte", {"v": ""})
            self.fenetre.wait()
            if not self.relance:
                break


def classe(atelier):
    class Requete(http.server.BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def log_message(self, *a):
            pass

        def rendre(self, code, corps, genre="application/json"):
            self.send_response(code)
            self.send_header("Content-Type", genre)
            self.send_header("Content-Length", str(len(corps)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-Content-Type-Options", "nosniff")
            if genre.startswith("text/html"):
                self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self' blob: 'wasm-unsafe-eval'; worker-src blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' blob:; frame-ancestors 'none'")
                self.send_header("Referrer-Policy", "no-referrer")
            self.end_headers()
            self.wfile.write(corps)

        def permis(self):
            h = self.headers.get("Host", "")
            if h != f"127.0.0.1:{self.server.server_port}":
                self.rendre(403, b"refus")
                return False
            return True

        def traiter(self, d):
            if not secrets.compare_digest(self.headers.get("X-Jeton", ""), JETON):
                return self.rendre(403, b"refus")
            try:
                self.rendre(200, json.dumps(atelier.api(self.path[5:].split("?")[0], d), ensure_ascii=False).encode())
            except KeyError:
                self.rendre(404, b"demande inconnue")
            except (OSError, ValueError) as e:
                self.rendre(400, str(e).encode())

        def do_GET(self):
            if not self.permis():
                return
            if self.path.startswith("/api/"):
                return self.traiter(None)
            n = os.path.basename(self.path.split("?")[0]) or "index.html"
            f = os.path.join(PAGE, n)
            if not re.fullmatch(r"[\w.-]+", n) or n.startswith(".") or not os.path.isfile(f):
                return self.rendre(404, b"absent", "text/plain")
            with open(f, "rb") as q:
                self.rendre(200, q.read(), TYPES.get(os.path.splitext(n)[1], "application/octet-stream"))

        def do_POST(self):
            n = int(self.headers.get("Content-Length") or 0)
            if n > 8_000_000:
                self.close_connection = True
                return self.rendre(413, b"trop gros")
            corps = self.rfile.read(n)
            if not self.permis():
                return
            try:
                d = json.loads(corps or b"{}")
            except ValueError:
                return self.rendre(400, b"illisible")
            self.traiter(d if isinstance(d, dict) else {})
    return Requete


def deja_ouvert():
    try:
        with socket.socket(socket.AF_UNIX) as s:
            s.settimeout(1)
            s.connect(moteur.PRISE)
            s.sendall(b"etat")
            return bool(s.recv(10))
    except OSError:
        return False


def principal():
    if deja_ouvert():
        for c in (["wmctrl", "-x", "-a", "volt-atelier"], ["xdotool", "search", "--class", "volt-atelier", "windowactivate"]):
            if shutil.which(c[0]) and subprocess.run(c, capture_output=True).returncode == 0:
                return 0
        subprocess.run(["notify-send", "-i", "volt-atelier", "Atelier", "L'Atelier est déjà ouvert."], stderr=subprocess.DEVNULL)
        return 0
    a = Atelier()
    s = http.server.ThreadingHTTPServer(("127.0.0.1", int(os.environ.get("VOLT_PORT", "0"))), classe(a))
    s.daemon_threads = True
    threading.Thread(target=s.serve_forever, daemon=True).start()
    threading.Thread(target=a.ecouter, daemon=True).start()
    for q in (signal.SIGTERM, signal.SIGHUP, signal.SIGINT):
        signal.signal(q, lambda *_: (a.fini.set(), a.fermer_fenetre()))
    if "--sans-fenetre" in sys.argv:                   # pour les essais
        print(f"http://127.0.0.1:{s.server_port}/index.html?jeton={JETON}", flush=True)
        a.fini.wait()
    else:
        a.ouvrir(s.server_port)
    a.automate.arreter()
    if a.sert:
        a.ilot.arreter()
    try:
        os.unlink(moteur.PRISE)
    except OSError:
        pass
    return 0


if __name__ == "__main__":
    sys.exit(principal())
