"""La fenêtre de Jarvis."""
import math, os, queue, re, signal, sys, threading, time, warnings

import gi
gi.require_version("Gtk", "3.0")
gi.require_version("Gdk", "3.0")
from gi.repository import Gdk, Gio, GLib, Gtk

import actions, anglais, cerveau, ecran, journee, memoire, reglages, voix

warnings.filterwarnings("ignore", category=DeprecationWarning)

COULEURS = {"charge": (.35, .45, .6), "pret": (.16, .5, .85), "ecoute": (.1, .85, .95), "reflechit": (.95, .7, .25), "parle": (.3, .75, 1.)}
ETATS = {"charge": "Je me réveille…", "pret": "Cliquez sur le cercle ou tapez votre demande", "ecoute": "Je vous écoute…", "reflechit": "Je réfléchis…", "parle": "Cliquez pour m'interrompre"}
STYLE = b"""
window, .fond { background: #0b1220; color: #dbe7f5; }
textview, textview text { background: #0b1220; color: #dbe7f5; font-size: 11pt; }
entry { background: #16213a; color: #fff; border: 1px solid #27406b; border-radius: 18px; padding: 8px 14px; caret-color: #fff; }
.etat { color: #8fa8c8; font-size: 10pt; }
headerbar { background: #0b1220; border: none; box-shadow: none; } headerbar .title { color: #dbe7f5; }
headerbar button { background: transparent; border: none; box-shadow: none; color: #dbe7f5; }
"""


