"""La fenêtre du correcteur. Le texte n'est jamais gardé : seul le nombre de fautes de chaque famille l'est, pour voir ses progrès."""
import datetime, html, json, os, queue, subprocess, sys, threading, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gi
for n, v in (("Gtk", "3.0"), ("Gdk", "3.0")):
    gi.require_version(n, v)
from gi.repository import Gdk, Gio, GLib, Gtk, Pango
import astuces, moteur

COMPTE = os.path.expanduser("~/.local/share/volt/correcteur.json")
TERMINAUX = ("terminal", "xterm", "konsole", "tilix", "kitty", "alacritty")
CSS = b"""
window{background:#f1f4f8;color:#17212e}
.entete{background:#131d31;padding:0 14px}.entete label{color:#fff;font-weight:700;font-size:16px}
.entete button{background:none;border:0;border-radius:0;box-shadow:none;color:#b7c6d8;padding:13px 14px;border-bottom:3px solid transparent;text-shadow:none}.entete button label{color:inherit;font-weight:400;font-size:14px}
.entete button:checked{color:#fff;border-bottom-color:#5aaeff}.entete button:checked label{font-weight:700}
.carte{background:#fff;border:1px solid #cfd8e2;border-radius:10px;padding:12px 14px}.carte.on{border-color:#0b5fae}
.titre{font-size:17px;font-weight:700}.sous{color:#5b6b7d}.faute{color:#c62828;font-weight:700;font-size:15px}.bien{color:#0a7a43;font-weight:700}
.astuce{background:#e3effa;border-radius:7px;padding:8px 10px}
.texte,.texte text{background:#fff;color:#17212e;font-size:16px}.cadre{border:1px solid #cfd8e2;border-radius:10px;background:#fff}
.fort{background:#0b5fae;color:#fff;border-radius:8px;padding:9px 18px;font-weight:700;border:0;box-shadow:none;text-shadow:none}.fort label{color:#fff}.fort:hover{background:#094f92}.fort:disabled{background:#b9c8d8}
.mot{background:#dcf5e8;color:#0a5c34;border:1px solid #8ad4ae;border-radius:8px;padding:4px 12px;font-weight:700;box-shadow:none;text-shadow:none}.mot label{color:#0a5c34}.mot:hover{background:#c3ecd6}
.simple{background:#fff;color:#17212e;border:1px solid #cfd8e2;border-radius:8px;padding:8px 14px;box-shadow:none;text-shadow:none}.petit{padding:3px 9px;font-size:13px;color:#5b6b7d}
"""


def style(e, cl):
    for c in cl.split():
        e.get_style_context().add_class(c)
    return e


def L(t, cl="", x=0, large=0):
    e = Gtk.Label(label=t, xalign=x)
    e.set_line_wrap(True)
    e.set_line_wrap_mode(Pango.WrapMode.WORD_CHAR)
    if large:
        e.set_max_width_chars(large)
    return style(e, cl)


def B(*enf, v=True, e=8, cl=""):
    b = style(Gtk.Box(orientation=Gtk.Orientation.VERTICAL if v else Gtk.Orientation.HORIZONTAL, spacing=e), cl)
    for x in enf:
        if x is not None:
            b.pack_start(x, False, False, 0)
    return b


def bouton(t, f, cl="simple"):
    b = style(Gtk.Button(label=t), cl)
    b.connect("clicked", lambda *_: f())
    return b


def rouleau(e, l=-1):
    s = Gtk.ScrolledWindow(hscrollbar_policy=Gtk.PolicyType.NEVER)
    s.add(e)
    s.set_size_request(l, -1)
    return s


