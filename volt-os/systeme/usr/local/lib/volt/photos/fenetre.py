"""La fenêtre de « Photos iCloud vers Android »."""
import collections, json, os, signal, subprocess, sys, time, warnings

import gi
gi.require_version("Gtk", "3.0")
gi.require_version("Gdk", "3.0")
from gi.repository import Gdk, Gio, GLib, Gtk, Pango

import moteur

warnings.filterwarnings("ignore", category=DeprecationWarning)
REGLAGES = os.path.expanduser("~/.config/volt/photos.json")
STYLE = b"""
window, .fond { background: #0b1220; color: #dbe7f5; }
headerbar { background: #0b1220; border: none; box-shadow: none; } headerbar .title { color: #dbe7f5; }
headerbar button { background: transparent; border: none; box-shadow: none; color: #dbe7f5; }
.carte { background: #131d31; border: 1px solid #22314f; border-radius: 14px; padding: 16px 18px; }
.titre { font-weight: bold; font-size: 12pt; color: #fff; }
.texte { color: #b4c5dc; font-size: 10.5pt; }
.vert { color: #5fd38d; } .orange { color: #f2b84b; } .rouge { color: #ff8d85; }
.grand { font-size: 25pt; font-weight: bold; color: #fff; }
entry { background: #0b1220; color: #fff; border: 1px solid #35507f; border-radius: 9px; padding: 8px 12px; caret-color: #fff; box-shadow: none; }
entry:focus { border-color: #4a9be8; }
entry.code { font-size: 20pt; letter-spacing: 8px; }
checkbutton { color: #b4c5dc; }
checkbutton check { background: #0b1220; border: 1px solid #35507f; } checkbutton check:checked { background: #1f7fd6; color: #fff; }
button.principal { background: #1f7fd6; color: #fff; border: none; border-radius: 12px; padding: 13px; font-weight: bold; font-size: 12pt; text-shadow: none; box-shadow: none; }
button.principal:hover { background: #2b8ee8; } button.principal:disabled { background: #22314f; color: #7d8fa8; }
button.principal.calme { background: #22314f; }
button.petit { background: #22314f; color: #dbe7f5; border: none; border-radius: 9px; padding: 7px 12px; text-shadow: none; box-shadow: none; }
progressbar trough { background: #0b1220; border: none; min-height: 10px; border-radius: 5px; }
progressbar progress { background: #1f7fd6; border: none; min-height: 10px; border-radius: 5px; }
"""
TELEPHONE = {
    "absent": ("orange", "Branche ton téléphone avec le câble USB",
               "La première fois seulement, sur le téléphone :\n"
               "1.  Paramètres → À propos du téléphone → touche 7 fois « Numéro de build »\n"
               "2.  Paramètres → Système → Options pour les développeurs → active « Débogage USB »"),
    "autoriser": ("orange", "Regarde l'écran de ton téléphone", "Déverrouille-le, coche « Toujours autoriser », puis touche « Autoriser »."),
    "droits": ("orange", "Débranche et rebranche le câble", "Si ça ne change rien, redémarre le PC."),
}
CALME = "Téléchargement en cours. Tu peux faire autre chose, mais laisse cette fenêtre ouverte et le chargeur branché."


def poids(o):
    return f"{o / 1e9:.1f} Go".replace(".", ",") if o >= 1e9 else f"{o / 1e6:.0f} Mo"


def nombre(n):
    return f"{n:,}".replace(",", "\u202f")


def duree(s):
    if s < 90:
        return "1 minute"
    if s < 5400:
        return f"{round(s / 60)} minutes"
    return f"{round(s / 3600)} heures" if s < 130000 else f"{round(s / 86400)} jours"


def classe(w, *noms):
    for n in noms:
        w.get_style_context().add_class(n)
    return w


class Texte(Gtk.Label):
    def set_text(self, t):  # pas de retour à la ligne juste après « ou avant »
        super().set_text(t.replace("« ", "«\u00a0").replace(" »", "\u00a0»").replace(" :", "\u00a0:"))


