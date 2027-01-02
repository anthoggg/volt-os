"""La fenêtre du rythme 2x8 : ton équipe, tes horaires, et ce que le PC en fait."""
import datetime as D, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gi
for n, v in (("Gtk", "3.0"), ("Gdk", "3.0")):
    gi.require_version(n, v)
from gi.repository import Gdk, Gtk, Pango
import rythme
from rythme import reglages

CSS = b"""
window{background:#232a4d;color:#f3f1ff}label{color:#f3f1ff}.grand{font-size:21px;font-weight:700}.sous{color:#b8bce0;font-size:13px}.titre{font-weight:700}
.jour{background:#303964;border-radius:12px;padding:9px 6px}.jour.auj{background:#ffd27a}.jour.auj label{color:#232a4d}.h{font-size:15px;font-weight:700}
button{background:#303964;border:0;border-radius:10px;box-shadow:none;text-shadow:none;padding:8px 14px}button label{color:#f3f1ff}button:checked{background:#ffd27a}button:checked label{color:#232a4d;font-weight:700}
.fort{background:#ffd27a}.fort label{color:#232a4d;font-weight:700;font-size:15px}.fort.marche{background:#8fa0ff}
combobox button{padding:4px 10px}combobox cellview,combobox *{color:#f3f1ff}menu,menu *{color:#232a4d}check{background:#303964;border:1px solid #6d77b5}check:checked{background:#ffd27a;color:#232a4d}
"""


def L(t, cl="", x=0):
    e = Gtk.Label(label=t, xalign=x)
    e.set_line_wrap(True)
    e.set_line_wrap_mode(Pango.WrapMode.WORD_CHAR)
    for c in cl.split():
        e.get_style_context().add_class(c)
    return e


