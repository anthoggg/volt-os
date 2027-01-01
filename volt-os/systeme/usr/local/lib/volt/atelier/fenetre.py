"""La fenêtre de l'Atelier."""
import os, signal, subprocess, sys, warnings

import gi
gi.require_version("Gtk", "3.0")
gi.require_version("Gdk", "3.0")
from gi.repository import Gdk, GLib, Gtk, Pango

import dessin, exercices, moteur, poste

warnings.filterwarnings("ignore", category=DeprecationWarning)
STYLE = b"""
window, .fond { background: #0b1220; color: #dbe7f5; }
headerbar { background: #0b1220; border-bottom: 1px solid #1a2640; box-shadow: none; } headerbar .title { color: #fff; }
headerbar button.titlebutton { background: transparent; border: none; box-shadow: none; color: #dbe7f5; }
.carte { background: #131d31; border: 1px solid #22314f; border-radius: 12px; padding: 12px 15px; }
.titre { font-weight: bold; font-size: 13pt; color: #fff; }
.texte { color: #c3d2e6; font-size: 10.5pt; } .mono { font-family: "JetBrains Mono", monospace; font-size: 10pt; color: #c3d2e6; } .calme { color: #94a8c4; font-size: 9.5pt; }
.vert { color: #5fd38d; } .orange { color: #f2b84b; } .rouge { color: #ff8d85; } .blanc { color: #fff; }
.grand { font-size: 23pt; font-weight: bold; color: #fff; }
.etat { border-radius: 9px; padding: 8px 12px; background: #131d31; font-size: 10.5pt; }
button.petit, combobox button { background: #22314f; color: #dbe7f5; border: none; border-radius: 9px; padding: 8px 12px; text-shadow: none; box-shadow: none; }
button.petit:hover, combobox button:hover { background: #2c4068; } button.petit:checked { background: #8a2f2a; color: #fff; } button.petit:disabled { color: #6f819b; }
button.principal { background: #1f7fd6; color: #fff; border: none; border-radius: 9px; padding: 8px 14px; font-weight: bold; text-shadow: none; box-shadow: none; } button.principal:hover { background: #2b8ee8; }
stackswitcher button { background: #131d31; color: #b4c5dc; border: 1px solid #22314f; box-shadow: none; text-shadow: none; padding: 7px 4px; }
stackswitcher button:checked { background: #1f7fd6; color: #fff; }
scrolledwindow, viewport { background: transparent; }
"""
AIDE = [("Ouvre OpenPLC", "Bouton « OpenPLC » en haut. Sur sa page d'accueil, double-clique sur Poste-Ladder ou Poste-ST. Le câblage est déjà fait, le programme est vide."),
        ("Déclare tes variables", "« + Add variable ». Type : Base Type → BOOL. Dans « Location », choisis le capteur ou la sortie : leurs noms sont déjà dans la liste."),
        ("Écris ton programme", "En Ladder : « Create new rung », puis fais glisser les contacts et les bobines de la barre de gauche."),
        ("Connecte-toi à l'automate", "À gauche : Device → Configuration → Connect. La première fois, tu inventes un nom et un mot de passe. Ils restent sur ce PC."),
        ("Envoie et lance", "Dans la barre de gauche, l'icône avec une flèche vers le bas envoie le programme et le démarre. S'il reste à l'arrêt, clique sur le triangle. Ici, la ligne du haut devient verte.")]


def mot(t, *classes, **o):
    l = Gtk.Label(label=t, xalign=o.get("x", 0), wrap=True, max_width_chars=o.get("large", 40), width_chars=o.get("mini", -1))
    l.set_line_wrap_mode(Pango.WrapMode.WORD_CHAR)
    for c in classes:
        l.get_style_context().add_class(c)
    return l


def bouton(t, f, classe="petit", bascule=False):
    b = Gtk.ToggleButton(label=t) if bascule else Gtk.Button(label=t)
    b.get_style_context().add_class(classe)
    b.connect("toggled" if bascule else "clicked", f)
    return b


def colonne(*w, e=8, sens=Gtk.Orientation.VERTICAL, classe=None):
    b = Gtk.Box(orientation=sens, spacing=e)
    for x in w:
        b.pack_start(x, False, True, 0)
    if classe:
        b.get_style_context().add_class(classe)
    return b


