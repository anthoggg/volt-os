import { Orbe } from "./orbe.js"
const $ = s => document.querySelector(s), J = new URLSearchParams(location.search).get("jeton") || "", corps = document.body
// Le texte passe toujours par textContent : rien de ce qui est dit ou lu ne peut devenir du code
const h = (t, a = {}, ...e) => { const o = document.createElement(t); for (const k in a) if (k in o) o[k] = a[k]; else o.setAttribute(k, a[k]); o.append(...e.flat().filter(x => x != null && x !== false)); return o }
const api = async (q, d) => { const r = await fetch("/api/" + q, { method: d ? "POST" : "GET", headers: { "X-Jeton": J }, body: d && JSON.stringify(d) }); if (!r.ok) throw new Error(await r.text()); return r.json() }
const lire = async id => { const r = await fetch("/piece", { headers: { "X-Jeton": J, "X-Piece": encodeURIComponent(id) } }); if (!r.ok) throw new Error("fichier introuvable"); return r.arrayBuffer() }
const S = window.S = { etat: "charge", vue: "", reg: {}, prenom: "" }
let orbe; try { orbe = S.orbe = new Orbe($("#orbe")) } catch (e) { console.warn("Pas de 3D :", e.message); orbe = { aller() { }, mettre() { }, niveau: 0 } }

// --- Heure et météo
const deux = n => String(n).padStart(2, "0"), maj = () => { const n = new Date; $("#h").textContent = deux(n.getHours()) + ":" + deux(n.getMinutes()); $("#d").textContent = n.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) }
maj(); setInterval(maj, 1000); const meteo = () => api("meteo").then(m => { $("#m").textContent = m.ville ? `${m.temp}°, ${m.ciel}, ${m.ville}` : "" }).catch(() => { }); setInterval(meteo, 9e5)

// --- Barre du bas et menu
const dire = v => () => api("dire", { v }), parler = h("button", { id: "parler", onclick: () => api("toucher", {}) }, "Parler"), muet = h("button", { id: "muet", onclick: () => regler("voix", !S.reg.voix) }, "Couper la voix")
const saisie = h("input", { placeholder: "ou écrivez ici", maxLength: 600, autocomplete: "off", "aria-label": "Écrire à Jarvis", onkeydown: e => { if (e.key == "Enter" && saisie.value.trim()) { api("dire", { v: saisie.value }); saisie.value = "" } } })
const IDEES = [["Mon brief", "Fais-moi mon brief"], ["Je suis protégé ?", "Je suis protégé ?"], ["Ma dernière pièce", "Affiche ma pièce"], ["Parlons anglais", "Parlons anglais"], ["Ranger les téléchargements", "Range mes téléchargements"], ["Ta mémoire", "Montre ta mémoire"]]
$("#barre").append(h("div", { id: "saisie" }, parler, saisie, muet), h("div", { id: "idees" }, IDEES.map(([n, v]) => h("button", { onclick: dire(v) }, n)), h("button", { onclick: () => ouvrir("aide") }, "Tout voir")))
const plein = h("button", { onclick: () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { }) }, "Plein écran"); document.addEventListener("fullscreenchange", () => plein.textContent = document.fullscreenElement ? "Quitter le plein écran" : "Plein écran")
$("#menu").append(h("button", { onclick: () => ouvrir("reglages") }, "Réglages"), plein, h("button", { onclick: () => api("petit", {}) }, "Petite fenêtre"), h("button", { onclick: () => api("fermer", {}) }, "Fermer"))
$("#orbe").onclick = () => api("toucher", {})
addEventListener("keydown", e => { if (e.key == "Escape") { if (S.vue) fermer(); else api("taire", {}) } else if (e.key.length == 1 && !e.ctrlKey && !e.altKey && !e.metaKey && !/INPUT|BUTTON/.test(document.activeElement.tagName)) saisie.focus() })
const voix = () => { muet.classList.toggle("oui", !S.reg.voix); muet.textContent = S.reg.voix ? "Couper la voix" : "Voix coupée" }
function regler(cle, v) { S.reg[cle] = v; voix(); return api("reglage", { cle, v }) }

