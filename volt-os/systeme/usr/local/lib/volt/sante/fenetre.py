"""La fenêtre « Santé du PC »."""
import json, math, os, subprocess, sys, threading, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gi
for n, v in (("Gtk", "3.0"), ("Gdk", "3.0"), ("PangoCairo", "1.0")):
    gi.require_version(n, v)
from gi.repository import Gdk, GLib, Gtk, Pango, PangoCairo
import mesures as M, veille as V

CSS = b"""
window{background:#f1f4f8;color:#17212e}
.entete{background:#131d31;padding:0 14px}.entete label{color:#fff;font-weight:700;font-size:16px}
.entete button{background:none;border:0;border-radius:0;box-shadow:none;color:#b7c6d8;padding:13px 14px;border-bottom:3px solid transparent;text-shadow:none}.entete button label{color:inherit;font-weight:400;font-size:14px}
.entete button:checked{color:#fff;border-bottom-color:#5aaeff}.entete button:checked label{font-weight:700}
.carte{background:#fff;border:1px solid #cfd8e2;border-radius:10px;padding:14px 16px}
.titre{font-size:20px;font-weight:700}.sous{color:#5b6b7d}.gras{font-weight:700}
.v0{background:#dcf5e8;border-color:#8ad4ae}.v1{background:#fff4d6;border-color:#e5c56d}.v2{background:#fdeceb;border-color:#e59a94}
.e0{color:#0a7a43;font-weight:700}.e1{color:#8a5a00;font-weight:700}.e2{color:#c62828;font-weight:700}
.fort{background:#0b5fae;color:#fff;border-radius:8px;padding:11px 22px;font-weight:700;border:0;box-shadow:none;text-shadow:none}.fort label{color:#fff}.fort:hover{background:#094f92}
.simple{background:#fff;color:#17212e;border:1px solid #cfd8e2;border-radius:8px;padding:8px 14px;box-shadow:none;text-shadow:none}
"""
COUL = [(.05, .60, .33), (.85, .58, .05), (.80, .17, .15)]


def L(t, cl="", x=0, plie=True):
    e = Gtk.Label(label=t, xalign=x)
    e.set_line_wrap(plie)
    for c in cl.split():
        e.get_style_context().add_class(c)
    return e


def B(*enf, v=True, e=8, cl=""):
    b = Gtk.Box(orientation=Gtk.Orientation.VERTICAL if v else Gtk.Orientation.HORIZONTAL, spacing=e)
    for c in cl.split():
        b.get_style_context().add_class(c)
    for x in enf:
        if x is not None:
            b.pack_start(x, False, False, 0)
    return b


def bouton(t, f, cl="simple"):
    b = Gtk.Button(label=t)
    b.get_style_context().add_class(cl)
    b.connect("clicked", lambda *_: f())
    return b


class Tuile(Gtk.DrawingArea):
    """Une constante en direct : le chiffre, et la courbe des deux dernières minutes."""
    def __init__(self, nom, mini, maxi, a, b, unite):
        super().__init__()
        self.nom, self.mini, self.maxi, self.a, self.b, self.u = nom, mini, maxi, a, b, unite
        self.v, self.detail, self.texte = [], "", None
        self.set_size_request(250, 168)
        self.connect("draw", self.dessiner)

    def ajouter(self, x, detail="", texte=None):
        self.v = (self.v + [x])[-120:]
        self.detail, self.texte = detail, texte
        self.queue_draw()

    def dessiner(self, w, c):
        W, H = self.get_allocated_width(), self.get_allocated_height()
        r = 10
        c.new_sub_path()
        for x, y, a in ((W - r - .5, r + .5, -90), (W - r - .5, H - r - .5, 0), (r + .5, H - r - .5, 90), (r + .5, r + .5, 180)):
            c.arc(x, y, r, math.radians(a), math.radians(a + 90))
        c.close_path()
        c.set_source_rgb(1, 1, 1)
        c.fill_preserve()
        c.set_source_rgb(.81, .85, .89)
        c.set_line_width(1)
        c.stroke_preserve()
        c.clip()
        x = self.v[-1] if self.v else None
        n = M.niveau(x, self.a, self.b) if x is not None else 0
        k = COUL[n]
        pts = [(W - (len(self.v) - 1 - i) * W / 119, H - 3 - (max(self.mini, min(self.maxi, y)) - self.mini) / (self.maxi - self.mini) * (H * .46)) for i, y in enumerate(self.v) if y is not None]
        if len(pts) > 1:
            c.move_to(pts[0][0], H)
            for p in pts:
                c.line_to(*p)
            c.line_to(pts[-1][0], H)
            c.close_path()
            c.set_source_rgba(*k, .13)
            c.fill()
            c.move_to(*pts[0])
            for p in pts[1:]:
                c.line_to(*p)
            c.set_source_rgb(*k)
            c.set_line_width(2)
            c.stroke()

        def ecrire(t, px, py, z, gras, coul, droite=False):
            l = self.create_pango_layout(t)
            l.set_font_description(Pango.FontDescription(("Bold " if gras else "") + str(z)))
            c.set_source_rgb(*coul)
            c.move_to(px - (l.get_pixel_size()[0] if droite else 0), py)
            PangoCairo.show_layout(c, l)
        ecrire(self.nom, 14, 10, 10.5, True, (.36, .42, .49))
        ecrire(self.texte if self.texte else "–" if x is None else f"{x:.0f} {self.u}", 13, 29, 23, True, (.09, .13, .18))
        if x is not None:
            ecrire(M.MOTS[n], W - 14, 10, 10, True, k, True)
        ecrire(self.detail, 14, 70, 9.5, False, (.36, .42, .49))


