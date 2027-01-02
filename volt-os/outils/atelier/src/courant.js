// Le calcul électrique de l'armoire : à chaque instant, les tensions partout, les courants, puis ce que font les appareils.
import { TYPES } from "./composants.js"
const PH = [[1, 0], [-.5, -Math.sqrt(3) / 2], [-.5, Math.sqrt(3) / 2]], V = 230, abs = z => Math.hypot(z[0], z[1]), sub = (a, b) => [a[0] - b[0], a[1] - b[1]], mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], couple = g => Math.abs(g) < 1e-4 ? 0 : 2 / (g / .22 + .22 / g)
/** Résout Y·v = i (admittances complexes, matrice à diagonale forte). */
function resoudre(n, A, B) {
  const w = 2 * n; for (let k = 0; k < n; k++) { const kk = k * w + 2 * k, pr = A[kk], pi = A[kk + 1], d = pr * pr + pi * pi; for (let i = k + 1; i < n; i++) { const ik = i * w + 2 * k, ar = A[ik], ai = A[ik + 1]; if (!ar && !ai) continue; const fr = (ar * pr + ai * pi) / d, fi = (ai * pr - ar * pi) / d; for (let j = k + 1; j < n; j++) { const kj = k * w + 2 * j, ij = i * w + 2 * j, br = A[kj], bi = A[kj + 1]; if (!br && !bi) continue; A[ij] -= fr * br - fi * bi; A[ij + 1] -= fr * bi + fi * br } B[2 * i] -= fr * B[2 * k] - fi * B[2 * k + 1]; B[2 * i + 1] -= fr * B[2 * k + 1] + fi * B[2 * k] } }
  for (let k = n - 1; k >= 0; k--) { let r = B[2 * k], m = B[2 * k + 1]; for (let j = k + 1; j < n; j++) { const kj = k * w + 2 * j, br = A[kj], bi = A[kj + 1]; r -= br * B[2 * j] - bi * B[2 * j + 1]; m -= br * B[2 * j + 1] + bi * B[2 * j] } const kk = k * w + 2 * k, pr = A[kk], pi = A[kk + 1], d = pr * pr + pi * pi; B[2 * k] = (r * pr + m * pi) / d; B[2 * k + 1] = (m * pr - r * pi) / d }
  return B
}
const DEP = { inter: { on: false }, dmoteur: { on: true }, disj2: { on: true }, disj1: { on: true } }
export class Sim {
  /** armoire : { comp: [{ r, t, par, pan }], fils: [{ a, b, coupe }], reseau: phases absentes } */
  constructor(ar, on = true) {
    this.ar = ar; this.c = new Map; this.evts = []; this.t = 0; this.general = true; for (const d of ar.comp) this.c.set(d.r, { ...d, d: TYPES[d.t], e: { ...(DEP[d.t] || {}), ...(d.t == "inter" ? { on } : {}), chaud: 0, w: 0, pos: d.par?.pos ?? 0, tm: 0, i: 0 } }); this.refaire()
  }
  dire(m, g = 1) { this.evts.push({ t: this.t, m, g }) }
  /** À refaire quand un fil change. */
  refaire() {
    const P = new Map, f = x => { let p = P.get(x); if (p === undefined) { P.set(x, x); return x } while (p != P.get(p)) p = P.get(p); P.set(x, p); return p }, u = (a, b) => { a = f(a); b = f(b); if (a != b) P.set(a, b) }
    for (const c of this.c.values()) for (const n in c.d.b) f(c.r + ":" + n); for (const w of this.ar.fils) if (!w.coupe) u(w.a, w.b); if (this.c.has("F2")) for (const [a, b] of [["2", "1"], ["4", "3"], ["6", "5"]]) u("KM1:" + a, "F2:" + b)
    u("X0:PE", "terre"); this.nd = f; this.num = new Map; this.num.set(f("terre"), -1); this.sol = null
  }
  n(x) { const r = this.nd(x); let i = this.num.get(r); if (i === undefined) this.num.set(r, i = this.num.size - 1); return i }
  elements() {
    const E = [], rs = this.ar.reseau || []; if (this.general) ["L1", "L2", "L3"].forEach((l, i) => { if (!rs.includes(l)) E.push({ A: "X0:" + l, B: "terre", r: .05, z: [.05, 0], ac: [PH[i][0] * V, PH[i][1] * V], c: null }) }); E.push({ A: "X0:N", B: "terre", r: .05, z: [.05, 0], c: null })
    for (const c of this.c.values()) { if (c.d.el) for (const x of c.d.el(c)) if (x) E.push({ ...x, A: c.r + ":" + x.a, B: c.r + ":" + x.b, z: x.z || [x.r, 0], c }); if (c.t[0] == "m" && c.t.startsWith("moteur")) this.enroulements(c, E) } return E
  }
  enroulements(c, E) {
    const six = c.t == "moteur6", Un = six ? 400 : 230, In = six ? 1.45 : 2.5, e = c.e; if (e.grille) return; const g = Math.min(1, Math.abs(1 - (e.sens || 1) * e.w)), I = In * (g < .04 ? .5 + g * 12.5 : 1 + 5 * Math.sqrt((g - .04) / .96)) * (e.boite ? 1.5 : 1), fi = .45 + .75 * Math.min(1, g * 1.4), Z = Un / I
    ;["U", "V", "W"].forEach((l, k) => { if (c.pan?.enroulement == l) return; E.push({ A: c.r + ":" + l + (six ? "1" : ""), B: c.r + ":" + (six ? l + "2" : "*"), r: 9, z: [Z * Math.cos(fi), Z * Math.sin(fi)], c, k: "enr" + k }) }); if (c.pan?.terre) E.push({ A: c.r + ":" + (six ? "V1" : "V"), B: c.r + ":PE", r: .4, z: [.4, 0], c, k: "def" })
  }
  calculer() {
    const E = this.elements(); for (const x of E) { x.i = this.n(x.A); x.j = this.n(x.B) } const n = this.num.size - 1, fuite = 1e-6, res = dc => {
      const A = new Float64Array(2 * n * n), B = new Float64Array(2 * n), w = 2 * n; let s = false; for (let k = 0; k < n; k++) A[k * w + 2 * k] = fuite
      for (const x of E) { const z = dc ? [x.r, 0] : x.z, d = z[0] * z[0] + z[1] * z[1], g = z[0] / d, b = -z[1] / d, { i, j } = x; const src = dc ? (x.src ? [x.src, 0] : null) : x.ac; if (i >= 0) { A[i * w + 2 * i] += g; A[i * w + 2 * i + 1] += b } if (j >= 0) { A[j * w + 2 * j] += g; A[j * w + 2 * j + 1] += b } if (i >= 0 && j >= 0 && i != j) { A[i * w + 2 * j] -= g; A[i * w + 2 * j + 1] -= b; A[j * w + 2 * i] -= g; A[j * w + 2 * i + 1] -= b } if (src) { s = true; const c = mul(src, [g, b]); if (i >= 0) { B[2 * i] += c[0]; B[2 * i + 1] += c[1] } if (j >= 0) { B[2 * j] -= c[0]; B[2 * j + 1] -= c[1] } } }
      return s ? resoudre(n, A, B) : B
    }
    const ac = res(false), dc = res(true), at = (B, i) => i < 0 || 2 * i >= B.length ? [0, 0] : [B[2 * i], B[2 * i + 1]]; this.sol = { ac, dc, at, E }
    for (const x of E) { const va = sub(at(ac, x.i), at(ac, x.j)), d = at(dc, x.i)[0] - at(dc, x.j)[0], e = x.ac ? sub(va, x.ac) : va, m = x.z[0] ** 2 + x.z[1] ** 2; x.v = va; x.vd = d; x.ia = [(e[0] * x.z[0] + e[1] * x.z[1]) / m, (e[1] * x.z[0] - e[0] * x.z[1]) / m]; x.id = (d - (x.src || 0)) / x.r; x.I = Math.hypot(abs(x.ia), x.id) }
  }
  /** Tension entre deux bornes : { ac, dc } en volts. */
  mesure(a, b) { if (!this.sol) this.calculer(); const { ac, dc, at } = this.sol, i = this.n(a), j = this.n(b); return { ac: abs(sub(at(ac, i), at(ac, j))), dc: at(dc, i)[0] - at(dc, j)[0] } }
  potentiel(a) { const m = this.mesure(a, "terre"); return Math.max(m.ac, Math.abs(m.dc)) }
  /** Résistance entre deux bornes, hors tension. null : circuit ouvert. */
  ohm(a, b) {
    const i = this.n(a), j = this.n(b); if (i == j) return 0; const E = this.elements().filter(x => !x.ac && x.src === undefined && x.c); for (const x of E) { x.i = this.n(x.A); x.j = this.n(x.B) } const n = this.num.size - 1, A = new Float64Array(2 * n * n), B = new Float64Array(2 * n), w = 2 * n; for (let k = 0; k < n; k++) A[k * w + 2 * k] = 1e-9
    for (const x of E) { const g = 1 / x.r; if (x.i >= 0) A[x.i * w + 2 * x.i] += g; if (x.j >= 0) A[x.j * w + 2 * x.j] += g; if (x.i >= 0 && x.j >= 0 && x.i != x.j) { A[x.i * w + 2 * x.j] -= g; A[x.j * w + 2 * x.i] -= g } } if (i >= 0) B[2 * i] = 1e-3; if (j >= 0) B[2 * j] = -1e-3; resoudre(n, A, B); const v = k => k < 0 ? 0 : B[2 * k], R = (v(i) - v(j)) / 1e-3; return R > 1e6 ? null : R
  }
  // ---------------------------------------------------------------- le temps qui passe
  pas(dt = .02) {
    this.t += dt; this.calculer(); const E = this.sol.E, I = {}, par = new Map; for (const x of E) if (x.c) { const m = par.get(x.c) || {}; m[x.k] = x; par.set(x.c, m) } const arr = E.filter(x => x.ac).map(x => x.I)
    // qui saute : le plus sensible des disjoncteurs traversés par le défaut
    const cand = []; for (const c of this.c.values()) if (c.d.mag && c.e.on) { const m = Math.max(0, ...Object.values(par.get(c) || {}).map(x => x.I)); c.e.i = m; if (m > c.d.mag) cand.push([c.d.mag, c]); else if (c.d.nomi) { c.e.chaud = Math.max(0, c.e.chaud + ((m / c.d.nomi) ** 2 - c.e.chaud) * dt / 8); if (c.e.chaud > 1.7) { this.sauter(c, "surcharge") } } }
    if (cand.length) { const m = Math.min(...cand.map(x => x[0])); for (const [k, c] of cand) if (k == m) this.sauter(c, "court-circuit") } else if (Math.max(0, ...arr) > 300 && this.general) { this.general = false; this.dire("Court-circuit avant les disjoncteurs de l'armoire : c'est le disjoncteur du bâtiment qui a sauté.", 2) }
    for (const c of this.c.values()) this.vivre(c, par.get(c) || {}, dt, cand.length)
  }
  sauter(c, pourquoi) { c.e.on = false; c.e.dec = true; c.e.chaud = 0; this.dire(`${c.r} a sauté : ${pourquoi}.`, 2) }
  griller(c, m) { c.e.grille = true; c.e.fumee = this.t; this.dire(m, 2) }
  vivre(c, L, dt, cc) {
    const e = c.e, chauffe = (x, lim) => { e.ab = x > lim ? (e.ab || 0) + dt : 0; return e.ab > .3 }
    switch (c.t) {
      case "alim": {
        const u = L["L-N"] ? abs(L["L-N"].v) : 0; if (chauffe(u, 290)) { e.ok = false; return this.griller(c, `${c.r} a reçu ${Math.round(u)} V au lieu de 230 V : elle est grillée.`) } if (e.ok && L["+"] && L["+"].I > 12 && !cc) { e.ok = false; e.sec = 1.5; if (!e.avert || this.t - e.avert > 5) this.dire(`${c.r} se met en sécurité : court-circuit sur le 24 V.`, 2); e.avert = this.t }
        if (e.sec > 0) { e.sec -= dt; return } e.tm = u > 180 ? e.tm + dt : 0; e.ok = e.tm > .05 && !c.pan?.sortie; break
      }
      case "contacteur": case "tempo": {
        const b = L.bob, u = b ? Math.max(abs(b.v), Math.abs(b.vd)) : 0; if (b && chauffe(u, 40)) { this.griller(c, `La bobine de ${c.r} a reçu ${Math.round(u)} V au lieu de 24 V : elle est grillée.`); return }
        if (c.t == "tempo") { e.on = e.on ? u > 8 : u > 17; e.tm = e.on ? e.tm + dt : 0; const d = e.bas; e.bas = e.on && e.tm >= (c.par?.s ?? 5) && !c.pan?.fige; if (d != e.bas) this.clac = true; break }
        let v = e.col ? u > 8 : u > 17; if (c.pan?.bloque) v = e.col || v; if (c.pan?.meca) v = false; e.tm = v != !!e.col ? e.tm + dt : 0; if (e.tm >= (v ? .04 + .02 * ((+c.r.slice(-1) || 1) - 1) : .02)) { e.col = v; e.tm = 0; this.clac = true } break
      }
      case "thermique": {
        const i = ["1-2", "3-4", "5-6"].map(k => L[k]?.I || 0), m = Math.max(...i), ir = c.par?.ir ?? 2.5; e.i = m; const r = Math.min(40, (m / ir) ** 2), des = m > .3 * ir && Math.min(...i) < .3 * m; e.chaud = Math.max(0, e.chaud + (r - e.chaud) * dt / (r < e.chaud ? 15 : r > 1.2 && r < 9 ? 12 : 90) + (des ? dt * .25 : 0)); if (e.chaud > 1.25 && !e.dec) { e.dec = true; this.clac = true; this.dire(`${c.r} a déclenché : trop de courant dans le moteur.`, 2) } break
      }
      case "voyant": { const x = L.L, u = x ? Math.max(abs(x.v), Math.abs(x.vd)) : 0; if (chauffe(u, 45)) { this.griller(c, `Le voyant ${c.r} a reçu ${Math.round(u)} V au lieu de 24 V : il est grillé.`); e.lum = 0; return } e.lum = Math.min(1, Math.max(0, (u - 8) / 14)); break }
      case "moteur": case "moteur6": {
        const six = c.t == "moteur6", Un = six ? 400 : 230, v = [0, 1, 2].map(k => L["enr" + k]?.v || [0, 0]), a = [-.5, Math.sqrt(3) / 2], a2 = [-.5, -Math.sqrt(3) / 2], s3 = (x, y, z) => [(x[0] + y[0] + z[0]) / 3, (x[1] + y[1] + z[1]) / 3], Vd = abs(s3(v[0], mul(a, v[1]), mul(a2, v[2]))) / Un, Vi = abs(s3(v[0], mul(a2, v[1]), mul(a, v[2]))) / Un, mx = Math.max(...v.map(abs)) / Un, w = e.w; e.u = mx; e.vd = Vd; e.vi = Vi
        e.sens = Vd >= Vi ? 1 : -1; e.boite = mx > .2 && Math.min(Vd, Vi) > .3 * Math.max(Vd, Vi); const lance = e.boite && Math.abs(w) > .5; let T = lance ? Math.sign(w) * (.72 * couple(1 - Math.abs(w)) - .12 * couple(1 + Math.abs(w))) : Vd * Vd * couple(1 - w) - Vi * Vi * couple(1 + w); const fr = .08 + (.2 + (c.pan?.charge || 0)) * w * w; let nv = w; if (c.pan?.bloque || e.butee) { nv = 0; if (e.butee && Math.sign(T) == -e.butee && Math.abs(T) > .1) { e.butee = 0 } } else { if (Math.abs(w) < .01 && Math.abs(T) <= fr) nv = 0; else { const s = Math.abs(w) < .01 ? Math.sign(T) : Math.sign(w), x = w + (T - s * fr) * dt * 6; nv = Math.abs(w) > .01 && Math.sign(x) != Math.sign(w) && Math.abs(T) < fr ? 0 : x } } e.w = Math.max(-1, Math.min(1, nv)); e.ang = (e.ang || 0) + e.w * dt * 9
        e.ronfle = mx > .2 && Math.abs(e.w) < .08; const im = Math.max(0, ...[0, 1, 2].map(k => L["enr" + k]?.I || 0)) / (six ? 1.45 : 2.5); e.i = Math.max(0, ...[0, 1, 2].map(k => L["enr" + k]?.I || 0)) * (six && mx > .8 ? 1.73 : 1); if (mx > 1.3) e.ab = (e.ab || 0) + dt; else e.ab = 0; e.chaud = Math.max(0, e.chaud + (im * im - e.chaud) * dt / 90); if (e.ab > 2) this.griller(c, `${c.r} a reçu une tension trop forte : ses enroulements sont grillés.`); else if (e.chaud > 3) this.griller(c, `${c.r} a surchauffé sans protection : il est grillé.`)
        if (c.par?.chariot) { const av = e.pos; e.pos += e.w * dt * .13; if (e.pos > 1.06 || e.pos < -.06) { const d = Math.sign(e.pos - .5); e.pos = d > 0 ? 1.06 : -.06; if (!e.butee) { e.butee = d; e.w = 0; this.dire("Le chariot a tapé la butée : rien ne l'a arrêté en bout de course.", 2) } } for (const [r, t] of [["S5", 0], ["S6", 1]]) { const f = this.c.get(r); if (f) f.e.app = f.e.main || (t ? e.pos > .97 : e.pos < .03) } } break
      }
    }
  }
  // ---------------------------------------------------------------- les mains
  agir(r, v) {
    const c = this.c.get(r), e = c?.e; if (!c) return; switch (c.t) {
      case "marche": case "arret": e.app = !!v; break; case "au": case "tournant": e.app = v === undefined ? !e.app : !!v; break; case "fdc": e.main = e.app = !!v; break
      case "inter": case "dmoteur": case "disj1": case "disj2": e.on = v === undefined ? !e.on : !!v; if (e.on) { e.dec = false; e.chaud = 0 } break; case "thermique": if (e.dec && e.chaud < 1) { e.dec = false; return true } return !e.dec; case "arrivee": this.general = true; break
    } return true
  }
  avancer(t) { for (let k = Math.round(t / .02); k > 0; k--) this.pas(.02) }
}
