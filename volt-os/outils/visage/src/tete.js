// La tête : forme, visage inventé, expressions. Tout est calculé ici, point par point, puis donné à la carte graphique.
import * as T from "three"
export const lireTete = async (url, avance) => {
  const r = await fetch(url); if (!r.ok) throw new Error("tête introuvable"); let b; if (r.body && avance) { const l = [], g = r.body.getReader(); let n = 0; for (; ;) { const { done, value } = await g.read(); if (done) break; l.push(value); n += value.length; avance(Math.min(.97, n / 9300000)) } const u = new Uint8Array(n); let o = 0; for (const x of l) { u.set(x, o); o += x.length } b = u.buffer } else b = await r.arrayBuffer()
  const n = new DataView(b).getUint32(0, true), d = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); return { ...d, b, o: 4 + n } }
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lisse = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
export class Tete {
  constructor(d) {
    const N = this.N = d.points, i16 = (o, n) => new Int16Array(d.b, d.o + o, n); this.d = d; const p = i16(d.pos[0], N * 3); this.base = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) this.base[i] = p[i] * d.pos[1]
    this.tri = new Uint16Array(d.b, d.o + d.tri[0], d.tri[1]); this.ao = new Uint8Array(d.b, d.o + d.ao[0], N); this.ao2 = new Uint8Array(d.b, d.o + d.ao[1], N)
    this.exp = new Map(d.exp.map(([n, k, i, a, s]) => [n, { i: new Uint16Array(d.b, d.o + i, k), a: i16(a, k * 3), s }])); this.iden = d.iden.map(([a, s]) => ({ a: i16(a, N * 3), s })); this.g = Object.fromEntries(d.groupes.map(([n, a, k]) => [n, [a, k]]))
    this.neutre = this.base.slice(); this.pos = this.base.slice(); this.w = Object.fromEntries(d.exp.map(e => [e[0], 0])); this.langue = { sortie: 0, haut: 0, cote: 0 }
    const q = this.geo = new T.BufferGeometry; q.setIndex(new T.BufferAttribute(this.tri, 1)); this.aP = new T.BufferAttribute(this.pos, 3).setUsage(T.DynamicDrawUsage); q.setAttribute("position", this.aP); this.aN = new T.BufferAttribute(new Float32Array(N * 3), 3).setUsage(T.DynamicDrawUsage); q.setAttribute("normal", this.aN); this.aC = new T.BufferAttribute(new Float32Array(N * 3), 3).setUsage(T.DynamicDrawUsage); q.setAttribute("color", this.aC)
    // qui est quoi : la langue, les gencives, chaque œil
    const zone = n => { const [a, k] = this.g[n], s = new Set; for (let i = a; i < a + k; i++) s.add(this.tri[i]); return [...s] }; this.zone = Object.fromEntries(Object.keys(this.g).map(n => [n, zone(n)]))
    this.visage({})
  }
  /** Un nouveau visage : w = poids des 40 directions ; plus = déformations simples ajoutées à la main. */
  visage(w, plus) {
    const P = this.neutre; P.set(this.base); for (let k = 0; k < this.iden.length; k++) { const x = w[k] || 0; if (!x) continue; const { a, s } = this.iden[k], q = x * s; for (let i = 0; i < P.length; i++) P[i] += a[i] * q }
    plus?.(P, this); this._langue0()
  }
  _langue0() { // la langue : sa ligne du milieu, de la gorge à la pointe, pour pouvoir la tirer
    const P = this.neutre, z = this.zone.langue, l = []; for (const i of z) { const x = P[i * 3], y = P[i * 3 + 1], q = P[i * 3 + 2]; l.push([i, x, y, q]) } this.lg = l
  }
  centre(liste) { const c = [0, 0, 0]; for (const i of liste) for (let k = 0; k < 3; k++) c[k] += this.neutre[i * 3 + k]; return c.map(x => x / liste.length) }
  maj() {
    const P = this.pos; P.set(this.neutre); for (const [n, e] of this.exp) { const w = this.w[n]; if (Math.abs(w) < .002) continue; const { i, a, s } = e, q = w * s; for (let k = 0, j = 0; k < i.length; k++) { const v = i[k] * 3; P[v] += a[j++] * q; P[v + 1] += a[j++] * q; P[v + 2] += a[j++] * q } }
    this.apres?.(P); this._normales(); this.aP.needsUpdate = this.aN.needsUpdate = true
  }
  _normales() {
    const P = this.pos, N = this.aN.array, I = this.tri; N.fill(0); for (let t = 0; t < I.length; t += 3) { const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; N[a] += x; N[a + 1] += y; N[a + 2] += z; N[b] += x; N[b + 1] += y; N[b + 2] += z; N[c] += x; N[c + 1] += y; N[c + 2] += z }
    for (let i = 0; i < N.length; i += 3) { const l = 1 / (Math.hypot(N[i], N[i + 1], N[i + 2]) || 1); N[i] *= l; N[i + 1] *= l; N[i + 2] *= l }
  }
}
export { clamp, lisse }
