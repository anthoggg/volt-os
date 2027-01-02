"""La Fabrique : des pièces 3D à imprimer, une carte à programmer en Python, et des projets qui réunissent les deux.
Tout reste sur ce PC : le serveur n'écoute que 127.0.0.1, et chaque demande doit montrer le jeton de la fenêtre."""
import functools, http.server, io, json, os, re, resource, secrets, shutil, signal, socket, subprocess, sys, threading, time, urllib.parse, zipfile

ICI = os.path.dirname(os.path.abspath(__file__))
PAGE, DONNEES = os.path.join(ICI, "page"), os.path.expanduser("~/.local/share/volt/fabrique")
PROFIL, PREFS = os.path.join(DONNEES, "fenetre"), os.path.join(DONNEES, "reglages.json")
PRISE = os.path.join(os.environ.get("XDG_RUNTIME_DIR") or DONNEES, "volt-fabrique.sock")
TYPES = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".webp": "image/webp"}
JETON = secrets.token_urlsafe(24)
NVIDIA = {"__NV_PRIME_RENDER_OFFLOAD": "1", "__GLX_VENDOR_LIBRARY_NAME": "nvidia", "__EGL_VENDOR_LIBRARY_FILENAMES": "/usr/share/glvnd/egl_vendor.d/10_nvidia.json"}
IMPRESSIONS, PROGRAMMES = os.path.expanduser("~/Impressions 3D"), os.path.expanduser("~/Projets/Carte")
STUDIO = "com.bambulab.BambuStudio"
COURT = lambda c: c.replace(os.path.expanduser("~") + "/", "")


def propre(nom, defaut):
    nom = re.sub(r"[^\w -]", "", str(nom)).strip()[:60]
    return nom if nom and not nom.startswith(".") else defaut


def limites():
    """Un programme qui s'emballe ne doit pas bloquer le PC."""
    resource.setrlimit(resource.RLIMIT_AS, (1 << 30, 1 << 30))
    resource.setrlimit(resource.RLIMIT_FSIZE, (10_000_000, 10_000_000))


@functools.cache
def bulle():
    """La commande qui isole un programme, ou rien si ce PC ne la permet pas."""
    if not shutil.which("bwrap"):
        return []
    c = ["bwrap", "--unshare-all", "--die-with-parent", "--new-session", "--proc", "/proc", "--dev", "/dev", "--tmpfs", "/tmp", "--clearenv", "--setenv", "LANG", "C.UTF-8"]
    for d in ("/usr", "/lib", "/lib64", "/bin", "/etc/ld.so.cache"):
        if os.path.exists(d):
            c += ["--ro-bind", os.path.realpath(d), d]
    try:
        if subprocess.run(c + ["/usr/bin/true"], capture_output=True, timeout=10).returncode == 0:
            return c
    except (OSError, subprocess.TimeoutExpired):
        pass
    print("isolement impossible : les programmes de la carte tournent sans lui", file=sys.stderr, flush=True)
    return []


def commande():
    """Le programme tourne à part : sans réseau et sans voir les dossiers, quand l'isolement est possible."""
    return bulle() + ["/usr/bin/python3", "-I", "-B", "-u", os.path.join(ICI, "carte", "lanceur.py")]


