"""La fenêtre du modificateur de voix. Rien n'est enregistré sur le disque, à part le dernier personnage choisi."""
import json, os, signal, socket, sys, threading
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gi
for n, v in (("Gtk", "3.0"), ("Gdk", "3.0")):
    gi.require_version(n, v)
from gi.repository import Gdk, GLib, Gtk, Pango
import direct
from moteur import VOIX

REGLAGES = os.path.expanduser("~/.config/volt/voix.json")
PRISE = os.path.join(os.environ.get("XDG_RUNTIME_DIR") or os.path.expanduser("~/.cache"), "volt-voix.sock")
SIGNES = {"normal": "🙂", "soldat": "🪖", "mage": "🧙", "raleur": "😤", "masque": "🎭", "geant": "🗿", "souris": "🐭", "ecureuil": "🐿️", "helium": "🎈", "robot": "🤖", "demon": "👹", "martien": "👽", "fantome": "👻", "radio": "📻", "talkie": "📟", "presentateur": "🎙️", "salle": "⛪", "sousleau": "🫧"}
CSS = b"""
window{background:#211d2b;color:#f6f2f8}
label{color:#f6f2f8}.sous{color:#b9afc6;font-size:13px}.grand{font-size:21px;font-weight:700}
.voix{background:#2f2a3c;border:2px solid #2f2a3c;border-radius:14px;padding:10px 8px;box-shadow:none;text-shadow:none}.voix:hover{background:#3b3549}.voix.on{background:#ffcf4a;border-color:#ffcf4a}.voix.on label{color:#211d2b}
.signe{font-size:28px}.nom{font-weight:700;font-size:14px}
.fort{background:#ffcf4a;border:0;border-radius:12px;padding:10px 20px;box-shadow:none;text-shadow:none}.fort label{color:#211d2b;font-weight:700;font-size:16px}.fort.marche{background:#ff6b5e}
.simple{background:#3b3549;border:0;border-radius:12px;padding:9px 16px;box-shadow:none;text-shadow:none}.simple:checked{background:#f6f2f8}.simple:checked label{color:#211d2b}
.aide{background:#2f2a3c;border-radius:12px;padding:10px 14px}
scale trough{background:#4a4359;min-height:6px;border-radius:3px}scale highlight{background:#ffcf4a;border-radius:3px}scale slider{background:#f6f2f8;border:0;min-width:18px;min-height:18px;box-shadow:none}
levelbar trough{background:#3b3549;border:0;border-radius:4px;min-height:8px;padding:0}levelbar block.filled{background:#67d28b;border:0;border-radius:4px}levelbar block.empty{background:transparent;border:0}
combobox button{background:#3b3549;border:0;border-radius:10px;box-shadow:none;text-shadow:none}combobox cellview,combobox *{color:#f6f2f8}menu,menu *{color:#211d2b}
"""


def style(e, cl):
    for c in cl.split():
        e.get_style_context().add_class(c)
    return e


def L(t, cl="", x=0):
    e = Gtk.Label(label=t, xalign=x)
    e.set_line_wrap(True)
    e.set_line_wrap_mode(Pango.WrapMode.WORD)
    if x == .5:
        e.set_justify(Gtk.Justification.CENTER)
    return style(e, cl)


def boite(v=True, e=8, *enfants):
    b = Gtk.Box(orientation=Gtk.Orientation.VERTICAL if v else Gtk.Orientation.HORIZONTAL, spacing=e)
    for x in enfants:
        b.pack_start(x, False, False, 0)
    return b