def label(texte="", *noms, **k):
    l = classe(Texte(xalign=0, wrap=True, wrap_mode=Pango.WrapMode.WORD_CHAR, max_width_chars=50, **k), *noms)
    l.set_text(texte)
    return l


def boite(*enfants, espace=8, horizontal=False):
    b = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL if horizontal else Gtk.Orientation.VERTICAL, spacing=espace)
    for e in enfants:
        b.pack_start(e, False, False, 0)
    return b


class Photos(Gtk.Application):
    def __init__(self):
        super().__init__(application_id="fr.voltos.Photos", flags=Gio.ApplicationFlags.FLAGS_NONE)
        self.fen, self.mode, self.cadence = None, "pret", collections.deque()
        try:
            self.reglages = json.load(open(REGLAGES))
        except (OSError, ValueError):
            self.reglages = {}

    def do_activate(self):
        if self.fen:
            return self.fen.present()
        css = Gtk.CssProvider()
        css.load_from_data(STYLE)
        Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), css, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION)
        self.fen = Gtk.ApplicationWindow(application=self, title="Photos iCloud vers Android", icon_name="volt-photos", default_width=560, resizable=False)
        barre = Gtk.HeaderBar(title="Photos iCloud vers Android", show_close_button=True)
        barre.pack_end(self._menu())
        self.fen.set_titlebar(barre)
        # 1. Le téléphone
        self.tel_titre, self.tel_texte = label("Je cherche ton téléphone…", "titre"), label("", "texte")
        # 2. iCloud
        self.mail = Gtk.Entry(text=self.reglages.get("mail", ""), input_purpose=Gtk.InputPurpose.EMAIL)
        self.mdp = Gtk.Entry(visibility=False, input_purpose=Gtk.InputPurpose.PASSWORD, caps_lock_warning=True)
        self.live = Gtk.CheckButton(label="Prendre aussi les petites vidéos des Live Photos (plus long)", active=self.reglages.get("live", False))
        self.code = classe(Gtk.Entry(placeholder_text="000000", max_length=6, max_width_chars=8, width_chars=8, input_purpose=Gtk.InputPurpose.DIGITS), "code")
        self.code.connect("changed", self._code_change)
        for e in (self.mail, self.mdp, self.code):
            e.connect("activate", lambda *_: self.bouton.get_sensitive() and self.bouton.clicked())
            e.connect("changed", lambda *_: self._bouton())
        self.sms = Gtk.Box(spacing=8)
        self.ic_titre, self.ic_texte = label("Ton compte iCloud", "titre"), label("", "texte")
        self.mail_nom, self.mdp_nom = label("Adresse de ton compte Apple", "texte"), label("Mot de passe Apple", "texte")
        self.avis = label("", "texte", "rouge")
        # 3. L'avancée
        self.compte, self.detail, self.etape = label("", "grand"), label("", "texte"), label("", "texte")
        self.barre = Gtk.ProgressBar()
        self.bouton = classe(Gtk.Button(label="Tout transférer"), "principal")
        self.bouton.connect("clicked", self._clic)
        self.note = label("Rien n'est supprimé d'iCloud. Ton mot de passe part seulement chez Apple et n'est pas enregistré.", "texte")
        self.carte_tel = classe(boite(self.tel_titre, self.tel_texte), "carte")
        self.carte_ic = classe(boite(self.ic_titre, self.ic_texte, boite(self.mail_nom, self.mail, espace=4), boite(self.mdp_nom, self.mdp, espace=4), self.live, self.code, self.sms, self.avis, espace=10), "carte")
        self.carte_av = classe(boite(self.compte, self.barre, self.detail, self.etape, espace=10), "carte")
        tout = boite(self.carte_tel, self.carte_ic, self.carte_av, self.bouton, self.note, espace=12)
        tout.set_property("margin", 16)
        self.fen.add(tout)
        self.fen.connect("delete-event", self._croix)
        GLib.timeout_add_seconds(2, self._activite)
        self.fen.show_all()
        self.m = moteur.Moteur(lambda e, **i: GLib.idle_add(self._evenement, e, i))
        GLib.unix_signal_add(GLib.PRIORITY_DEFAULT, signal.SIGTERM, self._partir)
        self._passer("pret")
        (self.mdp if self.mail.get_text() else self.mail).grab_focus()

    def _menu(self):
        m = Gtk.Menu()
        for nom, f in (("Me déconnecter d'iCloud", self._oublier), ("Voir le journal", lambda *_: os.path.exists(moteur.JOURNAL) and subprocess.Popen(["xdg-open", moteur.JOURNAL]))):
            i = Gtk.MenuItem(label=nom)
            i.connect("activate", f)
            m.append(i)
        m.show_all()
        return Gtk.MenuButton(popup=m, image=Gtk.Image.new_from_icon_name("open-menu-symbolic", Gtk.IconSize.BUTTON))

    # --- Ce qu'on voit selon le moment
    def _passer(self, mode, avis=""):
        self.mode = mode
        reprise = mode in ("pret", "erreur") and self.m.session() and self.m.copies
        self.ic_titre.set_text({"code": "Tape le code d'Apple", "mdp": "Apple redemande ton mot de passe", "marche": "Connecté à iCloud" if self.m.total else "Ton compte iCloud", "fini": "Déconnecté d'iCloud"}.get(mode, "Ton compte iCloud"))
        self.ic_texte.set_text({"code": "Il s'affiche sur ton iPhone ou ton iPad : touche « Autoriser », puis recopie les 6 chiffres.", "marche": self.mail.get_text()}.get(mode, ""))
        self.avis.set_text(avis)
        visibles = {self.mail: mode in ("pret", "erreur"), self.mdp: mode == "mdp" or mode in ("pret", "erreur") and not reprise, self.live: mode in ("pret", "erreur"),
                    self.code: mode == "code", self.sms: mode == "code", self.ic_texte: mode in ("code", "marche"), self.avis: bool(avis),
                    self.carte_av: mode in ("marche", "fini") or bool(self.m.copies) and mode != "code", self.barre: mode in ("marche", "fini"), self.etape: mode == "marche" and bool(self.etape.get_text()),
                    self.detail: bool(self.detail.get_text()), self.carte_ic: mode != "fini", self.note: mode in ("pret", "erreur", "mdp")}
        for w, v in visibles.items():
            w.set_visible(v)
        for w in (self.mail, self.mdp):
            w.get_parent().set_visible(w.get_visible())
        self.bouton.set_label({"pret": "Reprendre" if reprise else "Tout transférer", "marche": "Arrêter", "code": "Valider le code", "mdp": "Se connecter", "fini": "Fermer", "erreur": "Réessayer"}[mode])
        c = self.bouton.get_style_context()
        (c.add_class if mode == "marche" else c.remove_class)("calme")
        self._compter()
        self._bouton()
        for w in (self.sms, self.carte_ic):  # sinon les boutons SMS, ajoutés après coup, restent écrasés
            w.queue_resize()
        GLib.timeout_add(150, lambda: self.fen.resize(560, 1))

    def _bouton(self):
        m, adresse, mdp = self.mode, "@" in self.mail.get_text(), bool(self.mdp.get_text())
        self.bouton.set_sensitive(len(self.code.get_text()) == 6 if m == "code" else mdp if m == "mdp" else adresse and (mdp or not self.mdp.get_visible()) if m in ("pret", "erreur") else not (m == "marche" and self.m.arret))

    def _code_change(self, e):
        t = e.get_text()
        c = "".join(x for x in t if x.isdigit())
        if c != t:
            GLib.idle_add(e.set_text, c)

    def _compter(self):
        n, t = self.m.photos(), self.m.total
        self.compte.set_text(f"{nombre(n)} sur {nombre(t)}" if t and n <= t else f"{nombre(n)} photos et vidéos" if n else "C'est parti…" if self.mode == "marche" else "")
        self.barre.set_fraction(min(1, n / t) if t else 0)

    def _clic(self, *_):
        if self.mode in ("pret", "erreur"):
            mail, mdp = self.mail.get_text().strip(), self.mdp.get_text()
            self.reglages = {"mail": mail, "live": self.live.get_active()}
            os.makedirs(os.path.dirname(REGLAGES), exist_ok=True)
            with open(os.open(REGLAGES, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), "w") as f:
                json.dump(self.reglages, f)
            self.cadence.clear()
            self.detail.set_text("")
            self.etape.set_text("Connexion à iCloud…")
            self.m.total = 0
            self.m.demarrer(mail, mdp or None, self.live.get_active())
            self.mdp.set_text("")
            self._passer("marche")
        elif self.mode in ("code", "mdp"):
            e = self.code if self.mode == "code" else self.mdp
            self.m.repondre(e.get_text())
            e.set_text("")
            self._passer("marche")
        elif self.mode == "marche":
            self.m.arreter()
            self.etape.set_text("J'arrête…")
            self._passer("marche")
        else:
            self._partir()

    # --- Ce que le moteur raconte
    def _evenement(self, e, i):
        if e == "telephone":
            c = self.tel_titre.get_style_context()
            for n in ("vert", "orange"):
                c.remove_class(n)
            if i["etat"] == "pret":
                coul, titre, texte = "vert", f"✓  {i['nom']} connecté", (f"{i['libre'] / moteur.GO:.0f} Go libres. " if i["libre"] else "") + "Garde-le branché.\nPour que rien ne parte chez Google, vérifie que la sauvegarde est coupée dans l'appli Google Photos."
            else:
                coul, titre, texte = TELEPHONE[i["etat"]]
            c.add_class(coul)
            self.tel_titre.set_text(titre)
            self.tel_texte.set_text(texte)
        elif e == "question":
            if i["quoi"] == "code":
                for w in self.sms.get_children():
                    w.destroy()
                for lettre, numero in i["numeros"]:
                    b = classe(Gtk.Button(label=f"Recevoir un SMS au …{numero[-2:]}"), "petit")
                    b.connect("clicked", lambda _, l=lettre: (self.m.repondre(l), self._passer("marche")))
                    b.show()
                    self.sms.pack_start(b, False, False, 0)
            self.code.set_text("")
            self._passer(i["quoi"])
            if i.get("sms"):
                self.ic_texte.set_text("Apple vient de l'envoyer par SMS. Recopie les 6 chiffres.")
            (self.code if i["quoi"] == "code" else self.mdp).grab_focus()
            self.fen.present()
        elif e in ("etape", "plein", "copie_refusee"):
            self.etape.set_text({"plein": f"{i.get('nom')} est plein. Fais de la place dessus : je continuerai tout seul.", "copie_refusee": "Le téléphone refuse la copie. Débranche le câble, rebranche-le, et garde l'écran allumé un instant."}.get(e) or i["texte"])
            self.etape.set_visible(self.mode == "marche")
        elif e == "connecte":
            self.etape.set_text(CALME)
            self._passer("marche")
        elif e == "copie":
            self.detail.set_text(f"En ce moment : {i['nom']}  ·  {i['annee']}" + self._reste())
            self.detail.show()
        elif e == "avance":
            self.cadence.append((time.time(), i["photos"]))
            while self.cadence[-1][0] - self.cadence[0][0] > 1200:
                self.cadence.popleft()
            self._compter()
        elif e == "fini":
            self.detail.set_text((f"Terminé : {nombre(i['nouvelles'])} fichiers copiés et vérifiés. " if i["nouvelles"] else "Terminé : rien de nouveau. ") + "Dans la galerie du téléphone, cherche les albums « iCloud-année ».\n\n"
                                 "Sur le téléphone, tu peux maintenant désactiver « Débogage USB »."
                                 + (f"\n\niCloud en annonce {nombre(i['total'])} : il compte parfois des doublons, que je copie une seule fois." if i["total"] > i["photos"] and not i["manque"] else "")
                                 + ("\n\nLa photothèque partagée n'a pas pu être lue : Apple ne la donne pas pour l'instant. Relance l'outil un autre jour pour la prendre." if i["partagee"] else "")
                                 + ("\n\nApple n'avait pas fini de ranger les photos : relance l'outil dans quelques jours, il ne prendra que celles qui manquent." if i["classement"] else "")
                                 + (f"\n\n{i['manque']} photos n'ont pas pu être prises : iCloud ne les donne pas. Elles sont dans le menu, « Voir le journal »." if i["manque"] else ""))
            self._passer("fini")
            self.compte.set_text(f"✓  {nombre(i['photos'])} photos et vidéos")
            self.barre.set_fraction(1)
            self._notifier("Toutes tes photos sont sur ton téléphone.")
        elif e == "erreur":
            self._passer("erreur", i["texte"])
            self.mdp.get_visible() and self.mdp.grab_focus()
            self._notifier("Le transfert s'est arrêté : " + i["texte"])
        elif e == "arrete":
            self.detail.set_text("En pause. Appuie sur « Reprendre » quand tu veux : rien n'est refait.")
            self._passer("pret")
            if self.mode_fin:
                self._partir()

    mode_fin = False

    def _activite(self):
        """Pendant une grosse vidéo, le compteur n'avance pas : on montre les octets reçus."""
        if self.mode == "marche" and self.m.total and not self.m.arret:
            copie, recu = self.m.copie or 0, self.m.recu()
            t = (f"Je copie {poids(copie)} sur le téléphone…" if copie > 100e6 else "") or (f"Grosse vidéo en cours de téléchargement : {poids(recu)} reçus." if recu > 30e6 else "")
            if t or self.grosse:
                self.etape.set_text(t or CALME)
            self.grosse = bool(t)
        return True

    grosse = False

    def _reste(self):
        if len(self.cadence) < 2 or not self.m.total:
            return ""
        (t0, n0), (t1, n1) = self.cadence[0], self.cadence[-1]
        if t1 - t0 < 60 or n1 - n0 < 20:
            return ""
        return f"\nEncore environ {duree((self.m.total - n1) * (t1 - t0) / (n1 - n0))}" if self.m.total > n1 else ""

    def _notifier(self, texte):
        if not self.fen.is_active():
            try:
                subprocess.Popen(["notify-send", "-i", "volt-photos", "Photos iCloud vers Android", texte])
            except OSError:
                pass

    # --- Partir
    def _oublier(self, *_):
        if self.m.actif:
            return
        self.m.oublier()
        self.mail.set_text("")
        try:
            os.remove(REGLAGES)
        except OSError:
            pass
        self._passer("pret")

    def _croix(self, *_):
        if self.mode in ("marche", "code", "mdp") and not self.mode_fin:
            d = Gtk.MessageDialog(transient_for=self.fen, modal=True, message_type=Gtk.MessageType.QUESTION, text="Arrêter le transfert ?", secondary_text="Il reprendra où il en était la prochaine fois.")
            d.add_buttons("Continuer", Gtk.ResponseType.CANCEL, "Arrêter", Gtk.ResponseType.OK)
            r = d.run()
            d.destroy()
            if r == Gtk.ResponseType.OK:
                self.mode_fin = True
                self.m.arreter()
                self.etape.set_text("J'arrête après les photos en cours…")
                self._passer("marche")
            return True
        self._partir()
        return True

    def _partir(self, *_):
        self.m.ferme = True
        self.m.arreter()
        self.quit()
        return False


if __name__ == "__main__":
    sys.exit(Photos().run([]))
