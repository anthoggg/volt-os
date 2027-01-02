// Le programme de production du poste 01, décrit une seule fois, puis écrit en Ladder, en GRAFCET ou en ST. Une panne de programme change cette description.
import { symbolesDuPoste } from "./poste.js"
const et = (...s) => ({ s, p: [] }), ou = (...p) => ({ s: [], p }), etou = (s, ...p) => ({ s, p })
const ordre = () => [
  // 0 : sécurité
  { id: "acquit", g: 0, n: "Acquittement du défaut", q: "R", a: "Defaut", e: et("↑BpRearmement") },
  { id: "surv", g: 0, n: "Le vérin met trop de temps", tm: 3, e: ou(["SortirVerin", "/VerinSorti"], ["/SortirVerin", "/VerinRentre"]) },
  { id: "bourre", g: 0, n: "Une pièce reste devant B3", tm: 6, e: et("FinTapis", "MoteurTapis") },
  { id: "defaut", g: 0, n: "Mise en défaut", q: "S", a: "Defaut", e: ou(["%TM3.Q"], ["%TM6.Q"], ["VerinRentre", "VerinSorti"]) },
  { id: "service", g: 0, n: "Mise en service", q: "S", a: "EnService", e: et("↑BpRearmement", "ArretOK", "PressionOK") },
  { id: "arret", g: 0, n: "Arrêt de la machine", q: "R", a: "EnService", e: ou(["/ArretOK"], ["/PressionOK"], ["Defaut"]) },
  // 1 : cycle
  { id: "stable", g: 1, n: "La pièce est bien en place", tm: 4, e: et("PiecePresente", "VerinRentre") },
  { id: "dep", g: 1, n: "Départ du cycle", q: "S", a: "Cycle", e: etou(["EnService", "%TM4.Q", "/%C0.D"], ["ModeAuto"], ["↑BpDepart"]) },
  { id: "fin", g: 1, n: "Fin de la sortie", q: "R", a: "Cycle", e: ou(["VerinSorti"], ["/EnService"]) },
  { id: "sortir", g: 1, n: "Sortie du vérin", q: "=", a: "SortirVerin", e: et("Cycle", "EnService") },
  { id: "lot", g: 1, n: "Comptage du lot", c: 0, R: ["↑BpDepart", "%C0.D"], CU: ["VerinSorti"] },
  // 2 : tapis, tri et voyants
  { id: "reste", g: 2, n: "Le tapis tourne encore 5 s", tm: 0, e: et("SortirVerin") },
  { id: "tapis", g: 2, n: "Tapis", q: "=", a: "MoteurTapis", e: et("%TM0.Q", "EnService") },
  { id: "vue", g: 2, n: "Une pièce mauvaise est vue", q: "S", a: "Mauvaise", e: et("↑PieceMauvaise") },
  { id: "trajet", g: 2, n: "Trajet jusqu'à la soufflette", tm: 1, e: et("Mauvaise") },
  { id: "souffle", g: 2, n: "Soufflette", q: "=", a: "Soufflette", e: et("%TM1.Q") },
  { id: "duree", g: 2, n: "Durée du jet d'air", tm: 2, e: et("%TM1.Q") },
  { id: "oubli", g: 2, n: "La pièce est partie", q: "R", a: "Mauvaise", e: et("%TM2.Q") },
  { id: "vide", g: 2, n: "Magasin vide", tm: 5, e: et("VerinRentre", "/PiecePresente") },
  { id: "vert", g: 2, n: "Voyant vert", q: "=", a: "VoyantVert", e: et("EnService", "/%C0.D") },
  { id: "rouge", g: 2, n: "Voyant rouge", q: "=", a: "VoyantRouge", e: ou(["Defaut"], ["/ArretOK"], ["/PressionOK"]) },
  { id: "orange", g: 2, n: "Voyant orange", q: "=", a: "VoyantOrange", e: ou(["%TM5.Q", "%S6"], ["%C0.D"]) },
]
/** Une description modifiable. Les pannes s'en servent pour placer leur erreur. */
export class Recette {
  constructor() { this.l = ordre(); this.tm = { 0: ["TOF", 50], 1: ["TON", 7], 2: ["TON", 3], 3: ["TON", 15], 4: ["TON", 2], 5: ["TON", 10], 6: ["TON", 10] }; this.base = {}; this.c = 8; this.off = []; this.retour = "VerinRentre"; this.force = { I: {}, Q: {} }; this.stop = false }
  eq(id) { return this.l.find(x => x.id == id) }
  /** Remplace un contact par un autre dans une ligne. null : l'enlève. */
  chg(id, a, b) { const f = l => l.flatMap(x => x == a ? (b == null ? [] : [b]) : [x]), x = this.eq(id), av = JSON.stringify(x); if (x.e) { x.e.s = f(x.e.s); x.e.p = x.e.p.map(f).filter(l => l.length) } else { x.R = f(x.R); x.CU = f(x.CU) } if (av == JSON.stringify(x)) throw new Error(`${id} : ${a} absent`); return this }
  ote(id) { this.l = this.l.filter(x => x.id != id); return this }
}
const VIDE = (l, d, f, c) => { for (let i = d; i < f; i++) c[`${l},${i}`] = { t: "-" } }, CT = x => x[0] == "/" ? { t: "NF", a: x.slice(1) } : x[0] == "↑" ? { t: "FM", a: x.slice(1) } : { t: "NO", a: x }
function reseau(x) {
  const c = {}, v = {}; let h = 1
  if (x.c != null) { const L = Math.max(x.R.length, x.CU.length, 1); for (const [l, k] of [[0, x.R], [2, x.CU]]) { if (!k.length) continue; k.forEach((a, i) => c[`${l},${i}`] = CT(a)); VIDE(l, k.length, L, c) } c[`0,${L}`] = { t: "C", n: x.c }; return { nom: x.n, com: "", h: 4, c, v } }
  const { s, p } = x.e; let k = 0; for (const a of s) c[`0,${k++}`] = CT(a); if (p.length) { const L = Math.max(...p.map(b => b.length)); p.forEach((b, l) => { b.forEach((a, i) => c[`${l},${k + i}`] = CT(a)); VIDE(l, k + b.length, k + L, c); if (l) { if (k) v[`${l - 1},${k}`] = 1; v[`${l - 1},${k + L}`] = 1 } }); k += L; h = p.length }
  if (x.tm != null) { c[`0,${k}`] = { t: "TM", n: x.tm }; h = Math.max(h, 2) } else { VIDE(0, k, 10, c); c["0,10"] = { t: { "=": "()", S: "(S)", R: "(R)" }[x.q], a: x.a } } return { nom: x.n, com: "", h, c, v }
}
const TX = (x, st) => x[0] == "/" ? (st ? "NOT " : "/") + x.slice(1) : x[0] == "↑" ? (st ? `RISING(${x.slice(1)})` : x) : x
function texte({ s, p }, st) { const E = st ? " AND " : " . ", O = st ? " OR " : " + ", b = p.map(l => l.map(x => TX(x, st)).join(E)), a = s.map(x => TX(x, st)); if (!p.length) return a.join(E) || (st ? "TRUE" : "1=1"); if (!s.length) return b.map(x => st && p.length > 1 && / AND /.test(x) ? `(${x})` : x).join(O); return [...a, b.length > 1 ? `(${b.join(O)})` : b[0]].join(E) }
const ligneST = x => `// ${x.n}\n` + (x.c != null ? `%C${x.c}(R := ${texte({ s: x.R, p: [] }, 1)}, CU := ${texte({ s: x.CU, p: [] }, 1)});` : x.tm != null ? `%TM${x.tm}(IN := ${texte(x.e, 1)});` : x.q == "=" ? `${x.a} := ${texte(x.e, 1)};` : `IF ${texte(x.e, 1)} THEN ${x.q == "S" ? "SET" : "RESET"}(${x.a}); END_IF;`)
const NOMS = ["Sécurité", "Cycle", "Tapis, tri et voyants"]
/** La recette devient un projet de l'Atelier, dans le langage demandé. */
export function projet(r, lang = "LD") {
  const sym = symbolesDuPoste(); Object.entries({ 0: ["EnService", "la machine est prête à produire"], 1: ["Defaut", "défaut mémorisé"], 2: ["Cycle", "le vérin est en train de pousser"], 3: ["Mauvaise", "une pièce mauvaise est sur le tapis"] }).forEach(([i, [s, c]]) => { if (!(lang == "SFC" && i == 2)) sym["%M" + i] = { s, c } })
  const pou = []; for (let g = 0; g < 3; g++) {
    let l = r.l.filter(x => x.g == g); if (lang == "SFC" && g == 1) {
      const [dep, fin, sor] = ["dep", "fin", "sortir"].map(i => r.eq(i)), E = (n, ...act) => ({ n, init: n == 0 ? 1 : 0, act })
      pou.push({ nom: "Cycle (GRAFCET)", lang: "SFC", etapes: [E(0), E(1, ...(sor ? [{ q: "N", a: sor.a, ...(sor.e.s.includes("EnService") ? { si: "EnService" } : {}) }] : [])), E(2)], trans: [{ id: 0, de: [0], vers: [1], cond: texte(dep.e) }, { id: 1, de: [1], vers: [2], cond: texte(fin.e) }, { id: 2, de: [2], vers: [0], cond: r.retour }] }); l = l.filter(x => !["dep", "fin", "sortir"].includes(x.id))
    }
    pou.push(lang == "ST" ? { nom: NOMS[g], lang: "ST", texte: l.map(ligneST).join("\n\n") } : { nom: lang == "SFC" && g == 1 ? "Pièce et comptage" : NOMS[g], lang: "LD", reseaux: l.map(reseau) }); if (r.off.includes(g)) pou.at(-1).off = true
  }
  const tm = Object.fromEntries(Object.entries(r.tm).map(([n, [type, p]]) => [n, { type, base: r.base[n] || "100 ms", p }]))
  return { v: 1, nom: "Poste 01 en production", auteur: "", desc: "Programme de la machine pendant un dépannage.", symboles: sym, tm, c: { 0: { p: r.c } }, kw: {}, ecran: [], anim: ["%M0", "%M1", "%I0.0", "%I0.1", "%Q0.0", "%C0.V"], trace: ["%I0.5", "%I0.0", "%I0.1", "%Q0.0", "%Q0.5", "%I0.6", "%Q0.1"], pou }
}