def rouler(w):
    s = Gtk.ScrolledWindow(hscrollbar_policy=Gtk.PolicyType.NEVER)
    s.add(w)
    return s


class Atelier(Gtk.Window):
    def __init__(self, m, automate):
        super().__init__(title="Atelier")
        self.m, self.automate = m, automate
        self.set_default_size(1320, 800)
        self.set_icon_name("volt-atelier")
        self.chutes, self.nb = [], (0, 0)
        b = Gtk.HeaderBar(show_close_button=True, title="Atelier")
        b.pack_start(bouton("OpenPLC", self.openplc, "principal"))
        b.pack_start(bouton("Mes projets", lambda *_: ouvrir("xdg-open", moteur.PROJETS)))
        self.set_titlebar(b)

        self.etat = mot("", "etat", large=200)
        self.vue = Gtk.DrawingArea()
        self.vue.connect("draw", self.peindre)
        self.pup = Gtk.DrawingArea()
        self.pup.set_size_request(-1, 132)
        self.pup.add_events(Gdk.EventMask.BUTTON_PRESS_MASK | Gdk.EventMask.BUTTON_RELEASE_MASK | Gdk.EventMask.POINTER_MOTION_MASK)
        self.pup.connect("draw", lambda w, c: dessin.pupitre(c, w.get_allocated_width(), w.get_allocated_height(), self.photo()))
        self.pup.connect("button-press-event", self.presse)
        self.pup.connect("button-release-event", self.relache)
        self.pup.connect("motion-notify-event", self.survole)
        self.magasin = bouton("Vider le magasin", self.vider)
        actions = colonne(mot("Essais :", "calme"), self.magasin, bouton("Débrancher 1S2", lambda w: self.regler("capteur_coupe", w.get_active()), bascule=True),
                          bouton("Couper l'air", lambda w: self.regler("sans_air", w.get_active()), bascule=True), sens=Gtk.Orientation.HORIZONTAL)
        gauche = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=10)
        gauche.pack_start(self.etat, False, False, 0)
        gauche.pack_start(self.vue, True, True, 0)
        gauche.pack_start(actions, False, False, 0)
        gauche.pack_start(self.pup, False, False, 0)

        self.pile = Gtk.Stack(transition_type=Gtk.StackTransitionType.CROSSFADE, transition_duration=120)
        for n, t, w in (("exo", "Exercice", self.page_exercice()), ("es", "Câblage", self.page_es()), ("sup", "Supervision", self.page_supervision()), ("aide", "Démarrer", self.page_aide())):
            self.pile.add_titled(w, n, t)
        sw = Gtk.StackSwitcher(stack=self.pile, homogeneous=True)
        droite = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=10)
        droite.set_size_request(400, -1)
        droite.pack_start(sw, False, False, 0)
        droite.pack_start(self.pile, True, True, 0)
        tout = Gtk.Box(spacing=14, margin=12)
        tout.pack_start(gauche, True, True, 0)
        tout.pack_start(droite, False, False, 0)
        self.add(tout)
        self.mini = None
        self.montrer_exercice()
        self.connect("destroy", self.quitter)
        self.show_all()
        self.bravo.hide()
        if not m.reussis and not m.reglages.get("vu"):
            self.pile.set_visible_child_name("aide")
            m.reglages["vu"] = True
            moteur.enregistrer(m.reglages)
        GLib.timeout_add(33, self.battre)
        self.compte = 0

    # --- pages
    def page_exercice(self):
        self.choix = Gtk.ComboBoxText()
        for e in exercices.TOUS:
            self.choix.append_text(e.nom)
        self.choix.connect("changed", self.change)
        self.but = mot("", "titre", large=34)
        self.regles = colonne(e=6)
        self.crit = colonne(e=6)
        self.erreur = mot("", "orange", "texte")
        self.zone = colonne(e=6)
        self.b_indice = bouton("Un indice", self.indice)
        self.suite = bouton("Exercice suivant", lambda *_: self.choix.set_active(min(self.m.numero + 1, len(exercices.TOUS) - 1)), "principal")
        self.bravo = colonne(mot("Réussi !", "titre", "vert"), self.suite, e=18, sens=Gtk.Orientation.HORIZONTAL, classe="carte")
        bas = colonne(self.b_indice, bouton("Recommencer", self.recommencer), bouton("Garder l'énoncé à l'écran", self.epingler), sens=Gtk.Orientation.HORIZONTAL)
        return rouler(colonne(self.choix, colonne(self.but, self.regles, classe="carte"), colonne(mot("À réussir", "titre"), self.crit, self.erreur, classe="carte"), self.bravo, bas, self.zone, e=10))

    def page_es(self):
        g = Gtk.Grid(column_spacing=10, row_spacing=7)
        self.leds, l = {}, 0
        for titre, liste, lettre in (("Entrées : ce que l'automate lit", poste.ENTREES, "I"), ("Sorties : ce que l'automate commande", poste.SORTIES, "Q")):
            g.attach(mot(titre, "titre"), 0, l, 3, 1)
            for i, (nom, rep, role) in enumerate(liste):
                l += 1
                d = Gtk.DrawingArea()
                d.set_size_request(20, 20)
                d.set_valign(Gtk.Align.CENTER)
                d.connect("draw", lambda w, c, n=nom: dessin.led(c, 10, 10, self.valeurs().get(n), r=5))
                self.leds[nom] = d
                g.attach(d, 0, l, 1, 1)
                a = mot(f"%{lettre}X0.{i}", "mono")
                a.set_valign(Gtk.Align.START)
                g.attach(a, 1, l, 1, 1)
                g.attach(colonne(mot(f"{nom}  ({rep})", "texte", "blanc"), mot(role, "calme", large=34), e=0), 2, l, 1, 1)
            l += 1
        return rouler(colonne(g, classe="carte"))

    def page_supervision(self):
        self.chiffres = {}
        g = Gtk.Grid(column_spacing=10, row_spacing=10, column_homogeneous=True)
        for i, (k, t) in enumerate((("cadence", "pièces par heure"), ("cycle", "temps de cycle"), ("bonnes", "pièces bonnes"), ("rebut", "au rebut"))):
            n = self.chiffres[k] = mot("0", "grand")
            g.attach(colonne(n, mot(t, "calme"), e=0, classe="carte"), i % 2, i // 2, 1, 1)
        self.graphe = Gtk.DrawingArea()
        self.graphe.set_size_request(-1, 120)
        self.graphe.connect("draw", lambda w, c: dessin.courbe(c, w.get_allocated_width(), w.get_allocated_height(), [d for _, d in list(self.m.poste.cycles)]))
        self.melange = mot("", "orange", "texte")
        self.journal = mot("", "texte")
        return rouler(colonne(g, self.melange, self.graphe, colonne(mot("Journal", "titre"), self.journal, classe="carte"), bouton("Remettre à zéro", self.raz), e=10))

    def page_aide(self):
        b = colonne(e=10)
        for i, (t, d) in enumerate(AIDE, 1):
            b.pack_start(colonne(mot(f"{i}.  {t}", "titre"), mot(d, "texte"), e=4, classe="carte"), False, False, 0)
        b.pack_start(mot("Le poste ne fait rien tout seul. C'est ton programme qui le commande.", "calme"), False, False, 0)
        return rouler(b)

    # --- exercice
    def montrer_exercice(self):
        e = self.m.exo
        if self.choix.get_active() != self.m.numero:
            self.choix.set_active(self.m.numero)
        self.but.set_text(e.but)
        for z in (self.regles, self.crit, self.zone):
            for w in z.get_children():
                w.destroy()
        for r in e.regles:
            self.regles.add(mot("•  " + r, "texte"))
        self.lignes = [mot("", "texte") for _ in e.criteres]
        for w in self.lignes:
            self.crit.add(w)
        self.nb_indices = 0
        self.b_indice.set_sensitive(True)
        self.b_indice.set_label("Un indice")
        self.regles.show_all(); self.crit.show_all()
        if self.mini:
            self.epingler()

    def change(self, w):
        if w.get_active() >= 0 and w.get_active() != self.m.numero:
            self.m.choisir(w.get_active())
            self.montrer_exercice()

    def recommencer(self, *_):
        with self.m.verrou:
            self.m.exo.recommencer()

    def indice(self, *_):
        ind = self.m.exo.indices
        if self.nb_indices < len(ind):
            self.zone.add(colonne(mot(f"Indice {self.nb_indices + 1} sur {len(ind)}", "calme"), mot(ind[self.nb_indices], "texte"), e=2, classe="carte"))
            self.zone.show_all()
            self.nb_indices += 1
        if self.nb_indices >= len(ind):
            self.b_indice.set_sensitive(False)
        else:
            self.b_indice.set_label("Un autre indice")

    def epingler(self, *_):
        """Un petit énoncé qui reste au-dessus d'OpenPLC pendant que tu programmes."""
        if self.mini:
            self.mini.destroy()
            if _:
                self.mini = None
                return
        f = self.mini = Gtk.Window(title=self.m.exo.nom, type_hint=Gdk.WindowTypeHint.UTILITY)
        f.set_keep_above(True)
        f.stick()
        f.set_default_size(380, 300)
        b = colonne(mot(self.m.exo.but, "titre", large=34), *[mot("•  " + r, "texte") for r in self.m.exo.regles], e=7)
        b.set_margin_start(14); b.set_margin_end(14); b.set_margin_top(12); b.set_margin_bottom(12)
        f.add(rouler(b))
        f.connect("delete-event", lambda *_: setattr(self, "mini", None))
        g = self.get_screen().get_display().get_primary_monitor() or self.get_screen().get_display().get_monitor(0)
        g = g.get_workarea()
        f.move(g.x + g.width - 400, g.y + g.height - 360)
        f.show_all()

    # --- commandes
    def regler(self, nom, v):
        with self.m.verrou:
            setattr(self.m.poste, nom, v)

    def vider(self, *_):
        with self.m.verrou:
            self.m.poste.vider() if self.m.poste.magasin or self.m.poste.piece else self.m.poste.remplir()

    def raz(self, *_):
        with self.m.verrou:
            self.m.poste.raz()
            self.m.journal.clear()

    def presse(self, w, e):
        n = dessin.sous_la_souris(w.get_allocated_width(), w.get_allocated_height(), e.x, e.y)
        if e.type != Gdk.EventType.BUTTON_PRESS or not n:
            return
        p = self.m.poste
        self.regler(n if n != "s3" else "auto", not getattr(p, "auto" if n == "s3" else n) if n in ("s3", "au") else True)

    def relache(self, *_):
        self.regler("s1", False)
        self.regler("s2", False)

    def survole(self, w, e):
        n = dessin.sous_la_souris(w.get_allocated_width(), w.get_allocated_height(), e.x, e.y)
        w.get_window().set_cursor(Gdk.Cursor.new_from_name(w.get_display(), "pointer") if n else None)

    def openplc(self, *_):
        if not os.path.exists(moteur.EDITEUR):
            return self.message("OpenPLC n'est pas encore installé", "Ouvre le Centre, puis choisis « Installer l'Atelier ».")
        moteur.preparer_projets()
        ouvrir("volt-openplc")
        if self.automate.etat in ("absent", "panne", "attente"):
            self.automate.demarrer()

    def message(self, t, d):
        m = Gtk.MessageDialog(transient_for=self, modal=True, message_type=Gtk.MessageType.INFO, buttons=Gtk.ButtonsType.OK, text=t, secondary_text=d)
        m.run()
        m.destroy()

    # --- affichage
    def valeurs(self):
        return {**self.m.poste.capteurs(), **self.m.poste.sorties}

    def photo(self):
        with self.m.verrou:
            p = self.m.poste
            return {"s": dict(p.sorties), "c": p.capteurs(), "pos": p.pos, "air": not p.sans_air, "coupe": p.capteur_coupe, "magasin": p.magasin, "chute": p.chute / poste.CHUTE, "t": p.t,
                    "piece": None if p.piece is None else p.piece["mauvaise"], "tapis": [(x["x"], x["mauvaise"]) for x in p.tapis], "bons": len(p.bons), "rebut": len(p.rebut), "auto": p.auto, "au": p.au, "s1": p.s1, "s2": p.s2,
                    "dernier": (p.bons[-1]["mauvaise"] if p.bons else False, p.rebut[-1]["mauvaise"] if p.rebut else False), "chutes": self.chutes}

    def peindre(self, w, c):
        v = self.photo()
        nb = (v["bons"], v["rebut"])
        if nb[0] > self.nb[0]:
            self.chutes.append([dessin.TAPIS_X + dessin.TAPIS_L + 26, dessin.SOL + 4, v["dernier"][0]])
        if nb[1] > self.nb[1]:
            self.chutes.append([dessin.TAPIS_X + 0.38 * dessin.TAPIS_L, dessin.SOL + 40, v["dernier"][1]])
        self.nb = nb
        for f in self.chutes:
            f[1] += 9
        self.chutes[:] = [f for f in self.chutes if f[1] < dessin.SOL + 132]
        dessin.scene(c, w.get_allocated_width(), w.get_allocated_height(), v)

    def dire(self, t, couleur):
        if self.etat.get_text() != t:
            self.etat.set_text(t)
            k = self.etat.get_style_context()
            for x in ("vert", "orange", "rouge"):
                k.remove_class(x)
            k.add_class(couleur)

    def battre(self):
        if self.m.fini:
            return False
        self.compte += 1
        self.vue.queue_draw()
        self.pup.queue_draw()
        page = self.pile.get_visible_child_name()
        if page == "es":
            for d in self.leds.values():
                d.queue_draw()
        if self.compte % 6:
            return True
        a = self.automate.etat
        if self.m.relie:
            self.dire("Automate relié. Ton programme commande la machine.", "vert")
        elif a == "pret":
            self.dire("Automate prêt. Envoie ton programme depuis OpenPLC, puis démarre-le.", "orange")
        elif a == "demarre" or a == "attente":
            self.dire("L'automate démarre…", "orange")
        elif a == "absent":
            self.dire("OpenPLC n'est pas installé. Ouvre le Centre → « Installer l'Atelier ».", "orange")
        else:
            self.dire("L'automate ne démarre pas. Ferme l'Atelier, puis rouvre-le. " + self.automate.detail[:120], "rouge")
        with self.m.verrou:
            e, p = self.m.exo, self.m.poste
            for w, t, f in zip(self.lignes, e.criteres, e.fait):
                w.set_text(("✓  " if f else "○  ") + t)
                (w.get_style_context().add_class if f else w.get_style_context().remove_class)("vert")
            self.erreur.set_text("" if e.reussi else e.erreur)
            self.erreur.set_visible(bool(self.erreur.get_text()))
            self.bravo.set_visible(e.reussi)
            self.suite.set_visible(self.m.numero + 1 < len(exercices.TOUS))
            self.magasin.set_label("Vider le magasin" if p.magasin or p.piece else "Remplir le magasin")
            if page == "sup":
                r = self.m.resume()
                self.chiffres["cadence"].set_text(str(r["cadence"]))
                self.chiffres["cycle"].set_text(f"{p.temps_de_cycle():.2f} s".replace(".", ",") if p.cycles else "—")
                self.chiffres["bonnes"].set_text(str(r["bonnes"]))
                self.chiffres["rebut"].set_text(str(r["rebut"]))
                self.melange.set_text(f"{r['melangees']} mauvaise(s) dans le bac des bonnes" if r["melangees"] else "")
                self.journal.set_text("\n".join(f"{h}   {t}" for h, t in reversed(self.m.journal[-12:])) or "Rien pour l'instant.")
                self.graphe.queue_draw()
        return True

    def quitter(self, *_):
        self.m.arreter()
        self.automate.arreter()
        Gtk.main_quit()


def ouvrir(*cmd):
    try:
        subprocess.Popen(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    except OSError:
        pass


def principal():
    sans = "--sans-fenetre" in sys.argv
    try:
        m = moteur.Moteur()
    except OSError:
        if sans:
            sys.exit("Le port 5020 est déjà pris : l'Atelier est déjà ouvert.")
        Gtk.init()
        d = Gtk.MessageDialog(message_type=Gtk.MessageType.INFO, buttons=Gtk.ButtonsType.OK, text="L'Atelier est déjà ouvert", secondary_text="Cherche sa fenêtre dans la barre des tâches.")
        d.run()
        sys.exit(0)
    if sans:
        signal.pause()
    moteur.preparer_projets()
    s = Gtk.CssProvider()
    s.load_from_data(STYLE)
    Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), s, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION)
    GLib.set_prgname("volt-atelier")
    a = moteur.Automate()
    Atelier(m, a)
    a.demarrer()
    signal.signal(signal.SIGINT, signal.SIG_DFL)
    Gtk.main()


if __name__ == "__main__":
    principal()
