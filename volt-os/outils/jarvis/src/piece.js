// Une pièce en 3D, comme un hologramme, qu'on peut démonter : chaque bloc séparé du fichier devient un élément.
import * as T from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js"
import { ThreeMFLoader } from "three/examples/jsm/loaders/3MFLoader.js"

// --- Lecture : tout devient une simple liste de triangles, en millimètres
const coller = l => { let n = 0; for (const a of l) n += a.length; const p = new Float32Array(n); n = 0; for (const a of l) { p.set(a, n); n += a.length } return p }
function triangles(objet) { const l = []; objet.updateMatrixWorld(true); objet.traverse(o => { if (!o.isMesh) return; const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(o.matrixWorld); l.push(g.attributes.position.array) }); return coller(l) }
let catalogue
// Le robot est rangé bras par bras dans le catalogue : on le remet debout, un peu plié
const RZ = a => new T.Matrix4().makeRotationZ(a), RY = a => new T.Matrix4().makeRotationY(a), TZ = z => new T.Matrix4().makeTranslation(0, 0, z)
function robot() { const q = [.5, -.35, 1.5, 0, .75, 0], j1 = TZ(0.2).multiply(RZ(q[0])), j2 = j1.clone().multiply(RY(q[1])), j3 = j2.clone().multiply(TZ(0.26)).multiply(RY(q[2])), j4 = j3.clone().multiply(RZ(q[3])), j5 = j4.clone().multiply(TZ(0.24)).multiply(RY(q[4])), j6 = j5.clone().multiply(RZ(q[5])); return { j1, j2, j3, j4, j5, j6 } }
async function duCatalogue(nom, lire) {
  if (!catalogue) { const b = await lire("catalogue"), n = new DataView(b).getUint32(4, true); catalogue = { b, d: JSON.parse(new TextDecoder().decode(new Uint8Array(b, 8, n))), z: 8 + n } }
  const { b, d, z } = catalogue, l = [], rep = nom == "robot" ? robot() : {}, v = new T.Vector3
  for (const [nn, ms] of Object.entries(d[nom])) {
    if (nn.startsWith("E_") || nn == "rayon") continue
    for (const e of ms) {
      const q = new Uint16Array(b, z + e.p, e.nv * 4), ix = e.w == 4 ? new Uint32Array(b, z + e.ix, e.ni) : new Uint16Array(b, z + e.ix, e.ni), p = new Float32Array(e.ni * 3)
      for (let i = 0; i < e.ni; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = (q[ix[i] * 4 + k] / 65535 * e.hi[k] + e.lo[k]) * 1000
      if (rep[nn]) for (let i = 0; i < p.length; i += 3) v.fromArray(p, i).multiplyScalar(.001).applyMatrix4(rep[nn]).multiplyScalar(1000).toArray(p, i)
      l.push(p)
    }
  }
  return coller(l)
}
export async function lirePiece(x, lire) {
  if (x.type == "atelier") return duCatalogue(x.id.slice(2), lire)
  const b = await lire(x.id); if (x.type == "3mf") return triangles(new ThreeMFLoader().parse(b))
  const g = new STLLoader().parse(b); return (g.index ? g.toNonIndexed() : g).attributes.position.array
}
// --- Blocs séparés : deux triangles qui partagent un sommet sont du même bloc
export function blocs(p) {
  const n = p.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const v = p[i * 3 + k]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v }
  const pas = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 262144 || 1, T2 = 2 ** Math.ceil(Math.log2(n * 2 + 2)), tab = new Int32Array(T2).fill(-1), q = new Int32Array(n * 3), soude = new Int32Array(n)
  for (let i = 0; i < n; i++) {
    const a = q[i * 3] = Math.round((p[i * 3] - lo[0]) / pas), b = q[i * 3 + 1] = Math.round((p[i * 3 + 1] - lo[1]) / pas), c = q[i * 3 + 2] = Math.round((p[i * 3 + 2] - lo[2]) / pas)
    let h = ((Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791)) >>> 0) & (T2 - 1)
    for (; ;) { const j = tab[h]; if (j < 0) { tab[h] = i; soude[i] = i; break } if (q[j * 3] == a && q[j * 3 + 1] == b && q[j * 3 + 2] == c) { soude[i] = j; break } h = (h + 1) & (T2 - 1) }
  }
  const pere = new Int32Array(n).map((_, i) => i), tete = i => { while (pere[i] != i) { pere[i] = pere[pere[i]]; i = pere[i] } return i }, unir = (a, b) => { a = tete(a); b = tete(b); if (a != b) pere[b] = a }
  for (let i = 0; i < n; i += 3) { unir(soude[i], soude[i + 1]); unir(soude[i], soude[i + 2]) }
  const num = new Map, de = new Int32Array(n / 3); for (let i = 0; i < n / 3; i++) { const r = tete(soude[i * 3]); let k = num.get(r); if (k === undefined) num.set(r, k = num.size); de[i] = k }
  return { de, nb: num.size, lo, hi }
}
const HOLO = {
  vertexShader: `attribute vec3 ecart; attribute float ton; uniform float e; varying vec3 N,V; varying float h; void main(){ vec4 v=modelViewMatrix*vec4(position+ecart*e,1.); N=normalMatrix*normal; V=-v.xyz; h=ton; gl_Position=projectionMatrix*v; }`,
  fragmentShader: `varying vec3 N,V; varying float h; void main(){ vec3 n=normalize(N),v=normalize(V); if(!gl_FrontFacing) n=-n; float d=abs(dot(n,v)), f=pow(1.-d,2.2), l=.5+.5*dot(n,normalize(vec3(.35,.8,.45))); vec3 c=mix(vec3(.10,.30,.50),vec3(.22,.52,.74),h); gl_FragColor=vec4(c*(.16+.55*l)+vec3(.45,.82,1.)*f*.85+vec3(.5)*pow(max(0.,dot(reflect(-v,n),normalize(vec3(.3,.9,.3)))),40.),1.); }`
}

