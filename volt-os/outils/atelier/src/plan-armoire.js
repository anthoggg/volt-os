// Où se trouve chaque appareil dans l'armoire, et par où passent les fils (goulottes).
import { TYPES } from "./composants.js"
export const L = 576, Ht = 512, GO = { g0: 20, g1: 162, g2: 376, d2: 304 }, V0 = 16, V1 = 370
const RANG = { X0: [36, 46], Q0: [102, 46], Q1: [176, 46], Q2: [234, 46], T1: [274, 46], F1: [332, 46], KM1: [36, 188], F2: [36, 290], KM2: [118, 188], KM3: [190, 188], KA1: [262, 188], M1: [60, 410] }
export const ETIQ = { arrivee: [52, 15], inter: [11, 26], dmoteur: [37, 67], disj2: [18, 66.4], disj1: [11, 66.4], alim: [38, 68], contacteur: [51, 56], thermique: [53, 12.8], tempo: [20, 68.6], moteur: [110, 80], moteur6: [110, 80] }
/** Place tous les appareils : r → { x, y, w, h }. */
export function placer(comp) { const o = new Map; let k = 0; for (const c of comp) { const d = TYPES[c.t]; if (d.porte) { o.set(c.r, { x: 404 + (k % 4) * 42, y: k < 4 ? 52 : 196, w: 36, h: 80, rg: k < 4 ? 0 : 1, porte: 1 }); k++ } else { const [x, y] = RANG[c.r]; o.set(c.r, { x, y, w: d.w, h: d.h }) } } return o }
/** Position d'une borne, et la goulotte où part son fil. */
export function borne(pl, comp, id) { const [r, n] = id.split(":"), c = comp.find(x => x.r == r), p = pl.get(r), b = c && TYPES[c.t].b[n]; if (!b || !p) return null; const [x, y, s] = b, g = p.porte ? (s < 0 ? ["g0", "g1"][p.rg] : ["g1", "d2"][p.rg]) : p.y < 100 ? (s < 0 ? "g0" : "g1") : p.y < 400 ? (s < 0 ? "g1" : "g2") : "g2"; return { x: p.x + x, y: p.y + y, s, g, r, n, porte: p.porte, coude: r == "KM1" && s > 0 && comp.some(x => x.r == "F2") } }
/** Le chemin d'un fil, avec des coudes arrondis. k : numéro du fil, pour ne pas les empiler. d1, d2 : décalage quand une borne a deux fils. */
export function chemin(A, B, k, d1 = 0, d2 = 0) {
  const v = (((k * 5) % 9) - 4) * 2.15, vv = (((k * 7) % 9) - 4) * 2.2, bout = (T, d) => { const x = T.x + d, p = [[T.x, T.y], [x, T.y + T.s * 2.6]]; if (T.coude) { const y = T.y + 9.5 + ((k * 3) % 5) * 1.5, X = 107.5 + ((k * 2) % 4) * 1.9; p.push([x, y], [X, y]); return [p, X] } return [p, x] }, [a, xa] = bout(A, d1), [b, xb] = bout(B, d2), ya = GO[A.g] + v, yb = GO[B.g] + v, p = [...a, [xa, ya]]
  if (A.g != B.g) { const X = (A.porte || B.porte || Math.abs(xa - V1) + Math.abs(xb - V1) < Math.abs(xa - V0) + Math.abs(xb - V0) ? V1 : V0) + vv; p.push([X, ya], [X, yb]) } p.push([xb, yb], ...b.reverse()); return arrondir(p)
}
function arrondir(p, R = 3.4) { const q = p.filter((a, i) => !i || Math.hypot(a[0] - p[i - 1][0], a[1] - p[i - 1][1]) > .05); let d = `M${q[0].map(f)}`; for (let i = 1; i < q.length - 1; i++) { const [x0, y0] = q[i - 1], [x, y] = q[i], [x1, y1] = q[i + 1], l0 = Math.hypot(x - x0, y - y0), l1 = Math.hypot(x1 - x, y1 - y), r0 = Math.min(R, l0 / 2), r1 = Math.min(R, l1 / 2); d += `L${f(x - (x - x0) / l0 * r0)},${f(y - (y - y0) / l0 * r0)}Q${f(x)},${f(y)} ${f(x + (x1 - x) / l1 * r1)},${f(y + (y1 - y) / l1 * r1)}` } return d + `L${q.at(-1).map(f)}` }
const f = v => +v.toFixed(2)
