"""Le grand écran de Jarvis : une page affichée dans sa propre fenêtre.
Tout reste sur ce PC : le serveur n'écoute que 127.0.0.1, et chaque demande doit montrer le jeton de la fenêtre."""
import http.server, json, os, queue, re, secrets, shutil, subprocess, sys, threading, time
from urllib.parse import unquote

import actions, journee, memoire, pieces, reglages

PAGE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "page")
PROFIL = os.path.expanduser("~/.local/share/volt/jarvis-fenetre")
TYPES = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8"}
PREFS = {"toolkit.legacyUserProfileCustomizations.stylesheets": True, "browser.aboutwelcome.enabled": False, "browser.startup.homepage_override.mstone": "ignore", "browser.shell.checkDefaultBrowser": False,
         "datareporting.policy.dataSubmissionPolicyBypassNotification": True, "termsofuse.bypassNotification": True, "browser.sessionstore.resume_from_crash": False, "browser.sessionstore.max_resumed_crashes": 0,
         "toolkit.startup.max_resumed_crashes": -1, "browser.tabs.inTitlebar": 0, "browser.warnOnQuit": False, "webgl.force-enabled": True, "browser.cache.disk.enable": False, "network.proxy.type": 0,
         "signon.rememberSignons": False, "browser.toolbars.bookmarks.visibility": "never", "browser.privatebrowsing.vpnpromourl": "", "browser.translations.automaticallyPopup": False,
         "full-screen-api.warning.timeout": 0, "full-screen-api.transition-duration.enter": "0 0", "full-screen-api.transition-duration.leave": "0 0"}
CSS = ("#navigator-toolbox{min-height:0!important;height:0!important;overflow:hidden!important;border:0!important;padding:0!important}#nav-bar,#TabsToolbar,#PersonalToolbar{visibility:collapse!important}"
       "#urlbar,#urlbar-container{display:none!important}#sidebar-main,#sidebar-box,#sidebar-splitter{display:none!important}\n")