class Fenetre(Gtk.Window):
    def __init__(self, page=0):
        super().__init__(title="Santé du PC")
        self.set_icon_name("volt-sante")
        self.set_wmclass("volt-sante", "volt-sante")
        self.set_default_size(1000, 720)
        p = Gtk.CssProvider()
        p.load_from_data(CSS)
        Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), p, 900)
        self.m, self.f, self.test, self.fin = M.Mesures(), M.fiche(), None, False
        self.m.programmes()
        self.pile = Gtk.Stack()
        self.pile.set_transition_type(Gtk.StackTransitionType.NONE)
        tete = B(L("Santé du PC"), v=False, e=18, cl="entete")
        g = None
        self.ong = []
        for i, (t, f) in enumerate((("En direct", self.p_direct), ("Test au repos", self.p_repos), ("Test en effort", self.p_effort), ("Journal et alertes", self.p_journal))):
            s = Gtk.ScrolledWindow()
            s.add(f())
            self.pile.add_named(s, str(i))
            b = Gtk.RadioButton.new_with_label_from_widget(g, t)
            g = g or b
            b.set_mode(False)
            b.connect("toggled", lambda b, i=i: b.get_active() and self.aller(i))
            tete.pack_start(b, False, False, 0)
            self.ong.append(b)
        self.add(B(tete, e=0))
        self.get_child().pack_start(self.pile, True, True, 0)
        self.connect("destroy", self.quitter)
        self.show_all()
        self.ong[page].set_active(True)
        self.aller(page)
        self.tic()
        GLib.timeout_add(1000, self.tic)

    def aller(self, i):
        self.pile.set_visible_child_name(str(i))
        if i == 3:
            self.maj_journal()

    def quitter(self, *_):
        self.fin = True
        if self.test and self.test.get("effort"):
            self.test["effort"].arreter()
        Gtk.main_quit()

    # ------------------------------------------------ en direct
    def p_direct(self):
        self.t = {"cpu": Tuile("Processeur", 0, 100, 60, 90, "%"), "temp": Tuile("Température", 30, 100, 80, 93, "°C"), "mem": Tuile("Mémoire", 0, 100, 75, 90, "%"), "nv": Tuile("Carte NVIDIA", 0, 100, 97, 101, "%"), "dsk": Tuile("Disque", 0, 200, 300, 1500, "Mo/s"), "vent": Tuile("Ventilateur", 0, 6000, 4500, 5800, "tr/min")}
        g = Gtk.Grid(column_spacing=10, row_spacing=10, column_homogeneous=True)
        for i, k in enumerate(self.t):
            self.t[k].set_hexpand(True)
            g.attach(self.t[k], i % 3, i // 3, 1, 1)
        self.attente = L("", "sous")
        self.prog = Gtk.Grid(column_spacing=14, row_spacing=7)
        b = B(L(f"{self.f['pc']}, {self.f['cpu']}", "sous"), g, B(L("Ce qui travaille le plus en ce moment", "gras"), self.prog, self.attente, cl="carte", e=10), e=12)
        b.set_border_width(16)
        self.np = 0
        return b

    def tic(self):
        if self.fin:
            return False
        if self.test:
            self.test["pas"]()
            return True
        if self.pile.get_visible_child_name() != "0" or self.is_active() is False and self.np % 3:
            self.np += 1
            return True
        m = self.m.lire()
        t, nv = self.t, m["nv"]
        t["cpu"].ajouter(m["cpu"], (M.virgule(m["ghz"], 2) + " GHz, " if m["ghz"] else "") + f"{self.f['fils']} fils")
        t["temp"].ajouter(m["temp"], "Processeur" if m["temp"] is not None else "Capteur introuvable")
        t["mem"].ajouter(m["mem"], f"{M.virgule(m['mem'] * m['mem_go'] / 100)} Go sur {m['mem_go']:.0f}" + (f", {M.virgule(m['swap_go'])} sur le disque" if m["swap_go"] > .1 else ""))
        if not nv:
            t["nv"].ajouter(None, "Aucune carte NVIDIA vue")
        elif nv.get("dort"):
            t["nv"].ajouter(0, "Elle dort : elle ne consomme rien", "Endormie")
        else:
            t["nv"].ajouter(nv.get("util") or 0, ", ".join(x for x in (f"{nv['temp']:.0f} °C" if nv.get("temp") else "", f"{M.virgule(nv['w'])} W" if nv.get("w") else "", f"{nv['mem']:.0f} Mo" if nv.get("mem") else "") if x) or "Réveillée")
        t["dsk"].ajouter(m["lu"] + m["ecrit"], f"Il reste {m['libre_go']:.0f} Go" + (f", {m['temp_disque']:.0f} °C" if m["temp_disque"] else ""))
        t["vent"].ajouter(max(m["vent"]) if m["vent"] else None, "Le plus rapide" if m["vent"] else "Vitesse non donnée par ce PC", "Arrêté" if m["vent"] and max(m["vent"]) < 100 else None)
        if self.np % 3 == 0:
            self.montrer(self.prog, [x for x in self.m.programmes() if x[0] != "Santé du PC"][:7])
            a = max((m["attente_cpu"], "le processeur"), (m["attente_memory"], "la mémoire"), (m["attente_io"], "le disque"))
            self.attente.set_text(f"Les programmes attendent {a[1]} {a[0]:.0f} % du temps." + (" Le PC est surchargé." if a[0] > 40 else "") if a[0] > 10 else "Aucun programme n'attend : le PC suit.")
        self.np += 1
        return True

    def montrer(self, g, l, conseils=False):
        for e in g.get_children():
            g.remove(e)
        haut = max([x[1] for x in l] + [5])
        for i, x in enumerate(l):
            b = Gtk.LevelBar(min_value=0, max_value=haut, value=min(haut, x[1]))
            b.set_size_request(220, 8)
            b.set_valign(Gtk.Align.CENTER)
            n = L(x[0], "gras" if i == 0 else "", plie=False)
            n.set_size_request(210, -1)
            d = x[2] if conseils else (M.virgule(x[2] / 1000) + " Go" if x[2] >= 1000 else f"{x[2]:.0f} Mo")
            for j, e in enumerate((n, b, L(M.virgule(x[1]) + " %", plie=False), L(d, "sous"))):
                g.attach(e, j, i, 1, 1)
        g.show_all()

    # ------------------------------------------------ les tests
    def p_test(self, titre, texte, lancer, bt):
        z = B(e=12)
        z.set_border_width(16)
        self_ = {"z": z, "titre": titre, "texte": texte, "lancer": lancer, "bt": bt}
        self.accueil(self_)
        return z, self_

    def vider(self, z):
        for e in z.get_children():
            z.remove(e)

    def accueil(self, p, dernier=True):
        self.vider(p["z"])
        b = bouton(p["bt"], p["lancer"], "fort")
        b.set_halign(Gtk.Align.START)
        p["z"].pack_start(B(L(p["titre"], "titre"), L(p["texte"]), b, cl="carte", e=12), False, False, 0)
        l = [x for x in M.tests() if x["genre"] == ("repos" if p["bt"].endswith("(1 minute)") else "effort")]
        if l and dernier:
            p["z"].pack_start(L("Dernier test, " + time.strftime("le %d/%m à %H:%M", time.localtime(l[-1]["quand"])), "gras"), False, False, 0)
            self.resultat(p, l[-1])
        p["z"].show_all()

    def p_repos(self):
        z, self.pr = self.p_test("Est-ce que ton PC travaille trop, même au repos ?", "Ferme tes jeux et tes fenêtres, puis lance le test et ne touche plus à rien. Le mieux : attends 2 ou 3 minutes après le démarrage.", self.repos, "Lancer le test au repos (1 minute)")
        return z

    def p_effort(self):
        z, self.pe = self.p_test("Est-ce qu'il tient quand on le pousse ?", "Tous les cœurs travaillent à fond pendant 1 minute, puis il essaie le disque. Les ventilateurs vont souffler fort, c'est normal. Branche le chargeur et pose le PC sur une table.", self.effort, "Lancer le test en effort")
        return z

    def compteur(self, p, titre, texte, duree):
        self.vider(p["z"])
        barre, t, d = Gtk.ProgressBar(), L("", "sous"), L("", "titre")
        p["z"].pack_start(B(L(titre, "titre"), L(texte), barre, d, t, bouton("Arrêter", lambda: self.arreter(p)), cl="carte", e=12), False, False, 0)
        p["z"].show_all()
        return barre, d, t

    def arreter(self, p):
        if self.test and self.test.get("effort"):
            self.test["effort"].arreter()
        self.test = None
        self.accueil(p)

    def repos(self, duree=60, calme=8):
        barre, d, t = self.compteur(self.pr, "Ne touche à rien…", "Ni la souris, ni le clavier. Je regarde ce que le PC fait tout seul.", duree)
        l, t0 = [], time.monotonic()
        duree = float(os.environ.get("VOLT_DUREE", duree))
        calme = min(calme, duree / 3)
        etat = {"parti": False}

        def pas():
            s = time.monotonic() - t0
            m = self.m.lire(carte=False)
            if s >= calme and not etat["parti"]:
                etat["parti"] = True
                self.m.programmes()
            elif etat["parti"]:
                l.append(m)
            barre.set_fraction(min(1, s / duree))
            d.set_text(f"{max(0, duree - s):.0f} s")
            t.set_text("Je laisse le PC se calmer." if not etat["parti"] else f"Processeur {M.virgule(m['cpu'])} %" + (f", {m['temp']:.0f} °C" if m["temp"] else ""))
            if s >= duree and l:
                prog = self.m.programmes()
                l[-1]["nv"] = self.m.lire()["nv"] or l[-1]["nv"]
                r = M.juger_repos(l, prog)
                M.garder(r)
                self.test = None
                self.montrer_resultat(self.pr, r)
        self.test = {"pas": pas}
        pas()

    def effort(self, duree=60):
        duree = float(os.environ.get("VOLT_DUREE", duree))
        barre, d, t = self.compteur(self.pe, "Le PC travaille à fond…", "Tu peux arrêter quand tu veux.", duree)
        l, ry, t0, etat = [], [], time.monotonic(), {"n": 0, "t": time.monotonic(), "phase": 0, "dsk": None}
        avant = next((x for x in reversed(M.tests()) if x["genre"] == "effort"), None)
        self.test = {"effort": M.Effort(duree)}

        def disque():
            etat["dsk"] = M.vitesse_disque() or {}

        def pas():
            s, n, m = time.monotonic() - t0, self.test["effort"].total(), self.m.lire()
            if etat["phase"] == 0:
                x = time.monotonic()
                if s > 2:
                    ry.append((s, (n - etat["n"]) / max(.2, x - etat["t"])))
                    l.append(m)
                etat["n"], etat["t"] = n, x
                barre.set_fraction(min(1, s / duree))
                d.set_text(f"{max(0, duree - s):.0f} s")
                t.set_text(f"Processeur {m['cpu']:.0f} %" + (f", {m['temp']:.0f} °C" if m["temp"] else "") + (f", {M.virgule(m['ghz'], 2)} GHz" if m["ghz"] else ""))
                if s >= duree:
                    self.test["effort"].arreter()
                    etat["phase"] = 1
                    d.set_text("Le disque…")
                    t.set_text("J'écris et je relis un fichier de 400 Mo, puis je l'efface.")
                    threading.Thread(target=disque, daemon=True).start()
            elif etat["dsk"] is not None:
                r = M.juger_effort(l, ry, etat["dsk"], avant)
                M.garder(r)
                self.test = None
                self.montrer_resultat(self.pe, r)
            else:
                barre.pulse()
        self.test["pas"] = pas

    def montrer_resultat(self, p, r):
        self.vider(p["z"])
        self.resultat(p, r)
        p["z"].show_all()

    def resultat(self, p, r):
        g = Gtk.Grid(column_spacing=22, row_spacing=9)
        for j, t in enumerate(("Constante", "Chez toi", "Normal", "")):
            g.attach(L(t, "sous"), j, 0, 1, 1)
        for i, x in enumerate(r["constantes"], 1):
            for j, e in enumerate((L(x["nom"], plie=False), L(x["val"], "gras", plie=False), L(x["normal"], "sous", plie=False), L(M.MOTS[x["n"]], f"e{x['n']}", plie=False))):
                g.attach(e, j, i, 1, 1)

        def copier():
            Gtk.Clipboard.get(Gdk.SELECTION_CLIPBOARD).set_text(M.en_texte(r), -1)
            cop.set_label("Copié")
        cop = bouton("Copier le résultat", copier)
        p["z"].pack_start(B(L(r["titre"], "titre"), L(r["texte"]), cl=f"carte v{r['n']}", e=4), False, False, 0)
        p["z"].pack_start(B(g, cl="carte"), False, False, 0)
        if r["coupables"]:
            q = Gtk.Grid(column_spacing=14, row_spacing=9)
            self.montrer(q, r["coupables"], True)
            p["z"].pack_start(B(L("Ce qui a travaillé pendant le test", "gras"), q, cl="carte", e=10), False, False, 0)
        p["z"].pack_start(B(bouton("Recommencer", lambda: self.accueil(p, False)), cop, v=False), False, False, 0)

    # ------------------------------------------------ journal
    def p_journal(self):
        self.graphe = Gtk.DrawingArea()
        self.graphe.set_size_request(-1, 250)
        self.graphe.connect("draw", self.dessiner_journal)
        self.j, self.resume = [], L("", "")
        s = Gtk.Switch(active=V.reglages()["alertes"])
        s.set_valign(Gtk.Align.CENTER)
        s.connect("notify::active", lambda w, *_: V.regler(alertes=w.get_active()))
        t = B(L("M'alerter quand le PC est trop sollicité", "gras"), L("Une petite bulle, seulement si ça dure : processeur à fond pendant 1 min 30, plus de 95 °C pendant 30 secondes, mémoire ou disque presque pleins. Elle dit quel programme en est la cause.", "sous"), e=3)
        h = B(v=False, e=16, cl="carte")
        h.pack_start(t, True, True, 0)
        h.pack_start(s, False, False, 0)
        b = B(h, B(L("Les dernières 24 heures", "gras"), self.graphe, self.resume, cl="carte", e=8), e=12)
        b.set_border_width(16)
        return b

    def maj_journal(self):
        try:
            with open(M.JOURNAL) as f:
                l = [json.loads(x) for x in f if x.strip()]
        except (OSError, ValueError):
            l = []
        self.j = [x for x in l if x["t"] > time.time() - 86400]
        if self.j:
            n = len(self.j)
            T = [x["temp"] for x in self.j if x["temp"]]
            fort = sum(1 for x in self.j if x["cpu"] > 85)
            self.resume.set_text(f"PC allumé {n // 60} h {n % 60:02d}. Processeur : {M.virgule(sum(x['cpu'] for x in self.j) / n)} % en moyenne, à fond pendant {fort} min." + (f" Température : {sum(T) / len(T):.0f} °C en moyenne, {max(x['temp_max'] for x in self.j if x['temp_max'])} °C au plus." if T else ""))
        else:
            self.resume.set_text("Le journal se remplit une fois par minute. Reviens plus tard.")
        self.graphe.queue_draw()

    def dessiner_journal(self, w, c):
        W, H = w.get_allocated_width(), w.get_allocated_height()
        t1, X = time.time(), lambda t: 36 + (t - t1 + 86400) / 86400 * (W - 46)
        Y = lambda v: H - 24 - v / 100 * (H - 34)
        c.set_font_size(11)
        for v in (0, 25, 50, 75, 100):
            c.set_source_rgb(.87, .90, .93)
            c.set_line_width(1)
            c.move_to(36, int(Y(v)) + .5)
            c.line_to(W - 10, int(Y(v)) + .5)
            c.stroke()
            c.set_source_rgb(.36, .42, .49)
            c.move_to(6, Y(v) + 4)
            c.show_text(str(v))
        t = (int(t1) // 10800) * 10800
        while t > t1 - 86400:
            c.move_to(X(t) - 12, H - 6)
            c.show_text(time.strftime("%Hh", time.localtime(t)))
            t -= 10800
        for cle, k in (("cpu", (.04, .37, .68)), ("temp", (.85, .35, .10))):
            c.set_source_rgb(*k)
            c.set_line_width(1.8)
            a = None
            for x in self.j:
                if x.get(cle) is None:
                    continue
                if a is None or abs(x["t"] - a) > 150:
                    c.move_to(X(x["t"]), Y(x[cle]))
                else:
                    c.line_to(X(x["t"]), Y(x[cle]))
                a = x["t"]
            c.stroke()
        for i, (n, k) in enumerate((("Processeur (%)", (.04, .37, .68)), ("Température (°C)", (.85, .35, .10)))):
            c.set_source_rgb(*k)
            c.move_to(44 + i * 120, 12)
            c.show_text(n)


def principal(page=0):
    if not V.tourne():
        subprocess.Popen([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "veille.py")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    Fenetre(page)
    Gtk.main()


if __name__ == "__main__":
    principal(int(sys.argv[1]) if len(sys.argv) > 1 else 0)
