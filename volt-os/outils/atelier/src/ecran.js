// L'écran opérateur 7 pouces : dessiné ici, affiché dans la 3D et dans Visualisation.
export const TYPES = { titre: "Texte", valeur: "Valeur", voyant: "Voyant", bouton: "Bouton", barre: "Barre" }
const F = '"Liberation Sans","Noto Sans",Arial,sans-serif', C = { vert: "#35d07f", rouge: "#ff5a52", orange: "#ffab2e", bleu: "#4db1ff" }
export class Ecran {
  constructor(app) { this.app = app; this.c = document.createElement("canvas"); this.c.width = 704; this.c.height = 422; this.zones = []; this.appui = null; this._s = "" }
  etat() { const a = this.app; return JSON.stringify([a.projet.nom, a.auto.run, a.projet.ecran, (a.projet.ecran || []).map(w => w.a ? a.valeur(w.a) : 0), this.appui, a.horloge()]) }
  dessiner(force) {
    const e = this.etat(); if (e == this._s && !force) return false; this._s = e; const a = this.app, x = this.c.getContext("2d"), W = 704, H = 422, l = a.projet.ecran || [], rr = (X, Y, w, h, r) => { x.beginPath(); x.roundRect(X, Y, w, h, r) }, tx = (t, X, Y, z, c, al = "left", g = 600) => { x.font = `${g} ${z}px ${F}`; x.fillStyle = c; x.textAlign = al; x.textBaseline = "middle"; x.fillText(t, X, Y) }
    x.fillStyle = "#0c1a28"; x.fillRect(0, 0, W, H); x.fillStyle = "#14293c"; x.fillRect(0, 0, W, 52); tx(a.projet.nom || "Poste 01", 20, 27, 25, "#eef5fa"); tx(a.horloge(), W - 20, 27, 22, "#9fb9cb", "right", 500); x.fillStyle = a.auto.run ? C.vert : "#8796a3"; x.beginPath(); x.arc(W - 104, 27, 7, 0, 7); x.fill(); tx(a.auto.run ? "RUN" : "STOP", W - 120, 27, 18, "#9fb9cb", "right"); this.zones = []
    if (!l.length) { tx("Aucun objet sur l'écran", W / 2, 220, 27, "#7f99ac", "center", 500); tx("À ajouter dans Visualisation", W / 2, 256, 20, "#5d7689", "center", 500); return true }
    const col = l.length > 1 ? 2 : 1, lg = Math.ceil(l.length / col), w = (W - 20 * (col + 1)) / col, h = (H - 52 - 16 * (lg + 1)) / lg; l.forEach((o, i) => {
      const X = 20 + (i % col) * (w + 20), Y = 52 + 16 + Math.floor(i / col) * (h + 16), v = o.a ? a.valeur(o.a) : null, c = C[o.c] || C.bleu; x.fillStyle = "#14293c"; if (o.t != "titre") { rr(X, Y, w, h, 10); x.fill() } const z = Math.min(24, h * .24)
      if (o.t == "titre") { x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); tx(o.n || "Texte", X + 6, Y + h / 2, Math.min(38, h * .4, w / (o.n || "Texte").length * 1.8), "#eef5fa"); x.restore() }
      else if (o.t == "valeur") { tx(o.n || o.a || "Valeur", X + 16, Y + h * .22 + 2, z, "#9fb9cb"); tx(v == null ? "---" : String(v) + (o.u ? " " + o.u : ""), X + w - 16, Y + h * .64, Math.min(74, h * .52), "#fff", "right", 700) }
      else if (o.t == "voyant") { const r = Math.min(h * .26, 34); x.beginPath(); x.arc(X + 24 + r, Y + h / 2, r, 0, 7); x.fillStyle = v ? c : "#22384b"; if (v) { x.shadowColor = c; x.shadowBlur = 26 } x.fill(); x.shadowBlur = 0; x.lineWidth = 3; x.strokeStyle = "#3a566d"; x.stroke(); tx(o.n || o.a || "Voyant", X + 46 + 2 * r, Y + h / 2, Math.min(46, h * .32, (w - 70 - 2 * r) / (o.n || o.a || "Voyant").length * 1.75), v ? "#fff" : "#9fb9cb") }
      else if (o.t == "bouton") { const on = this.appui == i; rr(X + 8, Y + 8 + (on ? 3 : 0), w - 16, h - 16, 10); x.fillStyle = on || v ? c : "#27455e"; x.fill(); tx(o.n || "Bouton", X + w / 2, Y + h / 2 + (on ? 3 : 0), Math.min(64, h * .36, (w - 40) / (o.n || "Bouton").length * 1.7), on || v ? "#08131c" : "#fff", "center", 700); this.zones.push([X, Y, w, h, i]) }
      else { const m = +o.m || 100, k = Math.max(0, Math.min(1, (v || 0) / m)); tx(o.n || o.a || "Barre", X + 16, Y + h * .25, z, "#9fb9cb"); tx(v ?? "---", X + w - 16, Y + h * .25, z, "#fff", "right", 700); rr(X + 16, Y + h * .52, w - 32, h * .28, 6); x.fillStyle = "#0c1a28"; x.fill(); if (k > 0) { rr(X + 16, Y + h * .52, Math.max(12, (w - 32) * k), h * .28, 6); x.fillStyle = c; x.fill() } }
    }); return true
  }
  /** Appui en (u, v) de 0 à 1 depuis le coin haut gauche. */
  toucher(u, v, bas) { const a = this.app, z = bas ? this.zones.find(([X, Y, w, h]) => u * 704 >= X && u * 704 <= X + w && v * 422 >= Y && v * 422 <= Y + h) : null; if (!bas) { if (this.appui != null) { const o = a.projet.ecran?.[this.appui]; if (o) a.ecrire(o.a, 0); this.appui = null } return } if (!z) return; this.appui = z[4]; a.auto.toucheEcran = a.poste.t; a.ecrire(a.projet.ecran[z[4]].a, 1); return true }
}
