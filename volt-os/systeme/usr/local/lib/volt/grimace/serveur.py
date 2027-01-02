"""Grimace sur le PC : ouvre la page dans sa propre fenêtre, range les vidéos, ajoute le lecteur de visage si on le demande.
Tout reste sur ce PC : le serveur n'écoute que 127.0.0.1, et chaque demande doit montrer le jeton de la fenêtre."""
import hashlib, http.server, io, json, os, re, secrets, shutil, signal, socket, subprocess, sys, tarfile, threading, urllib.parse, urllib.request

ICI = os.path.dirname(os.path.abspath(__file__))
PAGE, DONNEES = os.path.join(ICI, "page"), os.path.expanduser("~/.local/share/volt/grimace")
PROFIL, LECTEUR = os.path.join(DONNEES, "fenetre"), os.path.join(DONNEES, "lecteur")
PRISE = os.path.join(os.environ.get("XDG_RUNTIME_DIR") or DONNEES, "volt-grimace.sock")
TYPES = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".wasm": "application/wasm"}
JETON = secrets.token_urlsafe(24)
NVIDIA = {"__NV_PRIME_RENDER_OFFLOAD": "1", "__GLX_VENDOR_LIBRARY_NAME": "nvidia", "__EGL_VENDOR_LIBRARY_FILENAMES": "/usr/share/glvnd/egl_vendor.d/10_nvidia.json"}
# Le lecteur de visage : MediaPipe, de Google (licence Apache 2.0). Versions et empreintes fixées ici : un fichier changé est refusé.
PAQUET = "https://registry.npmjs.org/@mediapipe/tasks-vision/-/tasks-vision-0.10.14.tgz"
MODELE = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
FICHIERS = {
    "vision_bundle.mjs": "e77f281f9619150d937023c355bae170e9120e3b9e43f1e23a2a7bee07197669",
    "vision_wasm_internal.js": "9440cf0cc0cea21800e31581ec32aeedcc5fbf9df4509796bbc7d3f99e52ab9c",
    "vision_wasm_internal.wasm": "f82a8e6c05e08a44cc9f9e7ec5f845935bcbb1b1500ebe8c2f4812fb4e2917dc",
    "face_landmarker.task": "64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff",
}


def bonne(nom, octets):
    return hashlib.sha256(octets).hexdigest() == FICHIERS[nom]


