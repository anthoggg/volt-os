// Fait vivre une machine construite par l'utilisateur : physique, mouvements enchaînés, capteurs, pièces.
import R from "@dimforge/rapier3d-compat"
import { Matrix4 as M4, Vector3 as V3, Quaternion as Qt } from "three"
import { CAT, PIECES, COULEURS, defauts, formePiece, T, RX, RY, RZ, HB, longueurOutil } from "./catalogue.js"
import { adresse } from "./automate.js"
export const pret = R.init({}).then(() => true, e => { throw e })
// La physique est calculée 20 fois plus grand : le moteur est réglé pour des objets d'un mètre, nos pièces font 5 cm.
const K = 20
const UN = new V3(1, 1, 1), I = new M4(), v0 = new V3, q0 = new Qt, s0 = new V3
export const mat = (p, q) => new M4().compose(new V3(...p), new Qt(...(q || [0, 0, 0, 1])), UN)
const dec = M => { M.decompose(v0, q0, s0); return [{ x: v0.x * K, y: v0.y * K, z: v0.z * K }, { x: q0.x, y: q0.y, z: q0.z, w: q0.w }] }
const suite = (o, r) => { const a = o.qa; if (a && a.x * r.x + a.y * r.y + a.z * r.z + a.w * r.w < 0) { r.x = -r.x; r.y = -r.y; r.z = -r.z; r.w = -r.w } return o.qa = r }
const arr = (x, n = 5) => +x.toFixed(n)
export const enListe = M => { M.decompose(v0, q0, s0); return [[arr(v0.x), arr(v0.y), arr(v0.z)], [arr(q0.x, 6), arr(q0.y, 6), arr(q0.z, 6), arr(q0.w, 6)]] }
// ---------------------------------------------------------------- noms et adresses
/** Donne une adresse à chaque signal, libère celles des pièces enlevées, et tient les symboles à jour. Renvoie ce qui a changé. */
export function adresser(P) {
  const S = P.symboles, vus = new Set, pris = new Set, sig = [], lim = { I: [14, 16], Q: [10, 16], IW: [8, 8], QW: [8, 8] }
  for (const d of P.machine.el) { const c = CAT[d.t], io = {}; d.io ??= {}; for (const [n, z, t] of c.es({ ...defauts(d.t), ...d.par })) { const a = d.io[n] && adresse(d.io[n]); if (a && a.z == z && !pris.has(a.t)) { io[n] = a.t; pris.add(a.t) } else io[n] = null; sig.push([d, n, z, t, io]) } d.io = io }
  const libre = z => { for (let m = 0; m < 8; m++) for (let n = 0; n < lim[z][m ? 1 : 0]; n++) { const a = `%${z}${m}.${n}`; if (!pris.has(a) && !(S[a]?.s && !S[a].m)) return a } return null }
  for (const x of sig) { const [d, n, z, , io] = x; if (!io[n]) { io[n] = libre(z); if (io[n]) pris.add(io[n]) } }
  const noms = new Set(Object.entries(S).filter(([, x]) => x.s && !x.m).map(([, x]) => x.s.toLowerCase())); for (const a in S) if (S[a].m && !pris.has(a)) delete S[a]
  let mod = 0; for (const [d, n, z, t, io] of sig) { const a = io[n]; if (!a) continue; mod = Math.max(mod, adresse(a).mod); const cle = d.id + "/" + n; if (S[a]?.m == cle && S[a].s) { S[a].c = `${d.nom}${t ? " – " + t : ""}`; noms.add(S[a].s.toLowerCase()); continue } let s = (d.nom + (n ? "_" + n : "")).replace(/[^\wÀ-ÿ]/g, "_"), b = s, k = 2; if (!/^[A-Za-zÀ-ÿ_]/.test(s)) b = s = "_" + s; while (noms.has(s.toLowerCase())) s = b + "_" + k++; noms.add(s.toLowerCase()); S[a] = { s, c: `${d.nom}${t ? " – " + t : ""}`, m: cle } }
  P.modules = mod; return P
}
export function nouveauNom(P, t) { const l = CAT[t].l, n = new Set(P.machine.el.map(e => e.nom.toLowerCase())); let k = 1; while (n.has((l + k).toLowerCase())) k++; return l + k }
export const signaux = d => CAT[d.t].es({ ...defauts(d.t), ...d.par })
// ---------------------------------------------------------------- la machine
export class Machine {
  constructor(P, o = {}) { this.P = P; this.hasard = o.hasard || Math.random; this.dit = o.dire || (() => { }); this.air = true; this.run = false; this.construire() }
  liberer() { this.w?.free(); this.w = null }
  construire() {
    this.liberer(); const w = this.w = new R.World({ x: 0, y: 0, z: -9.81 * K }); w.timestep = .01; w.numSolverIterations = 4; this.t = 0; this.pieces = []; this.np = 0; this.qui = new Map; this.messages = new Map; this.evts = []; this.ne = 0; this.stats = { nees: 0, perdues: 0, recues: 0, abimees: 0, chocs: 0 }
    const sol = w.createRigidBody(R.RigidBodyDesc.fixed()); this.qui.set(w.createCollider(R.ColliderDesc.cuboid(15 * K, 13 * K, K / 20).setTranslation(0, 0, -K / 20).setFriction(.8), sol).handle, { sol: 1 })
    const E = this.E = this.P.machine.el.map(d => { const c = CAT[d.t], p = { ...defauts(d.t), ...d.par }; if (p.k) p.k = +p.k; return { d, c, t: d.t, p, W: this, pos: 0, led: {}, neuf: 1, N: {}, L: mat(d.p, d.q), io: Object.fromEntries(Object.entries(d.io || {}).map(([k, a]) => [k, a && adresse(a)])) } }), id = this.id = new Map(E.map(e => [e.d.id, e]))
    for (const e of E) { e.pere = e.d.sur ? id.get(e.d.sur) || null : null; e.ou = e.pere ? e.d.prise || "" : "" } const prof = e => { let n = 0; for (let x = e; x.pere && n < 50; x = x.pere) n++; return n }; for (const e of E) { let x = e, n = 0; while (x.pere) { x = x.pere; if (++n > 40) { e.pere = null; break } } } this.ordre = [...E].sort((a, b) => prof(a) - prof(b))
    for (const e of this.ordre) { e.anc = new Set; for (let x = e.pere; x; x = x.pere) e.anc.add(x); e.mobile = !!e.pere && (e.pere.mobile || !!e.ou); if (e.c.outil && e.pere?.t == "robot" && e.ou == "j6") e.pere.outil = e }
    this.cadres(); for (const e of this.ordre) this._corps(e); w.step(); this.noter = true
  }
  cadres() { for (const e of this.ordre) { e.N = e.c.noeuds ? e.c.noeuds(e) : {}; e.M = e.pere ? this.noeud(e.pere, e.ou).multiply(e.L) : e.L.clone() } }
  noeud(e, n) { const N = n && e.N[n]; return N ? e.M.clone().multiply(N) : e.M.clone() }
  _coll(f, M0, rb, qui, o = {}) {
    let d; const M = T(...f.c); if (f.rz) M.multiply(RZ(f.rz)); if (f.ry) M.multiply(RY(f.ry)); if (f.rx) M.multiply(RX(f.rx)); if (f.t == "b") d = R.ColliderDesc.cuboid(f.d[0] * K / 2, f.d[1] * K / 2, f.d[2] * K / 2); else { d = R.ColliderDesc.cylinder(f.h * K / 2, f.r * K); if (f.y) { } else M.multiply(T(0, 0, f.h / 2)).multiply(RX(Math.PI / 2)) }
    const [p, q] = dec(M0 ? M0.clone().multiply(M) : M); d.setTranslation(p.x, p.y, p.z).setRotation(q).setFriction(f.f ?? o.f ?? .5); if (f.min) d.setFrictionCombineRule(R.CoefficientCombineRule.Min); d.setDensity((o.dens ?? 0) / K ** 3);   // sans masse, un tapis en courbe tourne bien autour de son centre
    const c = this.w.createCollider(d, rb); this.qui.set(c.handle, qui); return c
  }
  _corps(e) {
    const w = this.w, { c, p } = e; e.corps = []; const faire = (M, cin, formes, noeud, f) => { const [a, q] = dec(M), rb = w.createRigidBody((cin ? R.RigidBodyDesc.kinematicPositionBased().setCanSleep(false) : R.RigidBodyDesc.fixed()).setTranslation(a.x, a.y, a.z).setRotation(q)); const l = formes.map(x => this._coll(x, null, rb, { e, n: noeud, mobile: cin }, { f })); if (cin) e.corps.push({ qa: q, rb, n: noeud, l, formes }); return rb }
    if (c.forme && !c.fantome) e.base = faire(e.M, e.mobile, c.forme(p), ""); for (const n in c.mob || {}) faire(this.noeud(e, n), true, c.mob[n](p), n)
    if (c.bande) { const b = c.bande(p), M = e.M.clone().multiply(T(...(b.centre || [0, 0, 0]))), [a, q] = dec(M), rb = w.createRigidBody(R.RigidBodyDesc.kinematicVelocityBased().setCanSleep(false).setTranslation(a.x, a.y, a.z).setRotation(q)); for (const f of b.forme) this._coll(f, null, rb, { e, n: "", mobile: false }, { f: 1 }); e.bande = { rb, a, q, tour: b.tour, dir: b.dir && new V3(...b.dir).transformDirection(e.M), z: new V3(0, 0, 1).transformDirection(e.M) } }
    if (c.fantome) this.naitre(e, [0, 0, .0005], [p.type, p.couleur, p.metal])
  }
  // ------------------------------------------------ un pas de 10 ms
  signaux(e, q, qw, i, iw) { const A = e.io, W = this, V = e.vus ??= {};   // vus : 3 = ce signal a déjà changé
    return e.S ??= { q: n => { const a = A[n]; if (!a) return false; const v = !!W._q[a.i]; V[n] |= v ? 2 : 1; return W.panne ? W.panne.sortie(e, n, v) : v }, qw: n => { const a = A[n]; return a ? W._qw[a.i] : 0 }, i: (n, v) => { const a = A[n]; if (a) { V[n] |= v ? 2 : 1; W.I[a.i] = (W.panne ? W.panne.entree(e, n, v) : v) ? 1 : 0 } }, iw: (n, v) => { const a = A[n]; if (a) W.IW[a.i] = Math.max(-32768, Math.min(32767, v)) } } }
  pas(dt, q, qw) {
    const w = this.w; this.t += dt; this._q = q; this._qw = qw; this.I ??= new Uint8Array(128); this.IW ??= new Int16Array(64)
    for (const e of this.ordre) if (e.c.pas) e.c.pas(e, this.panne ? dt * this.panne.allure(e) : dt, this.signaux(e)); this.cadres()
    for (const e of this.ordre) { for (const c of e.corps) { const [p, r] = dec(this.noeud(e, c.n)); c.rb.setNextKinematicTranslation(p); c.rb.setNextKinematicRotation(suite(c, r)) } const b = e.bande; if (b) { const v = e.vit || 0; if (b.tour) b.rb.setAngvel({ x: b.z.x * v * b.tour, y: b.z.y * v * b.tour, z: b.z.z * v * b.tour }, v != 0); else b.rb.setLinvel({ x: b.dir.x * v * K, y: b.dir.y * v * K, z: b.dir.z * v * K }, v != 0) } }
    for (const p of this.pieces) if (p.tenu) { const t = p.tenu, k = Math.min(1, dt * 14); if (t.mode == "pince") t.y *= 1 - k; const M = t.e.M.clone().multiply(T(0, t.y - t.y0, 0)).multiply(t.rel), [a, r] = dec(M); p.v.set((a.x - p.a.x) / dt / K, (a.y - p.a.y) / dt / K, (a.z - p.a.z) / dt / K); p.a = a; p.rb.setNextKinematicTranslation(a); p.rb.setNextKinematicRotation(suite(t, r)) }
    w.step(); for (const e of this.ordre) { const b = e.bande; if (b && e.vit) { b.rb.setTranslation(b.a, false); if (b.tour) b.rb.setRotation(b.q, false) } }
    this.n = (this.n || 0) + 1; if (this.n % 10 == 0) { this._menage(); if (this.n % 20 == 0) this._chocs() }
  }
  /** Position et orientation d'une pièce, en mètres. */
  ou(p) { const a = p.rb.translation(); return new V3(a.x / K, a.y / K, a.z / K) }
  _menage() {
    for (const p of [...this.pieces]) { if (p.range) continue; const a = this.ou(p); if (a.z < -1 || Math.abs(a.x) > 14 || Math.abs(a.y) > 12) { this.oter(p); continue } if (a.z < .06 && !p.tenu) { if ((p.sol = (p.sol || 0) + .1) > 5) { this.stats.perdues++; this.ev("perdue", null, p); this.dire("Une pièce est tombée par terre.", null, "sol"); this.oter(p) } } else p.sol = 0 } const l = this.pieces.filter(p => !p.range && !p.tenu); if (l.length > 90) this.oter(l[0])
  }
  _chocs() {
    for (const e of this.ordre) { if (!e.mobile && e.t != "robot") continue; for (const c of e.corps) for (const col of c.l) { const s = col.shape; let f = null; if (s.halfExtents) { const h = s.halfExtents; const j = .003 * K; if (Math.min(h.x, h.y, h.z) < j * 1.2) continue; f = new R.Cuboid(h.x - j, h.y - j, h.z - j) } else if (s.radius > .004 * K) f = new R.Cylinder(Math.max(.001 * K, s.halfHeight - .003 * K), s.radius - .003 * K); if (!f) continue
      this.w.intersectionsWithShape(col.translation(), col.rotation(), f, o => { const q = this.qui.get(o.handle); if (!q) return true; const a = q.e; if (q.piece || a && (a == e || e.anc.has(a) || a.anc.has(e))) return true; e.choc = this.t; if (a) a.choc = this.t; if (this.dire(`${e.d.nom} touche ${a ? a.d.nom : "le sol"}.`, e, e.d.id + ">" + (a?.d.id || "sol"))) { this.stats.chocs++; this.ev("choc", e) } return false }) } }
  }
  ev(q, e, p) { this.evts.push({ n: ++this.ne, t: this.t, q, e: e?.d.id, nom: e?.d.nom, p: p && { type: p.type, couleur: p.couleur, metal: p.metal, percee: !!p.percee, marquee: !!p.marquee, capuchon: !!p.capuchon, teste: !!p.teste, bon: !!p.bon, abimee: !!p.abimee } }); if (this.evts.length > 400) this.evts.splice(0, 200) }
  /** Un message par cause toutes les 3 s au plus. Vrai s'il est nouveau. */
  dire(t, e, cle) { const a = this.messages.get(cle || t); this.messages.set(cle || t, this.t); if (a != null && this.t - a < 3) return false; this.dit(t, e); return true }
  // ------------------------------------------------ ce que les pièces du catalogue savent demander
  _rayon(o, d, l, e, tout) { const h = this.w.castRay(new R.Ray({ x: o.x * K, y: o.y * K, z: o.z * K }, { x: d.x, y: d.y, z: d.z }), l * K, true, undefined, undefined, undefined, undefined, c => { const q = this.qui.get(c.handle); return !!q && q.e != e && (tout || !!q.piece || q.mobile) }); if (!h) return null; const q = this.qui.get(h.collider.handle); return { d: h.timeOfImpact / K, piece: q.piece, mobile: q.mobile, e: q.e } }
  rayonLocal(e, o, d, l, tout) { return this._rayon(new V3(...o).applyMatrix4(e.M), new V3(...d).transformDirection(e.M), l, e, tout) }
  rayon(e, x, z, l) { return this.rayonLocal(e, [x, 0, z], [1, 0, 0], l, e.t == "distance") }
  touche(e, c, r) { const p = new V3(...c).applyMatrix4(e.M).multiplyScalar(K); let v = false; this.w.intersectionsWithShape(p, { x: 0, y: 0, z: 0, w: 1 }, new R.Ball(r * K), o => { const q = this.qui.get(o.handle); if (q && q.e != e && (q.piece || q.mobile)) { v = true; return false } return true }); return v }
  _dans(e, c, h, p) { const a = this.centre(p).applyMatrix4(e.Mi); return Math.abs(a.x - c[0]) < h[0] && Math.abs(a.y - c[1]) < h[1] && Math.abs(a.z - c[2]) < h[2] }
  centre(p) { const a = this.ou(p), q = p.rb.rotation(); return new V3(0, 0, p.h / 2).applyQuaternion(q0.set(q.x, q.y, q.z, q.w)).add(a) }
  _inv(e) { e.Mi = (e.Mi || new M4).copy(e.M).invert() }
  zone(e, c, h) { this._inv(e); return this.pieces.find(p => !p.range && this._dans(e, c, h, p)) || null }
  compter(e, c, h) { this._inv(e); return this.pieces.filter(p => !p.range && this._dans(e, c, h, p)).length }
  sousOutil(e, r) { this._inv(e); let b = null, bd = 9; for (const p of this.pieces) { if (p.range) continue; const a = this.centre(p).applyMatrix4(e.Mi), d = Math.hypot(a.x, a.y); if (d < r && d < bd && a.z > HB - .06 && a.z < .26) { b = p; bd = d } } return b }
  usiner(e, quoi, bon) { const p = this.sousOutil(e, .025); if (!p || p[quoi]) return; const q = this.pose(p).invert().multiply(e.M), c = new V3(0, 0, 0).applyMatrix4(q); if (!bon) { if (!p.abimee) { p.abimee = true; this.stats.abimees++; this.ev("abimee", e, p); this.dire(`${e.d.nom} : le foret ne tourne pas, la pièce est abîmée.`, e, "ab" + e.d.id) } return } p[quoi] = true; p.pos ??= {}; p.pos[quoi] = [Math.max(-.015, Math.min(.015, c.x)), Math.max(-.015, Math.min(.015, c.y))]; this.ev(quoi, e, p) }
  /** Ce que vaut un bloc contact, électriquement. Vert : NO, ouvert au repos. Rouge : NF, fermé au repos. Un sur cinq a un défaut. */
  elec(p) { if (p.elec) return p.elec; const nf = p.couleur == "rouge", h = this.hasard, d = p.type != "p_bloc" ? "rien" : h() < .2 ? (nf ? ["use", "coupe", "isol"] : ["colle", "isol"])[Math.floor(h() * (nf ? 3 : 2))] : "", ferme = nf ? d != "coupe" : d == "colle"; return p.elec = { nf, d, r: d == "rien" || !ferme ? 32000 : d == "use" ? 90 + Math.round(h() * 300) : 12 + Math.round(h() * 24), f: d == "isol" ? 2400 + Math.round(h() * 3000) : 15 + Math.round(h() * 60) } }
  tester(e, p) { const v = this.elec(p), bon = v.d != "rien" && (v.nf ? v.r <= e.p.seuilR : v.r > 20000) && v.f <= e.p.seuilF; p.teste = true; p.bon = bon; this.ev("teste", e, p); return { bon, r: v.r, f: v.f } }
  poidsSur(e) { this._inv(e); let g = 0; for (const p of this.pieces) { if (p.range) continue; const a = this.centre(p).applyMatrix4(e.Mi); if (Math.abs(a.x) < .08 && Math.abs(a.y) < .07 && a.z > HB && a.z < .30 && Math.abs(p.rb.linvel().z) < .25 * K) g += p.rb.mass() * 1000 } return g }
  souffler(e, a) { this._inv(e); const d = new V3(1, 0, .0).transformDirection(e.M); for (const p of this.pieces) { if (p.tenu || p.range) continue; const c = this.centre(p).applyMatrix4(e.Mi), x = c.x - .037; if (x > 0 && x < .20 && Math.abs(c.y) < .030 + x * .15 && Math.abs(c.z - .1) < .045 + x * .1) { const k = a * K * p.rb.mass() * (1 - x / .26) * .01; p.rb.applyImpulse({ x: d.x * k, y: d.y * k, z: d.z * k }, true) } } }
  dansPince(e) { this._inv(e); let b = null, bd = 9; for (const p of this.pieces) { if (p.tenu || p.range) continue; const c = this.centre(p).applyMatrix4(e.Mi); if (Math.abs(c.x) > .026 || Math.abs(c.y) > .030 || c.z < .060 || c.z > .145) continue; const q = new M4().extractRotation(e.Mi).multiply(new M4().makeRotationFromQuaternion(new Qt().copy(p.rb.rotation()))).elements, f = PIECES[p.type]; let l; if (f[1] == "c") { const zy = Math.abs(q[9]); l = f[2] * Math.sqrt(Math.max(0, 1 - zy * zy)) + f[3] / 2 * zy } else l = (Math.abs(q[1]) * f[2] + Math.abs(q[5]) * f[3] + Math.abs(q[9]) * f[4]) / 2; if (l > .038) continue; const d = c.length(); if (d < bd) { bd = d; b = { p, l } } } return b }
  sousVentouse(e) { const r = this.rayonLocal(e, [0, 0, .060], [0, 0, 1], .022); return r?.piece && !r.piece.tenu ? r.piece : null }
  tenir(e, p, mode) { const a = p.rb.translation(), M = this.pose(p), rel = e.M.clone().invert().multiply(M), y = new V3().copy(this.centre(p)).applyMatrix4(e.M.clone().invert()).y; const q = p.rb.rotation(); p.tenu = { e, rel, mode, y, y0: y, qa: { x: q.x, y: q.y, z: q.z, w: q.w } }; p.a = { x: a.x, y: a.y, z: a.z }; p.v = new V3; p.rb.setBodyType(R.RigidBodyType.KinematicPositionBased, true); e.tient = p; this.ev("prise", e, p) }
  lacher(e) { const p = e.tient; e.tient = null; if (!p?.tenu) return; p.tenu = null; p.rb.setBodyType(R.RigidBodyType.Dynamic, true); const v = p.v.clampLength(0, 1.5); p.rb.setLinvel({ x: v.x * K, y: v.y * K, z: v.z * K }, true); p.rb.setAngvel({ x: 0, y: 0, z: 0 }, true); this.ev("lachee", e, p) }
  pose(p) { const g = p.range; if (g) { const k = Math.min(1, (this.t - g.t) / .25), e = k * k * (3 - 2 * k); if (k >= 1) return g.e.M.clone().multiply(g.a); const a = new V3, qa = new Qt, b = new V3, qb = new Qt, x = new V3; g.de.decompose(a, qa, x); g.a.decompose(b, qb, x); return g.e.M.clone().multiply(new M4().compose(a.lerp(b, e), qa.slerp(qb, e), UN)) } return new M4().compose(this.ou(p), new Qt().copy(p.rb.rotation()), UN) }
  tirage(l) { const s = l.reduce((a, x) => a + (+x[3] || 0), 0); let r = this.hasard() * s; for (const x of l) if ((r -= +x[3] || 0) <= 0) return x; return l[0] || ["p_cube", "rouge", 0, 1] }
  naitre(e, c, [type, couleur, metal]) {
    const M = e.M.clone().multiply(T(c[0] + (this.hasard() - .5) * .0008, c[1] + (this.hasard() - .5) * .0008, c[2])), [a, q] = dec(M), rb = this.w.createRigidBody(R.RigidBodyDesc.dynamic().setCanSleep(false).setTranslation(a.x, a.y, a.z).setRotation(q).setCcdEnabled(true).setLinearDamping(.05).setAngularDamping(.4)), p = { n: ++this.np, type, couleur, metal: !!metal, rb, h: PIECES[type].at(-1) }; p.col = formePiece(type).map(f => this._coll(f, null, rb, { piece: p }, { f: .5, dens: metal ? 2700 : 700 })); this.pieces.push(p); this.stats.nees++; this.ev("nee", e, p); return p
  }
  oter(p) { const i = this.pieces.indexOf(p); if (i < 0) return; this.pieces.splice(i, 1); if (p.tenu) p.tenu.e.tient = null; for (const c of p.col) this.qui.delete(c.handle); this.w.removeRigidBody(p.rb) }
  /** Une pièce tombée dans un bac est comptée, puis rangée : elle ne pèse plus sur le calcul. */
  bac(e, dt) {
    e.total ??= 0; e.par ??= {}; e.ranges ??= []; if ((e.tb = (e.tb || 0) + dt) < .05) return; const d = e.tb; e.tb = 0; this._inv(e); const c = [0, 0, .05], h = [e.p.L / 2 - .004, e.p.P / 2 - .004, .075]
    for (const p of this.pieces) { if (p.range || p.tenu || !this._dans(e, c, h, p)) { if (p.dans == e) { p.dans = null; p.td = 0 } continue } if (p.dans != e) { p.dans = e; p.td = 0 } if ((p.td += d) < .30) continue
      const f = PIECES[p.type], dx = (f[1] == "c" ? 2 * f[2] : f[2]) + .005, dy = (f[1] == "c" ? 2 * f[2] : f[3]) + .005, nx = Math.max(1, Math.floor((e.p.L - .022) / dx)), ny = Math.max(1, Math.floor((e.p.P - .022) / dy)), k = e.ranges.length, n = k % (nx * ny), et = Math.floor(k / (nx * ny)), M = T((n % nx - (nx - 1) / 2) * dx, (Math.floor(n / nx) - (ny - 1) / 2) * dy, .0045 + et * (p.h + .001)).multiply(RZ((this.hasard() - .5) * .10))
      p.range = { e, de: e.Mi.clone().multiply(this.pose(p)), a: M, t: this.t }; p.rb.setEnabled(false); e.ranges.push(p); e.total++; this.stats.recues++; e.par[p.couleur] = (e.par[p.couleur] || 0) + 1; this.ev("bac", e, p) }
    e.dedans = e.ranges.length; if (e.dedans >= e.p.max) { if ((e.tp = (e.tp || 0) + d) > 2.5) { e.tp = 0; for (const p of [...e.ranges]) this.oter(p); e.ranges = []; e.dedans = 0; this.ev("vide", e) } } else e.tp = 0
  }
  // ------------------------------------------------ pour l'écran de construction
  /** Ce que vise un rayon : { e, n, p, no, sol }. */
  viser(o, d, sauf) { const h = this.w.castRayAndGetNormal(new R.Ray({ x: o.x * K, y: o.y * K, z: o.z * K }, { x: d.x, y: d.y, z: d.z }), 30 * K, true, undefined, undefined, undefined, undefined, c => { const q = this.qui.get(c.handle); return !!q && !(q.e && sauf?.has(q.e.d.id)) }); if (!h) return null; const q = this.qui.get(h.collider.handle), t = h.timeOfImpact / K; return { e: q.e, n: q.n || "", piece: q.piece, sol: q.sol, p: new V3(o.x + d.x * t, o.y + d.y * t, o.z + d.z * t), no: new V3().copy(h.normal) } }
  boite(e) { const b = { a: new V3(9, 9, 9), b: new V3(-9, -9, -9) }; for (const [f, n] of [...(e.c.forme?.(e.p) || []).map(f => [f, ""]), ...Object.entries(e.c.mob || {}).flatMap(([n, l]) => l(e.p).map(f => [f, n]))]) { const M = (n && e.N[n] ? e.N[n].clone() : new M4).multiply(T(...f.c)); if (f.rz) M.multiply(RZ(f.rz)); if (f.ry) M.multiply(RY(f.ry)); if (f.rx) M.multiply(RX(f.rx)); const h = f.t == "b" ? f.d.map(x => x / 2) : f.y ? [f.r, f.h / 2, f.r] : [f.r, f.r, f.h / 2], dz = f.t == "c" && !f.y ? f.h / 2 : 0; for (let i = 0; i < 8; i++) { const v = new V3(i & 1 ? h[0] : -h[0], i & 2 ? h[1] : -h[1], dz + (i & 4 ? h[2] : -h[2])).applyMatrix4(M); b.a.min(v); b.b.max(v) } } return b }
}
