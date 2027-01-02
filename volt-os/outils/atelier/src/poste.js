// La mécanique du poste : vérin, magasin, tapis, soufflette, capteurs. Sans programme, rien ne bouge.
export const ENTREES = [["VerinRentre", "1S1", "vérin rentré"], ["VerinSorti", "1S2", "vérin sorti"], ["BpDepart", "S1", "bouton départ cycle"], ["BpRearmement", "S2", "bouton réarmement"], ["ArretOK", "AU", "arrêt d'urgence, contact NF : 1 = tout va bien"], ["PiecePresente", "B1", "pièce devant le vérin"], ["PieceMauvaise", "B2", "pièce mauvaise au contrôle"], ["ModeAuto", "S3", "commutateur : 0 = MANU, 1 = AUTO"], ["FinTapis", "B3", "pièce en bout de tapis"], ["PressionOK", "B4", "pression d'air suffisante"]]
export const SORTIES = [["SortirVerin", "1Y1", "distributeur 5/2 monostable : 1 = sortir, 0 = rentrer"], ["Soufflette", "2Y1", "jet d'air qui éjecte la pièce"], ["VoyantVert", "H1", "voyant vert"], ["VoyantRouge", "H2", "voyant rouge"], ["VoyantOrange", "H3", "voyant orange"], ["MoteurTapis", "KM1", "contacteur du moteur de tapis"]]
export const symbolesDuPoste = () => { const r = {}; ENTREES.forEach(([s, r_, c], i) => r["%I0." + i] = { s, c: `${r_} – ${c}` }); SORTIES.forEach(([s, r_, c], i) => r["%Q0." + i] = { s, c: `${r_} – ${c}` }); return r }
export const T_SORTIE = .60, T_RENTREE = .50, CHUTE = .22, VIT = .175, H = .0462, EP = .0446, X0 = -.143, MX = -.240, COURSE = .11, WL = .975, XB2 = -.003, XBUSE = .123, XB3 = .535, XFIN = .566, PLEIN = 8
const BACS = { r: [.123, -.195, .912], v: [.700, 0, .912] }
export class Poste {
  constructor(hasard = Math.random) { this.hasard = hasard; this.taux = .17; this.raz(true) }
  raz(tout) {
    if (tout) { this.t = 0; this.pos = 0; this.tapis = []; this.defile = 0; this.sol = []; this.vols = []; this.auto = this.s1 = this.s2 = this.au = false; this.sans_air = this.capteur_coupe = false; this.appro = true; this.forceTapis = true; this.bar = 6; this.evts = []; this.no = 0; this.butee = "rentre"; this.vanne = false; this.tv = 0; this.sorties = {}; this.chute = 0; this.pile = Array.from({ length: PLEIN }, () => this._piece()); this.debut = null }
    this.bons = this.rebut = this.erreurs = 0; this.bac = { r: [], v: [] }; this.cycles = []
  }
  _piece() { return { ko: this.hasard() < this.taux, rz: (this.hasard() - .5) * .03, y: (this.hasard() - .5) * .0016 } }
  noter(q) { this.evts.push([++this.no, this.t, q]); if (this.evts.length > 300) this.evts.splice(0, 100) }
  remplir() { while (this.pile.length < PLEIN) this.pile.push(this._piece()); this.appro = true }
  vider() { this.pile = this.pos <= .05 ? [] : this.pile.slice(0, 1); this.appro = false }
  get presente() { return this.pile.length > 0 && this.chute <= 0 && this.pos <= .05 && !this.enAttente }
  capteurs() { return { VerinRentre: this.pos <= .02, VerinSorti: this.pos >= .98 && !this.capteur_coupe, BpDepart: this.s1, BpRearmement: this.s2, ArretOK: !this.au, PiecePresente: this.presente, PieceMauvaise: this.tapis.some(p => p.ko && Math.abs(p.x - XB2) < .0315), ModeAuto: this.auto, FinTapis: this.tapis.some(p => Math.abs(p.x - XB3) < .024), PressionOK: this.bar > 4 } }
  entrees() { const c = this.capteurs(); return [...ENTREES.map(([n]) => c[n] ? 1 : 0), 0, 0, 0, 0] }
  // Ce qu'une panne peut changer (voir panne-poste.js). Ici, la machine est en bon état.
  glisse = 1
  air() { return !this.sans_air } limites() { return [0, 1] } pas(dt, sortie) { return dt / (sortie ? T_SORTIE : T_RENTREE) } coince() { return false }
  vanneVoulue(s) { return !!s.SortirVerin } entraine(s) { return this.forceTapis || !!s.MoteurTapis } souffle(s, air) { return s.Soufflette && air && this.bar > 3 } pressionVoulue(s) { return this.sans_air ? 0 : 6 - (s.Soufflette ? .5 : 0) }
  /** s : tableau des sorties %Q0.0… */
  avancer(dt, q) {
    this.t += dt; const s = this.sorties = {}; SORTIES.forEach(([n], i) => s[n] = q[i] ? 1 : 0); this.bar += (this.pressionVoulue(s) - this.bar) * Math.min(1, dt * (this.sans_air ? 3 : 5)); const air = this.air(), av = this.pos, [posMin, posMax] = this.limites()
    if (this.vanneVoulue(s) != this.vanne) { if ((this.tv += dt) >= .035) { this.vanne = !this.vanne; this.tv = 0 } } else this.tv = 0   // le distributeur met un peu de temps à basculer
    if (air) this.pos = this.vanne ? Math.min(Math.max(posMax, av), av + this.pas(dt, 1)) : Math.max(Math.min(posMin, av), av - this.pas(dt, 0))
    const pousse = this.pile[0], xp = MX + COURSE * this.pos
    if (av <= .02 && this.pos > .02) { this.debut = this.t; this.butee = ""; this.noter("part") } if (pousse && this.chute <= 0 && !pousse.pris && this.pos > .02) pousse.pris = true
    if (pousse?.pris) { let x = xp; for (const p of [...this.tapis].sort((a, b) => a.x - b.x)) if (p.x < x + EP) { p.x = x + EP; x = p.x } else break }
    if (av < .98 && this.pos >= .98) { this.butee = "sorti"; this.noter("sorti"); if (pousse?.pris) { this.pile.shift(); pousse.x = xp; this.tapis.push(pousse); this.enAttente = true } }
    if (av > .02 && this.pos <= .02) { this.noter(this.butee == "sorti" ? "rentre" : "demi-tour"); if (this.debut != null && this.butee == "sorti") { this.cycles.push([this.t, this.t - this.debut]); if (this.cycles.length > 60) this.cycles.shift() } this.butee = "rentre"; if (this.pile[0]) this.pile[0].pris = false; if (this.enAttente) { this.enAttente = false; this.chute = CHUTE } }
    if (!this.coince()) this.chute = Math.max(0, this.chute - dt); if (this.appro && this.pile.length < 3 && this.pos <= .02) { const n = this.pile.length; while (this.pile.length < PLEIN) this.pile.push(this._piece()); if (!n) this.chute = CHUTE }
    this.vt = (this.vt || 0) + ((this.entraine(s) ? VIT * this.glisse : 0) - (this.vt || 0)) * Math.min(1, dt * 14); const d = this.vt * dt; this.defile += d; const l = this.tapis.sort((a, b) => b.x - a.x); let devant = Infinity
    for (const p of [...l]) {
      p.x = Math.min(p.x + d, devant - EP); devant = p.x
      if (this.souffle(s, air) && Math.abs(p.x - XBUSE) < .042) { l.splice(l.indexOf(p), 1); this._vol(p, "r"); this.rebut++; if (!p.ko) this.erreurs++; this.noter(p.ko ? "soufflee-mauvaise" : "soufflee-bonne") }
      else if (p.x >= XFIN) { l.splice(l.indexOf(p), 1); this._vol(p, "v"); this.bons++; if (p.ko) this.erreurs++; this.noter(p.ko ? "bac-mauvaise" : "bac-bonne") }
    }
    for (const v of this.vols) { v.k += dt / v.d; if (v.k >= 1) { this.bac[v.b].push({ ...v.a, ko: v.p.ko }) } } this.vols = this.vols.filter(v => v.k < 1)
  }
  _vol(p, b) {
    const n = this.bac[b].length + this.vols.filter(v => v.b == b).length; if (n >= 6) { this.bac[b] = []; this.vols = this.vols.filter(v => v.b != b) } const i = n % 6, [bx, by, bz] = BACS[b], h = () => this.hasard() - .5
    const a = i < 4 ? { x: bx + (i & 1 ? 1 : -1) * (b == "r" ? .0265 : .0242) + h() * .002, y: by + (i & 2 ? 1 : -1) * (b == "r" ? .026 : .042) + h() * .003, z: bz, rx: 0, ry: 0, rz: h() * .16 } : { x: bx + (i == 4 ? -.014 : .018), y: by + (i == 4 ? .012 : -.014), z: bz + .047, rx: h() * .25, ry: h() * .3, rz: .5 + h() }; this.vols.push({ p, b, k: 0, d: b == "r" ? .52 : .42, de: { x: p.x, y: p.y || 0, z: WL, rz: p.rz || 0 }, a })
  }
  /** Toutes les pièces visibles, avec leur position. */
  pieces() {
    const r = [], tombe = this.chute > 0 ? Math.max(0, H - 4.9 * (CHUTE - this.chute) ** 2) : 0, attend = this.enAttente && this.pos > .02 ? H : 0
    this.pile.forEach((p, i) => { const pris = i == 0 && p.pris; r.push({ x: MX + (pris ? COURSE * this.pos : 0), y: p.y, z: WL + i * H + (pris ? 0 : attend + tombe), rz: p.rz, ko: p.ko }) })
    for (const p of this.tapis) r.push({ x: p.x, y: p.y, z: WL, rz: p.rz, ko: p.ko })
    for (const v of this.vols) { const k = v.k, e = k * k * (3 - 2 * k), { de, a } = v, L = (m, n) => m + (n - m) * e, z = v.b == "r" ? (k < .35 ? de.z + .006 * Math.sin(k / .35 * Math.PI) : de.z + (a.z - de.z) * ((k - .35) / .65) ** 1.35) : de.z + (a.z - de.z) * k ** 1.7; r.push({ x: L(de.x, a.x), y: L(de.y, a.y), z: Math.max(a.z, z), rx: (v.b == "r" ? 1 : 0) * Math.sin(k * Math.PI) * .75 + (a.rx || 0) * k, ry: (v.b == "v" ? 1 : 0) * Math.sin(k * Math.PI) * .8 + (a.ry || 0) * k, rz: L(de.rz, a.rz || 0), ko: v.p.ko }) }
    for (const b of "rv") r.push(...this.bac[b]); return r
  }
  cadence() { const c = this.cycles.filter(([t]) => this.t - t < 120).slice(-11); return c.length < 2 ? 0 : Math.round(3600 * (c.length - 1) / (c.at(-1)[0] - c[0][0])) }
  tempsCycle() { const c = this.cycles.slice(-10); return c.length ? c.reduce((a, x) => a + x[1], 0) / c.length : 0 }
}
