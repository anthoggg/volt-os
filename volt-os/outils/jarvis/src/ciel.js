// La mémoire de Jarvis en ciel : une étoile par échange, regroupées par sujet, et ce qu'il a retenu en grand, près du centre.
const COUL = { Questions: "#8fd0ff", PC: "#9fb6ff", Atelier: "#ffb454", "Journée": "#74e3aa", Musique: "#e6a2ff", Applis: "#7fe0e6", Notes: "#ffe08a", Recherches: "#ff9fa8" }
const hasard = g => () => { g = Math.imul(g ^ g >>> 15, 1 | g); g ^= g + Math.imul(g ^ g >>> 7, 61 | g); return ((g ^ g >>> 14) >>> 0) / 4294967296 }
function astre(c) { const k = document.createElement("canvas"); k.width = k.height = 64; const x = k.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "#ffffff"); g.addColorStop(.16, c); g.addColorStop(.42, c + "44"); g.addColorStop(1, c + "00"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return k }

export class Ciel {
  constructor(toile, surChoix) {
    this.toile = toile; this.x = toile.getContext("2d"); this.sur = surChoix; this.z = 1; this.ox = this.oy = this.a = 0; this.vivant = true; this.image = {}; for (const k in COUL) this.image[k] = astre(COUL[k]); this.or = astre("#ffb454")
    this._t = () => this.taille(); addEventListener("resize", this._t); this.taille(); let p = null, bouge = false
    toile.onpointerdown = e => { p = [e.clientX, e.clientY, this.ox, this.oy]; bouge = false; toile.setPointerCapture(e.pointerId) }
    toile.onpointermove = e => { if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (Math.hypot(dx, dy) > 4) bouge = true; if (bouge) { this.ox = p[2] + dx; this.oy = p[3] + dy } }
    toile.onpointerup = e => { p = null; if (!bouge) this._clic(e.clientX, e.clientY) }
    toile.onwheel = e => { e.preventDefault(); const z = Math.min(7, Math.max(.6, this.z * Math.exp(-e.deltaY * .0012))), r = z / this.z, cx = innerWidth / 2, cy = innerHeight * .46; this.ox = e.clientX - cx - (e.clientX - cx - this.ox) * r; this.oy = e.clientY - cy - (e.clientY - cy - this.oy) * r; this.z = z }
    let av = 0; const b = m => { if (!this.vivant) return; requestAnimationFrame(b); if (m - av < 30) return; this.a += Math.min(.1, (m - av) / 1000) * .008; av = m; this._image(m) }; requestAnimationFrame(b)
  }
  taille() { const k = this.k = Math.min(1.5, devicePixelRatio); this.toile.width = innerWidth * k; this.toile.height = innerHeight * k }
  poser(d) {
    const noms = [...new Set(d.echanges.map(e => e.s))], A = noms.map((_, i) => i / Math.max(1, noms.length) * 6.283 + .5)
    this.themes = noms.map((n, i) => ({ n, x: Math.cos(A[i]) * .68, y: Math.sin(A[i]) * .56, nb: d.echanges.filter(e => e.s == n).length }))
    this.etoiles = d.echanges.map((e, i) => { const r = hasard(e.t * 7 + i), t = this.themes[noms.indexOf(e.s)], an = r() * 6.283, ra = Math.pow(r(), .7) * (.13 + .03 * Math.sqrt(Math.min(40, t.nb))); return { x: t.x + Math.cos(an) * ra * 1.25, y: t.y + Math.sin(an) * ra, g: 5 + r() * 9, p: r() * 6.28, e } })
    this.faits = d.faits.map((f, i) => { const r = hasard(f.t + i), an = i * 2.4, ra = .13 + .032 * Math.sqrt(i * 6); return { x: Math.cos(an) * ra * 1.35, y: Math.sin(an) * ra, g: 26, p: r() * 6, f } }); this.choix = null
  }
  _pos(o) { const c = Math.cos(this.a), s = Math.sin(this.a), R = Math.min(innerWidth * .9, innerHeight * 1.16) * .5 * this.z; return [innerWidth / 2 + this.ox + (o.x * c - o.y * s) * R, innerHeight * .46 + this.oy + (o.x * s * .8 + o.y * c) * R] }
  _clic(x, y) { let m = 22, v = null; for (const o of [...this.faits, ...this.etoiles]) { const p = this._pos(o), d = Math.hypot(p[0] - x, p[1] - y); if (d < m) { m = d; v = o } } this.choix = v; this.sur(v) }
  _image(m) {
    const c = this.x; c.setTransform(this.k, 0, 0, this.k, 0, 0); c.clearRect(0, 0, innerWidth, innerHeight); if (!this.etoiles) return
    c.globalCompositeOperation = "lighter"; const o0 = [innerWidth / 2 + this.ox, innerHeight * .46 + this.oy], pos = this.etoiles.map(o => this._pos(o)); c.lineWidth = 1
    for (const t of this.themes) { const p = this._pos(t); c.strokeStyle = (COUL[t.n] || "#8fd0ff") + "3a"; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(...o0); c.quadraticCurveTo((o0[0] + p[0]) / 2 + (p[1] - o0[1]) * .12 * i, (o0[1] + p[1]) / 2 - (p[0] - o0[0]) * .12 * i, ...p); c.stroke() } }
    c.strokeStyle = "rgba(140,200,255,.055)"; c.beginPath(); for (let i = Math.max(1, pos.length - 500); i < pos.length; i++) { c.moveTo(...pos[i - 1]); c.lineTo(...pos[i]) } c.stroke()
    this.etoiles.forEach((o, i) => { const p = pos[i]; if (p[0] < -20 || p[1] < -20 || p[0] > innerWidth + 20 || p[1] > innerHeight + 20) return; const g = o.g * Math.sqrt(this.z) * (1 + .18 * Math.sin(m / 700 + o.p)) * 1.7; c.globalAlpha = this.choix && this.choix != o ? .45 : .95; c.drawImage(this.image[o.e.s] || this.image.Questions, p[0] - g, p[1] - g, g * 2, g * 2) }); c.globalAlpha = 1
    const g0 = 44 + 4 * Math.sin(m / 900); c.drawImage(this.or, o0[0] - g0, o0[1] - g0, g0 * 2, g0 * 2)
    for (const o of this.faits) { const p = this._pos(o), g = o.g * (1 + .1 * Math.sin(m / 800 + o.p)); c.strokeStyle = "rgba(255,180,84,.3)"; c.beginPath(); c.moveTo(...o0); c.lineTo(...p); c.stroke(); c.drawImage(this.or, p[0] - g, p[1] - g, g * 2, g * 2) }
    c.globalCompositeOperation = "source-over"; c.textAlign = "center"; c.shadowColor = "#04070d"; c.shadowBlur = 8
    for (const t of this.themes) { const p = this._pos(t); c.font = '600 15px Inter,"Noto Sans",sans-serif'; c.fillStyle = "#dbe9f7"; c.fillText(t.n, p[0], p[1] - 4); c.font = '500 14px Inter,"Noto Sans",sans-serif'; c.fillStyle = "#93a9c2"; c.fillText(t.nb, p[0], p[1] + 15) }
    c.font = '500 14px Inter,"Noto Sans",sans-serif'; if (this.faits.length < 14 || this.z > 1.6) for (const o of this.faits) { const p = this._pos(o), t = o.f.v; c.fillStyle = "#ffdcae"; c.fillText(t.length > 34 ? t.slice(0, 33) + "…" : t, p[0], p[1] + 25) }
    c.shadowBlur = 0; if (this.choix) { const p = this._pos(this.choix); c.strokeStyle = "#ffb454"; c.lineWidth = 2; c.beginPath(); c.arc(...p, 15, 0, 7); c.stroke() }
  }
  fin() { this.vivant = false; removeEventListener("resize", this._t) }
}