class Fenetre(Gtk.Window):
    def __init__(self):
        super().__init__(title="Rythme 2x8")
        self.set_default_size(760, 560)
        self.set_icon_name("volt-rythme")
        self.r = rythme.charger()
        self.marche = Gtk.Button()
        self.marche.get_style_context().add_class("fort")
        self.marche.connect("clicked", lambda *_: self.basculer())
        self.etat = L("", "sous")
        h = Gtk.Box(spacing=14)
        g = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=2)
        g.add(L("Rythme 2x8", "grand"))
        g.add(self.etat)
        h.pack_start(g, True, True, 0)
        h.pack_end(self.marche, False, False, 0)
        e = Gtk.Box(spacing=8)
        j = D.date.today()
        self.lundi = j - D.timedelta(j.weekday()) + D.timedelta(7 if j.weekday() > 4 else 0)     # le week-end, on parle de la semaine qui vient
        e.pack_start(L("Cette semaine, je suis" if j.weekday() < 5 else "Lundi, je suis", "titre"), False, False, 0)
        self.eq, premier = {}, Gtk.RadioButton()      # bouton caché : coché tant qu'aucune équipe n'est choisie
        a = rythme.equipe_de(self.lundi)
        for k, t in (("matin", "du matin"), ("apres-midi", "de l'après-midi")):
            b = Gtk.RadioButton.new_with_label_from_widget(premier, t)
            b.set_mode(False)
            self.eq[k] = b
            e.pack_start(b, False, False, 0)
        if a:
            self.eq[a].set_active(True)
        for k, b in self.eq.items():
            b.connect("toggled", self.equipe, k)
        e.pack_start(L("puis une semaine sur deux", "sous"), False, False, 0)
        self.sem = Gtk.Box(spacing=8, homogeneous=True)
        gr = Gtk.Grid(column_spacing=12, row_spacing=8)
        lignes = [("Équipe du matin", ("matin", 0), ("matin", 1)), ("Équipe de l'après-midi", ("apres-midi", 0), ("apres-midi", 1))]
        for i, (t, d, f) in enumerate(lignes):
            gr.attach(L(t), 0, i, 1, 1)
            gr.attach(self.heure(*d), 1, i, 1, 1)
            gr.attach(L("à", "sous", .5), 2, i, 1, 1)
            gr.attach(self.heure(*f), 3, i, 1, 1)
        gr.attach(L("Je me lève avant le travail"), 0, 2, 1, 1)
        gr.attach(self.duree("avant", (30, 45, 60, 75, 90, 120)), 1, 2, 1, 1)
        gr.attach(L("Je veux dormir"), 0, 3, 1, 1)
        gr.attach(self.duree("sommeil", (360, 390, 420, 450, 480, 510, 540)), 1, 3, 1, 1)
        gr.attach(L("Je me couche après l'équipe du soir"), 0, 4, 1, 1)
        gr.attach(self.duree("apres", (60, 90, 120, 150, 180, 240)), 1, 4, 1, 1)
        c = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=6)
        for k, t in (("lumiere", "L'écran devient plus chaud deux heures avant de dormir"), ("silence", "Les notifications se taisent pendant la nuit"), ("rappel", "Un rappel 45 minutes avant l'heure du coucher, quand je travaille le matin")):
            b = Gtk.CheckButton(label=t)
            b.set_active(self.r[k])
            b.connect("toggled", lambda b, k=k: self.regler(k, b.get_active()))
            c.add(b)
        t = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=16, border_width=20)
        for w in (h, e, self.sem, gr, c):
            t.pack_start(w, False, False, 0)
        self.add(t)
        self.connect("destroy", Gtk.main_quit)
        self.montrer()

    def heure(self, k, i):
        c = Gtk.ComboBoxText()
        for q in range(96):
            v = f"{q // 4:02}:{q % 4 * 15:02}"
            c.append(v, f"{q // 4} h" + (f" {q % 4 * 15:02}" if q % 4 else ""))
        c.set_active_id(self.r[k][i])

        def f(c):
            self.r[k][i] = c.get_active_id()
            self.change()
        c.connect("changed", f)
        return c

    def duree(self, k, l):
        c = Gtk.ComboBoxText()
        for m in sorted(set(l) | {self.r[k]}):
            c.append(str(m), (f"{m // 60} h" + (f" {m % 60:02}" if m % 60 else "")) if m >= 60 else f"{m} min")
        c.set_active_id(str(self.r[k]))
        c.connect("changed", lambda c: self.regler(k, int(c.get_active_id())))
        return c

    def regler(self, k, v):
        self.r[k] = v
        self.change()

    def equipe(self, b, k):
        if b.get_active():
            reglages.ecrire("equipe", f"{self.lundi} {k}")
            self.change()

    def change(self):
        rythme.garder(self.r)
        if self.r["actif"]:
            rythme.appliquer(r=self.r)
        self.montrer()

    def basculer(self):
        if not rythme.equipe_de(self.lundi):
            self.etat.set_text("Dis-moi d'abord ton équipe de la semaine.")
            return
        rythme.activer(not self.r["actif"])
        self.r = rythme.charger()
        self.montrer()

    def montrer(self):
        on = self.r["actif"]
        self.marche.set_label("Éteindre" if on else "Allumer")
        (self.marche.get_style_context().add_class if on else self.marche.get_style_context().remove_class)("marche")
        self.etat.set_text("Allumé : le PC suit tes horaires." if on else "Éteint : rien ne change sur ton PC.")
        for c in self.sem.get_children():
            self.sem.remove(c)
        j = D.date.today()
        for i in range(7):
            d = j + D.timedelta(i)
            co, le, q = rythme.nuit(d, self.r)
            e = rythme.equipe_de(d) if d.weekday() < 5 else None
            b = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=3)
            b.get_style_context().add_class("jour")
            if not i:
                b.get_style_context().add_class("auj")
            for t, cl in ((rythme.J[d.weekday()].capitalize(), "titre"), ({"matin": "matin", "apres-midi": "après-midi"}.get(e, "repos" if d.weekday() > 4 else "à choisir"), ""), ("Coucher", ""), (rythme.dire(co), "h"), ("Lever", ""), (rythme.dire(le), "h")):
                b.add(L(t, cl, .5))
            self.sem.add(b)
        self.sem.show_all()


if __name__ == "__main__":
    if sys.argv[1:] == ["appliquer"]:
        rythme.appliquer()
        sys.exit()
    Gdk.set_program_class("volt-rythme")
    c = Gtk.CssProvider()
    c.load_from_data(CSS)
    Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), c, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION)
    Fenetre().show_all()
    Gtk.main()