// --- Ce qui se dit
const NOM = { charge: "Réveil…", pret: "Parler", ecoute: "J'écoute…", reflechit: "Stop", parle: "Stop" }; let fil = { moi: "", jarvis: "", source: "" }
function etat(e) { S.etat = e; corps.dataset.etat = e; orbe.mettre(e); parler.textContent = NOM[e] || "Parler"; parler.disabled = e == "charge" }
let repos; function parole() { corps.classList.remove("calme"); clearTimeout(repos); repos = setTimeout(() => corps.classList.add("calme"), 7000); $("#parole").replaceChildren(...[["moi", fil.moi && `« ${fil.moi} »`], ["jarvis", fil.jarvis], ["source", fil.source]].filter(x => x[1]).map(([c, t]) => h("p", { className: c }, c == "jarvis" ? h("span", {}, t) : t))) }
function recevoir(m) {
  if (m.t == "etat") etat(m.v)
  else if (m.t == "niveau") { orbe.niveau = Math.max(orbe.niveau || 0, m.v); document.documentElement.style.setProperty("--n", m.v.toFixed(2)) }
  else if (m.t == "moi") { fil = { moi: m.v, jarvis: "", source: "" }; parole() }
  else if (m.t == "jarvis") { fil.jarvis = m.neuf === false ? fil.jarvis + m.v : m.v; parole() }
  else if (m.t == "source") { fil.source = m.v; parole() }
  else if (m.t == "panneau") montrer(m)
}

// --- Panneaux
let fin = null; const P = $("#panneau"), heures = t => { const d = new Date(t * 1000); return d.getHours() + " h" + (d.getMinutes() ? " " + deux(d.getMinutes()) : "") }, maj1 = t => t && t[0].toUpperCase() + t.slice(1)
const tete = (t, s) => h("div", { className: "tete" }, h("div", {}, h("h1", {}, t), s && h("p", {}, s)), h("button", { className: "fermer", onclick: fermer }, "Terminé"))
function place() { const v = S.vue; orbe.discret = v == "piece" || v == "memoire"; corps.classList.toggle("cote", !!v && !orbe.discret); corps.classList.toggle("plein", !!orbe.discret); corps.dataset.vue = v; if (!v) orbe.aller(0, .24, 1); else if (orbe.discret) orbe.aller(0, .1, .0001); else orbe.aller(innerWidth > 900 ? -.54 : 0, .18, .84) }
addEventListener("resize", place)
function fermer() { fin?.(); fin = null; S.vue = ""; P.hidden = true; P.replaceChildren(); place() }
function ouvrir(nom, d = {}) { fin?.(); fin = null; S.vue = nom; P.hidden = false; P.replaceChildren(...VUES[nom](d).flat().filter(Boolean)); P.scrollTop = 0; P.style.animation = "none"; void P.offsetWidth; P.style.animation = ""; place() }
function montrer(m) { if (m.nom == "anglais" && S.vue == "anglais" && S.cours && m.cours) return S.cours(m.cours); if (m.nom == "demonter" || m.nom == "remonter") S.demonter?.(m.nom == "demonter"); else if (VUES[m.nom]) ouvrir(m.nom, m) }
const ligne = (...e) => h("li", {}, ...e), liste = l => h("ul", { className: "liste" }, l)

