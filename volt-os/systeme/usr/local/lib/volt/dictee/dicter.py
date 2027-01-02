"""La dictée : tu parles, le texte s'écrit là où est le curseur, corrigé. Le son reste en mémoire sur ce PC, puis il est oublié.
Reconnaissance : Whisper, celui de Jarvis. Correction : celle du correcteur (les mots inconnus ne sont pas touchés)."""
import os, re, signal, socket, subprocess, sys, threading, time, unicodedata
sys.path[:0] = ["/usr/local/lib/volt/jarvis", "/usr/local/lib/volt/correcteur"]
import gi
for n, v in (("Gtk", "3.0"), ("Gdk", "3.0")):
    gi.require_version(n, v)
from gi.repository import Gdk, GLib, Gtk, Pango

PRISE = os.path.join(os.environ.get("XDG_RUNTIME_DIR") or os.path.expanduser("~/.cache"), "volt-dictee.sock")
TERMINAUX = ("terminal", "xterm", "konsole", "tilix", "kitty", "alacritty")
REPOS = 600                                           # secondes gardé en mémoire après la dictée, pour repartir tout de suite
CSS = b"""
window{background:#1d2430;border-radius:14px}label{color:#f3f6fa}.petit{color:#a9b6c6;font-size:13px}.etat{font-weight:700;font-size:16px}
button{background:#36425a;color:#fff;border:0;border-radius:10px;padding:6px 14px;box-shadow:none;text-shadow:none}button label{color:#fff}
levelbar trough{background:#36425a;border:0;border-radius:4px;min-height:8px;padding:0}levelbar block.filled{background:#5ad19a;border:0;border-radius:4px}levelbar block.empty{background:transparent;border:0}
"""


def net(t):
    t = "".join(c for c in unicodedata.normalize("NFD", t.lower().replace("œ", "oe")) if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9 ]+", " ", t).strip()


SIGNES = [(r"\s*,?\s*\bpoint d['’ ]interrogation\b[.,!?]*", " ?"), (r"\s*,?\s*\bpoint d['’ ]exclamation\b[.,!?]*", " !"), (r"\s*,?\s*\bdeux[- ]points\b[.,:]*", " :"), (r"\s*,?\s*\bpoint[- ]virgule\b[.,;]*", " ;"),
          (r"[\s,.]*\b(?:ouvre|ouvrez|ouvrir) (?:les |des )?guillemets\b[.,]*\s*", " « "), (r"[\s,.]*\b(?:ferme|fermez|fermer) (?:les |des )?guillemets\b[.,]*", " »"), (r"[\s,.]*\bouvre (?:la )?parenthèse\b[.,]*\s*", " ("), (r"[\s,.]*\bferme (?:la )?parenthèse\b[.,]*", ")")]


def decouper(t):
    """La phrase entendue → une suite d'actions : ("texte", …), ("ligne", 1 ou 2), ("efface", ""), ("tout", ""), ("fin", "")."""
    q = net(t)
    if re.fullmatch(r"(?:fin|stop|arrete|arreter|termine)(?: de)?(?: la)? dictee|j ai fini(?: la dictee)?|stop", q):
        return [("fin", "")]
    if re.fullmatch(r"(?:e+f+aces?|et face|effacer?s?|i\.? ?f\.? ?s|effect)", q):          # un mot tout seul s'entend mal
        return [("efface", "")]
    if re.fullmatch(r"(?:efface|supprime|annule)(?: ca| la phrase| la derniere phrase| ce que je viens de dire)?", q):
        return [("efface", "")]
    if re.fullmatch(r"(?:efface|supprime)(?: tout| toute la dictee)", q):
        return [("tout", "")]
    for a, b in SIGNES:
        t = re.sub(a, b, t, flags=re.I)
    l = []
    for x in re.split(r"[\s,]*\b(à la ligne|nouvelle ligne|retour à la ligne|nouveau paragraphe)\b(?!\s+(?:\d|de |du |des |un\b|une\b|deux\b|trois\b|quatre\b|cinq\b|six\b|sept\b|huit\b|neuf\b|dix\b|où |qui ))[.,;:!?]*\s*", t, flags=re.I):
        k = net(x)
        if k in ("a la ligne", "nouvelle ligne", "retour a la ligne", "nouveau paragraphe"):
            l.append(("ligne", 2 if "paragraphe" in k else 1))
        elif x.strip(" ,"):
            x = re.sub(r"\s{2,}", " ", x.strip(" ,"))
            l.append(("texte", x[0].upper() + x[1:] if l or not t.startswith(x) else x))
    if l and l[-1][0] == "texte" and re.search(r"[\s,.]+(?:fin|stop)(?: de)?(?: la)? dictée[.!]?$", l[-1][1], re.I):
        l[-1] = ("texte", re.sub(r"[\s,.]+(?:fin|stop)(?: de)?(?: la)? dictée[.!]?$", ".", l[-1][1], flags=re.I))
        l.append(("fin", ""))
    return l


