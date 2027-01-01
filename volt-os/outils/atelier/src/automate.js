// L'automate intégré : mémoire, temporisations, compteurs, LADDER, GRAFCET et texte structuré. Un cycle = lire, calculer, écrire.
export const COLS = 11
export const BASES = { "1 ms": 1, "10 ms": 10, "100 ms": 100, "1 s": 1000, "1 min": 60000 }
const borne = v => { v = Math.trunc(v); return v > 32767 || v < -32768 ? (v << 16) >> 16 : v }
export class Erreur extends Error { constructor(m, p) { super(m); this.pos = p } }

// ---------------------------------------------------------------- adresses
// %I0.0 à %I0.13 et %Q0.0 à %Q0.9 sur l'automate, puis 16 par module d'extension (%I1.0 à %I7.15). Rang : module × 16 + numéro.
const TAILLES = { I: 14, Q: 10, M: 256, S: 128, X: 64, MW: 256, KW: 256, SW: 64, TM: 32, C: 32 }
/** « %I0.3 », « %TM2.Q », « %MW5:X3 », « X4 » → description, ou null. */
export function adresse(t) {
  let m; t = t.toUpperCase(); if (t[0] != "%") { if (!/^X\d+$/.test(t)) return null; t = "%" + t }
  if (m = /^%([IQ])([0-7])\.(\d+)$/.exec(t)) return +m[3] < (+m[2] ? 16 : TAILLES[m[1]]) ? { z: m[1], i: m[2] * 16 + +m[3], mod: +m[2], bit: true, t } : null
  if (m = /^%([IQ]W)([0-7])\.([0-7])$/.exec(t)) return { z: m[1], i: m[2] * 8 + +m[3], mod: +m[2], k: null, bit: false, t }
  if (m = /^%(M|S|X)(\d+)$/.exec(t)) return +m[2] < TAILLES[m[1]] ? { z: m[1], i: +m[2], bit: true, t } : null
  if (m = /^%(MW|KW|SW)(\d+)(?::X(\d+))?$/.exec(t)) return +m[2] < TAILLES[m[1]] && (m[3] == null || +m[3] < 16) ? { z: m[1], i: +m[2], k: m[3] == null ? null : +m[3], bit: m[3] != null, t } : null
  if (m = /^%TM(\d+)(?:\.([QVP]))?$/.exec(t)) return +m[1] < TAILLES.TM ? { z: "TM", i: +m[1], ch: m[2] || "Q", nu: !m[2], bit: (m[2] || "Q") == "Q", t: `%TM${m[1]}.${m[2] || "Q"}` } : null
  if (m = /^%C(\d+)(?:\.([DEFVP]))?$/.exec(t)) return +m[1] < TAILLES.C ? { z: "C", i: +m[1], ch: m[2] || "D", nu: !m[2], bit: !/[VP]/.test(m[2] || "D"), t: `%C${m[1]}.${m[2] || "D"}` } : null
  return null
}
export const ecrivable = a => /^(Q|M|MW|QW)$/.test(a.z) || (a.z == "S" && a.i >= 64) || (a.z == "S" && a.i < 2) || ((a.z == "TM" || a.z == "C") && /[VP]/.test(a.ch))

// ---------------------------------------------------------------- mémoire
export class Memoire {
  constructor(p) { this.p = p; this.force = { I: {}, Q: {} }; this.I = new Uint8Array(128); this.Q = new Uint8Array(128); this.QF = new Uint8Array(128); this.IW = new Int16Array(64); this.QW = new Int16Array(64); this.froid(true) }
  froid(tout) {
    this.M = new Uint8Array(256); this.S = new Uint8Array(128); this.X = new Uint8Array(64); this.XT = new Float64Array(64); if (tout || !this.MW) this.MW = new Int16Array(256); this.KW = new Int16Array(256); this.SW = new Int16Array(64); this.Q.fill(0); this.QW.fill(0)
    for (const k in this.p.kw || {}) this.KW[k] = this.p.kw[k]
    this.TM = Array.from({ length: 32 }, (_, i) => new Tempo(this.p.tm?.[i])); this.C = Array.from({ length: 32 }, (_, i) => new Compteur(this.p.c?.[i])); this.fronts = []
  }
  lire(a) { switch (a.z) { case "TM": { const b = this.TM[a.i]; return a.ch == "Q" ? b.Q : a.ch == "V" ? b.V : b.P } case "C": { const b = this.C[a.i]; return +b[a.ch] } default: { const v = this[a.z][a.i]; return a.k == null ? v : (v >> a.k) & 1 } } }
  ecrire(a, v) { switch (a.z) { case "TM": if (a.ch == "P") this.TM[a.i].P = borne(v); break; case "C": if (a.ch == "P") this.C[a.i].P = borne(v); else this.C[a.i].V = borne(v); break; default: if (a.k != null) { const b = 1 << a.k; this[a.z][a.i] = v ? this[a.z][a.i] | b : this[a.z][a.i] & ~b } else this[a.z][a.i] = a.bit ? (v ? 1 : 0) : borne(v) } }
}
export class Tempo {
  constructor(c = {}) { this.type = c.type || "TON"; this.base = BASES[c.base] || 100; this.P = c.p ?? 0; this.Q = 0; this.ms = 0; this.e = 0; this.pulse = false; this.IN = 0 }
  get V() { return Math.min(this.P, Math.floor(this.ms / this.base + 1e-6)) }
  agir(e, dt) {
    const fin = this.P * this.base; e = e ? 1 : 0; const monte = e && !this.e; this.IN = e
    if (this.type == "TON") { if (!e) { this.ms = 0; this.Q = 0 } else { if (!monte) this.ms = Math.min(fin, this.ms + dt); this.Q = this.ms >= fin - 1e-6 ? 1 : 0 } }
    else if (this.type == "TOF") { if (e) { this.ms = 0; this.Q = 1 } else if (this.Q) { this.ms = this.e ? 0 : this.ms + dt; if (this.ms >= fin - 1e-6) { this.Q = 0; this.ms = fin } } }
    else { if (monte && !this.pulse) { this.pulse = true; this.ms = 0; this.Q = 1 } else if (this.pulse) { this.ms += dt; if (this.ms >= fin - 1e-6) { this.pulse = false; this.Q = 0; this.ms = fin } } if (!this.pulse && !e) this.ms = 0 }
    this.e = e; return this.Q
  }
}
export class Compteur {
  constructor(c = {}) { this.P = c.p ?? 0; this.V = 0; this.E = this.F = 0; this.cu = this.cd = 0; this.ent = [0, 0, 0, 0] }
  get D() { return this.V == this.P && this.P > 0 ? 1 : 0 }
  agir(r, s, cu, cd) { this.ent = [r, s, cu, cd].map(x => x ? 1 : 0); if (r) { this.V = 0; this.E = this.F = 0 } else if (s) { this.V = this.P; this.E = this.F = 0 } else { if (cu && !this.cu) { if (this.V >= 9999) { this.V = 0; this.F = 1 } else { this.V++; this.E = 0 } } if (cd && !this.cd) { if (this.V <= 0) { this.V = 9999; this.E = 1 } else { this.V--; this.F = 0 } } } this.cu = cu ? 1 : 0; this.cd = cd ? 1 : 0 }
}

