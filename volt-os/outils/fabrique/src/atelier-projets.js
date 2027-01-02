// L'écran « Projets » : la pièce, le montage et le programme, au même endroit.
import { h, ic, bt } from "./ui.js"
import { PROJETS } from "./projets.js"
import { PIECES, defauts } from "./pieces.js"
import { MISSIONS } from "./missions.js"
export class AtelierProjets {
  constructor(a) { this.a = a }
  get p() { const p = this.a.prefs; return p.pr ||= { id: "lampe", f: {} } }
  module(z) {
    const p = this.p, d = PROJETS.find(x => x.id == p.id) || PROJETS[0], f = p.f[d.id] ||= [], ok = (this.a.prefs.c?.ok || []).includes(d.mission), mi = MISSIONS.find(m => m.id == d.mission), coche = i => i == 0 ? ok : f.includes(i)
    z.replaceChildren(h("div.pj", {}, h("aside.pjg", {}, PROJETS.map(x => h("button.pjc" + (x == d ? ".on" : ""), { type: "button", onclick: () => { p.id = x.id; this.a.garder(); this.module(z) } }, h("b", {}, x.nom), h("span", {}, x.niv)))), h("section.pjs", {}, h("h1", {}, d.nom), h("p.pjb", {}, d.but),
      h("div.pjx", {}, h("div", {}, h("h2", {}, "Les étapes"), h("ol.pje", {}, d.etapes.map((t, i) => h("li", {}, h("button.pjo" + (coche(i) ? ".on" : ""), { type: "button", disabled: i == 0, "aria-label": "Étape faite", "aria-pressed": coche(i), onclick: () => { f.includes(i) ? f.splice(f.indexOf(i), 1) : f.push(i); this.a.garder(); this.module(z) } }, coche(i) ? ic("ok", 14) : i + 1), h("span", {}, t)))), h("h2", {}, "Le programme"), h("p", {}, mi.but), h("div", {}, bt("lecture", ok ? "Revoir la mission" : "Écrire le programme", () => this.a.aller("carte", d.mission), { cl: "b fort" })), ...d.attention.map(t => h("p.pja", {}, ic("avis", 17), h("span", {}, t)))),
        h("div", {}, h("h2", {}, "À imprimer"), h("ul.pjl", {}, d.pieces.map(([id, r, t]) => h("li", {}, h("span", {}, t), bt("cle", "Régler et imprimer", () => { const q = PIECES.find(x => x.id == id); const m = this.a.m.pieces; m.d = q; m.p = { ...defauts(q), ...r }; this.a.aller("pieces") }, { cl: "b petit" })))), h("h2", {}, "À avoir"), h("ul.pjh", {}, d.achats.map(t => h("li", {}, t))))))))
  }
}
