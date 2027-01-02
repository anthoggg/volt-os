// Un son (fichier ou micro) → une bouche qui parle. Tout se calcule sur l'appareil.
import { clamp } from "./tete.js"; import { transformer } from "./effets.js"
export class Voix {
  constructor() { this.b = { ouvre: 0, rond: 0, large: 0, dents: 0, fort: 0 } }
  async pret() { if (!this.c) { this.c = new (window.AudioContext || window.webkitAudioContext); this.an = this.c.createAnalyser(); this.an.fftSize = 1024; this.an.smoothingTimeConstant = .45; this.sortie = this.c.createMediaStreamDestination(); this.d = new Uint8Array(this.an.frequencyBinCount); this.pic = .15 } await Promise.race([this.c.resume(), new Promise(r => setTimeout(r, 1500))]) }
  async fichier(f) { await this.pret(); const b = await this.c.decodeAudioData(await f.arrayBuffer()); this.brut = b; this.effet = this.effet || "normal"; this.tampon = await transformer(b, this.effet); return b.duration }
  async changer(k) { this.effet = k; if (this.brut) { this.stop(); this.tampon = await transformer(this.brut, k) } }
  async jouer(fin) { if (!this.tampon) return; await this.pret(); this.stop(); const s = this.src = this.c.createBufferSource(); s.buffer = this.tampon; s.connect(this.an); s.connect(this.c.destination); s.connect(this.sortie); s.onended = () => { if (this.src == s) { this.src = null; fin?.() } }; this.pic = .15; s.start() }
  async micro() { const f = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); await this.pret(); this.stop(); this.flux = f; this.src = this.c.createMediaStreamSource(f); this.src.connect(this.an); this.src.connect(this.sortie) }
  stop() { const s = this.src; this.src = null; try { s?.stop?.(); s?.disconnect() } catch { } this.flux?.getTracks().forEach(t => t.stop()); this.flux = null }
  get actif() { return !!this.src }
  lire(dt) {
    const b = this.b, v = { ouvre: 0, rond: 0, large: 0, dents: 0, fort: 0 }; if (this.src) { this.an.getByteFrequencyData(this.d); const hz = this.c.sampleRate / this.an.fftSize, m = (a, z) => { let s = 0, n = 0; for (let i = Math.round(a / hz); i <= Math.round(z / hz); i++) { s += this.d[i] || 0; n++ } return s / n / 255 }, gr = m(180, 480), ou = m(550, 1150), ai = m(1700, 2900), si = m(4200, 7800), f = (gr + ou + ai) / 3; this.pic = Math.max(this.pic * Math.exp(-dt * .25), f, .12); const q = clamp((f / this.pic - .22) / .7, 0, 1), t = gr + ou + ai + .001; v.fort = q; v.ouvre = q * clamp((ou / t - .16) * 4.2, .15, 1); v.rond = q * clamp((gr / t - .44) * 5, 0, 1); v.large = q * clamp((ai / t - .24) * 5, 0, 1); v.dents = clamp((si - Math.max(.18, (gr + ou) * .55)) * 4, 0, 1) }
    for (const k in b) b[k] += (v[k] - b[k]) * (1 - Math.exp(-dt * (v[k] > b[k] ? 28 : 15))); return b
  }
}