class Grimace:
    def __init__(self):
        self.fini, self.fenetre, self.charge, self.erreur, self.verrou = threading.Event(), None, None, "", threading.Lock()

    def pret(self):
        return all(os.path.isfile(os.path.join(LECTEUR, n)) for n in FICHIERS)

    def telecharger(self, url, debut, part):
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "volt-grimace"}), timeout=30) as r:
            total, l, n = int(r.headers.get("Content-Length") or 12_000_000), [], 0
            while b := r.read(65536):
                l.append(b)
                n += len(b)
                if n > 60_000_000:
                    raise ValueError("fichier trop gros")
                self.charge = min(.99, debut + part * n / total)
        return b"".join(l)

    def installer(self):
        try:
            os.makedirs(LECTEUR, exist_ok=True)
            tout = {}
            with tarfile.open(fileobj=io.BytesIO(self.telecharger(PAQUET, 0, .75))) as t:
                for m in t.getmembers():
                    n = os.path.basename(m.name)
                    if m.isfile() and n in FICHIERS:
                        tout[n] = t.extractfile(m).read()
            tout["face_landmarker.task"] = self.telecharger(MODELE, .75, .24)
            faux = [n for n in FICHIERS if n not in tout or not bonne(n, tout[n])]
            for n in faux:
                print(n, hashlib.sha256(tout.get(n, b"")).hexdigest(), file=sys.stderr, flush=True)
            if faux:
                raise ValueError(f"{faux[0]} n'est pas le fichier attendu")
            for n, b in tout.items():
                with open(os.path.join(LECTEUR, n + ".tmp"), "wb") as f:
                    f.write(b)
                os.replace(os.path.join(LECTEUR, n + ".tmp"), os.path.join(LECTEUR, n))
            self.erreur = ""
        except Exception as e:
            print("lecteur de visage :", e, file=sys.stderr, flush=True)
            self.erreur = "Le téléchargement n'a pas marché. Vérifie ta connexion, puis réessaie." if isinstance(e, OSError) else f"Téléchargement refusé : {e}."
        self.charge = None

    def garder(self, nom, octets):
        if not re.fullmatch(r"[\w-]{1,60}\.(mp4|webm|png|3mf)", nom):
            raise ValueError("nom refusé")
        quoi = "PICTURES" if nom.endswith(".png") else "VIDEOS"
        r = subprocess.run(["xdg-user-dir", quoi], capture_output=True, text=True).stdout.strip() if shutil.which("xdg-user-dir") else ""
        d = os.path.join(r or os.path.expanduser("~/Images" if quoi == "PICTURES" else "~/Vidéos"), "Grimace")
        if nom.endswith(".3mf"):
            d = os.path.expanduser("~/Impressions 3D")
        os.makedirs(d, exist_ok=True)
        base, ext = os.path.splitext(nom)
        fin = ".mp4" if ext == ".webm" and shutil.which("ffmpeg") else ext
        n, i = base, 1
        while os.path.exists(os.path.join(d, n + fin)):
            i += 1
            n = f"{base}-{i}"
        but = os.path.join(d, n + fin)
        if fin != ext:                                 # TikTok préfère le MP4
            brut = os.path.join(d, "." + n + ext)
            with open(brut, "wb") as f:
                f.write(octets)
            try:
                c = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", brut, "-vf", "fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", but], capture_output=True, text=True)
                if c.returncode:
                    but = os.path.join(d, n + ext)
                    os.replace(brut, but)
            finally:
                if os.path.exists(brut):
                    os.unlink(brut)
        else:
            with open(but, "wb") as f:
                f.write(octets)
        rendu = {"ou": but.replace(os.path.expanduser("~") + "/", ""), "fichier": but}
        if nom.endswith(".3mf"):                       # une figurine : on l'ouvre dans le logiciel de l'imprimante
            s = "com.bambulab.BambuStudio"
            rendu["studio"] = bool(shutil.which("flatpak")) and subprocess.run(["flatpak", "info", s], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0
            if rendu["studio"]:
                subprocess.Popen(["flatpak", "run", "--file-forwarding", s, "@@", but, "@@"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
        return rendu

    def api(self, quoi, d):
        if quoi == "suivi":
            return {"pret": self.pret(), "charge": self.charge, "erreur": self.erreur}
        if quoi == "suivi-installer":
            with self.verrou:
                if self.charge is None and not self.pret():
                    self.charge = 0
                    threading.Thread(target=self.installer, daemon=True).start()
            return {}
        raise KeyError(quoi)

    def ouvrir(self, port):
        ff = next((x for x in (shutil.which(n) for n in ("firefox-esr", "firefox")) if x), None)
        if not ff:
            subprocess.run(["zenity", "--error", "--text=Firefox est nécessaire pour ouvrir Grimace."], stderr=subprocess.DEVNULL)
            return
        os.makedirs(os.path.join(PROFIL, "chrome"), exist_ok=True)
        # Ce profil n'ouvre que cette page, qui ne parle qu'à ce PC : webcam et micro y sont permis, et ne s'allument que sur un bouton.
        prefs = {"toolkit.legacyUserProfileCustomizations.stylesheets": True, "browser.aboutwelcome.enabled": False, "browser.startup.homepage_override.mstone": "ignore", "browser.shell.checkDefaultBrowser": False, "datareporting.policy.dataSubmissionPolicyBypassNotification": True, "termsofuse.bypassNotification": True, "browser.sessionstore.resume_from_crash": False, "browser.sessionstore.max_resumed_crashes": 0, "toolkit.startup.max_resumed_crashes": -1, "browser.tabs.inTitlebar": 0, "browser.warnOnQuit": False, "webgl.force-enabled": True, "browser.cache.disk.enable": False, "network.proxy.type": 0, "signon.rememberSignons": False, "browser.toolbars.bookmarks.visibility": "never", "browser.translations.automaticallyPopup": False, "permissions.default.camera": 1, "permissions.default.microphone": 1, "media.autoplay.default": 0}
        with open(os.path.join(PROFIL, "user.js"), "w") as f:
            f.writelines(f"user_pref({json.dumps(k)}, {json.dumps(v)});\n" for k, v in prefs.items())
        with open(os.path.join(PROFIL, "chrome", "userChrome.css"), "w") as f:
            f.write("#navigator-toolbox{min-height:0!important;height:0!important;overflow:hidden!important;border:0!important;padding:0!important}#nav-bar,#TabsToolbar,#PersonalToolbar{visibility:collapse!important}#urlbar,#urlbar-container{display:none!important}#sidebar-main,#sidebar-box,#sidebar-splitter{display:none!important}")
        t = os.path.join(PROFIL, "xulstore.json")
        if not os.path.exists(t):
            with open(t, "w") as f:
                json.dump({"chrome://browser/content/browser.xhtml": {"main-window": {"screenX": "0", "screenY": "0", "width": "1400", "height": "820", "sizemode": "maximized"}}}, f)
        nv = os.path.exists("/proc/driver/nvidia/version") and os.path.exists(NVIDIA["__EGL_VENDOR_LIBRARY_FILENAMES"]) and carte_atelier()
        self.fenetre = subprocess.Popen([ff, "--no-remote", "--profile", PROFIL, "--class", "volt-grimace", "--name", "volt-grimace", f"http://127.0.0.1:{port}/index.html?jeton={JETON}"], env={**os.environ, **(NVIDIA if nv else {})}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        self.fenetre.wait()

    def fermer(self):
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
                self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self' blob: 'wasm-unsafe-eval'; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' blob:; frame-ancestors 'none'")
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
            except (OSError, ValueError) as e:
                self.rendre(400, str(e).encode())

        def do_GET(self):
            u = urllib.parse.urlsplit(self.path)
            if not self.permis(u.path.startswith("/api/")):
                return
            if u.path.startswith("/api/"):
                return self.repondre(lambda: g.api(u.path[5:], None))
            n = os.path.basename(u.path) or "index.html"
            f = os.path.join(LECTEUR if u.path.startswith("/mp/") else PAGE, n)
            if not re.fullmatch(r"[\w.-]+", n) or n.startswith(".") or not os.path.isfile(f):
                return self.rendre(404, b"absent", "text/plain")
            with open(f, "rb") as q:
                self.rendre(200, q.read(), TYPES.get(os.path.splitext(n)[1], "application/octet-stream"))

        def do_POST(self):
            u, n = urllib.parse.urlsplit(self.path), int(self.headers.get("Content-Length") or 0)
            if not self.permis(True):
                return
            if n > 600_000_000:
                self.close_connection = True
                return self.rendre(413, b"trop gros")
            corps = self.rfile.read(n)
            if u.path == "/api/garder":
                return self.repondre(lambda: g.garder(urllib.parse.parse_qs(u.query).get("nom", [""])[0], corps))
            self.repondre(lambda: g.api(u.path[5:], {}))
    return Requete


def principal():
    os.makedirs(DONNEES, mode=0o700, exist_ok=True)
    try:
        with socket.socket(socket.AF_UNIX) as s:
            s.connect(PRISE)
        for c in (["wmctrl", "-x", "-a", "volt-grimace"], ["xdotool", "search", "--class", "volt-grimace", "windowactivate"]):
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
    g = Grimace()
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