def x(*a, entree=None):
    try:
        return subprocess.run(a, input=entree, capture_output=True, timeout=5).stdout
    except (OSError, subprocess.TimeoutExpired):
        return b""


class Ecrire:
    """Écrit dans la fenêtre active, comme un collage, puis remet ce qu'il y avait à coller."""
    def __init__(self):
        self.faits = []                               # longueurs écrites, pour « efface »

    def terminal(self):
        c = x("xdotool", "getactivewindow", "getwindowclassname").decode("utf-8", "ignore").lower()
        return any(t in c for t in TERMINAUX)

    def ecrire(self, t):
        term = self.terminal()
        if term:                                      # dans un terminal, un retour à la ligne lancerait la commande
            t = t.replace("\n", " ")
        avant = x("xclip", "-o", "-selection", "clipboard")
        texte = not avant or b"UTF8_STRING" in x("xclip", "-o", "-selection", "clipboard", "-t", "TARGETS")
        self.coller(t.encode())
        x("xdotool", "key", "--clearmodifiers", "ctrl+shift+v" if term else "ctrl+v")
        time.sleep(.35)
        if texte:
            self.coller(avant)
        self.faits.append(len(t))

    @staticmethod
    def coller(b):
        try:
            p = subprocess.Popen(["xclip", "-selection", "clipboard"], stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            p.communicate(b, timeout=3)
        except (OSError, subprocess.TimeoutExpired):
            pass

    def effacer(self, tout=False):
        n = sum(self.faits) if tout else self.faits[-1] if self.faits else 0
        self.faits = [] if tout else self.faits[:-1]
        if n:
            x("xdotool", "key", "--clearmodifiers", "--delay", "4", "--repeat", str(min(n, 1200)), "BackSpace")


class Dictee(Gtk.Window):
    def __init__(self):
        super().__init__(title="Dictée")
        self.set_decorated(False)
        self.set_keep_above(True)
        self.stick()
        self.set_accept_focus(False)
        self.set_focus_on_map(False)
        self.set_skip_taskbar_hint(True)
        self.set_type_hint(Gdk.WindowTypeHint.NOTIFICATION)
        self.set_default_size(460, -1)
        self.etat = Gtk.Label(xalign=0)
        self.etat.get_style_context().add_class("etat")
        self.mot = Gtk.Label(xalign=0, label="Parle normalement. Dis « à la ligne », « efface » ou « fin de la dictée ».")
        self.mot.get_style_context().add_class("petit")
        self.mot.set_line_wrap(True)
        self.mot.set_ellipsize(Pango.EllipsizeMode.END)
        self.mot.set_lines(2)
        self.nv = Gtk.LevelBar()
        fin = Gtk.Button(label="Terminer")
        fin.connect("clicked", lambda *_: self.arreter())
        h = Gtk.Box(spacing=12)
        h.pack_start(self.etat, True, True, 0)
        h.pack_end(fin, False, False, 0)
        b = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=8, border_width=14)
        for e in (h, self.nv, self.mot):
            b.pack_start(e, False, False, 0)
        self.add(b)
        b.show_all()
        self.connect("delete-event", lambda *_: self.arreter() or True)
        self.oreille = self.correcteur = None
        self.marche, self.minuteur, self.plume = False, 0, Ecrire()

    def place(self):
        d = Gdk.Display.get_default()
        m = (d.get_primary_monitor() or d.get_monitor(0)).get_workarea()
        l, h = self.get_size()
        self.move(m.x + (m.width - l) // 2, m.y + m.height - h - 24)

    def dire(self, etat, mot=None):
        def f():
            self.etat.set_text(etat)
            if mot is not None:
                self.mot.set_text(mot)
            return False
        GLib.idle_add(f)

    def basculer(self):
        self.arreter() if self.marche else self.demarrer()
        return False

    def demarrer(self):
        if self.minuteur:
            GLib.source_remove(self.minuteur)
            self.minuteur = 0
        self.marche, self.plume = True, Ecrire()
        self.etat.set_text("J'arrive…" if not self.oreille else "Je t'écoute")
        self.show()
        self.place()
        threading.Thread(target=self.boucle, daemon=True).start()

    def arreter(self):
        self.marche = False
        self.hide()
        if not self.minuteur:
            self.minuteur = GLib.timeout_add_seconds(REPOS, Gtk.main_quit)

    def transcrire(self, son):
        """Whisper, avec les mots de la dictée en tête : « efface » et « à la ligne » sont courts et s'entendent mal."""
        seg, _ = self.oreille.whisper.transcribe(son, language="fr", beam_size=5, condition_on_previous_text=False, without_timestamps=True, hotwords="Efface. À la ligne. Nouveau paragraphe. Fin de la dictée. Point d'interrogation.")
        t = " ".join(s.text.strip() for s in seg if s.no_speech_prob < .7).strip()
        return "" if re.search(r"(?i)sous-titr|amara\.org|merci d'avoir regard", t) else t

    def boucle(self):
        try:
            if not self.oreille:
                from voix import Oreille
                o = Oreille()
                o.charger()
                self.oreille = o
                try:
                    import moteur
                    self.correcteur = moteur.Moteur()
                    self.corrige = moteur.corriger_tout
                except Exception as e:
                    print("correcteur absent :", e, file=sys.stderr)
        except Exception as e:
            print("dictée :", e, file=sys.stderr)
            self.dire("La reconnaissance de la voix ne démarre pas", "Ouvre le Centre, puis réinstalle Jarvis.")
            self.marche = False
            return
        while self.marche:
            self.dire("Je t'écoute")
            son = self.oreille.ecouter(lambda: self.marche, lambda v: GLib.idle_add(self.nv.set_value, v) and None, patience=25, maximum=28, silence=.75)
            if son is None:
                if self.marche and not vrai_micro():
                    self.dire("Aucun micro trouvé", "Vérifie que le micro n'est pas coupé (touche F4 ou réglages du son).")
                    time.sleep(3)
                continue
            self.dire("J'écris…")
            t = self.transcrire(son)
            if not t:
                continue
            for k, v in decouper(t):
                if k == "fin":
                    GLib.idle_add(self.arreter)
                    return
                if k in ("efface", "tout"):
                    self.plume.effacer(k == "tout")
                    self.dire("Je t'écoute", "Effacé.")
                elif k == "ligne":
                    self.plume.ecrire("\n" * v)
                else:
                    if self.correcteur:
                        try:
                            v = self.corrige(v, self.correcteur.verifier, 12)[0]
                        except Exception as e:
                            print("correction :", e, file=sys.stderr)
                    self.plume.ecrire(v + " ")
                    self.dire("Je t'écoute", v)


def vrai_micro():
    from voix import sources
    return bool(sources()[1])


def principal():
    ordre = sys.argv[1] if len(sys.argv) > 1 else "bascule"
    try:
        with socket.socket(socket.AF_UNIX) as s:
            s.connect(PRISE)
            s.sendall(ordre.encode())
        return 0
    except OSError:
        pass
    if ordre != "bascule":
        return 0
    try:
        os.unlink(PRISE)
    except OSError:
        pass
    p = socket.socket(socket.AF_UNIX)
    p.bind(PRISE)
    os.chmod(PRISE, 0o600)
    p.listen(3)
    Gdk.set_program_class("volt-dictee")
    c = Gtk.CssProvider()
    c.load_from_data(CSS)
    Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), c, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION)
    f = Dictee()

    def ecouter():
        while True:
            q, _ = p.accept()
            with q:
                o = q.recv(20).decode("ascii", "ignore")
            GLib.idle_add({"arret": lambda: f.arreter() or False, "quitte": lambda: Gtk.main_quit() or False}.get(o, f.basculer))
    threading.Thread(target=ecouter, daemon=True).start()
    for s in (signal.SIGTERM, signal.SIGINT, signal.SIGHUP):
        GLib.unix_signal_add(GLib.PRIORITY_HIGH, s, lambda: Gtk.main_quit() or False)
    f.demarrer()
    Gtk.main()
    f.marche = False
    os.unlink(PRISE)
    os._exit(0)                                       # sans attendre le micro


if __name__ == "__main__":
    sys.exit(principal())