class Fenetre(Gtk.Window):
    def __init__(self, voix=None, active=False):
        super().__init__(title="Modificateur de voix")
        self.set_default_size(960, 700)
        self.set_icon_name("volt-voix")
        self.d, self.boutons, self.attente = direct.Direct(), {}, 0
        try:
            with open(REGLAGES, encoding="utf-8") as f:
                self.r = json.load(f)
        except (OSError, ValueError):
            self.r = {}
        self.nom = voix if voix in VOIX else self.r.get("voix") if self.r.get("voix") in VOIX else "robot"
        self.add(self.corps())
        self.choisir(self.nom, self.r.get("hauteur", 0) if not voix else 0, self.r.get("gorge", 0) if not voix else 0)
        self.connect("destroy", self.quitter)
        GLib.timeout_add(60, self.niveaux)
        if active:
            GLib.idle_add(self.basculer)

    def corps(self):
        self.marche = style(Gtk.Button(label="Activer"), "fort")
        self.marche.connect("clicked", lambda *_: self.basculer())
        self.etat = L("Éteint. Les autres entendent ta vraie voix.", "sous")
        haut = boite(False, 14)
        haut.pack_start(boite(True, 2, L("Modificateur de voix", "grand"), self.etat), True, True, 0)
        haut.pack_end(self.marche, False, False, 0)
        self.nv = [Gtk.LevelBar() for _ in range(2)]
        for n in self.nv:
            n.set_hexpand(True)
        jauge = boite(False, 10, L("Ton micro", "sous"))
        jauge.pack_start(self.nv[0], True, True, 0)
        jauge.pack_start(L("Ce qu'ils entendent", "sous"), False, False, 0)
        jauge.pack_start(self.nv[1], True, True, 0)
        g = Gtk.FlowBox(homogeneous=True, min_children_per_line=6, max_children_per_line=6, selection_mode=Gtk.SelectionMode.NONE, row_spacing=8, column_spacing=8)
        for k, (nom, aide, _) in VOIX.items():
            b = style(Gtk.Button(), "voix")
            b.add(boite(True, 2, L(SIGNES[k], "signe", .5), L(nom, "nom", .5)))
            b.set_tooltip_text(aide)
            b.connect("clicked", lambda _, k=k: self.choisir(k))
            g.add(b)
            self.boutons[k] = b
        for c in g.get_children():
            c.set_can_focus(False)
        s = Gtk.ScrolledWindow(hscrollbar_policy=Gtk.PolicyType.NEVER)
        s.add(g)
        self.regles = []
        rg = Gtk.Grid(column_spacing=14, row_spacing=2)
        for i, (t, a, b) in enumerate((("Plus grave", "Plus aigu", "hauteur"), ("Plus grand", "Plus petit", "gorge"))):
            e = Gtk.Scale.new_with_range(Gtk.Orientation.HORIZONTAL, -12, 12, 1)
            e.set_draw_value(False)
            e.set_hexpand(True)
            e.add_mark(0, Gtk.PositionType.BOTTOM, None)
            e.connect("value-changed", lambda *_: self.regler())
            rg.attach(L(t, "sous"), 0, i, 1, 1)
            rg.attach(e, 1, i, 1, 1)
            rg.attach(L(a, "sous"), 2, i, 1, 1)
            self.regles.append(e)
        self.ec = style(Gtk.ToggleButton(label="M'écouter (avec un casque)"), "simple")
        self.ec.connect("toggled", lambda b: self.entendre(b.get_active()))
        self.es = style(Gtk.Button(label="Essayer 4 secondes"), "simple")
        self.es.connect("clicked", lambda *_: self.essayer())
        self.mi = Gtk.ComboBoxText()
        self.mi.append("", "Micro habituel du PC")
        for n, t in direct.vrais_micros():
            self.mi.append(n, t[:46])
        self.mi.set_active_id(self.r.get("micro", "")) or self.mi.set_active_id("")
        bas = boite(False, 10, self.es, self.ec)
        bas.pack_end(self.mi, False, False, 0)
        aide = style(boite(True, 4, L("En appel : active ici, puis ouvre Discord, WhatsApp Web ou Messenger. Si on ne t'entend pas changer, choisis « Micro Volt » dans les réglages audio de l'appli."), L("Garde cette fenêtre ouverte ou réduite pendant l'appel. Les appels passés avec le téléphone ne peuvent pas être modifiés.", "sous")), "aide")
        t = boite(True, 12, haut, jauge)
        t.pack_start(s, True, True, 0)
        for x in (rg, bas, aide):
            t.pack_start(x, False, False, 0)
        t.set_border_width(18)
        return t

    def choisir(self, k, h=0, g=0):
        self.nom = k
        for n, b in self.boutons.items():
            (b.get_style_context().add_class if n == k else b.get_style_context().remove_class)("on")
        for e, v in zip(self.regles, (h, g)):
            e.set_value(v)
        self.regler()
        self.dire()

    def regler(self):
        if self.attente:
            GLib.source_remove(self.attente)
        self.attente = GLib.timeout_add(70, self._regler)

    def _regler(self):
        self.attente = 0
        h, g = (e.get_value() for e in self.regles)
        self.d.voix(self.nom, 2 ** (h / 12), 2 ** (g / 24))
        self.garder()
        return False

    def dire(self):
        nom, aide, _ = VOIX[self.nom]
        self.etat.set_text(f"Allumé : {nom}. {aide}." if self.d.actif else self.d.erreur or "Éteint. Les autres entendent ta vraie voix.")
        self.marche.set_label("Arrêter" if self.d.actif else "Activer")
        (self.marche.get_style_context().add_class if self.d.actif else self.marche.get_style_context().remove_class)("marche")

    def basculer(self, oui=None):
        if oui is None:
            oui = not self.d.actif
        if oui != self.d.actif:
            if oui:
                self.d.demarrer(self.mi.get_active_id() or None)
            else:
                self.ec.set_active(False)
                self.d.arreter()
        self.dire()
        return False

    def entendre(self, oui):
        if oui and not self.d.actif:
            self.basculer(True)
        self.d.ecouter(oui)

    def essayer(self):
        if not self.d.actif:
            self.basculer(True)
        if not self.d.actif:
            return
        self.es.set_sensitive(False)
        self.es.set_label("Parle maintenant…")

        def suite(q):
            self.es.set_label("Écoute…" if q == "rejoue" else "Essayer 4 secondes")
            self.es.set_sensitive(q == "fini")
            return False
        self.d.essayer(4, lambda q: GLib.idle_add(suite, q))

    def niveaux(self):
        for n, v in zip(self.nv, (self.d.entree, self.d.sortie)):
            n.set_value(min(1., v * 1.3))
        if not self.d.actif and self.marche.get_label() == "Arrêter":
            self.dire()
        return True

    def garder(self):
        try:
            os.makedirs(os.path.dirname(REGLAGES), exist_ok=True)
            with open(REGLAGES, "w", encoding="utf-8") as f:
                json.dump({"voix": self.nom, "hauteur": self.regles[0].get_value(), "gorge": self.regles[1].get_value(), "micro": self.mi.get_active_id() or ""}, f)
        except OSError:
            pass

    def ordre(self, t):
        """Reçu d'une autre commande : le nom d'une voix, « marche », « arret » ou « montre »."""
        if t in VOIX:
            self.choisir(t)
            self.basculer(True)
        elif t in ("marche", "arret"):
            self.basculer(t == "marche")
        else:
            self.present()
        return False

    def quitter(self, *_):
        self.garder()
        self.d.arreter()
        Gtk.main_quit()