class Carte:
    """Le programme en cours : ce qu'il affiche et ce qu'il fait sur ses broches, numéroté pour que la page lise la suite."""
    def __init__(self):
        self.p, self.verrou, self.l, self.n = None, threading.Lock(), [], 0

    def noter(self, e):
        with self.verrou:
            self.n += 1
            self.l.append((self.n, e))
            del self.l[:-4000]

    def arreter(self):
        p, self.p = self.p, None
        if p and p.poll() is None:
            p.kill()
            p.wait()

    def lancer(self, code, modules, entrees):
        self.arreter()
        p = self.p = subprocess.Popen(commande(), stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace", preexec_fn=limites)
        p.stdin.write(json.dumps({"code": code, "modules": modules, "entrees": entrees}) + "\n")
        p.stdin.flush()
        with self.verrou:
            debut = self.n
        threading.Thread(target=self.ecouter, args=(p,), daemon=True).start()
        return {"depuis": debut}

    def ecouter(self, p):
        vite, t0 = 0, time.monotonic()
        for ligne in p.stdout:
            if p is not self.p:
                break
            vite += 1
            if time.monotonic() - t0 > 1:
                vite, t0 = 0, time.monotonic()
            if vite > 1500:                            # un « print » dans une boucle sans pause
                time.sleep(.02)
            try:
                self.noter(json.loads(ligne))
            except ValueError:
                self.noter({"p": ligne[:400]})
        p.wait()
        if p is self.p:
            self.noter({"fin": p.returncode})

    def entree(self, d):
        if self.p and self.p.poll() is None:
            try:
                self.p.stdin.write(json.dumps(d) + "\n")
                self.p.stdin.flush()
            except OSError:
                pass

    def suite(self, n):
        for _ in range(50):
            with self.verrou:
                l = [(i, e) for i, e in self.l if i > n]
            if l:
                break
            time.sleep(.01)
        return {"n": l[-1][0] if l else n, "l": [e for _, e in l], "vit": bool(self.p and self.p.poll() is None)}

    def essai(self, code, modules, scenario):
        """Joue le programme en temps accéléré, avec des gestes prévus d'avance, et rend tout ce qui s'est passé."""
        try:
            r = subprocess.run(commande(), input=json.dumps({"code": code, "modules": modules, "essai": scenario}) + "\n", capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=12, preexec_fn=limites)
        except subprocess.TimeoutExpired:
            return {"erreur": "Ton programme tourne en rond sans jamais s'arrêter ni attendre."}
        for ligne in reversed(r.stdout.splitlines()):
            if ligne.startswith('{"trace"'):
                return json.loads(ligne)
        return {"erreur": (r.stderr or r.stdout)[-400:] or "Le programme s'est arrêté d'un coup."}


class Fabrique:
    def __init__(self):
        self.fini, self.fenetre, self.carte = threading.Event(), None, Carte()

    def prefs(self):
        try:
            with open(PREFS, encoding="utf-8") as f:
                return json.load(f)
        except (OSError, ValueError):
            return {}

    def piece(self, nom, octets, ouvrir):
        with zipfile.ZipFile(io.BytesIO(octets)) as z:
            if "3D/3dmodel.model" not in z.namelist() or z.testzip():
                raise ValueError("ce n'est pas une pièce")
        os.makedirs(IMPRESSIONS, exist_ok=True)
        base, i = propre(nom, "Pièce"), 1
        n = base
        while os.path.exists(os.path.join(IMPRESSIONS, n + ".3mf")):
            i += 1
            n = f"{base} {i}"
        but = os.path.join(IMPRESSIONS, n + ".3mf")
        with open(but, "wb") as f:
            f.write(octets)
        studio = bool(shutil.which("flatpak")) and subprocess.run(["flatpak", "info", STUDIO], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0
        if ouvrir and studio:
            subprocess.Popen(["flatpak", "run", "--file-forwarding", STUDIO, "@@", but, "@@"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
        return {"ou": COURT(but), "fichier": but, "studio": studio}

    def api(self, quoi, d):
        if quoi == "prefs":
            return self.prefs()
        if quoi == "prefs-garder":
            if not isinstance(d, dict):
                raise ValueError("réglages illisibles")
            with open(PREFS + ".part", "w", encoding="utf-8") as f:
                json.dump(d, f, ensure_ascii=False)
            os.replace(PREFS + ".part", PREFS)
            return {}
        if quoi == "carte-lancer":
            return self.carte.lancer(str(d["code"]), d.get("modules") or [], d.get("entrees") or {})
        if quoi == "carte-arreter":
            self.carte.arreter()
            return {}
        if quoi == "carte-entree":
            self.carte.entree(d)
            return {}
        if quoi == "carte-suite":
            return self.carte.suite(int(d.get("n") or 0))
        if quoi == "carte-essai":
            return self.carte.essai(str(d["code"]), d.get("modules") or [], d["essai"])
        if quoi == "carte-thonny":
            os.makedirs(PROGRAMMES, exist_ok=True)
            but = os.path.join(PROGRAMMES, propre(d.get("nom"), "programme") + ".py")
            if os.path.exists(but):
                with open(but, encoding="utf-8", errors="replace") as f:
                    if f.read() != d["code"]:
                        shutil.copy2(but, but + ".avant")
            with open(but, "w", encoding="utf-8") as f:
                f.write(d["code"])
            th = shutil.which("thonny")
            if th:
                subprocess.Popen([th, but], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
            return {"ou": COURT(but), "thonny": bool(th)}
        raise KeyError(quoi)

    def ouvrir(self, port):
        ff = next((x for x in (shutil.which(n) for n in ("firefox-esr", "firefox")) if x), None)
        if not ff:
            subprocess.run(["zenity", "--error", "--text=Firefox est nécessaire pour ouvrir la Fabrique."], stderr=subprocess.DEVNULL)
            return
        os.makedirs(os.path.join(PROFIL, "chrome"), exist_ok=True)
        # Ce profil n'ouvre que cette page, qui ne parle qu'à ce PC : webcam et micro y sont permis, et ne s'allument que sur un bouton.
        prefs = {"toolkit.legacyUserProfileCustomizations.stylesheets": True, "browser.aboutwelcome.enabled": False, "browser.startup.homepage_override.mstone": "ignore", "browser.shell.checkDefaultBrowser": False, "datareporting.policy.dataSubmissionPolicyBypassNotification": True, "termsofuse.bypassNotification": True, "browser.sessionstore.resume_from_crash": False, "browser.sessionstore.max_resumed_crashes": 0, "toolkit.startup.max_resumed_crashes": -1, "browser.tabs.inTitlebar": 0, "browser.warnOnQuit": False, "webgl.force-enabled": True, "browser.cache.disk.enable": False, "network.proxy.type": 0, "signon.rememberSignons": False, "browser.toolbars.bookmarks.visibility": "never", "browser.translations.automaticallyPopup": False, "permissions.default.camera": 2, "permissions.default.microphone": 2, "media.autoplay.default": 0}
        with open(os.path.join(PROFIL, "user.js"), "w") as f:
            f.writelines(f"user_pref({json.dumps(k)}, {json.dumps(v)});\n" for k, v in prefs.items())
        with open(os.path.join(PROFIL, "chrome", "userChrome.css"), "w") as f:
            f.write("#navigator-toolbox{min-height:0!important;height:0!important;overflow:hidden!important;border:0!important;padding:0!important}#nav-bar,#TabsToolbar,#PersonalToolbar{visibility:collapse!important}#urlbar,#urlbar-container{display:none!important}#sidebar-main,#sidebar-box,#sidebar-splitter{display:none!important}")
        t = os.path.join(PROFIL, "xulstore.json")
        if not os.path.exists(t):
            with open(t, "w") as f:
                json.dump({"chrome://browser/content/browser.xhtml": {"main-window": {"screenX": "0", "screenY": "0", "width": "1400", "height": "820", "sizemode": "maximized"}}}, f)
        nv = os.path.exists("/proc/driver/nvidia/version") and os.path.exists(NVIDIA["__EGL_VENDOR_LIBRARY_FILENAMES"]) and carte_atelier()
        self.fenetre = subprocess.Popen([ff, "--no-remote", "--profile", PROFIL, "--class", "volt-fabrique", "--name", "volt-fabrique", f"http://127.0.0.1:{port}/index.html?jeton={JETON}"], env={**os.environ, **(NVIDIA if nv else {})}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        self.fenetre.wait()

    def fermer(self):
        self.carte.arreter()
        self.fini.set()
        if self.fenetre and self.fenetre.poll() is None:
            self.fenetre.terminate()


def carte_atelier():
    """La carte NVIDIA sert ici si elle a déjà été essayée et gardée dans l'Atelier."""
    try:
        with open(os.path.expanduser("~/.config/volt/atelier.json"), encoding="utf-8") as f:
            return json.load(f).get("carte") == "oui"
    except (OSError, ValueError):
        return False


def classe(g):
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
                self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' blob:; frame-ancestors 'none'")
                self.send_header("Referrer-Policy", "no-referrer")
            self.end_headers()
            self.wfile.write(corps)

        def permis(self, api):
            if self.headers.get("Host", "") != f"127.0.0.1:{self.server.server_port}" or api and not secrets.compare_digest(self.headers.get("X-Jeton", ""), JETON):
                self.close_connection = True
                self.rendre(403, b"refus")
                return False
            return True

        def repondre(self, f):
            try:
                self.rendre(200, json.dumps(f(), ensure_ascii=False).encode())
            except KeyError:
                self.rendre(404, b"demande inconnue")
            except (OSError, ValueError, zipfile.BadZipFile) as e:
                self.rendre(400, str(e).encode())

        def do_GET(self):
            u = urllib.parse.urlsplit(self.path)
            if not self.permis(u.path.startswith("/api/")):
                return
            if u.path.startswith("/api/"):
                return self.repondre(lambda: g.api(u.path[5:], None))
            n = os.path.basename(u.path) or "index.html"
            f = os.path.join(PAGE, n)
            if not re.fullmatch(r"[\w.-]+", n) or n.startswith(".") or not os.path.isfile(f):
                return self.rendre(404, b"absent", "text/plain")
            with open(f, "rb") as q:
                self.rendre(200, q.read(), TYPES.get(os.path.splitext(n)[1], "application/octet-stream"))

        def do_POST(self):
            u, n = urllib.parse.urlsplit(self.path), int(self.headers.get("Content-Length") or 0)
            if not self.permis(True):
                return
            if n > 80_000_000:
                self.close_connection = True
                return self.rendre(413, b"trop gros")
            corps, q = self.rfile.read(n), urllib.parse.parse_qs(u.query)
            if u.path == "/api/piece":
                return self.repondre(lambda: g.piece(q.get("nom", [""])[0], corps, q.get("ouvrir") == ["1"]))
            self.repondre(lambda: g.api(u.path[5:], json.loads(corps or b"{}")))
    return Requete


def principal():
    os.makedirs(DONNEES, mode=0o700, exist_ok=True)
    try:
        with socket.socket(socket.AF_UNIX) as s:
            s.connect(PRISE)
        for c in (["wmctrl", "-x", "-a", "volt-fabrique"], ["xdotool", "search", "--class", "volt-fabrique", "windowactivate"]):
            if shutil.which(c[0]) and subprocess.run(c, capture_output=True).returncode == 0:
                break
        return 0
    except OSError:
        pass
    if os.path.exists(PRISE):
        os.unlink(PRISE)
    une = socket.socket(socket.AF_UNIX)
    une.bind(PRISE)
    une.listen(2)
    g = Fabrique()
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), classe(g))
    s.daemon_threads = True
    threading.Thread(target=s.serve_forever, daemon=True).start()
    for q in (signal.SIGTERM, signal.SIGHUP, signal.SIGINT):
        signal.signal(q, lambda *_: g.fermer())
    if "--sans-fenetre" in sys.argv:                   # pour les essais
        print(f"http://127.0.0.1:{s.server_port}/index.html?jeton={JETON}", flush=True)
        g.fini.wait()
    else:
        g.ouvrir(s.server_port)
    os.unlink(PRISE)
    return 0


if __name__ == "__main__":
    sys.exit(principal())