// --- Le cours d'anglais. Entre accolades : de l'anglais, montré en gras
const bilingue = t => t.split(/(\{[^{}]*\})/).filter(Boolean).map(x => x[0] == "{" ? h("b", { lang: "en" }, x.slice(1, -1)) : x), nu = m => m.toLowerCase().replace(/[^\p{L}\p{N}']/gu, "")
/** La phrase juste, avec les mots qui ont changé mis en valeur. */
function marques(faux, juste) {
  const a = faux.split(/\s+/).map(nu), b = juste.split(/\s+/), T = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)); for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) T[i][j] = a[i] == nu(b[j]) ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1])
  const r = []; let i = 0, j = 0; while (j < b.length) { if (i < a.length && a[i] == nu(b[j])) { r.push(b[j] + " "); i++; j++ } else if (i < a.length && T[i + 1][j] >= T[i][j + 1]) i++; else { r.push(h("mark", {}, b[j]), " "); j++ } } return r
}
const NIV = ["Débutant", "Intermédiaire", "Avancé"], cours = v => () => api("anglais", { v })
function echange(e) {
  const t = e.fr && h("button", { className: "petit", onclick: () => t.replaceWith(h("em", {}, e.fr)) }, "Voir la traduction")
  return h("li", {}, e.consigne && h("p", { className: "doux" }, e.consigne), e.vous && h("p", { className: e.juste ? "faux" : "" }, h("span", { className: "doux" }, "Vous : "), e.vous), e.juste && h("p", { className: "juste", lang: "en" }, marques(e.vous || "", e.juste)), e.bon && h("p", { className: "juste" }, "C'est juste."), e.pourquoi && h("p", { className: "pourquoi" }, e.pourquoi), e.lecon && h("button", { className: "petit", onclick: cours("lecon:" + e.lecon) }, `Voir la leçon ${e.lecon}`), e.aide && h("p", { className: "juste", lang: "en" }, e.aide), e.jarvis && h("p", { className: "rep", lang: "en" }, e.jarvis), t)
}
function pageCours(c) {
  if (c.mode == "fin") return [tete("Fin du cours", `${c.cours} cours, ${c.total} minute${c.total > 1 ? "s" : ""} en tout`), h("div", { className: "deux" }, h("div", { className: "carte" }, h("div", { className: "grand" }, c.dit), h("span", { className: "doux" }, "phrases en anglais")), h("div", { className: "carte" }, h("div", { className: "grand" }, c.minutes), h("span", { className: "doux" }, c.minutes > 1 ? "minutes" : "minute"))), c.corrections.length ? [h("h2", {}, "À retenir"), h("ul", { className: "fil" }, c.corrections.map(([vous, juste, pourquoi]) => echange({ vous, juste, pourquoi })))] : null, h("p", {}, h("button", { className: "fort", onclick: cours("theme:libre") }, "Reprendre le cours"))]
  const l = c.mode == "lecon", n = c.ou && Math.min(c.ou[0] + 1, c.ou[1]), fil = [...c.fil].reverse()
  const t = tete(c.titre || "Parlons anglais", c.ou ? (c.question ? `Phrase ${n} sur ${c.ou[1]}` : `${c.bonnes} sur ${c.ou[1]}`) : c.themes[c.theme]); t.querySelector(".fermer").replaceWith(h("button", { className: "fermer", onclick: cours("fin") }, "Fin du cours"))
  const choix = (k, v, nom, on) => h("button", { className: "puce" + (on ? " ici" : ""), onclick: cours(k + ":" + v) }, nom), note = x => x == null ? "" : Math.round(x * 100) + " %"
  return [t, h("div", { className: "puces" }, NIV.map((x, i) => choix("niveau", i + 1, x, c.niveau == i + 1))), c.mode == "parler" && h("div", { className: "puces" }, Object.entries(c.themes).map(([k, v]) => choix("theme", k, v, c.theme == k))),
    l && h("div", { className: "carte regle" }, h("p", {}, bilingue(c.regle)), h("ul", {}, c.exemples.map(([en, fr]) => h("li", {}, h("b", { lang: "en" }, en), h("span", { className: "doux" }, fr))))),
    c.question && h("div", { className: "carte but" }, h("span", { className: "doux" }, l ? "Comment dit-on ?" : "Corrigez cette phrase"), h("b", {}, c.question)), fil.length ? h("ul", { className: "fil" }, fil.map(echange)) : null,
    h("div", { className: "puces" }, h("button", { className: "puce", onclick: cours("dire:repete") }, "Répéter"), h("button", { className: "puce", onclick: cours("dire:traduis") }, "Traduire"), c.mode != "parler" && choix("theme", "libre", "Parler librement"), h("button", { className: "puce", onclick: cours("lecon:suite") }, l ? "Leçon suivante" : "Faire une leçon"), c.a_revoir > 0 && h("button", { className: "puce", onclick: cours("revision") }, `Réviser mes fautes (${c.a_revoir})`)),
    h("details", { open: !!S.lecons, ontoggle: e => S.lecons = e.target.open }, h("summary", {}, `Les ${c.lecons.length} leçons`), [1, 2, 3].flatMap(v => [h("h2", {}, NIV[v - 1]), h("ul", { className: "liste lecons" }, c.lecons.filter(x => x[1] == v).map(([i, , nom, s]) => h("li", {}, h("button", { onclick: cours("lecon:" + i) }, `${i}. ${nom}`), h("span", { className: s >= .7 ? "bien" : "doux" }, note(s)))))]))]
}

