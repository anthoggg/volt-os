// La Fabrique : des pièces à imprimer, une carte à programmer, et des projets qui réunissent les deux.
import { $, h, ic, dire } from "./ui.js"
import { AtelierPieces } from "./atelier-pieces.js"
import { AtelierCarte } from "./atelier-carte.js"
import { AtelierProjets } from "./atelier-projets.js"
const J = new URLSearchParams(location.search).get("jeton") || "", ONG = [["pieces", "Pièces"], ["carte", "Carte"], ["projets", "Projets"]]
const app = window.app = {
  async req(quoi, corps, brut) { const r = await fetch("/api/" + quoi, { method: "POST", headers: { "X-Jeton": J }, body: brut ? corps : JSON.stringify(corps ?? {}) }); if (!r.ok) throw Error(await r.text()); return r.json() },
  async envoyer(nom, blob, ouvrir) { try { const r = await this.req(`piece?nom=${encodeURIComponent(nom)}&ouvrir=${ouvrir ? 1 : 0}`, blob, true); return !ouvrir ? `Rangé dans ${r.ou}.` : r.studio ? `Rangé dans ${r.ou}. Bambu Studio s'ouvre.` : `Rangé dans ${r.ou}. Bambu Studio n'est pas encore installé : ouvre le Centre, puis « Choisir des applications ».` } catch (e) { dire("Ça n'a pas marché : " + e.message, "non") } },
  prefs: {}, garder() { clearTimeout(this._g); this._g = setTimeout(() => this.req("prefs-garder", this.prefs).catch(() => { }), 400) },
  aller(o, x) { this.o = o; for (const b of document.querySelectorAll("nav button")) { b.classList.toggle("on", b.dataset.o == o); b.setAttribute("aria-selected", b.dataset.o == o) } this.m.carte.sortir(); document.body.dataset.o = o; this.prefs.o = o; this.garder(); this.m[o].module($("#mod"), x) },
}
app.m = { pieces: new AtelierPieces(app), carte: new AtelierCarte(app), projets: new AtelierProjets(app) }
document.body.replaceChildren(h("header", {}, h("div.marque", {}, h("span.logo", { html: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/></svg>' }), h("b", {}, "Fabrique")), h("nav", { role: "tablist" }, ONG.map(([k, t]) => h("button", { type: "button", role: "tab", "data-o": k, onclick: () => app.aller(k) }, t)))), h("main#mod"))
app.prefs = await app.req("prefs").catch(() => ({})) || {}; app.aller(ONG.some(x => x[0] == app.prefs.o) ? app.prefs.o : "pieces"); app.pret = true