def principal():
    import unicodedata
    a = " ".join(sys.argv[1:]).lower()
    a = "".join(c for c in unicodedata.normalize("NFD", a) if unicodedata.category(c) != "Mn").strip()
    for k, (n, _, _) in VOIX.items():
        if a and a != k and a == "".join(c for c in unicodedata.normalize("NFD", n.lower()) if unicodedata.category(c) != "Mn").replace("le ", "").replace("la ", "").replace("l'", ""):
            a = k
    if a and a not in VOIX and a not in ("marche", "arret", "etat"):
        print("Voix connues :", ", ".join(VOIX))
        return 1
    try:
        with socket.socket(socket.AF_UNIX) as s:
            s.connect(PRISE)
            s.sendall((a or "montre").encode())
            if a == "etat":
                print(s.recv(600).decode())
        return 0
    except OSError:
        pass
    if a in ("arret", "etat"):
        return 0
    try:
        os.unlink(PRISE)
    except OSError:
        pass
    p = socket.socket(socket.AF_UNIX)
    p.bind(PRISE)
    os.chmod(PRISE, 0o600)
    p.listen(3)
    Gdk.set_program_class("volt-voix")
    c = Gtk.CssProvider()
    c.load_from_data(CSS)
    Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), c, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION)
    f = Fenetre(a if a in VOIX else None, bool(a))
    f.show_all()

    def ecouter():
        while True:
            q, _ = p.accept()
            with q:
                o = q.recv(40).decode("ascii", "ignore")
                if o == "etat":
                    q.sendall(json.dumps({"voix": f.nom, "actif": f.d.actif, "entree": round(f.d.entree, 3), "sortie": round(f.d.sortie, 3), "calcul_ms": round(f.d.pire * 1000, 2), "sautes": f.d.sautes, "erreur": f.d.erreur}, ensure_ascii=False).encode())
                else:
                    GLib.idle_add(f.ordre, o)
    threading.Thread(target=ecouter, daemon=True).start()
    for s in (signal.SIGTERM, signal.SIGINT, signal.SIGHUP):
        GLib.unix_signal_add(GLib.PRIORITY_HIGH, s, lambda: f.destroy() or False)
    Gtk.main()
    os.unlink(PRISE)
    return 0


if __name__ == "__main__":
    sys.exit(principal())