class Jarvis(Gtk.Application):
    def __init__(self):
        super().__init__(application_id="fr.voltos.Jarvis", flags=Gio.ApplicationFlags.FLAGS_NONE)
        self.fen = None
        self.etat, self.niveau, self.demandes, self.vivant, self.couper = "charge", 0., queue.Queue(), True, False
        self.cerveau, self.oreille, self.bouche = cerveau.Cerveau(), voix.Oreille(), voix.Bouche()
        self.ecran, self.menus = ecran.Ecran(self), {}
        self.bouche.niveau = lambda n: self.ecran.pousser(t="niveau", v=round(n, 2))
        actions.afficher, journee.prevenir = self._afficher, self._rappel
        self.lecon = actions.cours = anglais.Cours(self.cerveau)

    # --- Fenêtre
    def do_activate(self):
        if self.fen:  # Windows+J quand Jarvis est déjà ouvert : il se met à écouter
            if self.ecran.ouvert():
                self.ecran.devant()
            else:
                self.fen.show_all()
                self.fen.present()
            self.toucher()
            return
        css = Gtk.CssProvider()
        css.load_from_data(STYLE)
        Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), css, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION)
        self.fen = Gtk.ApplicationWindow(application=self, title="Jarvis", icon_name="volt-jarvis", default_width=430, default_height=640)
        barre = Gtk.HeaderBar(title="Jarvis", show_close_button=True)
        barre.pack_end(self._menu())
        self.fen.set_titlebar(barre)
        boite = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=8, margin=14)
        self.cercle = Gtk.DrawingArea(height_request=210)
        self.cercle.add_events(Gdk.EventMask.BUTTON_PRESS_MASK)
        self.cercle.connect("draw", self._dessiner)
        self.cercle.connect("button-press-event", lambda *_: self.toucher())
        self.cercle.set_tooltip_text("Parler à Jarvis (Windows+J)")
        self.legende = Gtk.Label(label=ETATS["charge"])
        self.legende.get_style_context().add_class("etat")
        self.texte = Gtk.TextView(editable=False, cursor_visible=False, wrap_mode=Gtk.WrapMode.WORD_CHAR, left_margin=6, right_margin=6)
        t = self.texte.get_buffer()
        t.create_tag("moi", foreground="#7fb6f0", justification=Gtk.Justification.RIGHT, left_margin=60, pixels_above_lines=10)
        t.create_tag("jarvis", foreground="#eaf2fb", right_margin=40, pixels_above_lines=4)
        t.create_tag("source", foreground="#7d8fa8", scale=.85, pixels_above_lines=2)
        self.defile = Gtk.ScrolledWindow(vexpand=True, hscrollbar_policy=Gtk.PolicyType.NEVER)
        self.defile.add(self.texte)
        self.saisie = Gtk.Entry(placeholder_text="Écrire à Jarvis…")
        self.saisie.connect("activate", self._ecrit)
        for w in (self.cercle, self.legende, self.defile, self.saisie):
            boite.pack_start(w, w is self.defile, True, 0)
        self.fen.add(boite)
        self.fen.connect("delete-event", self._croix)
        self.fen.connect("key-press-event", lambda _, e: self.taire() if e.keyval == Gdk.KEY_Escape else None)
        self.icone = Gtk.StatusIcon.new_from_icon_name("volt-jarvis")
        self.icone.set_tooltip_text("Jarvis")
        self.icone.connect("activate", lambda *_: self.fen.present())
        self.fen.get_child().show_all()
        barre.show_all()
        if not (reglages.lire("grand") and self.ecran.ouvrir()):
            self.fen.show_all()
        self.saisie.grab_focus()
        GLib.timeout_add(40, self._animer)
        GLib.unix_signal_add(GLib.PRIORITY_DEFAULT, signal.SIGTERM, self.quitter)
        threading.Thread(target=self._travail, daemon=True).start()

    def _menu(self):
        m = Gtk.Menu()
        for cle, nom in (("appel", "Répondre quand je dis « Hey Jarvis »"), ("voix", "Répondre à voix haute"), ("internet", "Utiliser Internet (météo, Wikipédia)")):
            c = Gtk.CheckMenuItem(label=nom, active=reglages.lire(cle))
            c.connect("toggled", self._reglage, cle)
            self.menus[cle] = c
            m.append(c)
        for nom, f in (("Grand écran", lambda *_: self.grand()), ("Effacer la conversation", self._oublier), ("Voir ou effacer ma mémoire", lambda *_: actions.memoire()), ("Que sais-tu faire ?", lambda *_: self.demandes.put(("texte", "aide"))), ("Quitter", lambda *_: self.quitter())):
            i = Gtk.MenuItem(label=nom)
            i.connect("activate", f)
            m.append(i)
        m.show_all()
        b = Gtk.MenuButton(popup=m, image=Gtk.Image.new_from_icon_name("open-menu-symbolic", Gtk.IconSize.BUTTON))
        b.set_tooltip_text("Réglages")
        return b

    def _reglage(self, c, cle):
        reglages.ecrire(cle, c.get_active())
        if cle == "voix" and not c.get_active():
            self.bouche.taire()
        self.demandes.put(("rien",))

    def _oublier(self, *_):
        self.cerveau.memoire.clear()
        self.texte.get_buffer().set_text("")

    def _croix(self, *_):
        if reglages.lire("appel"):  # il doit rester là pour entendre « Hey Jarvis »
            self.fen.hide()
            return True
        self.quitter()

    # --- Le grand écran
    def _afficher(self, nom, d):
        if nom == "petit":
            self._ui(self.petit)
        elif nom == "grand":
            self._ui(self.grand)
        else:
            self._ui(self._panneau, nom, d)

    def _panneau(self, nom, d):
        self.ecran.montrer(nom, d)
        if self.ecran.ouvert():
            self.fen.hide()

    def grand(self):
        if self.ecran.ouvrir():
            self.fen.hide()

    def petit(self):
        self.ecran.fermer()
        self.fen.show_all()
        self.fen.present()

    def ecran_ferme(self):
        """La grande fenêtre a été fermée par l'utilisateur : comme la croix de la petite."""
        if self.vivant:
            self._ui(lambda: self.fen.get_visible() or reglages.lire("appel") or self.quitter())

    def fermer(self):
        self.ecran.fermer()
        self.ecran_ferme()

    def dire(self, t):
        self.taire()
        self.demandes.put(("texte", t))

    def choix_cours(self, v):
        self.taire()
        self.demandes.put(("cours", v))

    def choisir(self, cle, v):
        if cle in self.menus:
            self._ui(self.menus[cle].set_active, v)
        else:
            reglages.ecrire(cle, v)

    def quitter(self, *_):
        self.vivant = False
        self.ecran.fermer()
        self.couper = self.cerveau.arret = True
        self.bouche.taire()
        self.cerveau.fermer()
        self.quit()

    def _animer(self):
        self.niveau *= .88
        self.cercle.queue_draw()
        return self.vivant

    def _dessiner(self, zone, c):
        l, h, t = zone.get_allocated_width(), zone.get_allocated_height(), time.monotonic()
        x, y, r = l / 2, h / 2, min(l, h) * .27
        rouge, vert, bleu = COULEURS[self.etat]
        souffle = {"ecoute": self.niveau * .9, "parle": .25 + .2 * math.sin(t * 9) * math.sin(t * 5.3)}.get(self.etat, .05 + .05 * math.sin(t * 1.6))
        for i in range(5, 0, -1):  # halo
            c.set_source_rgba(rouge, vert, bleu, .055)
            c.arc(x, y, r * (1 + i * (.09 + souffle * .11)), 0, 2 * math.pi)
            c.fill()
        c.set_line_cap(1)
        n = 64  # onde qui suit la voix
        for i in range(n):
            a = 2 * math.pi * i / n
            v = abs(math.sin(a * 5 + t * 3) * math.cos(a * 3 - t * 2.1)) * souffle
            c.set_source_rgba(rouge, vert, bleu, .35 + .65 * min(1, v * 2))
            c.set_line_width(2.4)
            c.move_to(x + math.cos(a) * r, y + math.sin(a) * r)
            c.line_to(x + math.cos(a) * r * (1.05 + v * .7), y + math.sin(a) * r * (1.05 + v * .7))
            c.stroke()
        if self.etat in ("reflechit", "charge"):
            c.set_source_rgba(rouge, vert, bleu, .95)
            c.set_line_width(4)
            for k in range(3):
                c.arc(x, y, r * .82, t * 3 + k * 2.094, t * 3 + k * 2.094 + .9)
                c.stroke()
        c.set_source_rgba(rouge, vert, bleu, .22)
        c.arc(x, y, r * .7, 0, 2 * math.pi)
        c.fill()
        c.set_source_rgba(1, 1, 1, .92)  # micro
        c.set_line_width(r * .17)
        c.move_to(x, y - r * .2)
        c.line_to(x, y + r * .02)
        c.stroke()
        c.set_line_width(r * .05)
        c.arc(x, y + r * .02, r * .2, 0, math.pi)
        c.stroke()
        c.move_to(x, y + r * .22)
        c.line_to(x, y + r * .34)
        c.stroke()

    def _ajouter(self, style, morceau, neuf=True):
        self.ecran.pousser(t=style, v=morceau, neuf=neuf)
        t = self.texte.get_buffer()
        if neuf and t.get_char_count():
            t.insert(t.get_end_iter(), "\n")
        t.insert_with_tags_by_name(t.get_end_iter(), morceau, style)
        GLib.idle_add(lambda: self.defile.get_vadjustment().set_value(self.defile.get_vadjustment().get_upper()) and False)

    def _mettre(self, etat):
        if etat != self.etat:
            self.ecran.pousser(t="etat", v=etat)
        self.etat = etat
        self.legende.set_text("Dites « Hey Jarvis », ou cliquez sur le cercle" if etat == "pret" and reglages.lire("appel") else ETATS[etat])

    # --- Commandes de l'utilisateur
    def toucher(self):
        if self.etat == "ecoute":
            self.couper = True
        elif self.etat in ("parle", "reflechit"):
            self.taire()
        elif self.etat == "pret":
            self.demandes.put(("ecouter",))

    def taire(self):
        self.couper = self.cerveau.arret = True
        self.bouche.taire()

    def _ecrit(self, e):
        t = e.get_text().strip()
        if t:
            self.dire(t)
            e.set_text("")

    # --- Travail en arrière-plan
    def _ui(self, f, *a):
        GLib.idle_add(lambda: f(*a) and False)

    def _travail(self):
        self.cerveau.demarrer()
        try:
            self.bouche.charger()
            self.oreille.charger()
        except Exception as e:
            self._ui(self._ajouter, "source", f"La voix ne marche pas ({type(e).__name__}). Vous pouvez m'écrire. Réinstallez-moi depuis le Centre pour réparer.")
        threading.Thread(target=self.cerveau.prechauffer, daemon=True).start()
        bonjour = f"Bonjour {reglages.prenom()}. À votre service."
        self._ui(self._ajouter, "jarvis", bonjour)
        manques = journee.reprendre()
        if manques:
            self._ui(self._ajouter, "jarvis", "Pendant mon absence : " + ", ".join(manques) + ".")
        if reglages.lire("voix"):
            self.bouche.dire(bonjour + (" Pendant mon absence, il y avait : " + ", ".join(manques) + "." if manques else ""))
        while self.vivant:
            self._ui(self._mettre, "pret")
            try:
                demande = self.demandes.get(timeout=.2 if reglages.lire("appel") else 3600)
            except queue.Empty:
                if not reglages.lire("appel"):
                    continue
                demande = self._veiller()
            self.couper = False
            if demande[0] in ("texte", "cours"):
                if demande[0] == "texte":
                    self._traiter(demande[1])
                elif not self.lecon.actif:
                    if demande[1] != "fin" and not demande[1].startswith("dire:"):
                        self.lecon.prevoir(demande[1])
                        self._ouvrir_cours()
                elif demande[1].startswith("dire:"):
                    self._cours(self.lecon.repondre(demande[1][5:], "fr"))
                else:
                    self._cours(self.lecon.choisir(demande[1]))
                if self.lecon.actif and self.demandes.empty() and not self.couper and reglages.lire("voix"):
                    self._conversation()
            elif demande[0] == "ecouter":
                self._conversation()

    def _veiller(self):
        try:
            if not self.oreille.appel:
                self.oreille.charger_appel()
            self.bouche.attendre()
            if self.oreille.attendre_appel(lambda: self.vivant and self.demandes.empty() and reglages.lire("appel")):
                if not self.ecran.ouvert():
                    self._ui(self.fen.show_all)
                return ("ecouter",)
        except Exception as e:
            print("Appel :", e, file=sys.stderr)
            time.sleep(2)
        return ("rien",)

    def _conversation(self):
        while self.vivant and self.oreille.whisper:
            self.bouche.taire()
            self.bouche.attendre()
            self._ui(self._mettre, "ecoute")
            en_cours = self.lecon.actif      # pour parler une autre langue, il faut le temps de chercher ses mots
            son = self.oreille.ecouter(lambda: self.vivant and not self.couper, self._entendre, patience=15 if en_cours else 6, silence=1.5 if en_cours else .9)
            if son is None:
                if en_cours and not self.couper:
                    self._ui(self._ajouter, "source", "Je vous attends. Touchez le cercle pour reprendre, ou dites « fin du cours ».")
                return
            self._ui(self._mettre, "reflechit")
            texte, langue = self.oreille.transcrire_cours(son, anglais.langue_de, .45 if self.lecon.question else .25) if en_cours else (self.oreille.transcrire(son), None)
            if not texte and en_cours:
                self._ui(self._ajouter, "source", "Je n'ai pas entendu la phrase. Dites-la encore une fois.")
                continue
            if not texte:
                self._ui(self._ajouter, "source", "Je n'ai pas compris. Parlez plus près du micro.")
                return
            self.couper = False
            question = self._traiter(texte, langue)
            if self.lecon.actif and not self.couper:
                continue
            if not question or self.couper or not reglages.lire("voix"):
                return  # sinon Jarvis vient de poser une question : il écoute la réponse

    def _entendre(self, n):
        self.niveau = max(self.niveau, n)
        self.ecran.pousser(t="niveau", v=round(n, 2))

    def _cours(self, suite):
        """Ce que dit le prof d'anglais. L'anglais est entre accolades : il a sa propre voix."""
        for genre, x in suite:
            if genre == "panneau":
                actions.afficher("anglais", {"cours": x})
                continue
            self._ui(self._ajouter, "source" if genre == "source" else "jarvis", re.sub(r"[{}]", "", x))
            if genre == "texte" and reglages.lire("voix"):
                self.bouche.vitesse = self.lecon.vitesse
                self._ui(self._mettre, "parle")
                self.bouche.dire(x)
            if self.couper:
                break
        self.bouche.attendre()

    def _ouvrir_cours(self):
        """La voix anglaise se télécharge une seule fois, au premier cours."""
        if not self.bouche.anglaise:
            if not os.path.exists(anglais.VOIX + ".json"):
                t = "Un instant, je télécharge ma voix anglaise. C'est seulement la première fois."
                self._ui(self._ajouter, "jarvis", t)
                if reglages.lire("voix"):
                    self.bouche.dire(t)
            try:
                if not anglais.voix_prete():
                    raise OSError("absente")
                self.bouche.charger_anglaise(anglais.VOIX)
            except Exception:
                self._ui(self._ajouter, "source", "Ma voix anglaise n'a pas pu se télécharger : les phrases s'affichent, mais je ne les lis pas. Vérifiez Internet, puis relancez le cours.")
        self._cours(self.lecon.ouvrir())

    def _traiter(self, texte, langue=None):
        self._ui(self._ajouter, "moi", texte)
        self._ui(self._mettre, "reflechit")
        if self.lecon.actif:
            self._cours(self.lecon.repondre(texte, langue))
            return False
        neuf, reste, tout = True, "", ""
        for genre, morceau in self.cerveau.repondre(texte, self._rappel):
            if genre == "source":
                self._ui(self._ajouter, "source", morceau)
                continue
            if not morceau:
                continue
            self._ui(self._ajouter, "jarvis", morceau, neuf)
            neuf, tout = False, tout + morceau
            if reglages.lire("voix"):
                finies, reste = voix.phrases(reste + morceau)
                for f in finies:
                    self._ui(self._mettre, "parle")
                    self.bouche.dire(f)
        if reglages.lire("voix") and reste.strip() and not self.cerveau.arret:
            self._ui(self._mettre, "parle")
            self.bouche.dire(reste)
        memoire.noter(texte, tout, self.cerveau.action)
        self.bouche.attendre()
        if self.lecon.prevu:
            self._ouvrir_cours()
            return False
        return tout.strip().endswith("?")

    def _rappel(self, texte):
        self._ui(self._ajouter, "jarvis", texte)
        self._ui(lambda: self.ecran.ouvert() and self.ecran.devant() or self.ecran.ouvert() or self.fen.present())
        self.bouche.dire(texte)


def principal():
    if len(sys.argv) > 2 and sys.argv[1] == "--texte":  # jarvis --texte "ouvre firefox" : sans fenêtre ni voix
        c = cerveau.Cerveau()
        c.demarrer()
        try:
            for genre, m in c.repondre(" ".join(sys.argv[2:])):
                print(m if genre == "texte" else f"[{m}]", end="" if genre == "texte" else "\n", flush=True)
            print()
        finally:
            c.fermer()
        return
    GLib.set_prgname("volt-jarvis")
    Jarvis().run([])


if __name__ == "__main__":
    principal()
