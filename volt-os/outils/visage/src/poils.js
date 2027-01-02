// Sourcils et barbe : des poils plantés dans la peau. Ils bougent avec elle.
import * as T from "three"
import { clamp, lisse } from "./tete.js"
const alea = g => () => (g = (g * 16807) % 2147483647) / 2147483647
export class Poils {
  constructor(t, mat) { this.t = t; this.l = []; this.mat = mat; this.mesh = new T.Mesh(new T.BufferGeometry, mat); this.mesh.frustumCulled = false }
  /** ou(x, y, z) : { n densité 0..1, d: [dx, dy] direction, L longueur, e épaisseur } ou null. nb : poils par cm². */
  planter(ou, nb, graine = 3) {
    const { t } = this, B = t.base, [a, k] = t.g.peau, r = alea(graine), l = []; for (let j = a; j < a + k; j += 3) {
      const [i0, i1, i2] = [t.tri[j], t.tri[j + 1], t.tri[j + 2]], x = [0, 1, 2].map(c => (B[i0 * 3 + c] + B[i1 * 3 + c] + B[i2 * 3 + c]) / 3), z = ou(...x); if (!z || z.n <= 0) continue
      const e1 = [0, 1, 2].map(c => B[i1 * 3 + c] - B[i0 * 3 + c]), e2 = [0, 1, 2].map(c => B[i2 * 3 + c] - B[i0 * 3 + c]), aire = .5 * Math.hypot(e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]), g11 = e1[0] ** 2 + e1[1] ** 2 + e1[2] ** 2, g22 = e2[0] ** 2 + e2[1] ** 2 + e2[2] ** 2, g12 = e1[0] * e2[0] + e1[1] * e2[1] + e1[2] * e2[2], D = g11 * g22 - g12 * g12; if (D < 1e-9) continue; let m = aire * nb * z.n; m = Math.floor(m) + (r() < m % 1 ? 1 : 0)
      for (let q = 0; q < m; q++) { let u = r(), v = r(); if (u + v > 1) { u = 1 - u; v = 1 - v } const an = (r() - .5) * (z.fou ?? .7), dx = z.d[0] * Math.cos(an) - z.d[1] * Math.sin(an), dy = z.d[0] * Math.sin(an) + z.d[1] * Math.cos(an), L = z.L * (.7 + .6 * r()), b1 = dx * e1[0] + dy * e1[1] + (z.d[2] || 0) * e1[2], b2 = dx * e2[0] + dy * e2[1] + (z.d[2] || 0) * e2[2]; let A = (b1 * g22 - b2 * g12) / D, Bb = (b2 * g11 - b1 * g12) / D; const lo = Math.sqrt(A * A * g11 + 2 * A * Bb * g12 + Bb * Bb * g22) || 1; A *= L / lo; Bb *= L / lo; l.push([i0, i1, i2, u, v, A, Bb, (z.leve ?? .25) * L, z.e || .035, .75 + .5 * r()]) }
    }
    this.l = l; const g = new T.BufferGeometry, n = l.length * 9; g.setAttribute("position", new T.BufferAttribute(new Float32Array(n), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute("normal", new T.BufferAttribute(new Float32Array(n), 3).setUsage(T.DynamicDrawUsage)); const c = new Float32Array(n); l.forEach((p, i) => c.fill(p[9], i * 9, i * 9 + 9)); g.setAttribute("color", new T.BufferAttribute(c, 3)); this.mesh.geometry.dispose(); this.mesh.geometry = g; this.mesh.visible = l.length > 0
  }
  maj() {
    if (!this.l.length) return; const P = this.t.pos, N = this.t.aN.array, g = this.mesh.geometry, p = g.attributes.position.array, q = g.attributes.normal.array; let o = 0
    for (const [a, b, c, u, v, A, Bb, H, e] of this.l) {
      const a3 = a * 3, b3 = b * 3, c3 = c * 3, w = 1 - u - v, nx = N[a3] * w + N[b3] * u + N[c3] * v, ny = N[a3 + 1] * w + N[b3 + 1] * u + N[c3 + 1] * v, nz = N[a3 + 2] * w + N[b3 + 2] * u + N[c3 + 2] * v, x = P[a3] * w + P[b3] * u + P[c3] * v + nx * .01, y = P[a3 + 1] * w + P[b3 + 1] * u + P[c3 + 1] * v + ny * .01, z = P[a3 + 2] * w + P[b3 + 2] * u + P[c3 + 2] * v + nz * .01
      const dx = (P[b3] - P[a3]) * A + (P[c3] - P[a3]) * Bb + nx * H, dy = (P[b3 + 1] - P[a3 + 1]) * A + (P[c3 + 1] - P[a3 + 1]) * Bb + ny * H, dz = (P[b3 + 2] - P[a3 + 2]) * A + (P[c3 + 2] - P[a3 + 2]) * Bb + nz * H; let sx = dy * nz - dz * ny, sy = dz * nx - dx * nz, sz = dx * ny - dy * nx; const k = e / (Math.hypot(sx, sy, sz) || 1); sx *= k; sy *= k; sz *= k
      p[o] = x - sx; p[o + 1] = y - sy; p[o + 2] = z - sz; p[o + 3] = x + sx; p[o + 4] = y + sy; p[o + 5] = z + sz; p[o + 6] = x + dx; p[o + 7] = y + dy; p[o + 8] = z + dz; for (let j = 0; j < 9; j += 3) { q[o + j] = nx; q[o + j + 1] = ny; q[o + j + 2] = nz } o += 9
    }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true
  }
}
export const dansPoly = (x, y, p) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) != (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r }
export const loinDe = (x, y, l) => { let d = 1e9, s = 0, L = 0; for (let i = 1; i < l.length; i++) { const [ax, ay] = l[i - 1], [bx, by] = l[i], ux = bx - ax, uy = by - ay, n = ux * ux + uy * uy, t = clamp(((x - ax) * ux + (y - ay) * uy) / n, 0, 1), q = Math.hypot(x - ax - ux * t, y - ay - uy * t); if (q < d) { d = q; s = L + t * Math.sqrt(n); var ix = ux / Math.sqrt(n), iy = uy / Math.sqrt(n) } L += Math.sqrt(n) } return { d, s: s / L, dir: [ix, iy] } }
/** Les sourcils, d'après leur ligne sur le visage de base. */
export const sourcils = (t, o) => { const B = t.base, lm = t.d.reperes, L = (...i) => i.map(k => [B[lm[k] * 3], B[lm[k] * 3 + 1] + .12]), g = L(22, 23, 24, 25, 26), dr = L(21, 20, 19, 18, 17); return (x, y, z) => { if (z < 5 || y < 3.5 || y > 8.5) return null; const q = loinDe(x, y, x > 0 ? g : dr), ep = o.ep * (.55 + .45 * lisse(0, .18, q.s)) * (1 - .72 * lisse(.55, 1, q.s)); if (q.d > ep || (q.s < .001 && q.d > ep * .7)) return null; const h = .75 * (1 - lisse(0, .3, q.s)); return { n: 1 - .5 * (q.d / ep) ** 2, d: [q.dir[0] * (1 - h * .5), q.dir[1] + h, 0], L: o.L * (1 - .35 * q.s), e: o.e || .034, leve: .18, fou: .5 } } }
export const levres = t => { const B = t.base, lm = t.d.reperes, p = []; for (let i = 48; i < 60; i++) p.push([B[lm[i] * 3], B[lm[i] * 3 + 1]]); return p }
export const BARBES = { aucune: 0, "3jours": .18, moustache: .55, bouc: .7, courte: .7, longue: 2.6 }
export const barbe = (t, type) => { const lv = levres(t), L = BARBES[type]; if (!L) return null; return (x, y, z) => {
  const ax = Math.abs(x); if (z < -.5 || y > 6.6 || y < -11.5) return null; if (dansPoly(x, y, lv) && z > 8.8) return null; const haut = ax > 6.2 ? 5.2 : -2.3 + lisse(3, 6.6, ax) * 4.6; let n = lisse(haut + (ax > 6.2 ? 1.4 : .5), haut - .6, y) * (y > 1.2 ? lisse(5.2, 3.9, z) : 1) * (z > 0 || y > -6 ? 1 : 0); n *= lisse(-10.5, -8.6, y); const ms = ax < 3.1 && y < -1.35 && y > -3.9 && z > 9.3 ? lisse(3.1, 2.5, ax) * (y > -2.9 - ax * .15 || ax > 2.3 ? 1 : 0) : 0, menton = ax < 2.3 && y < -5.1 && y > -9 && z > 7 ? lisse(2.3, 1.7, ax) : 0
  if (ax < 2.4 && y > -2.4 - ax * .02 && type != "moustache") n = Math.max(n * lisse(1.6, 2.6, ax), ms); if (type == "moustache") n = ms; else if (type == "bouc") n = Math.max(ms * .9, menton, ax > 2 && ax < 3.2 && y < -2.4 && y > -7 && z > 7.5 ? .8 : 0); else n = Math.max(n, ms); if (n <= .02) return null
  return { n, d: [x * .05 + (ms ? Math.sign(x) * .7 : 0), -1, ax > 5 ? .35 : 0], L: L * (type == "longue" ? .45 + .75 * lisse(-3, -7.5, y) : 1) * (ms && type == "longue" ? .5 : 1), e: type == "3jours" ? .022 : .032, leve: type == "longue" ? .35 : .45, fou: .9 } } }