class Ecran:
    """maitre : la fenêtre de Jarvis. Elle sait dire(texte), toucher(), taire(), petit(), fermer(), choisir(cle, valeur)."""

    def __init__(self, maitre):
        self.maitre, self.jeton, self.serveur, self.fenetre = maitre, secrets.token_urlsafe(24), None, None
        self.clients, self.etat, self.panneau, self.fil, self.dernier = [], "charge", None, [], 0
        self.verrou = threading.Lock()

    # --- vers la page
    def pousser(self, **m):
        if m["t"] == "etat":
            self.etat = m["v"]
        elif m["t"] in ("moi", "jarvis", "source"):
            if m["t"] == "jarvis" and not m.get("neuf", True) and self.fil and self.fil[-1]["t"] == "jarvis":
                self.fil[-1]["v"] += m["v"]
            else:
                self.fil = (self.fil + [dict(m)])[-30:]
        elif m["t"] == "niveau":       # 25 fois par seconde au plus
            if time.monotonic() - self.dernier < .04 and m["v"]:
                return
            self.dernier = time.monotonic()
        ligne = json.dumps(m, ensure_ascii=False).encode() + b"\n"
        for q in list(self.clients):
            try:
                q.put_nowait(ligne)
            except queue.Full:
                pass

    def montrer(self, nom, d):
        """Un panneau. Si le grand écran est fermé, il l'ouvre, et la page trouvera le panneau en arrivant."""
        if nom in ("demonter", "remonter") and not self.clients:
            return
        self.panneau = {"t": "panneau", "nom": nom, **d}
        if self.clients:
            self.pousser(**self.panneau)
            self.panneau = None
        else:
            self.ouvrir()

    # --- la fenêtre : Firefox avec un profil à part, sans barre d'adresse
    def ouvert(self):
        return bool(self.fenetre and self.fenetre.poll() is None)

    def servir(self):
        if not self.serveur:
            self.serveur = http.server.ThreadingHTTPServer(("127.0.0.1", int(os.environ.get("VOLT_PORT", "0"))), classe(self))
            self.serveur.daemon_threads = True
            self.serveur.handle_error = lambda *_: None     # une page fermée en pleine demande n'est pas une panne
            threading.Thread(target=self.serveur.serve_forever, daemon=True).start()
        return f"http://127.0.0.1:{self.serveur.server_port}/index.html?jeton={self.jeton}"

    def ouvrir(self):
        if self.ouvert():
            self.devant()
            return True
        ff = next((x for x in (shutil.which(n) for n in ("firefox-esr", "firefox")) if x), None)
        if not ff or not os.path.isfile(os.path.join(PAGE, "app.js")):
            return False
        adresse = self.servir()
        os.makedirs(os.path.join(PROFIL, "chrome"), mode=0o700, exist_ok=True)
        with open(os.path.join(PROFIL, "user.js"), "w") as f:
            f.writelines(f"user_pref({json.dumps(k)}, {json.dumps(v)});\n" for k, v in PREFS.items())
        with open(os.path.join(PROFIL, "chrome", "userChrome.css"), "w") as f:
            f.write(CSS)
        taille = os.path.join(PROFIL, "xulstore.json")
        if not os.path.exists(taille):
            with open(taille, "w") as f:
                json.dump({"chrome://browser/content/browser.xhtml": {"main-window": {"screenX": "0", "screenY": "0", "width": "1400", "height": "820", "sizemode": "maximized"}}}, f)
        self.fenetre = subprocess.Popen([ff, "--no-remote", "--profile", PROFIL, "--class", "volt-jarvis", "--name", "volt-jarvis", adresse], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        threading.Thread(target=self._attendre, args=(self.fenetre,), daemon=True).start()
        return True

    def _attendre(self, f):
        f.wait()
        if f is self.fenetre:
            self.fenetre = None
            self.maitre.ecran_ferme()

    def devant(self):
        for c in (["wmctrl", "-x", "-a", "volt-jarvis"], ["xdotool", "search", "--class", "volt-jarvis", "windowactivate"]):
            if shutil.which(c[0]) and subprocess.run(c, capture_output=True).returncode == 0:
                return

    def fermer(self):
        f, self.fenetre = self.fenetre, None
        if f and f.poll() is None:
            f.terminate()

    # --- demandes de la page
    def api(self, quoi, d):
        m = self.maitre
        if quoi == "debut":
            p, self.panneau = self.panneau, None
            return {"etat": self.etat, "fil": self.fil[-8:], "panneau": p, "prenom": reglages.prenom(), "reglages": {k: reglages.lire(k) for k in ("voix", "appel", "internet", "grand", "souvenirs", "ville")}}
        if quoi == "meteo":
            return actions.previsions() or {}
        if quoi == "dire":
            t = str(d.get("v", "")).strip()[:600]
            if t:
                m.dire(t)
            return {}
        if quoi == "anglais":
            v = str(d.get("v", ""))
            if not re.fullmatch(r"fin|revision|theme:[a-z]{3,12}|niveau:[1-3]|lecon:(\d{1,2}|suite)|dire:(repete|traduis)", v):
                raise ValueError("demande refusée")
            m.choix_cours(v)
            return {}
        if quoi in ("toucher", "taire", "petit", "fermer"):
            getattr(m, quoi)()
            return {}
        if quoi == "reglage":
            cle, v = d.get("cle"), d.get("v")
            if cle == "ville" and isinstance(v, str):
                reglages.ecrire("ville", v.strip()[:80])
                return actions.previsions() or {}
            if cle not in ("voix", "appel", "internet", "grand", "souvenirs") or not isinstance(v, bool):
                raise ValueError("réglage refusé")
            m.choisir(cle, v)
            return {}
        if quoi == "lue":
            actions.nb_blocs = int(d.get("nb", 0))
            return {}
        if quoi == "pieces":
            return pieces.liste()
        if quoi == "memoire":
            return memoire.tout()
        if quoi == "effacer":
            if d.get("quoi") not in ("tout", "echange", "fait"):
                raise ValueError("demande refusée")
            memoire.effacer(d["quoi"], d.get("t", 0))
            return memoire.tout()
        if quoi == "rappel":
            journee.enlever(float(d["t"]))
            return journee.brief()
        if quoi == "objectif":
            journee.objectif_fait()
            return journee.brief()
        raise KeyError(quoi)


def classe(ecran):
    class Requete(http.server.BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def log_message(self, *a):
            pass

        def rendre(self, code, corps, genre="application/json"):
            self.send_response(code)
            self.send_header("Content-Type", genre)
            self.send_header("Content-Length", str(len(corps)))
            self.entetes(genre)
            self.wfile.write(corps)

        def entetes(self, genre):
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-Content-Type-Options", "nosniff")
            if genre.startswith("text/html"):
                self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'none'; form-action 'none'; base-uri 'none'")
                self.send_header("Referrer-Policy", "no-referrer")
            self.end_headers()

        def permis(self, jeton=False):
            """Seule notre fenêtre a le jeton. Un site ouvert dans un navigateur ne peut donc rien demander à Jarvis."""
            ok = self.headers.get("Host", "") == f"127.0.0.1:{self.server.server_port}" and (not jeton or secrets.compare_digest(self.headers.get("X-Jeton", "").encode(), ecran.jeton.encode()))
            if not ok:
                self.close_connection = True
                self.rendre(403, b"refus", "text/plain")
            return ok

        def do_GET(self):
            n = self.path.split("?")[0]
            if n in ("/flux", "/piece") or n.startswith("/api/"):
                if not self.permis(True):
                    return
                if n == "/flux":
                    return self.flux()
                if n == "/piece":
                    try:
                        return self.rendre(200, pieces.contenu(unquote(self.headers.get("X-Piece", ""))), "application/octet-stream")
                    except (KeyError, OSError):
                        return self.rendre(404, b"absent", "text/plain")
                return self.traiter(n[5:], {})
            if not self.permis():
                return
            n = os.path.basename(n) or "index.html"
            f = os.path.join(PAGE, n)
            if not re.fullmatch(r"[\w-]+\.(html|js|css)", n) or not os.path.isfile(f):
                return self.rendre(404, b"absent", "text/plain")
            with open(f, "rb") as q:
                self.rendre(200, q.read(), TYPES[os.path.splitext(n)[1]])

        def flux(self):
            q = queue.Queue(400)
            ecran.clients.append(q)
            self.close_connection = True
            self.send_response(200)
            self.send_header("Content-Type", "application/x-ndjson")
            self.send_header("Connection", "close")
            self.entetes("")
            try:
                self.wfile.write(json.dumps({"t": "etat", "v": ecran.etat}).encode() + b"\n")
                while True:
                    try:
                        ligne = q.get(timeout=10)
                    except queue.Empty:
                        ligne = b"{\"t\":\"la\"}\n"
                    self.wfile.write(ligne)
                    self.wfile.flush()
            except OSError:
                pass
            finally:
                ecran.clients.remove(q)

        def traiter(self, quoi, d):
            try:
                self.rendre(200, json.dumps(ecran.api(quoi, d), ensure_ascii=False).encode())
            except KeyError:
                self.rendre(404, b"demande inconnue", "text/plain")
            except (OSError, ValueError, TypeError) as e:
                self.rendre(400, str(e).encode(), "text/plain")

        def do_POST(self):
            n = int(self.headers.get("Content-Length") or 0)
            if n > 100_000:
                self.close_connection = True
                return self.rendre(413, b"trop gros", "text/plain")
            corps = self.rfile.read(n)
            if not self.permis(True):
                return
            try:
                d = json.loads(corps or b"{}")
            except ValueError:
                return self.rendre(400, b"illisible", "text/plain")
            self.traiter(self.path.removeprefix("/api/"), d if isinstance(d, dict) else {})
    return Requete



class Essai:
    """Un faux maître, pour essayer la page sans voix ni modèle de langage : python3 ecran.py --essai"""

    def __init__(self):
        self.ecran = Ecran(self)
        actions.afficher = lambda n, d: None if n in ("grand", "petit") else self.ecran.montrer(n, d)
        import anglais
        self.lecon = actions.cours = anglais.Cours(self)

    def json(self, messages, schema, limite=0):
        """Une fausse réponse du modèle, pour essayer la page du cours d'anglais."""
        if "anglais" in schema["properties"]:
            return {"anglais": "I have to replace the sensor."}
        return {"correction": "I went to work yesterday and I fixed a machine.", "erreur": "Au passé, « go » devient « went » et « fix » devient « fixed ».", "reponse": "Well done! What was the problem with the machine?", "traduction": "Bravo ! Quel était le problème avec la machine ?"}

    def _cours(self, suite):
        for genre, x in suite:
            if genre == "panneau":
                self.ecran.montrer("anglais", {"cours": x})
            else:
                self.ecran.pousser(t="source" if genre == "source" else "jarvis", v=re.sub(r"[{}]", "", x), neuf=True)
        self.ecran.pousser(t="etat", v="ecoute" if self.lecon.actif else "pret")

    def choix_cours(self, v):
        self._cours(self.lecon.repondre(v[5:], "fr") if v.startswith("dire:") else self.lecon.choisir(v))

    def dire(self, t):
        e = self.ecran
        if self.lecon.actif:
            e.pousser(t="moi", v=t)
            return self._cours(self.lecon.repondre(t))
        e.pousser(t="moi", v=t)
        e.pousser(t="etat", v="reflechit")

        def suite():
            time.sleep(.5)
            c = actions.comprendre(t)
            r = c[1] if c and c[0] == "dire" else actions.executer(*c, lambda x: e.pousser(t="jarvis", v=x, neuf=True)) if c else "Je n'ai pas de modèle de langage dans cet essai."
            memoire.noter(t, r, c[0] if c else "")
            e.pousser(t="etat", v="parle")
            for i, mot in enumerate(r.split(" ")):
                e.pousser(t="jarvis", v=(" " if i else "") + mot, neuf=not i)
                e.pousser(t="niveau", v=.3 + .5 * ((i * 7) % 5) / 5)
                time.sleep(.06)
            e.pousser(t="etat", v="pret")
            if self.lecon.prevu:
                self._cours(self.lecon.ouvrir())
        threading.Thread(target=suite, daemon=True).start()

    def toucher(self):
        self.ecran.pousser(t="etat", v="pret" if self.ecran.etat == "ecoute" else "ecoute")

    def taire(self):
        self.ecran.pousser(t="etat", v="pret")

    def choisir(self, cle, v):
        reglages.ecrire(cle, v)

    def petit(self):
        print("petit", flush=True)

    fermer = ecran_ferme = petit


if __name__ == "__main__" and "--essai" in sys.argv:
    a = Essai()
    print(a.ecran.servir(), flush=True)
    a.ecran.pousser(t="etat", v="pret")
    a.ecran.pousser(t="jarvis", v=f"Bonjour {reglages.prenom()}. À votre service.", neuf=True)
    threading.Event().wait()
