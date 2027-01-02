// Les cheveux : des mèches qui partent du crâne, suivent la tête, puis tombent. Chaque mèche évite la tête, le cou et les épaules.
import * as T from "three"
import { clamp, lisse } from "./tete.js"
const V = T.Vector3, alea = g => () => (g = (g * 16807) % 2147483647) / 2147483647
// hauteur de la naissance des cheveux selon le côté regardé (0 = devant, π = derrière)
const LIGNE = [[0, 10.3], [.35, 10.2], [.62, 9.5], [.80, 8.3], [1.0, 6.9], [1.12, 4.2], [1.28, 3.2], [1.42, 6.9], [1.75, 6.7], [1.95, 3.0], [2.3, -1.5], [2.7, -3.6], [3.2, -4.0]]
export const ligne = a => { a = Math.abs(a); for (let i = 1; i < LIGNE.length; i++) if (a <= LIGNE[i][0]) { const [a0, y0] = LIGNE[i - 1], [a1, y1] = LIGNE[i]; return y0 + (y1 - y0) * (a - a0) / (a1 - a0) } return -4 }
export const surCrane = (x, y, z) => y > ligne(Math.atan2(x, z + 1.5)) && z < 9.6
/** La tête vue par les mèches : où est la peau, et de quel côté est dehors. */
export class Corps {
  constructor(t) {
    const z = this.z = t.zone.peau, P = t.neutre; this.P = P; const g = new T.BufferGeometry; g.setIndex(new T.BufferAttribute(t.tri.slice(t.g.peau[0], t.g.peau[0] + t.g.peau[1]), 1)); g.setAttribute("position", new T.BufferAttribute(P, 3)); g.computeVertexNormals(); this.N = g.attributes.normal.array; this.h = new Map; this.c = 1.6
    for (const i of z) { const k = this.cle(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); (this.h.get(k) || this.h.set(k, []).get(k)).push(i) }
  }
  cle(x, y, z) { const c = this.c; return (Math.floor(x / c) + 64) * 16384 + (Math.floor(y / c) + 64) * 128 + Math.floor(z / c) + 64 }
  /** Repousse p hors de la peau, à la distance m. Rend la normale, ou null si la peau est loin. */
  sortir(p, m, out) {
    const P = this.P, N = this.N, c = this.c; let b = -1, d = 9; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const l = this.h.get(this.cle(p.x + i * c, p.y + j * c, p.z + k * c)); if (l) for (const v of l) { const q = (P[v * 3] - p.x) ** 2 + (P[v * 3 + 1] - p.y) ** 2 + (P[v * 3 + 2] - p.z) ** 2; if (q < d) { d = q; b = v } } }
    if (b < 0) return null; out.set(N[b * 3], N[b * 3 + 1], N[b * 3 + 2]); const e = (p.x - P[b * 3]) * out.x + (p.y - P[b * 3 + 1]) * out.y + (p.z - P[b * 3 + 2]) * out.z; if (e < m) p.addScaledVector(out, m - e); return e < m + 1.2 ? out : null
  }
}
export const STYLES = { chauve: {}, ras: { court: 1, L: .9 }, court: { court: 1, L: 3.6 }, brosse: { court: 1, L: 2.1, haut: 1 }, arriere: { L: 9, arriere: 1 }, carre: { L: 15 }, milong: { L: 20 }, long: { L: 29 }, queue: { L: 26, attache: [0, 9.2, -10.2] }, chignon: { L: 10, attache: [0, 13.6, -7.2], boule: 1 }, afro: { boucle: 1, L: 5.5 }, boucles: { boucle: 1, L: 3.2 } }
const C7 = Array.from({ length: 7 }, (_, i) => [Math.cos(i / 7 * 2 * Math.PI), Math.sin(i / 7 * 2 * Math.PI)])
class Meches {
  constructor() { this.p = []; this.uv = []; this.s = []; this.c = []; this.i = []; this.n = 0 }
  /** pts : la ligne de la mèche ; nor : de quel côté est dehors ; W : largeur. */
  ajouter(pts, nor, W, teinte, long, e = .36, bout = .08) {
    const n = pts.length, t = new V, b = new V, o = new V, d = this.n; for (let k = 0; k < n; k++) {
      t.subVectors(pts[Math.min(n - 1, k + 1)], pts[Math.max(0, k - 1)]).normalize(); o.copy(nor[k]).addScaledVector(t, -nor[k].dot(t)).normalize(); b.crossVectors(t, o); const s = k / (n - 1), w = W * (.62 + .38 * lisse(0, .25, s)) * (1 - (1 - bout) * lisse(.72, 1, s)) * .5
      for (let j = 0; j < 7; j++) { const [x, y] = C7[j]; this.p.push(pts[k].x + b.x * x * w + o.x * y * w * e, pts[k].y + b.y * x * w + o.y * y * w * e, pts[k].z + b.z * x * w + o.z * y * w * e); this.uv.push(j / 7 * 1.6 + teinte * 7, s * long * .05); this.s.push(s * Math.min(1, long / 16)); const q = (.70 + .34 * lisse(0, .35, s)) * (.80 + .36 * teinte); this.c.push(q, q, q) }
    }
    for (let k = 0; k < n - 1; k++) for (let j = 0; j < 7; j++) { const a = d + k * 7 + j, c = d + k * 7 + (j + 1) % 7; this.i.push(a, a + 7, c, c, a + 7, c + 7) } for (let j = 1; j < 6; j++) this.i.push(d + (n - 1) * 7, d + (n - 1) * 7 + j + 1, d + (n - 1) * 7 + j); this.n += n * 7
  }
  geo() { const g = new T.BufferGeometry; g.setIndex(this.i); g.setAttribute("position", new T.Float32BufferAttribute(this.p, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(this.uv, 2)); g.setAttribute("aS", new T.Float32BufferAttribute(this.s, 1)); g.setAttribute("color", new T.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); return g }
}
/** o : { style, frange, ondule 0..1, volume 0..1, raie -1..1, longueur (facteur) } */
export function coiffer(t, corps, o, graine = 7) {
  const S = STYLES[o.style] || STYLES.long, r = alea(graine), M = new Meches, P = t.neutre, B = t.base, N = corps.N; if (!S.L) return null; const L0 = S.L * (o.longueur || 1), vol = o.volume ?? .5, ond = o.ondule || 0, x0 = (o.raie || 0) * 3.2
  const racines = [], pas = S.court ? .58 : S.boucle ? 1.2 : .76, ordre = corps.z.filter(i => surCrane(B[i * 3], B[i * 3 + 1], B[i * 3 + 2])); for (let i = ordre.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ordre[i], ordre[j]] = [ordre[j], ordre[i]] }
  for (const i of ordre) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; if (racines.every(q => (q[1] - x) ** 2 + (q[2] - y) ** 2 + (q[3] - z) ** 2 > pas * pas)) racines.push([i, x, y, z]) }
  const n = new V, v = new V, p = new V, q = new V, G = new V(0, -1, 0), W = S.court ? .62 : 1.12
  for (const [i, x, y, z] of racines) {
    n.set(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]); const te = r(), bord = B[i * 3 + 1] - ligne(Math.atan2(B[i * 3], B[i * 3 + 2] + 1.5)), devant = o.frange && z > 4.2 && Math.abs(x) < 5.6 && y > 9.2, pts = [], nor = []; p.set(x, y, z).addScaledVector(n, .05)
    if (S.boucle) { // des ressorts courts, plantés partout
      const L = L0 * (.75 + .5 * r()), a = new V().crossVectors(n, Math.abs(n.y) > .9 ? new V(1, 0, 0) : G).normalize(), b = new V().crossVectors(n, a), ph = r() * 6.3, tours = 2.2 + 1.6 * r(), R = .48 + .2 * r(); const dir = n.clone().lerp(G, S.L > 5 ? -.05 : .18).normalize()
      for (let k = 0; k <= 16; k++) { const s = k / 16; pts.push(new V().copy(p).addScaledVector(dir, s * L * .62).addScaledVector(a, Math.cos(ph + s * tours * 6.28) * R * lisse(0, .2, s)).addScaledVector(b, Math.sin(ph + s * tours * 6.28) * R * lisse(0, .2, s))); nor.push(n.clone()) } M.ajouter(pts, nor, .95, te, 4, .8, .25); continue
    }
    if (S.court) { const h = S.haut ? .9 : .05 + .16 * lisse(9, 13.5, y) * (.4 + r()); v.set((x - x0) * .05, -.1, .75).lerp(new V(Math.sign(x) * .1, -1, -.25), lisse(10.5, 5, y)); if (z < -2) v.set(x * .03, -1, -.2); if (S.haut) v.set(x * .02, .5, .12); v.addScaledVector(n, -v.dot(n)).normalize().addScaledVector(n, h * 1.5).normalize() }
    else if (S.attache) v.set(...S.attache).sub(p).normalize()
    else if (S.arriere) v.set(x * .02, .15, -1).addScaledVector(n, .1).normalize()
    else if (devant) v.set(x * .05, .05, 1).normalize()
    else { const c = Math.sign(x - x0 + (r() - .5) * .3); v.set(c, -.15, z > 2 ? -.28 : -.1).normalize() }
    const L = S.attache ? Math.hypot(p.x - S.attache[0], p.y - S.attache[1], p.z - S.attache[2]) * 1.25 : devant ? 9 : S.court ? L0 * (.55 + .45 * lisse(3, 12, y)) * (.8 + .4 * r()) : L0 * (.93 + .12 * r()) - Math.max(0, 11 - y) * (S.L < 16 ? .75 : .55), ds = S.court ? .45 : .85, nb = Math.max(4, Math.round(L / ds)), marge = .08 + (S.court ? .28 : .12 + vol * .9) * (.15 + .85 * r()) * lisse(-1, 4, bord + 2), ph = r() * 6.3; let dehors = n.clone()
    for (let k = 0; k <= nb; k++) {
      const s = k / nb; pts.push(p.clone()); nor.push(dehors.clone()); if (devant && p.y < 6.9 + Math.abs(p.x) * .10) break
      if (S.attache) { q.set(...S.attache).sub(p); const d = q.length(); if (d < .7) break; v.lerp(q.normalize(), .5).normalize() } else if (S.court) v.addScaledVector(G, .05).normalize(); else v.addScaledVector(G, devant ? .24 : .30 + .2 * s).normalize()
      p.addScaledVector(v, ds); const nn = corps.sortir(p, marge * lisse(0, .2, s) + .06, q); if (nn) { const e = v.dot(nn); v.addScaledVector(nn, e < 0 ? -e : S.court || devant ? 0 : -e * .75).normalize(); dehors.lerp(nn, .5).normalize(); if (!S.court && p.y < -8 && nn.y > .25) { v.x *= .35; v.z += p.z > -1.2 ? .9 : -.7; v.normalize() } } else dehors.lerp(q.set(p.x, 0, p.z + 1).normalize(), .15).normalize()
      if (!devant && !S.court && !S.attache && p.y < 10.8 && p.z > 2.5) { const m = 6.55 + .25 * te + (p.y < -5 ? (-5 - p.y) * .05 : 0); if (Math.abs(p.x) < m) p.x = Math.sign(p.x || x || 1) * m }   // le visage reste dégagé
    }
    if (pts.length < 3) continue; if (ond) for (let k = 0; k < pts.length; k++) { const s = k / pts.length, a = ond * 1.15 * lisse(.12, .6, s), f = .62 + .1 * te; q.crossVectors(nor[k], G).normalize(); pts[k].addScaledVector(q, Math.sin(k * ds * f + ph) * a).addScaledVector(nor[k], (Math.cos(k * ds * f + ph) + 1) * a * .5) } M.ajouter(pts, nor, W * (devant ? .7 : 1) * (.8 + .45 * r()), te, L, devant ? .3 : .26)
  }
  if (S.attache && !S.boule) for (let k = 0; k < 46; k++) { const a = r() * 6.28, R = Math.sqrt(r()) * .9; p.set(S.attache[0] + Math.cos(a) * R, S.attache[1] + Math.sin(a) * R * .6, S.attache[2] - .3); v.set(Math.cos(a) * .22, .35 + .2 * Math.sin(a), -1).normalize(); const pts = [], nor = [], ph = r() * 6.3, dehors = new V(Math.cos(a), .2, -1).normalize(), L = L0 * (.85 + .2 * r()), nb = Math.round(L / .9); for (let j = 0; j <= nb; j++) { pts.push(p.clone()); nor.push(dehors.clone()); v.addScaledVector(G, .15).normalize(); p.addScaledVector(v, .9); if (j > 3) corps.sortir(p, .5 + R * .8, q); if (ond) p.addScaledVector(dehors, Math.sin(j * .6 + ph) * ond * .25) } M.ajouter(pts, nor, 1.15, r(), L) }
  if (S.boule) for (let k = 0; k < 64; k++) { const a = k / 64 * 6.28 * 3.3, b = (r() - .5) * 2.2, R = 2.7 * Math.cos(b * .55), pts = [], nor = []; for (let j = 0; j <= 12; j++) { const c = a + j / 12 * 2.3; const d = new V(Math.cos(c) * R, b * 1.55 + .35 * Math.sin(c * 2), Math.sin(c) * R); nor.push(d.clone().normalize()); pts.push(d.add(new V(S.attache[0], S.attache[1] + .9, S.attache[2] - .6))) } M.ajouter(pts, nor, 1.25, r(), 8, .5, .3) }
  return M.geo()
}
/** La base des cheveux, posée sur le crâne, pour ne jamais voir la peau entre deux mèches. */
export function calotte(t, corps, e = .10) {
  const B = t.base, P = t.neutre, N = corps.N, [a, k] = t.g.peau, I = [], m = new Map, p = [], c = []; const pt = i => { if (!m.has(i)) { m.set(i, p.length / 3); const d = e * lisse(0, 1.2, B[i * 3 + 1] - ligne(Math.atan2(B[i * 3], B[i * 3 + 2] + 1.5))); p.push(P[i * 3] + N[i * 3] * d, P[i * 3 + 1] + N[i * 3 + 1] * d, P[i * 3 + 2] + N[i * 3 + 2] * d); c.push(.55, .55, .55) } return m.get(i) }
  for (let j = a; j < a + k; j += 3) { const q = [t.tri[j], t.tri[j + 1], t.tri[j + 2]]; if (q.every(i => surCrane(B[i * 3], B[i * 3 + 1], B[i * 3 + 2]))) I.push(...q.map(pt)) } const g = new T.BufferGeometry; g.setIndex(I); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("color", new T.Float32BufferAttribute(c, 3)); g.setAttribute("aS", new T.Float32BufferAttribute(new Float32Array(p.length / 3), 1)); g.setAttribute("uv", new T.Float32BufferAttribute(p.flatMap((x, i) => i % 3 == 2 ? [] : [x * .08]), 2)); g.computeVertexNormals(); return g
}
