// L'écran « Pièces » : on décrit, on règle, on regarde, on envoie à l'imprimante.
import { $, h, bt, ic, dire } from "./ui.js"
import { PIECES, comprendre, defauts } from "./pieces.js"
import { bornes, ferme, fichier3mf, ranger, volume } from "./solide.js"
import { Vue3D } from "./vue3d.js"
const COULS = ["#f0871f", "#e9e9e4", "#2b2d30", "#d6302b", "#2f72d6", "#35a853", "#f2c230", "#8b55c7"], fr = (v, n = 0) => v.toFixed(n).replace(".", ",")
export class AtelierPieces {
  constructor(app) { this.a = app; this.d = PIECES[0]; this.p = defauts(this.d); this.coul = COULS[0] }
  module(z) {
    z.replaceChildren(h("div.pc", {}, h("aside.pcg", {}, h("form.pcd", { onsubmit: e => { e.preventDefault(); this.decrire() } }, h("label", { for: "phrase" }, "Décris ta pièce"), h("textarea#phrase", { rows: 2, placeholder: "une boîte de 80 par 50 par 30, écrit « Vis »", spellcheck: false, onkeydown: e => { if (e.key == "Enter" && !e.shiftKey) { e.preventDefault(); this.decrire() } } }), h("button.b.fort", { type: "submit" }, "Dessiner"), h("p#lu", {})), h("h3", {}, "Ou choisis un modèle"), h("div#pcl", {}, PIECES.map(d => h("button", { type: "button", "data-id": d.id, onclick: () => this.choisir(d, defauts(d), true) }, d.nom)))), h("section.pcv", {}, h("div#toile3", {}, h("div.pcc", {}, COULS.map(c => h("button", { type: "button", "aria-label": "Couleur", style: "background:" + c, onclick: () => { this.coul = c; this.v.couleur(c) } })), bt("agrandir", "", () => this.v.cadrer(), { cl: "b ico", aide: "Recadrer" })))), h("aside.pcr", {}, h("div#regl", {}), h("div#info", {}), h("div.pcb", {}, bt("disque", "Enregistrer la pièce", () => this.garder(false), { cl: "b" }), bt("exporter", "Ouvrir dans Bambu Studio", () => this.garder(true), { cl: "b fort" })))))
    this.v = new Vue3D($("#toile3")); this.v.couleur(this.coul); this.choisir(this.d, this.p, true)
  }
  decrire() { const t = $("#phrase").value.trim(); if (!t) return; const r = comprendre(t), e = $("#lu"); if (!r) { e.className = "mal"; e.textContent = "Je n'ai pas reconnu cette pièce. Je sais faire : " + PIECES.map(d => d.nom.toLowerCase()).join(", ") + "."; return } e.className = ""; e.textContent = r.lu.length ? r.lu.join(" · ") : "Mesures habituelles. Règle-les à droite."; this.choisir(r.d, r.p, true) }
  choisir(d, p, cadre) { this.d = d; this.p = p; for (const b of document.querySelectorAll("#pcl button")) b.classList.toggle("on", b.dataset.id == d.id); this.reglages(); this.refaire(cadre) }
  reglages() {
    const { d, p } = this; $("#regl").replaceChildren(h("h2", {}, d.nom), d.aide && h("p.doux", {}, d.aide), ...d.par.map(q => {
      const id = "r_" + q.k; if (q.l) return h("div.rg", {}, h("label", { for: id }, q.nom), h("select.ch", { id, onchange: e => { p[q.k] = e.target.value; this.refaire() } }, q.l.map(([k, t]) => h("option", { value: k, selected: p[q.k] == k }, t)))); if (q.texte) return h("div.rg", {}, h("label", { for: id }, q.nom), h("input.ch", { id, val: p[q.k], maxlength: q.texte, placeholder: "rien", oninput: e => { p[q.k] = e.target.value; this.refaire() } }))
      const n = h("input.ch.nb", { id, type: "number", min: q.min, max: q.max, step: q.pas, val: p[q.k] }), r = h("input", { type: "range", min: q.min, max: q.max, step: q.pas, val: p[q.k], "aria-label": q.nom }); const pose = (v, de) => { if (!isFinite(v)) return; v = Math.min(q.max, Math.max(q.min, v)); p[q.k] = v; if (de != n) n.value = v; if (de != r) r.value = v; this.refaire() }; r.addEventListener("input", () => pose(+r.value, r)); n.addEventListener("input", () => n.value !== "" && pose(+n.value, n)); n.addEventListener("change", () => { n.value = p[q.k] }); return h("div.rg", {}, h("label", { for: id }, q.nom), h("span.rgn", {}, n, h("i", {}, q.u)), r)
    }))
  }
  refaire(cadre) { cancelAnimationFrame(this._f); this._f = requestAnimationFrame(() => this.faire(cadre)) }
  faire(cadre) {
    const { d, p } = this; let P = null, mal = d.verif?.(p) || null; try { P = d.faire(p); if (P.some(x => x.s.some(s => s.v.some(v => !isFinite(v)) || ferme(s)))) mal ||= "Ces mesures ne donnent pas une pièce propre. Change-les un peu." } catch (e) { console.warn(e); mal ||= "Ces mesures ne vont pas ensemble." } if (!P) { this.P = null; return this.info(mal) } const r = ranger(P); this.P = P; this.pl = r; if (!r.ok) mal ||= "Trop grand pour le plateau de 256 mm."; this.v.montrer(P, r, cadre || this.grand !== r.ok); this.grand = r.ok; this.info(mal)
  }
  info(mal) { this.mal = mal; const i = $("#info"); i.replaceChildren(...[...(mal ? [h("p.mal", {}, mal)] : []), ...(this.P || []).map(x => { const [a, b] = bornes(x.s); return h("p", {}, h("b", {}, x.nom), h("br"), b.map((v, k) => fr(v - a[k], 1)).join(" × ") + " mm") }), this.P && h("p", {}, `${fr(this.P.reduce((t, x) => t + x.s.reduce((u, s) => u + volume(s), 0), 0) / 1000 * 1.24, 0)} g de PLA au plus, si la pièce est pleine.`), this.d.note && this.P && h("p", {}, this.d.note(this.p))].filter(Boolean)); for (const b of document.querySelectorAll(".pcb button")) b.disabled = !!mal }
  async garder(ouvrir) { const nom = (this.d.nom + (this.p.txt ? " " + this.p.txt : "")).normalize("NFC").replace(/[^\p{L}\d -]/gu, "").trim().slice(0, 50), b = fichier3mf(this.P, nom, this.pl); const r = await this.a.envoyer(nom, b, ouvrir); if (r) dire(r) }
}