export class VuePiece {
  constructor(toile) {
    const r = this.r = new T.WebGLRenderer({ canvas: toile, antialias: true, alpha: true, powerPreference: "low-power" }); r.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    this.sc = new T.Scene; this.cam = new T.PerspectiveCamera(32, 1, .01, 100); this.cam.position.set(2.5, 1.5, 3.2)
    const c = this.ctl = new OrbitControls(this.cam, toile); Object.assign(c, { enableDamping: true, dampingFactor: .08, autoRotate: true, autoRotateSpeed: .9, minDistance: 1, maxDistance: 14, mouseButtons: { LEFT: T.MOUSE.ROTATE, MIDDLE: T.MOUSE.ROTATE, RIGHT: T.MOUSE.PAN } })
    c.addEventListener("start", () => { c.autoRotate = false; clearTimeout(this.rep); this.rep = setTimeout(() => c.autoRotate = true, 9000) })
    const s = this.sol = new T.GridHelper(8, 32, 0x2f6f9f, 0x15324a); s.material.transparent = true; s.material.opacity = .5; s.material.depthWrite = false; this.sc.add(s)
    this.e = this.but = 0; this.vivant = true; this._t = () => this.taille(); addEventListener("resize", this._t); this.taille()
    let av = 0; const b = m => { if (!this.vivant) return; requestAnimationFrame(b); if (m - av < 15.2) return; const d = Math.min(.05, (m - av) / 1000); av = m; this._image(d) }; requestAnimationFrame(b)
  }
  taille() { const l = innerWidth, h = innerHeight; this.r.setSize(l, h, false); this.cam.aspect = l / h; this.cam.setViewOffset(l, h, l > 900 ? -40 : 0, l > 900 ? 34 : 0, l, h); this.cam.updateProjectionMatrix() }
  _image(d) {
    this.e += (this.but - this.e) * (1 - Math.exp(-d * 4.5)); if (this.mat) this.mat.uniforms.e.value = this.mal.uniforms.e.value = this.e
    if (this.g && this.app < 1) { this.app = Math.min(1, this.app + d * 1.6); this.g.scale.setScalar(this.ech * (.9 + .1 * (1 - (1 - this.app) ** 3))) }
    if (this.g && this.app >= 1) this.g.scale.setScalar(this.ech * (1 - .4 * this.e)); this.ctl.update(); this.r.render(this.sc, this.cam)
  }
  // Affiche la pièce et rend ses mesures
  poser(p) {
    this.retirer(); const { de, nb, lo, hi } = blocs(p), n = p.length / 9, c = [0, 1, 2].map(k => (lo[k] + hi[k]) / 2), dim = [0, 1, 2].map(k => hi[k] - lo[k]), G = Math.max(...dim) || 1
    const cen = new Float64Array(nb * 3), nt = new Int32Array(nb); let vol = 0
    for (let i = 0; i < n; i++) {
      const b = de[i], o = i * 9; nt[b]++; for (let k = 0; k < 3; k++) cen[b * 3 + k] += (p[o + k] + p[o + 3 + k] + p[o + 6 + k]) / 3
      vol += (p[o] * (p[o + 4] * p[o + 8] - p[o + 5] * p[o + 7]) - p[o + 1] * (p[o + 3] * p[o + 8] - p[o + 5] * p[o + 6]) + p[o + 2] * (p[o + 3] * p[o + 7] - p[o + 4] * p[o + 6])) / 6
    }
    // Chaque élément s'écarte du centre ; ceux qui sont déjà au centre glissent le long de la pièce
    const ec = new Float32Array(nb * 3), axe = dim.indexOf(Math.max(...dim)); let centres = 0
    for (let b = 0; b < nb; b++) { const v = [0, 1, 2].map(k => cen[b * 3 + k] / nt[b] - c[k]); if (Math.hypot(...v) < G * .04) { v[axe] += (centres % 2 ? -1 : 1) * G * .16 * ((centres + 1) >> 1); centres++ } for (let k = 0; k < 3; k++) ec[b * 3 + k] = v[k] * .95 }
    const ecart = new Float32Array(n * 9), ton = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let s = 0; s < 3; s++) { ton[i * 3 + s] = (de[i] * .618) % 1; for (let k = 0; k < 3; k++) ecart[i * 9 + s * 3 + k] = ec[de[i] * 3 + k] }
    const g = new T.BufferGeometry; g.setAttribute("position", new T.BufferAttribute(p, 3)); g.setAttribute("ecart", new T.BufferAttribute(ecart, 3)); g.setAttribute("ton", new T.BufferAttribute(ton, 1)); g.computeVertexNormals()
    this.mat = new T.ShaderMaterial({ ...HOLO, uniforms: { e: { value: 0 } }, side: T.DoubleSide })
    this.mal = new T.ShaderMaterial({ uniforms: { e: { value: 0 } }, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: "attribute vec3 ecart; uniform float e; void main(){ vec4 v=modelViewMatrix*vec4(position+ecart*e,1.); v.z+=.004; gl_Position=projectionMatrix*v; }", fragmentShader: "void main(){ gl_FragColor=vec4(.42,.78,1.,.5); }" })
    const gr = this.g = new T.Group; gr.add(new T.Mesh(g, this.mat)); if (n < 160000) gr.add(new T.LineSegments(this._aretes(p, de, ec), this.mal))
    this.ech = 2.15 / Math.hypot(...dim); gr.children.forEach(o => { o.position.set(-c[0], -c[1], -c[2]); o.frustumCulled = false }); gr.rotation.x = -Math.PI / 2; gr.scale.setScalar(this.ech * .9); this.app = 0; this.sol.position.y = -dim[2] / 2 * this.ech - .01; this.sc.add(gr)
    this.e = this.but = 0; this.nb = nb; return { nb, dim, vol: Math.abs(vol), tri: n }
  }
  _aretes(p, de, ec) { // arêtes vives seulement, bloc par bloc, pour qu'elles suivent leur élément
    const n = de.length, m = new Map, pos = [], eca = [], N = new Float32Array(n * 3), A = new T.Vector3, B = new T.Vector3, C = new T.Vector3
    const cle = (i, a) => Math.round(p[i * 9 + a * 3] * 500) + "," + Math.round(p[i * 9 + a * 3 + 1] * 500) + "," + Math.round(p[i * 9 + a * 3 + 2] * 500)
    const mettre = (i, a) => { const e = de[i] * 3; for (const s of [a, (a + 1) % 3]) { pos.push(p[i * 9 + s * 3], p[i * 9 + s * 3 + 1], p[i * 9 + s * 3 + 2]); eca.push(ec[e], ec[e + 1], ec[e + 2]) } }
    for (let i = 0; i < n; i++) { A.fromArray(p, i * 9); B.fromArray(p, i * 9 + 3).sub(A); C.fromArray(p, i * 9 + 6).sub(A); B.cross(C).normalize().toArray(N, i * 3) }
    for (let i = 0; i < n; i++) {
      const k = [cle(i, 0), cle(i, 1), cle(i, 2)]
      for (let a = 0; a < 3; a++) { const u = k[a], v = k[(a + 1) % 3]; if (u == v) continue; const c = u < v ? u + "|" + v : v + "|" + u, j = m.get(c); if (j === undefined) m.set(c, [i, a]); else if (j) { m.set(c, null); const o = j[0] * 3; if (N[i * 3] * N[o] + N[i * 3 + 1] * N[o + 1] + N[i * 3 + 2] * N[o + 2] < .87) mettre(i, a) } }
    }
    for (const j of m.values()) if (j) mettre(...j)
    const g = new T.BufferGeometry; g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("ecart", new T.Float32BufferAttribute(eca, 3)); return g
  }
  demonter(v) { this.but = v && this.nb > 1 ? 1 : 0; return this.nb > 1 }
  retirer() { if (this.g) { this.g.traverse(o => { o.geometry?.dispose(); o.material?.dispose() }); this.sc.remove(this.g); this.g = null } }
  fin() { this.vivant = false; clearTimeout(this.rep); removeEventListener("resize", this._t); this.retirer(); this.ctl.dispose(); this.r.dispose(); this.r.forceContextLoss() }
}