// ---------------------------------------------------------------- expressions et texte structuré
const MOTS = { ET: "AND", OU: "OR", NON: "NOT", OUX: "XOR", VRAI: "TRUE", FAUX: "FALSE", SI: "IF", ALORS: "THEN", SINON: "ELSE", SINON_SI: "ELSIF", FIN_SI: "END_IF" }
function decouper(src) {
  const r = [], re = /\s+|\/\/[^\n]*|\(\*[\s\S]*?\*\)|(T#)?(\d+(?:[.,]\d+)?)(ms|s|min)(?![\wÀ-ÿ])|(16#[0-9A-Fa-f]+|2#[01]+|\d+(?:\.\d+)?(?!\d*[A-Za-z]+\d))|(%[A-Za-z]+\d+(?:\.(?:\d+|[A-Za-z]))?(?::X\d+)?)|([A-Za-zÀ-ÿ_][\wÀ-ÿ]*|\d+[A-Za-z]+\d+(?![\wÀ-ÿ]))|(:=|<>|<=|>=|[-+*/()=<>;:,&.↑↓])/gy
  let p = 0, l = 1; while (p < src.length) {
    re.lastIndex = p; const m = re.exec(src); if (!m) throw new Erreur(`Caractère inattendu : « ${src[p]} »`, p); const d = p; p = re.lastIndex; l += m[0].split("\n").length - 1
    if (m[3]) r.push({ k: "duree", v: parseFloat(m[2].replace(",", ".")) * { ms: 1, s: 1000, min: 60000 }[m[3]], p: d, t: m[0] }); else if (m[4]) r.push({ k: "nb", v: m[4].includes("#") ? parseInt(m[4].split("#")[1], +m[4].split("#")[0]) : Math.trunc(+m[4]), p: d, t: m[4] })
    else if (m[5]) r.push({ k: "adr", v: m[5], p: d, t: m[5] }); else if (m[6]) { const u = m[6].toUpperCase(); r.push({ k: "id", v: m[6], u: MOTS[u] || u, p: d, t: m[6] }) } else if (m[7]) r.push({ k: "op", u: m[7], p: d, t: m[7] })
  } r.push({ k: "fin", p: src.length, t: "la fin" }); return r
}
const RES = new Set("AND OR NOT XOR TRUE FALSE IF THEN ELSE ELSIF END_IF MOD RISING FALLING ABS MIN MAX SET RESET CASE OF END_CASE FOR TO BY DO END_FOR WHILE END_WHILE".split(" "))
export const reserve = n => RES.has(MOTS[n.toUpperCase()] || n.toUpperCase()) || /^X\d+$/i.test(n)
/** Analyse. ctx : { sym: Map(nom minuscule → adresse), use(adr, "L"|"E"), front() } */
class Lecteur {
  constructor(src, ctx) { this.j = decouper(src); this.i = 0; this.c = ctx }
  get x() { return this.j[this.i] }
  est(u) { const x = this.x; return (x.k == "op" || x.k == "id") && x.u == u }
  pris(...u) { for (const v of u) if (this.est(v)) { this.i++; return v } return null }
  veut(u, quoi) { if (!this.pris(u)) throw new Erreur(`Il manque « ${quoi || u} » avant ${this.x.k == "fin" ? "la fin" : `« ${this.x.t} »`}.`, this.x.p) }
  adr(mode = "L") {
    const x = this.x; let a = null; if (x.k == "adr") { a = adresse(x.v); if (!a) throw new Erreur(`${x.v} n'existe pas sur cet automate.`, x.p) } else if (x.k == "id" && !RES.has(x.u)) { const s = this.c.sym.get(x.v.toLowerCase()); a = s ? adresse(s) : adresse(x.v); if (!a) throw new Erreur(`« ${x.v} » n'est pas un symbole connu.`, x.p) } else throw new Erreur(`J'attendais une variable, pas ${x.k == "fin" ? "la fin" : `« ${x.t} »`}.`, x.p)
    this.i++; if (a.nu && this.est(".")) { const ch = this.j[this.i + 1]; if (ch.k == "id") { const b = adresse(a.t.replace(/\..*$/, "") + "." + ch.u); if (!b) throw new Erreur(`« .${ch.t} » n'existe pas ici.`, ch.p); this.i += 2; a = b } } if (mode) this.c.use?.(a, mode); return a
  }
  // priorités : OR < XOR < AND < comparaison < + - < * / MOD < NOT -
  expr() { let g = this.oux(); while (this.pris("OR")) { const a = g, b = this.oux(); this.bits(a, b); g = nœud(m => a.f(m) | b.f(m), true, "OR", a, b) } return g }
  oux() { let g = this.et(); while (this.pris("XOR")) { const a = g, b = this.et(); this.bits(a, b); g = nœud(m => a.f(m) ^ b.f(m), true, "XOR", a, b) } return g }
  et() { let g = this.cmp(); while (this.pris("AND", "&", ".")) { const a = g, b = this.cmp(); this.bits(a, b); g = nœud(m => { const x = a.f(m), y = b.f(m); return x & y }, true, "AND", a, b) } return g }
  bits(...l) { for (const n of l) if (!n.bit) throw new Erreur("Ici il faut des bits (vrai ou faux), pas un nombre.", n.p ?? this.x.p) }
  cmp() { const a = this.som(), o = this.pris("=", "<>", "<=", ">=", "<", ">"); if (!o) return a; const b = this.som(), F = { "=": (x, y) => x == y, "<>": (x, y) => x != y, "<": (x, y) => x < y, ">": (x, y) => x > y, "<=": (x, y) => x <= y, ">=": (x, y) => x >= y }[o]; return nœud(m => F(a.f(m), b.f(m)) ? 1 : 0, true, "CMP") }
  som() { let g = this.prod(), o; while (o = this.pris("+", "-")) { const a = g, b = this.prod(); if (o == "+" && a.bit && b.bit) { g = nœud(m => a.f(m) | b.f(m), true, "OR", a, b); continue } this.nombres(a, b); g = nœud(o == "+" ? m => borne(a.f(m) + b.f(m)) : m => borne(a.f(m) - b.f(m)), false) } return g }
  prod() { let g = this.un(), o; while (o = this.pris("*", "/", "MOD")) { const a = g, b = this.un(); if (o == "*" && a.bit && b.bit) { g = nœud(m => a.f(m) & b.f(m), true, "AND", a, b); continue } this.nombres(a, b); g = nœud(o == "*" ? m => borne(a.f(m) * b.f(m)) : m => { const y = b.f(m); if (!y) { m.S[18] = 1; return 0 } return borne(o == "/" ? a.f(m) / y : a.f(m) % y) }, false) } return g }
  nombres(...l) { for (const n of l) if (n.bit) throw new Erreur("Ici il faut des nombres, pas des bits.", n.p ?? this.x.p) }
  un() {
    const x = this.x; if (this.pris("NOT") || this.pris("/")) { const a = this.un(); this.bits(a); return nœud(m => a.f(m) ? 0 : 1, true, "NOT", a) } if (this.pris("-")) { const a = this.un(); this.nombres(a); return nœud(m => -a.f(m), false) } if (this.pris("(")) { const a = this.expr(); this.veut(")"); return a }
    if (x.k == "nb") { this.i++; if (x.v > 32767) throw new Erreur(`${x.t} est trop grand (32767 au maximum).`, x.p); return { ...nœud(() => x.v, false), p: x.p, cst: x.v, bitOK: x.v < 2 } }
    if (x.k == "duree") { this.i++; if (!this.pris("/")) throw new Erreur(`Après « ${x.t} », écris l'étape : « ${x.t}/X2 » veut dire « ${x.t} après l'activation de l'étape 2 ».`, x.p); const a = this.adr(); if (a.z != "X") throw new Erreur("La durée se compte depuis une étape, par exemple X2.", x.p); return nœud(m => m.X[a.i] && m.XT[a.i] >= x.v - 1e-6 ? 1 : 0, true, "DUREE") }
    const vrai = this.pris("TRUE", "FALSE"); if (vrai) return nœud(() => vrai == "TRUE" ? 1 : 0, true, "CST")
    const fr = this.pris("RISING", "FALLING", "↑", "↓"); if (fr) { const par = this.pris("("); if (fr.length > 1 && !par) this.veut("("); const a = par ? this.expr() : this.un(); if (par) this.veut(")"); this.bits(a); const k = this.c.front(), up = fr == "RISING" || fr == "↑"; return nœud(m => { const v = a.f(m) ? 1 : 0, o = m.fronts[k]; m.fronts[k] = v; return o === undefined ? 0 : up ? v & (o ^ 1) : o & (v ^ 1) }, true, up ? "FM" : "FD", a) }
    const fn = this.pris("ABS", "MIN", "MAX"); if (fn) { this.veut("("); const a = this.expr(); this.nombres(a); if (fn == "ABS") { this.veut(")"); return nœud(m => Math.abs(a.f(m)), false) } this.veut(","); const b = this.expr(); this.veut(")"); return nœud(m => Math[fn.toLowerCase()](a.f(m), b.f(m)), false) }
    const a = this.adr(); return { ...nœud(m => m.lire(a), a.bit, "VAR"), adr: a, p: x.p }
  }
  bloc(...fins) { const l = []; for (;;) { while (this.pris(";")); if (this.x.k == "fin" || fins.some(f => this.est(f))) break; l.push(this.ordre()) } return m => { for (const f of l) f(m) } }
  cond() { const e = this.expr(); this.bits(e); return e.f }
  ordre() {
    const x = this.x
    if (this.pris("IF")) { const br = []; let sinon = null; let c = this.cond(); this.veut("THEN"); br.push([c, this.bloc("ELSIF", "ELSE", "END_IF")]); while (this.pris("ELSIF")) { c = this.cond(); this.veut("THEN"); br.push([c, this.bloc("ELSIF", "ELSE", "END_IF")]) } if (this.pris("ELSE")) sinon = this.bloc("END_IF"); this.veut("END_IF"); this.pris(";"); return m => { for (const [k, b] of br) if (k(m)) return b(m); sinon?.(m) } }
    if (this.pris("CASE")) { const e = this.expr(); this.nombres(e); this.veut("OF"); const cas = []; let sinon = null; while (!this.est("END_CASE") && !this.est("ELSE")) { const v = []; do { const n = this.x; if (n.k != "nb") throw new Erreur("Dans un CASE, chaque cas commence par un nombre.", n.p); this.i++; v.push(n.v) } while (this.pris(",")); this.veut(":"); const l = []; for (;;) { while (this.pris(";")); if (this.est("END_CASE") || this.est("ELSE") || this.x.k == "fin" || (this.x.k == "nb" && /^[:,]$/.test(this.j[this.i + 1].u || ""))) break; l.push(this.ordre()) } cas.push([v, l]) } if (this.pris("ELSE")) sinon = this.bloc("END_CASE"); this.veut("END_CASE"); this.pris(";"); return m => { const n = e.f(m); for (const [v, l] of cas) if (v.includes(n)) { for (const f of l) f(m); return } sinon?.(m) } }
    if (this.pris("FOR")) { const a = this.adr("E"); this.veut(":="); const d = this.expr(); this.veut("TO"); const f = this.expr(); let pas = { f: () => 1 }; if (this.pris("BY")) pas = this.expr(); this.veut("DO"); const b = this.bloc("END_FOR"); this.veut("END_FOR"); this.pris(";"); return m => { const s = pas.f(m) || 1, z = f.f(m); let n = 0; for (let i = d.f(m); s > 0 ? i <= z : i >= z; i += s) { m.ecrire(a, i); b(m); if (++n > 5000) { m.garde = true; break } } } }
    if (this.pris("WHILE")) { const c = this.cond(); this.veut("DO"); const b = this.bloc("END_WHILE"); this.veut("END_WHILE"); this.pris(";"); return m => { let n = 0; while (c(m)) { b(m); if (++n > 5000) { m.garde = true; break } } } }
    const sr = this.pris("SET", "RESET"); if (sr) { this.veut("("); const a = this.adr("E"); if (!a.bit || !ecrivable(a)) throw new Erreur(`On ne peut pas écrire dans ${a.t}.`, x.p); this.veut(")"); this.fin(); const v = sr == "SET" ? 1 : 0; return m => m.ecrire(a, v) }
    const a = this.adr(null)
    if (this.est("(") && (a.z == "TM" || a.z == "C")) { this.c.use?.(a, "E"); this.i++; const e = {}; const noms = a.z == "TM" ? ["IN"] : ["R", "S", "CU", "CD"]; do { const n = this.x; this.i++; if (!noms.includes(n.u)) throw new Erreur(`Entrée inconnue. Sur ${a.z == "TM" ? "%TM" : "%C"} il y a : ${noms.join(", ")}.`, n.p); this.veut(":="); e[n.u] = this.cond() } while (this.pris(",")); this.veut(")"); this.fin(); const z = () => 0; return a.z == "TM" ? m => m.TM[a.i].agir((e.IN || z)(m), m.dt) : m => m.C[a.i].agir((e.R || z)(m), (e.S || z)(m), (e.CU || z)(m), (e.CD || z)(m)) }
    if (!ecrivable(a)) throw new Erreur(a.z == "I" ? `${a.t} est une entrée : le programme peut la lire, pas l'écrire.` : `On ne peut pas écrire dans ${a.t}.`, x.p)
    this.c.use?.(a, "E"); this.veut(":=", ":="); const e = this.expr(); if (a.bit != e.bit && !(a.bit && e.bitOK)) throw new Erreur(a.bit ? `${a.t} est un bit : il lui faut vrai ou faux.` : `${a.t} est un nombre : il lui faut un calcul, pas un bit.`, x.p); this.fin(); return m => m.ecrire(a, e.f(m))
  }
  fin() { if (this.x.k == "fin" || /^(END_|ELSE|ELSIF)/.test(this.x.u || "")) return; this.veut(";", ";") }
}
function nœud(f, bit, op, ...l) { return { f, bit: !!bit, op, l } }
export function condition(src, ctx) { if (!src.trim()) throw new Erreur("La condition est vide.", 0); const l = new Lecteur(src, ctx), e = l.expr(); if (l.x.k != "fin") throw new Erreur(`Je ne comprends pas « ${l.x.t} » à cet endroit.`, l.x.p); if (!e.bit && !e.bitOK) throw new Erreur("Le résultat doit être vrai ou faux.", 0); return e }
export function operation(src, ctx) { if (!src.trim()) throw new Erreur("L'opération est vide.", 0); const l = new Lecteur(src, ctx), b = l.bloc(); if (l.x.k != "fin") throw new Erreur(`Je ne comprends pas « ${l.x.t} » à cet endroit.`, l.x.p); return b }

// ---------------------------------------------------------------- LADDER
// réseau : { nom, com, h (lignes), c: { "l,c": élément }, v: { "l,c": 1 } = liaison entre l et l+1 au bord gauche de la colonne c }
export const LARG = { CMP: 2, TM: 2, C: 2, OP: 2 }, HAUT = { TM: 2, C: 4 }
export const larg = e => LARG[e.t] || 1, haut = e => HAUT[e.t] || 1
export const BOBINES = ["()", "(/)", "(S)", "(R)"], CONTACTS = ["NO", "NF", "FM", "FD"]
export class Automate {
  constructor(projet) { this.charger(projet) }
  charger(p) { this.p = p; this.m = new Memoire(p); this.run = false; this.erreurs = []; this.defaut = ""; this.cycles = 0; this.ms = 0; this.charge = 0; this.trace = new Map; this.compiler() }
  /** Construit le programme exécutable. Renvoie la liste des messages. */
  compiler(p = this.p) {
    this.p = p; const msg = [], sym = new Map; this.refs = []; let nf = 0; for (const [a, s] of Object.entries(p.symboles || {})) if (s.s) sym.set(s.s.toLowerCase(), a); this.sym = sym
    // les repères de la machine (S1, 1Y1, KM1…), écrits au début du commentaire, marchent aussi comme noms
    const rep = this.rep = new Map, deux = new Set; for (const [a, s] of Object.entries(p.symboles || {})) { const r = /^([\wÀ-ÿ]+)(?= – |$)/.exec(s.c || "")?.[1].toLowerCase(); if (!r || adresse(r)) continue; if (rep.has(r)) deux.add(r); rep.set(r, a) } for (const r of deux) rep.delete(r); const noms = { get: n => sym.get(n) ?? rep.get(n) }
    const ecr = new Map, prog = [], etapes = new Map
    for (const [ip, pou] of (p.pou || []).entries()) if (pou.lang == "SFC" && !pou.off) for (const e of pou.etapes) { if (etapes.has(e.n)) msg.push({ grave: 1, pou: ip, etape: e.n, t: `L'étape ${e.n} existe deux fois.` }); etapes.set(e.n, ip) }
    for (const [ip, pou] of (p.pou || []).entries()) {
      if (pou.off) continue   // en pause
      const ctx = ou => ({ sym: noms, front: () => nf++, use: (a, mode) => { this.refs.push({ a: a.t, mode, pou: ip, ...ou }); if (a.mod > (p.modules || 0)) msg.push({ grave: 1, pou: ip, ...ou, t: `${a.t} : le module ${a.mod} n'existe pas sur cet automate.` }); if (a.z == "S" && a.bit && rep.has("s" + a.i)) { const b = rep.get("s" + a.i); msg.push({ grave: 0, pou: ip, ...ou, t: `${a.t} est un bit système de l'automate. Le bouton S${a.i} de la machine, c'est ${p.symboles[b]?.s || b} (${b}).` }) } if (a.z == "X" && !etapes.has(a.i)) msg.push({ grave: 0, pou: ip, ...ou, t: `L'étape X${a.i} n'existe pas dans le GRAFCET.` }); if (mode == "L" && a.z == "TM" && !p.tm?.[a.i]) msg.push({ grave: 0, pou: ip, ...ou, t: `%TM${a.i} n'est pas réglé (type et durée).` }) } })
      const essaie = (ou, f) => { try { return f(ctx(ou)) } catch (e) { if (!(e instanceof Erreur)) throw e; msg.push({ grave: 1, pou: ip, ...ou, pos: e.pos, t: e.message }); return null } }
      const bob = (a, ou, type) => { const k = a.t; (ecr.get(k) || ecr.set(k, []).get(k)).push({ ou: { pou: ip, ...ou }, type }) }
      if (pou.lang == "ST") { const f = essaie({}, c => operation(pou.texte || ";", c)); prog.push({ ip, k: "ST", f }); for (const r of this.refs) if (r.pou == ip && r.mode == "E" && !r.vu) r.vu = 1 }
      else if (pou.lang == "SFC") prog.push(this._sfc(pou, ip, essaie, bob, msg))
      else prog.push({ ip, k: "LD", l: pou.reseaux.map((r, ir) => this._reseau(r, ip, ir, essaie, bob, msg)) })
    }
    for (const [a, l] of ecr) { const b = l.filter(x => x.type == "=" && x.ou.pou != null); const cles = new Set(b.map(x => x.ou.etape != null ? "sfc" + x.ou.pou : x.ou.pou + "," + x.ou.res)); if (cles.size > 1) msg.push({ grave: 0, ...b[b.length - 1].ou, t: `${nomDe(p, a)} est commandé par ${b.length} bobines : seule la dernière compte. Mets les conditions en parallèle sur une seule bobine.` }) }
    this.prog = prog; this.messages = msg; this.m.p = p; for (let i = 0; i < 32; i++) { const t = p.tm?.[i] || {}, T = this.m.TM[i]; T.type = t.type || "TON"; T.base = BASES[t.base] || 100; T.P = t.p ?? 0; this.m.C[i].P = p.c?.[i]?.p ?? 0 } for (const k in p.kw || {}) this.m.KW[k] = p.kw[k]
    for (const pr of prog) if (pr.k == "SFC") { for (const e of pr.init) if (!pr.pou.etapes.some(x => this.m.X[x.n])) this.m.X[e] = 1 } for (let i = 0; i < 64; i++) if (!etapes.has(i)) this.m.X[i] = 0
    return msg
  }
  _reseau(r, ip, ir, essaie, bob, msg) {
    const g = [], ou = (l, c) => ({ res: ir, l, c }), pleins = Object.keys(r.c).length; const occ = {}
    const variable = (e, o, mode) => essaie(o, ctx => { if (!e.a) throw new Erreur("Il manque l'adresse ou le symbole.", 0); const L = new Lecteur(e.a, ctx), a = L.adr(mode); if (L.x.k != "fin") throw new Erreur(`« ${e.a} » n'est pas une adresse.`, 0); if (!a.bit) throw new Erreur(`${a.t} est un nombre. Un contact ou une bobine a besoin d'un bit.`, 0); return a })
    for (const [k, e] of Object.entries(r.c)) {
      const [l, c] = k.split(",").map(Number), o = ou(l, c); let x = { l, c, t: e.t, w: larg(e), h: haut(e) }; if (e.t == "-") x.f = null
      else if (CONTACTS.includes(e.t)) { const a = variable(e, o, "L"); x.a = a; if (a && /F[MD]/.test(e.t)) x.k = `${ip}/${ir}/${k}` }
      else if (BOBINES.includes(e.t)) { const a = variable(e, o, "E"); if (a && !ecrivable(a)) { msg.push({ grave: 1, pou: ip, ...o, t: a.z == "I" ? `${a.t} est une entrée : on ne peut pas la mettre sur une bobine.` : `On ne peut pas écrire dans ${a.t}.` }) } else { x.a = a; if (a) bob(a, o, /[SR]/.test(e.t) ? e.t[1] : "=") } }
      else if (e.t == "CMP") x.f = essaie(o, ctx => condition(e.e || "", ctx))?.f
      else if (e.t == "OP") x.f = essaie(o, ctx => { const i0 = this.refs.length, f = operation(e.e || "", ctx); for (const q of this.refs.slice(i0)) if (q.mode == "E") bob(adresse(q.a), o, "op"); return f })
      else if (e.t == "TM" || e.t == "C") { x.n = e.n ?? 0; this.refs.push({ a: `%${e.t}${x.n}`, mode: "E", pou: ip, ...o }); if (e.t == "TM" && !this.p.tm?.[x.n]?.p) msg.push({ grave: 0, pou: ip, ...o, t: `%TM${x.n} : la durée (présélection) est à 0.` }); if (e.t == "C" && !this.p.c?.[x.n]?.p) msg.push({ grave: 0, pou: ip, ...o, t: `%C${x.n} : la présélection est à 0.` }) }
      g.push(x)
    }
    g.sort((a, b) => a.c - b.c || a.l - b.l); const v = Object.keys(r.v || {}).map(k => k.split(",").map(Number)); const sortie = g.some(x => BOBINES.includes(x.t) || /^(OP|TM|C)$/.test(x.t)); if (pleins && g.some(x => x.t != "-") && !sortie) msg.push({ grave: 1, pou: ip, res: ir, t: "Ce réseau n'a pas de bobine : il ne commande rien." })
    // deux lignes reliées aux deux bouts : si l'une n'est qu'un fil, l'autre ne sert à rien
    const el = (l, c) => g.find(x => l >= x.l && l < x.l + x.h && c >= x.c && c < x.c + x.w), vrai = x => CONTACTS.includes(x.t) || x.t == "CMP"; for (const l of new Set(v.map(x => x[0]))) { const b = v.filter(x => x[0] == l).map(x => x[1]).sort((p, q) => p - q); if (el(l, 0) && el(l + 1, 0)) b.unshift(0); for (let k = 1; k < b.length; k++) { const L = y => Array.from({ length: b[k] - b[k - 1] }, (_, n) => el(y, b[k - 1] + n)), h = L(l), d = L(l + 1); if (!h.every(Boolean) || !d.every(Boolean)) continue; const fil = q => q.every(x => x.t == "-"), x = fil(h) ? d.find(vrai) : fil(d) ? h.find(vrai) : null; if (x) msg.push({ grave: 0, pou: ip, res: ir, l: x.l, c: x.c, t: fil(h) ? "Ce contact est en parallèle d'un simple fil : le courant passe toujours à côté. Glisse-le sous le contact voulu." : "Un simple fil passe en parallèle de ce contact : le courant passe toujours à côté. Supprime ce fil." }) } }
    return { r, g, v, h: r.h || 1, N: Array.from({ length: (r.h || 1) + 4 }, () => new Uint8Array(COLS + 1)), cle: `${ip}/${ir}` }
  }
  _executer(R) {
    const m = this.m, N = R.N, H = N.length; for (const l of N) l.fill(0); for (let l = 0; l < H; l++) N[l][0] = 1; let ig = 0
    for (let c = 0; c <= COLS; c++) {
      if (c) { const v = R.v.filter(x => x[1] == c); if (v.length) { for (let k = 0; k < 2; k++) { v.sort((a, b) => k ? b[0] - a[0] : a[0] - b[0]); for (const [l] of v) if (N[l][c] | N[l + 1][c]) N[l][c] = N[l + 1][c] = 1 } } }
      for (; ig < R.g.length && R.g[ig].c == c; ig++) {
        const x = R.g[ig], e = N[x.l][c]; let s = 0
        switch (x.t) {
          case "-": s = e; break
          case "NO": s = x.a ? e & m.lire(x.a) : 0; break
          case "NF": s = x.a ? e & (m.lire(x.a) ? 0 : 1) : 0; break
          case "FM": case "FD": if (x.a) { const o = m.fronts2[x.k], n = m.lire(x.a); m.fronts2[x.k] = n; s = o === undefined ? 0 : e & (x.t == "FM" ? n & (o ^ 1) : o & (n ^ 1)) } break
          case "CMP": s = x.f ? e & x.f(m) : 0; break
          case "()": if (x.a) m.ecrire(x.a, e); s = e; break
          case "(/)": if (x.a) m.ecrire(x.a, e ? 0 : 1); s = e ^ 1; break
          case "(S)": if (x.a && e) m.ecrire(x.a, 1); s = e; break
          case "(R)": if (x.a && e) m.ecrire(x.a, 0); s = e; break
          case "OP": if (x.f && e) x.f(m); s = e; break
          case "TM": s = m.TM[x.n].agir(e, m.dt); break
          case "C": { const C = m.C[x.n], f = k => x.l + k < H ? N[x.l + k][c] : 0; C.agir(rel(R, x.l, c) ? f(0) : 0, rel(R, x.l + 1, c) ? f(1) : 0, rel(R, x.l + 2, c) ? f(2) : 0, rel(R, x.l + 3, c) ? f(3) : 0); N[x.l][c + 2] = C.E; N[x.l + 1][c + 2] = C.D; N[x.l + 2][c + 2] = C.F; x.s = C.D; continue }
        }
        x.s = s; if (c + x.w <= COLS) N[x.l][c + x.w] = s
      }
    }
  }
  _sfc(pou, ip, essaie, bob, msg) {
    const et = new Set(pou.etapes.map(e => e.n)), tr = [], act = []
    if (pou.etapes.length && !pou.etapes.some(e => e.init)) msg.push({ grave: 1, pou: ip, t: "Il manque une étape initiale : au démarrage, rien ne serait actif." })
    for (const t of pou.trans) { const o = { trans: t.id }; if (!t.de.length || !t.vers.length) msg.push({ grave: 1, pou: ip, ...o, t: `La transition ${t.id} doit relier deux étapes.` }); tr.push({ ...t, de: t.de.filter(n => et.has(n)), vers: t.vers.filter(n => et.has(n)), f: essaie(o, c => condition(t.cond || "", c))?.f, s: 0 }) }
    for (const e of pou.etapes) for (const [ia, a] of (e.act || []).entries()) { const o = { etape: e.n, act: ia }; if (!a.a?.trim()) { msg.push({ grave: 0, pou: ip, ...o, t: `Étape ${e.n} : une action est vide.` }); continue }
      if (a.q == "OP") { const f = essaie(o, c => operation(a.a, c)); act.push({ n: e.n, q: "OP", f }); continue }
      const x = essaie(o, ctx => { const L = new Lecteur(a.a, ctx), b = L.adr(null); if (L.x.k != "fin") throw new Erreur(`« ${a.a} » n'est pas une adresse.`, 0); if (b.z == "TM") { ctx.use(b, "E"); return b } if (!b.bit || !ecrivable(b)) throw new Erreur(b.z == "I" ? `${b.t} est un capteur ou un bouton : une étape ne peut pas le commander. Mets-le dans la condition, sous l'étape.` : `Une étape ne peut pas commander ${b.t}.`, 0); ctx.use(b, "E"); return b }); if (x) { let c = null; if (a.si?.trim()) c = essaie(o, ctx => condition(a.si, ctx))?.f; act.push({ n: e.n, q: a.q || "N", a: x, c }); if (x.z != "TM") bob(x, o, (a.q || "N") == "N" ? "=" : a.q) } }
    return { ip, k: "SFC", pou, tr, act, init: pou.etapes.filter(e => e.init).map(e => e.n) }
  }
  _grafcet(P) {
    const m = this.m, off = [], on = [], dt = m.dt; if (!P.pou.etapes.some(e => m.X[e.n])) for (const n of P.init) { m.X[n] = 1; m.XT[n] = 0; m.XN[n] = 1 }
    for (const t of P.tr) { const v = t.f ? t.f(m) : 0; t.r = v; t.s = t.de.length && t.de.every(n => m.X[n]) ? 1 : 0; if (t.s && v) { off.push(...t.de); on.push(...t.vers) } }
    for (const e of P.pou.etapes) { const n = e.n, a = on.includes(n); if (a) { if (!m.X[n] || off.includes(n)) { m.XT[n] = 0; m.XN[n] = 1 } m.X[n] = 1 } else if (off.includes(n)) { m.X[n] = 0; m.XT[n] = 0 } else if (m.X[n]) m.XT[n] += dt }
    const N = new Map; for (const a of P.act) { const actif = m.X[a.n] && (!a.c || a.c(m)) ? 1 : 0; if (a.q == "OP") { if (m.X[a.n] && m.XN[a.n] && a.f) a.f(m) } else if (a.q == "N") N.set(a.a.t, [a.a, (N.get(a.a.t)?.[1] || 0) | actif]); else if (actif) m.ecrire(a.a, a.q == "S" ? 1 : 0) }
    for (const [a, v] of N.values()) a.z == "TM" ? m.TM[a.i].agir(v, dt) : m.ecrire(a, v); for (const e of P.pou.etapes) m.XN[e.n] = 0
  }
  demarrer(froid = true) { if (this.messages.some(x => x.grave)) return false; if (froid) { this.m.froid(false); this.compiler() } this.m.fronts = []; this.m.fronts2 = {}; this.m.XN = new Uint8Array(64); this.m.S[0] = froid ? 1 : 0; this.premier = true; this.run = true; this.defaut = ""; this.ms = 0; this.cycles = 0; return true }
  arreter() { this.run = false; this.m.Q.fill(0); this.m.QW.fill(0); this._sorties() }
  _sorties() { const m = this.m; for (let i = 0; i < 128; i++) m.QF[i] = m.force.Q[i] ?? m.Q[i] }
  /** Un cycle de scrutation. entrees : 14 valeurs. Renvoie les sorties. */
  cycle(entrees, dt = 10, mots) {
    const m = this.m, t0 = performance.now(); for (let i = 0, n = Math.max(14, entrees.length); i < n; i++) m.I[i] = m.force.I[i] ?? (entrees[i] ? 1 : 0); if (mots) m.IW.set(mots); m.dt = dt; if (!this.run) { this._sorties(); return m.QF }
    this.ms += dt; const t = this.ms; m.fronts2 ??= {}; m.XN ??= new Uint8Array(64); m.S[13] = this.premier ? 1 : 0; m.S[4] = t % 10 < 5 ? 1 : 0; m.S[5] = t % 100 < 50 ? 1 : 0; m.S[6] = t % 1000 < 500 ? 1 : 0; m.S[7] = t % 60000 < 30000 ? 1 : 0; m.garde = false
    for (const P of this.prog) if (P.k == "LD") for (const R of P.l) this._executer(R); else if (P.k == "SFC") this._grafcet(P); else P.f?.(m)
    if (m.garde) { this.defaut = "Chien de garde : une boucle du programme ne s'arrête pas."; this.arreter(); return m.QF }
    for (const i in m.force.Q) m.Q[i] = m.force.Q[i]; this._sorties(); m.S[0] = m.S[1] = 0; this.premier = false; this.cycles++; this.charge += (performance.now() - t0 - this.charge) * .05; return m.QF
  }
}
// une entrée de compteur non câblée vaut 0 (sinon la barre de gauche la mettrait à 1)
const lie = (R, l, c) => R.v.some(([a, b]) => b == c && (a == l || a + 1 == l)), rel = (R, l, c) => c == 0 ? false : !!gauche(R, l, c) || lie(R, l, c)
const gauche = (R, l, c) => R.g.find(x => x.l == l && x.c + x.w == c) || R.g.find(x => x.t == "C" && x.c + 2 == c && l > x.l && l < x.l + 3)
export const nomDe = (p, a) => { const s = p.symboles?.[a]?.s; return s ? `${s} (${a})` : a }

// ---------------------------------------------------------------- traduction d'un réseau LADDER en équation ou en liste d'instructions
export function equation(R, nom = a => a) {
  const ET = (a, b) => a === null || b === null ? null : a === 1 ? b : b === 1 ? a : { o: "ET", l: [...(a.o == "ET" ? a.l : [a]), ...(b.o == "ET" ? b.l : [b])] }, cle = x => JSON.stringify(x), OU = l => { const u = [], k = new Set; for (const x of l.flatMap(x => x && x.o == "OU" ? x.l : [x])) if (x !== null && !k.has(cle(x))) { k.add(cle(x)); u.push(x) } return !u.length ? null : u.includes(1) ? 1 : u.length == 1 ? u[0] : { o: "OU", l: u } }
  const H = (R.h || 1) + 4, N = Array.from({ length: H }, () => Array(COLS + 1).fill(null)), S = []; for (const l of N) l[0] = 1; const el = Object.entries(R.c).map(([k, e]) => { const [l, c] = k.split(",").map(Number); return { l, c, e } }).sort((a, b) => a.c - b.c || a.l - b.l), V = Object.keys(R.v || {}).map(k => k.split(",").map(Number))
  const occ = (l, c) => el.some(x => x.l == l && x.c + larg(x.e) == c) || V.some(([a, b]) => b == c && (a == l || a + 1 == l))
  for (let c = 0; c <= COLS; c++) {
    if (c) { const v = V.filter(x => x[1] == c).sort((a, b) => a[0] - b[0]); let g = []; for (const [l] of v) { if (g.length && g[g.length - 1] == l) g.push(l + 1); else { if (g.length) { const e = OU(g.map(k => N[k][c])); g.forEach(k => N[k][c] = e) } g = [l, l + 1] } } if (g.length) { const e = OU(g.map(k => N[k][c])); g.forEach(k => N[k][c] = e) } }
    for (const { l, c: cc, e } of el) if (cc == c) { const n = N[l][c]; let s = null; const a = e.a ? nom(e.a) : "?"; if (e.t == "-") s = n; else if (CONTACTS.includes(e.t)) s = ET(n, { v: a, t: e.t }); else if (e.t == "CMP") s = ET(n, { v: e.e || "?", t: "CMP" }); else if (BOBINES.includes(e.t)) { S.push({ e, x: n }); s = n } else if (e.t == "OP") { S.push({ e, x: n }); s = n } else if (e.t == "TM") { S.push({ e, x: n }); s = { v: `%TM${e.n}.Q`, t: "NO" } } else if (e.t == "C") { S.push({ e, x: n, k: [0, 1, 2, 3].map(k => occ(l + k, c) ? N[l + k][c] : null) }); N[l][c + 2] = { v: `%C${e.n}.E`, t: "NO" }; N[l + 1][c + 2] = { v: `%C${e.n}.D`, t: "NO" }; N[l + 2][c + 2] = { v: `%C${e.n}.F`, t: "NO" }; continue } if (c + larg(e) <= COLS) N[l][c + larg(e)] = s }
  } return S
}
const feuille = x => x.t == "NO" ? x.v : x.t == "NF" ? "NOT " + x.v : x.t == "FM" ? `RISING(${x.v})` : x.t == "FD" ? `FALLING(${x.v})` : `(${x.v})`
export const texte = x => x === null ? "FALSE" : x === 1 ? "TRUE" : x.o ? x.l.map(y => y.o && y.o != x.o ? `(${texte(y)})` : texte(y)).join(x.o == "ET" ? " AND " : " OR ") : feuille(x)
export function enST(S) { return S.map(({ e, x, k }) => e.t == "()" ? `${e.a} := ${texte(x)};` : e.t == "(/)" ? `${e.a} := NOT (${texte(x)});` : e.t == "OP" ? (x === 1 ? `${e.e};` : `IF ${texte(x)} THEN ${e.e}; END_IF`) : e.t == "TM" ? `%TM${e.n}(IN := ${texte(x)});` : e.t == "C" ? `%C${e.n}(${["R", "S", "CU", "CD"].map((n, i) => k[i] === null ? "" : `${n} := ${texte(k[i])}`).filter(Boolean).join(", ")});` : x === 1 ? `${e.t == "(S)" ? "SET" : "RESET"}(${e.a});` : `IF ${texte(x)} THEN ${e.t == "(S)" ? "SET" : "RESET"}(${e.a}); END_IF`).join("\n") }
/** Liste d'instructions, comme sur les petits automates : LD, AND, OR, ST… */
export function enIL(S) {
  const out = [], m = { NO: "", NF: "N", FM: "R", FD: "F" }, lig = (o, a = "") => out.push(o.padEnd(7) + a)
  const val = (op, x) => { if (x.t == "CMP") lig(op + " [", x.v + " ]"); else lig(op + m[x.t], x.v) }
  const rec = (x, op) => { if (x === 1) return lig(op || "LD", "1"); if (x === null) return lig(op || "LD", "0"); if (!x.o) return val(op || "LD", x); const sub = x.o == "ET" ? "AND" : "OR", [a, ...r] = x.l; if (op) { if (!a.o) { lig(op + "(" + m[a.t], a.v) } else { lig(op + "("); rec(a) } } else rec(a); for (const y of r) y.o ? rec(y, sub) : val(sub, y); if (op) lig(")") }
  for (const { e, x, k } of S) { if (e.t == "TM") { lig("BLK", `%TM${e.n}`); rec(x); lig("IN"); lig("END_BLK"); continue } if (e.t == "C") { lig("BLK", `%C${e.n}`); ["R", "S", "CU", "CD"].forEach((n, i) => { if (k[i] !== null) { rec(k[i]); lig(n) } }); lig("END_BLK"); continue } rec(x); if (e.t == "OP") lig("[", e.e + " ]"); else lig({ "()": "ST", "(/)": "STN", "(S)": "S", "(R)": "R" }[e.t], e.a) } return out.join("\n")
}