def comptes():
    try:
        with open(COMPTE, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return {}


def compter(cle):
    c, j = comptes(), datetime.date.today().isoformat()
    d = c.setdefault(cle, {})
    d[j] = d.get(j, 0) + 1
    vieux = (datetime.date.today() - datetime.timedelta(days=90)).isoformat()
    c = {k: {x: n for x, n in v.items() if x >= vieux} for k, v in c.items()}
    os.makedirs(os.path.dirname(COMPTE), exist_ok=True)
    with open(COMPTE + ".part", "w", encoding="utf-8") as f:
        json.dump(c, f)
    os.replace(COMPTE + ".part", COMPTE)


class Correcteur(Gtk.Application):
    def __init__(self):
        super().__init__(application_id="os.volt.Correcteur", flags=Gio.ApplicationFlags.HANDLES_COMMAND_LINE)
        self.fen = None
        self.cible, self.classe, self.repos = "", "", 0
        self.travail, self.version, self.fautes, self.faits, self.laisses = queue.Queue(), 0, [], [], set()

    def do_command_line(self, cl):
        a = dict(zip(cl.get_arguments()[1::2], cl.get_arguments()[2::2]))
        texte = ""
        if a.get("--texte"):
            try:
                with open(a["--texte"], encoding="utf-8", errors="replace") as f:
                    texte = f.read()[:20000].replace("\r", "").strip("\n")
                os.unlink(a["--texte"])
            except OSError:
                pass
        self.cible, self.classe = a.get("--fenetre", ""), a.get("--classe", "")
        if not self.fen:
            self.construire()
            threading.Thread(target=self.chercher, daemon=True).start()
        if self.repos:
            GLib.source_remove(self.repos)
            self.repos = 0
        self.faits, self.laisses = [], set()
        ecrit = bool(self.cible and texte.strip() and not any(t in self.classe.lower() for t in TERMINAUX))
        self.remettre.set_visible(ecrit)
        self.texte.get_buffer().set_text(texte)
        self.pile.set_visible_child_name("texte")
        self.change()
        self.fen.present_with_time(int(time.time()))
        self.texte.grab_focus()
        return 0

    # ---------------------------------------------------------------- l'écran
    def construire(self):
        p = Gtk.CssProvider()
        p.load_from_data(CSS)
        Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), p, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION)
        f = self.fen = Gtk.ApplicationWindow(application=self, title="Correcteur", default_width=980, default_height=620, icon_name="volt-corriger")
        f.set_position(Gtk.WindowPosition.CENTER)
        f.connect("delete-event", self.fermer)
        f.connect("key-press-event", lambda _, e: self.fermer() if e.keyval == Gdk.KEY_Escape else False)
        self.pile = Gtk.Stack(transition_type=Gtk.StackTransitionType.NONE)
        o = B(L("Correcteur"), v=False, e=4, cl="entete")
        g = None
        for nom, t in (("texte", "Mon texte"), ("progres", "Mes fautes fréquentes")):
            b = Gtk.RadioButton.new_with_label_from_widget(g, t)
            b.set_mode(False)
            b.connect("toggled", lambda w, n=nom: w.get_active() and self.aller(n))
            g = g or b
            self.onglet1 = g
            o.pack_start(b, False, False, 0)
        # le texte
        t = self.texte = style(Gtk.TextView(wrap_mode=Gtk.WrapMode.WORD_CHAR, left_margin=14, right_margin=14, top_margin=12, bottom_margin=12), "texte")
        b = t.get_buffer()
        b.create_tag("faute", underline=Pango.Underline.ERROR, background="#fdeceb")
        b.create_tag("choisie", background="#ffd9a8")
        b.connect("changed", lambda *_: self.change())
        t.connect("button-release-event", self.clic)
        self.liste = B(e=10)
        self.liste.set_border_width(2)
        gauche = style(rouleau(t), "cadre")
        centre = Gtk.Box(spacing=14)
        centre.pack_start(gauche, True, True, 0)
        self.roul = rouleau(self.liste, 400)
        centre.pack_start(self.roul, False, False, 0)
        self.etat = L("", "sous")
        self.tout = bouton("Tout corriger", self.corriger_tout)
        self.remettre = bouton("Remplacer dans mon texte", self.remplacer, "fort")
        self.remettre.set_no_show_all(True)
        self.remettre.get_child().show()
        bas = Gtk.Box(spacing=10)
        bas.pack_start(self.etat, True, True, 0)
        for w in (self.remettre, bouton("Copier", self.copier), self.tout):
            bas.pack_end(w, False, False, 0)
        page = B(e=12)
        page.set_border_width(14)
        page.pack_start(centre, True, True, 0)
        page.pack_start(bas, False, False, 0)
        self.pile.add_named(page, "texte")
        self.progres = B(e=12)
        self.progres.set_border_width(16)
        self.pile.add_named(rouleau(self.progres), "progres")
        tout = B(o)
        tout.pack_start(self.pile, True, True, 0)
        f.add(tout)
        tout.show_all()

    def aller(self, n):
        if n == "progres":
            self.montrer_progres()
        self.pile.set_visible_child_name(n)

    def fermer(self, *_):
        self.fen.hide()
        self.texte.get_buffer().set_text("")      # rien ne reste en mémoire
        self.onglet1.set_active(True)
        if not self.repos:
            self.repos = GLib.timeout_add_seconds(600, self.quitter)
        return True

    def quitter(self):
        self.travail.put(None)
        self.quit()
        return False

    # ---------------------------------------------------------------- la recherche des fautes
    def contenu(self):
        b = self.texte.get_buffer()
        return b.get_text(b.get_start_iter(), b.get_end_iter(), True)

    def change(self):
        self.version += 1
        v = self.version
        GLib.timeout_add(300, lambda: self.travail.put((v, self.contenu())) if v == self.version else None)

    def chercher(self):
        """Tout se passe ici, hors de la fenêtre, pour qu'elle reste fluide."""
        m = None
        while True:
            d = self.travail.get()
            if d is None:
                if m:
                    m.fermer()
                return
            try:
                m = m or moteur.Moteur()
                if d[0] == "tout":
                    texte, faits = moteur.corriger_tout(d[1], m.verifier)
                    if m.renfort or os.path.isdir(moteur.RENFORT):
                        texte, plus = moteur.corriger_tout(texte, m.complet, 40)
                        faits += plus
                    GLib.idle_add(self.tout_corrige, d[1], texte, faits)
                    continue
                if d[0] == "mot":
                    moteur.apprendre(d[1])
                    m.perso.add(d[1].lower())
                    GLib.idle_add(self.change)
                    continue
                v, texte = d
                if v != self.version:
                    continue
                plus = os.path.isdir(moteur.RENFORT) and bool(texte.strip())
                GLib.idle_add(self.montrer, v, m.verifier(texte), plus)
                if plus and self.travail.empty():
                    GLib.idle_add(self.montrer, v, m.complet(texte), False)
            except Exception as e:      # une phrase bizarre ne doit pas fermer le correcteur
                print("Correcteur :", type(e).__name__, e, file=sys.stderr)
                GLib.idle_add(self.etat.set_text, "Je n'ai pas réussi à lire ce texte." if m else "Le correcteur n'est pas complet. Ouvre le Centre et clique sur « Récupérer les modifications ».")

    def montrer(self, v, fautes, encore):
        if v != self.version:
            return
        b, texte = self.texte.get_buffer(), self.contenu()
        fautes = [f for f in fautes if (texte[f.debut:f.fin], f.cle) not in self.laisses]
        pareil = fautes == self.fautes and not encore and self.liste.get_children()
        self.fautes = fautes
        b.remove_all_tags(b.get_start_iter(), b.get_end_iter())
        for f in fautes:
            b.apply_tag_by_name("faute", b.get_iter_at_offset(f.debut), b.get_iter_at_offset(f.fin))
        n = len(fautes)
        self.etat.set_text(("Je cherche encore un peu…" if encore else "") if texte.strip() else "Écris ou colle ton texte à gauche.")
        self.tout.set_sensitive(any(f.mots and f.cle != "mot" for f in fautes))
        if pareil:
            return
        for w in self.liste.get_children():
            self.liste.remove(w)
        if texte.strip():
            self.liste.pack_start(L("Aucune faute trouvée." if not n else f"{n} faute{'s' if n > 1 else ''} à corriger", "titre" + ("" if n else " bien")), False, False, 0)
        for f in fautes:
            self.liste.pack_start(self.carte(f, texte), False, False, 0)
        if self.faits:
            self.liste.pack_start(L("Déjà corrigé", "titre"), False, False, 0)
            for avant, apres, f in reversed(self.faits[-30:]):
                e = L("")
                e.set_markup(f'<span foreground="#c62828" strikethrough="true">{html.escape(avant)}</span>  →  <b>{html.escape(apres)}</b>')
                self.liste.pack_start(B(e, L(astuces.ASTUCE.get(f.cle) or f.pourquoi, "sous", large=44), e=4, cl="carte"), False, False, 0)
        self.liste.show_all()

    def carte(self, f, texte):
        mots = Gtk.FlowBox(selection_mode=Gtk.SelectionMode.NONE, column_spacing=6, row_spacing=6, max_children_per_line=3, min_children_per_line=1, homogeneous=False)
        for m in f.mots[:4]:
            vu = m.rstrip("\0") or "(enlever)"
            mots.add(bouton(vu, lambda m=m: self.appliquer(f, m), "mot"))
        a = astuces.ASTUCE.get(f.cle)
        bas = bouton("Ce mot est juste", lambda: self.travail.put(("mot", texte[f.debut:f.fin])), "simple petit") if f.cle == "mot" else bouton("Laisser comme ça", lambda: self.laisser(f), "simple petit")
        h = Gtk.Box(spacing=8)
        h.pack_start(L(f"« {texte[f.debut:f.fin].strip()} »", "faute"), True, True, 0)
        h.pack_end(bas, False, False, 0)
        c = B(h, mots if f.mots else None, L(f.pourquoi, large=44), L("Astuce : " + a, "astuce", large=42) if a else None, cl="carte")
        e = Gtk.EventBox()
        e.add(c)
        e.connect("button-press-event", lambda *_: self.viser(f))
        e.faute = f
        return e

    def viser(self, f):
        b = self.texte.get_buffer()
        b.remove_tag_by_name("choisie", b.get_start_iter(), b.get_end_iter())
        b.apply_tag_by_name("choisie", b.get_iter_at_offset(f.debut), b.get_iter_at_offset(f.fin))
        self.texte.scroll_to_iter(b.get_iter_at_offset(f.debut), .1, False, 0, 0)

    def clic(self, w, e):
        """Un clic sur une faute, dans le texte, amène à son explication."""
        x, y = w.window_to_buffer_coords(Gtk.TextWindowType.WIDGET, int(e.x), int(e.y))
        i = w.get_iter_at_location(x, y)
        n = (i[1] if isinstance(i, tuple) else i).get_offset()
        for c in self.liste.get_children():
            f = getattr(c, "faute", None)
            if f and f.debut <= n <= f.fin:
                self.viser(f)
                self.roul.get_vadjustment().set_value(c.get_allocation().y - 8)
        return False

    # ---------------------------------------------------------------- corriger
    def appliquer(self, f, mot):
        texte = self.contenu()
        neuf = moteur.remplacer(texte, f, mot)
        self.faits.append((texte[f.debut:f.fin].strip(), mot.rstrip("\0"), f))
        compter(f.cle)
        self.texte.get_buffer().set_text(neuf)
        self.change()

    def laisser(self, f):
        self.laisses.add((self.contenu()[f.debut:f.fin], f.cle))
        self.change()

    def corriger_tout(self):
        self.tout.set_sensitive(False)
        self.etat.set_text("Je corrige…")
        self.travail.put(("tout", self.contenu()))

    def tout_corrige(self, avant, texte, faits):
        if self.contenu() != avant:      # il a écrit pendant ce temps : on ne touche à rien
            return self.change()
        for a, b, f in faits:
            self.faits.append((a.strip(), b, f))
            compter(f.cle)
        self.texte.get_buffer().set_text(texte)
        self.change()

    def presse(self, t):
        """xclip garde le texte même quand la fenêtre se ferme."""
        try:
            p = subprocess.Popen(["xclip", "-selection", "clipboard"], stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            p.communicate(t.encode(), timeout=3)
        except (OSError, subprocess.TimeoutExpired):
            c = Gtk.Clipboard.get(Gdk.SELECTION_CLIPBOARD)
            c.set_text(t, -1)
            c.store()

    def copier(self):
        self.presse(self.contenu())
        self.etat.set_text("Copié. Colle-le où tu veux avec Ctrl + V.")

    def remplacer(self):
        """Revient dans la fenêtre d'origine, où le texte est encore sélectionné, et colle par-dessus."""
        self.presse(self.contenu())
        cible = self.cible
        self.fermer()

        def coller():
            try:
                subprocess.run(["xdotool", "windowactivate", "--sync", cible], timeout=4, stderr=subprocess.DEVNULL)
                time.sleep(.2)
                subprocess.run(["xdotool", "key", "--clearmodifiers", "ctrl+v"], timeout=4, stderr=subprocess.DEVNULL)
            except (OSError, subprocess.TimeoutExpired):
                pass
        threading.Thread(target=coller, daemon=True).start()

    # ---------------------------------------------------------------- les progrès
    def montrer_progres(self):
        for w in self.progres.get_children():
            self.progres.remove(w)
        j = datetime.date.today()
        depuis, avant = (j - datetime.timedelta(days=6)).isoformat(), (j - datetime.timedelta(days=13)).isoformat()
        l = sorted(((sum(v.values()), sum(n for d, n in v.items() if d >= depuis), sum(n for d, n in v.items() if avant <= d < depuis), k) for k, v in comptes().items() if k in astuces.ASTUCE), reverse=True)
        self.progres.pack_start(L("Mes fautes fréquentes" if l else "Rien pour l'instant", "titre"), False, False, 0)
        self.progres.pack_start(L("Retiens l'astuce de la première, et c'est déjà beaucoup de fautes en moins." if l else "Quand tu auras corrigé quelques textes, tu verras ici les fautes qui reviennent le plus, avec l'astuce pour chacune.", "sous"), False, False, 0)
        for total, semaine, derniere, k in l[:10]:
            sens = "" if not derniere else ", en baisse" if semaine < derniere else ", en hausse" if semaine > derniere else ", comme la semaine d'avant"
            self.progres.pack_start(B(L(astuces.NOM[k], "titre"), L(f"{total} fois en 3 mois, {semaine} cette semaine{sens}", "sous"), L(astuces.ASTUCE[k], "astuce"), cl="carte", e=6), False, False, 0)
        if not os.path.isdir(moteur.RENFORT):
            self.progres.pack_start(B(L("Trouver encore plus de fautes", "titre"), L("LanguageTool est un deuxième correcteur, libre lui aussi. Il travaille sur ton PC et rattrape ce que le premier a raté. Il prend 650 Mo.", ""), B(bouton("L'installer", self.installer), v=False), cl="carte"), False, False, 0)
        self.progres.show_all()

    def installer(self):
        subprocess.Popen(["xfce4-terminal", "--title=Correcteur", "-x", "volt-installer", "correcteur", "--pause"], start_new_session=True)


if __name__ == "__main__":
    GLib.set_prgname("volt-corriger")
    Gdk.set_program_class("volt-corriger")
    sys.exit(Correcteur().run(sys.argv))