const VUES = {
  anglais({ cours: c }) { const z = h("div", { className: "cours" }); S.cours = x => { const y = P.scrollTop; z.replaceChildren(...pageCours(x).flat(3).filter(Boolean)); P.scrollTop = x.mode == "fin" ? 0 : y }; S.cours(c); fin = () => S.cours = null; return [z] },
  brief({ brief: b }) {
    const re = x => ouvrir("brief", { brief: x }), m = b.meteo, r = b.rappels, o = b.objectif, eq = [b.equipe && `équipe ${b.equipe} cette semaine`, b.equipe_suivante && `équipe ${b.equipe_suivante} la semaine prochaine`].filter(Boolean).join(", ")
    return [tete("Votre journée", maj1(eq) || b.salut),
      h("div", { className: "carte but" }, h("span", { className: "doux" }, "Une seule chose, aujourd'hui"), o ? [h("b", {}, maj1(o.v)), o.fait ? h("span", { style: "color:var(--bon)" }, "C'est fait. Bravo.") : h("button", { className: "fort", onclick: () => api("objectif", {}).then(re) }, "C'est fait")] : h("p", { style: "margin:4px 0 0" }, "Rien de choisi. Dites : « mon objectif du jour est de… »")),
      h("h2", {}, "Rappels"), r.length ? liste(r.map(x => ligne(h("span", { className: "doux", style: "min-width:130px" }, maj1(x.quand.replace(/^à /, ""))), h("span", {}, maj1(x.v)), h("button", { className: "petit", onclick: () => api("rappel", { t: x.t }).then(re) }, "Enlever")))) : h("p", { className: "doux", style: "margin:0" }, "Aucun. Dites : « rappelle-moi mardi à 14 heures de… »"),
      h("div", { className: "deux", style: "margin-top:22px" },
        h("div", { className: "carte" }, h("span", { className: "doux" }, m ? m.ville : "Météo"), m ? [h("div", { className: "grand" }, m.temp + "°"), h("div", {}, `${maj1(m.ciel)}, de ${m.min} à ${m.max}°`), h("div", { className: "doux" }, `Pluie ${m.pluie} %. Demain : ${m.demain.ciel}, ${m.demain.max}°`)] : h("p", { style: "margin:4px 0" }, "Dites « météo à », puis votre ville. Je la retiendrai.")),
        h("div", { className: "carte" }, h("span", { className: "doux" }, "Le PC"), liste(b.pc.map(x => h("li", { style: "padding:7px 0" }, h("i", { className: "pt " + (x.ok ? "ok" : "faire") }), h("span", {}, x.nom), h("span", { className: "doux" }, x.v)))))),
      b.notes.length ? [h("h2", {}, "Dernières notes"), liste([...b.notes].reverse().map(n => ligne(h("span"), h("span", {}, n))))] : null]
  },
  protege({ bilan: b }) {
    const rang = ["faire", "ok", "info"]
    return [tete("Sécurité", "Ce que je viens de vérifier sur ce PC"),
      h("div", { className: "carte" }, h("div", { className: "grand" }, `${b.ok} sur ${b.total}`), h("span", { className: "doux" }, b.ok == b.total ? "protections en place" : "protections en place. Le reste est à corriger ci-dessous.")),
      h("div", { style: "height:12px" }), liste([...b.points].sort((x, y) => rang.indexOf(x.g) - rang.indexOf(y.g)).map(x => ligne(h("i", { className: "pt " + x.g }), h("span", {}, x.v, x.aide && h("em", {}, x.aide)), x.aide == "volt-installer maj" && h("button", { className: "petit", onclick: dire("Mets à jour le système") }, "Mettre à jour")))),
      h("h2", {}, "Et moi ?"), h("p", { style: "margin:0;max-width:62ch" }, "Votre voix reste sur ce PC. Je ne peux faire que les actions de ma liste. Un texte lu sur Internet ne peut pas me donner d'ordre, et aucun site ne peut me parler.")]
  },
  range({ rangement: r }) {
    const M = Math.max(...r.genres.map(x => x[1])); return [tete("Téléchargements", "Rien n'est supprimé, tout est classé par genre"), h("div", { className: "grand" }, r.total), h("p", { className: "doux", style: "margin:0 0 22px" }, r.total > 1 ? "fichiers rangés" : "fichier rangé"),
      h("div", { className: "barres" }, r.genres.flatMap(([g, n]) => [h("span", {}, g), h("i", { style: `width:${Math.max(3, n / M * 100)}%` }), h("b", {}, n)])),
      h("h2", {}, "Ce que j'ai déplacé"), liste(r.exemples.slice(0, 12).map(x => ligne(h("span"), h("span", { style: "overflow-wrap:anywhere" }, x.split("/").pop()), h("span", { className: "doux" }, x.split("/")[0])))), h("p", {}, h("button", { className: "fort", onclick: dire("Annule le rangement") }, "Tout remettre comme avant"))]
  },
  piece({ piece: x }) {
    const c = h("canvas", { className: "scene", "aria-label": "Pièce en 3D" }), t = h("h1", {}, x.nom), s = h("p", { className: "doux", style: "margin:0" }, x.genre), att = h("div", { className: "attente" }, "Je prépare la pièce…"), l = h("div", { className: "choixpieces" }), mes = h("div", { className: "mesures" })
    let v, dem = false, actuel, arrete = false; const bt = h("button", { className: "petit", disabled: true, onclick: () => S.demonter(!dem) }, "Démonter"), fr = (n, d = 0) => n.toLocaleString("fr-FR", { maximumFractionDigits: d })
    S.demonter = o => { if (!v?.g) return; if (!v.demonter(o)) { att.textContent = "Cette pièce est d'un seul bloc : il n'y a rien à démonter."; att.hidden = false; setTimeout(() => att.hidden = true, 3500); return } dem = o; bt.textContent = o ? "Remonter" : "Démonter" }
    const charger = async y => {
      actuel = y.id; t.textContent = y.nom; s.textContent = y.genre; att.textContent = "Je prépare la pièce…"; att.hidden = false; bt.disabled = true; dem = false; bt.textContent = "Démonter"; mes.replaceChildren(); l.querySelectorAll("button").forEach(b => b.classList.toggle("ici", b.dataset.id == y.id))
      try {
        const { VuePiece, lirePiece } = await import("./piece.js"); if (arrete) return; v ??= S.vp = new VuePiece(c); const p = await lirePiece(y, lire); if (arrete || actuel != y.id) return
        await new Promise(r => setTimeout(r, 20)); if (!p.length) throw new Error("fichier vide"); const m = v.poser(p); api("lue", { nb: m.nb }); const vol = y.type == "atelier" ? [] : [["Volume", fr(m.vol / 1000, 1) + " cm³"], ["Poids en PLA plein", fr(m.vol / 1000 * 1.24) + " g"]]; att.hidden = true; bt.disabled = false
        mes.replaceChildren(h("dl", {}, [["Largeur", fr(m.dim[0], 1) + " mm"], ["Profondeur", fr(m.dim[1], 1) + " mm"], ["Hauteur", fr(m.dim[2], 1) + " mm"], ["Éléments", fr(m.nb)], ...vol].flatMap(([a, b]) => [h("dt", {}, a), h("dd", {}, b)])))
      } catch (e) { console.warn(e); if (actuel == y.id) { att.textContent = "Je n'arrive pas à lire ce fichier."; att.hidden = false; v?.retirer() } }
    }
    api("pieces").then(ps => { let g; for (const y of ps) { if (y.genre != g) l.append(h("h2", {}, g = y.genre)); const b = h("button", { onclick: () => charger(y), title: y.nom }, y.nom); b.dataset.id = y.id; b.classList.toggle("ici", y.id == actuel); l.append(b) } if (ps[0]?.type == "atelier") l.prepend(h("p", { className: "doux", style: "margin:0 12px 8px;font-size:14px" }, "Vos fichiers STL et 3MF s'afficheront ici, s'ils sont dans Projets, Documents ou Téléchargements.")) }).catch(() => { })
    charger(x); fin = () => { arrete = true; v?.fin(); S.demonter = S.vp = null }; return [c, h("div", { className: "dessus" }, t, s), l, h("div", { className: "coin" }, bt, h("button", { className: "petit", onclick: fermer }, "Terminé")), mes, att]
  },
  memoire() {
    const c = h("canvas", { className: "scene", "aria-label": "Mémoire de Jarvis" }), ph = h("div", { className: "phrase" }), s = h("p", { className: "doux", style: "margin:0" }), coin = h("div", { className: "coin" }); let ciel, mort = false, sur = false
    const s1 = (n, a) => `${n} ${a}${n > 1 ? "s" : ""}`, petit = (t, f) => h("button", { className: "petit", onclick: f }, t)
    const tout = e => { if (sur) return api("effacer", { quoi: "tout" }).then(poser); sur = true; e.target.textContent = "Tout effacer pour de bon ?"; setTimeout(() => { sur = false; if (e.target.isConnected) e.target.textContent = "Tout effacer" }, 4000) }
    const poser = d => { ph.replaceChildren(); ciel.poser(d); const n = d.echanges.length, f = d.faits.length; s.textContent = [f && s1(f, "souvenir"), n && s1(n, "échange")].filter(Boolean).join(", ") || "Encore vide. Dites : « retiens que… »"; coin.replaceChildren(...[n + f > 0 && petit("Tout effacer", tout), petit(S.reg.souvenirs === true ? "Ne plus garder nos échanges" : "Garder nos échanges", () => regler("souvenirs", S.reg.souvenirs !== true).then(() => ouvrir("memoire"))), petit("Terminé", fermer)].filter(Boolean)) }
    const choisir = o => { if (!o) return ph.replaceChildren(); const x = o.f || o.e, d = new Date(x.t * 1000); ph.replaceChildren(h("p", {}, maj1(d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })) + " à " + heures(x.t)), h("b", {}, o.f ? x.v : x.q), ...(o.e ? [h("p", {}, x.r)] : []), h("p", {}, petit("Oublier ça", () => api("effacer", { quoi: o.f ? "fait" : "echange", t: x.t }).then(poser)))) }
    Promise.all([import("./ciel.js"), api("memoire")]).then(([{ Ciel }, d]) => { if (mort) return; ciel = S.ciel = new Ciel(c, choisir); poser(d) }); fin = () => { mort = true; ciel?.fin() }; return [c, h("div", { className: "dessus" }, h("h1", {}, "Ma mémoire"), s), coin, ph]
  },
  aide() {
    const G = { "Apprendre l'anglais": ["Parlons anglais", "Parlons anglais au restaurant", "Une leçon d'anglais", "Révisons mon anglais"], "Votre journée": ["Fais-moi mon brief", "Rappelle-moi mardi à 14 heures de passer au garage", "Mon objectif du jour est de finir l'exercice 3", "Cette semaine, je suis du matin", "Note : acheter du câble"], "Le PC": ["Je suis protégé ?", "Range mes téléchargements", "Le PC chauffe ?", "Ouvre Steam", "Mets le volume à 40"], "L'atelier": ["Affiche ma pièce", "Montre-moi le vérin", "Démonte-la", "Où en est l'impression ?", "Lance un cycle"], "Moi": ["Retiens que mon chien s'appelle Max", "Montre ta mémoire", "Mets-toi en petit"] }
    return [tete("Ce que je sais faire", "Dites-le ou écrivez-le"), h("div", { className: "deux" }, Object.entries(G).map(([n, l]) => h("div", {}, h("h2", {}, n), l.map(v => h("button", { style: "display:block;text-align:left;padding:8px 10px;margin-left:-10px", onclick: () => { saisie.value = v; saisie.focus() } }, `« ${v} »`))))), h("p", { className: "doux" }, "Un clic met la phrase dans la barre : changez-la si besoin, puis Entrée. Vous pouvez aussi me poser n'importe quelle question.")]
  },
  reglages() {
    const c = (cle, n, e) => h("label", { className: "choix" }, h("span", {}, n, h("em", { className: "doux", style: "display:block;font-style:normal;font-size:14.5px" }, e)), h("input", { type: "checkbox", checked: S.reg[cle] === true, onchange: x => regler(cle, x.target.checked) }))
    const v = h("input", { className: "champ", value: S.reg.ville || "", placeholder: "Votre ville", onchange: () => api("reglage", { cle: "ville", v: v.value }).then(m => { S.reg.ville = v.value = m.ville || v.value; meteo() }) })
    return [tete("Réglages"), c("voix", "Répondre à voix haute", "Sinon, je réponds seulement à l'écran"), c("appel", "Répondre quand vous dites « Hey Jarvis »", "Le micro écoute en continu, sur ce PC seulement"), c("internet", "Utiliser Internet", "Pour la météo et Wikipédia"), c("souvenirs", "Garder nos échanges en mémoire", "Dans un fichier de ce PC, que vous pouvez effacer"), c("grand", "M'ouvrir en grand écran", "Sinon, je m'ouvre dans la petite fenêtre"), h("div", { className: "choix", style: "cursor:default" }, h("span", {}, "Ville pour la météo"), v)]
  },
}
function accord() { const a = h("div", { id: "accord", role: "dialog" }), r = v => () => { regler("souvenirs", v); a.remove() }; a.append(h("h1", {}, "Voulez-vous que je me souvienne ?"), h("p", {}, "Je peux garder nos échanges pour que vous les retrouviez. Ils restent dans un fichier de ce PC, et vous pouvez les effacer quand vous voulez."), h("div", {}, h("button", { className: "fort", onclick: r(true) }, "Oui, souvenez-vous"), h("button", { className: "petit", onclick: r(false) }, "Non merci"))); corps.append(a) }

// --- Le lien avec Jarvis : il se renoue tout seul
async function flux() {
  for (; ;) {
    try {
      const r = await fetch("/flux", { headers: { "X-Jeton": J } }); if (!r.ok) throw new Error("refus"); const l = r.body.getReader(), d = new TextDecoder; let t = ""
      for (; ;) { const { done, value } = await l.read(); if (done) break; t += d.decode(value, { stream: true }); let i; while ((i = t.indexOf("\n")) >= 0) { const m = t.slice(0, i); t = t.slice(i + 1); if (m) try { recevoir(JSON.parse(m)) } catch (e) { console.warn(e) } } }
    } catch { } etat("charge"); await new Promise(r => setTimeout(r, 1000))
  }
}
place(); etat("charge"); flux()
api("debut").then(d => { S.reg = d.reglages; S.prenom = d.prenom; voix(); etat(d.etat); const k = d.fil.findLastIndex(x => x.t == "moi"); for (const m of d.fil.slice(Math.max(0, k))) recevoir(m); if (d.panneau) montrer(d.panneau); if (S.reg.souvenirs === null) accord(); meteo(); S.pret = true })
S.ouvrir = ouvrir; S.fermer = fermer
