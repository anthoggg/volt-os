// Le cœur de Jarvis : une bobine torique, ses lignes de champ, et un disque codeur comme ceux des moteurs.
import * as T from "three"
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js"
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js"
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js"

const BRUIT = `float bruit(vec3 p){ return sin(p.x*1.7+p.z)*.5+sin(p.y*2.3-p.z*1.3+p.x)*.3+sin(p.x*3.9+p.y*2.9+p.z*2.1)*.2; }`
const ETATS = { charge: { c: 0, vit: .5, amp: .05, puls: .8, lum: .55 }, pret: { c: 0, vit: .35, amp: .07, puls: .15, lum: .8 }, ecoute: { c: 1, vit: .6, amp: .1, puls: .25, lum: 1.05 }, reflechit: { c: .35, vit: 2.1, amp: .05, puls: 1.5, lum: 1 }, parle: { c: 0, vit: .9, amp: .2, puls: .5, lum: 1.15 } }
const halo = () => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 24; i++) { const r = i / 24; g.addColorStop(r, `rgba(255,255,255,${(Math.exp(-r * r * 7) * (1 - r) ** 1.5).toFixed(4)})`) } x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c) }

export class Orbe {
  constructor(toile) {
    this.toile = toile; const r = this.r = new T.WebGLRenderer({ canvas: toile, antialias: false, alpha: true, powerPreference: "low-power" }); r.setClearColor(0, 0); r.toneMapping = T.NoToneMapping
    this.sc = new T.Scene; this.cam = new T.PerspectiveCamera(40, 1, .1, 50); this.cam.position.z = 6; this.g = new T.Group; this.sc.add(this.g)
    this.u = { t: { value: 0 }, niv: { value: 0 }, amp: { value: .05 }, puls: { value: .5 }, lum: { value: .5 }, ch: { value: 0 }, froid: { value: new T.Color(.22, .62, 1) }, chaud: { value: new T.Color(1, .56, .16) } }
    this.niveau = 0; this.etat = ETATS.charge; this.place = { x: 0, y: .1, s: 1 }; this.but = { x: 0, y: .1, s: 1 }; this.temps = 0; this.lents = 0; this.images = 0; this.qualite = 2
    this._bobine(); this._phases(); this._codeur(); this._grains(); this._coeur()
    this.co = new EffectComposer(r, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 })); this.co.addPass(new RenderPass(this.sc, this.cam)); this.eclat = new UnrealBloomPass(new T.Vector2(4, 4), .55, .55, .06); this.co.addPass(this.eclat)
    // Le calque doit rester transparent : la lumière s'additionne au fond de la page
    toile.style.mixBlendMode = "screen"; r.setClearColor(0x000000, 1); addEventListener("resize", () => this.taille()); this.taille(); this.av = performance.now(); const boucle = m => { requestAnimationFrame(boucle); this._image(m) }; requestAnimationFrame(boucle)
  }
  taille() { const l = innerWidth, h = innerHeight, k = Math.min(devicePixelRatio, this.qualite > 1 ? 1.25 : 1); this.r.setPixelRatio(k); this.r.setSize(l, h, false); this.co.setPixelRatio(k); this.co.setSize(l, h); this.eclat.setSize(l * k / 2, h * k / 2); this.cam.aspect = l / h; this.cam.updateProjectionMatrix() }
  // x, y : position du centre en fraction de la demi-fenêtre ; s : taille
  aller(x, y, s) { this.but = { x, y, s } }
  mettre(e) { this.etat = ETATS[e] || ETATS.pret }
  _bobine() {
    const N = 104, P = 132, t = [], k = [], ix = []; for (let i = 0; i < N; i++) for (let j = 0; j <= P; j++) { t.push(j / P); k.push(i / N); if (j < P) ix.push(i * (P + 1) + j, i * (P + 1) + j + 1) }
    const g = new T.BufferGeometry; g.setAttribute("position", new T.BufferAttribute(new Float32Array(t.length * 3), 3)); g.setAttribute("a", new T.Float32BufferAttribute(t, 1)); g.setAttribute("k", new T.Float32BufferAttribute(k, 1)); g.setIndex(ix)
    const m = new T.ShaderMaterial({ uniforms: this.u, transparent: true, depthTest: false, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: `attribute float a,k; uniform float t,niv,amp,puls,lum; varying float l; varying float bord; ${BRUIT}
      void main(){ float v=a*6.28318, u=k*6.28318+sin(v)*.34+t*.07; float ext=max(0.,cos(v)); float n=bruit(vec3(cos(u)*1.3,sin(u)*1.3,t*.8)), n2=bruit(vec3(cos(u)*2.6+3.,sin(u)*2.6,t*1.7+v*.5));
      float r=.40*(1.+amp*n*1.6+ext*(amp*1.4+niv*.95)*(.55+.75*n2)); float R=1.03+amp*.25*sin(3.*u+t*1.3);
      vec3 p=vec3((R+r*cos(v))*cos(u),(R+r*cos(v))*sin(u),r*sin(v)*1.05);
      float c=fract(a-t*.33+k*2.); l=(.10+.08*ext+.25*puls*exp(-pow((c-.5)*9.,2.)))*lum*(1.+niv*.7); bord=ext; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
      fragmentShader: `uniform vec3 froid,chaud; uniform float ch; varying float l,bord; void main(){ vec3 c=mix(froid,chaud,ch); gl_FragColor=vec4(mix(vec3(.78,.92,1.),c,.45+.5*bord)*l,1.); }` })
    this.g.add(this.bobine = new T.LineSegments(g, m)); this.bobine.frustumCulled = false
  }
  // Trois ondes décalées d'un tiers de tour, comme les trois phases d'un moteur. Elles grandissent avec la voix.
  _phases() {
    const P = 400, a = [], k = [], c = [], ix = []; for (let j = 0; j < 3; j++) for (let i = 0; i <= P; i++) { const b = a.length; a.push(i / P, i / P); k.push(j, j); c.push(-1, 1); if (i < P) ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2) }
    const g = new T.BufferGeometry; g.setAttribute("position", new T.BufferAttribute(new Float32Array(a.length * 3), 3)); g.setAttribute("a", new T.Float32BufferAttribute(a, 1)); g.setAttribute("k", new T.Float32BufferAttribute(k, 1)); g.setAttribute("c", new T.Float32BufferAttribute(c, 1)); g.setIndex(ix)
    const m = new T.ShaderMaterial({ uniforms: this.u, transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
      vertexShader: `attribute float a,k,c; uniform float t,niv,amp,lum; varying float x,l; void main(){ float u=a*6.28318, f=k*2.0944; float A=.022+amp*.12+niv*.17*(.6+.4*sin(u*2.+t)); float R=1.52+A*sin(u*9.+f+t*1.6)*(.75+.25*sin(u*3.-t*.7)); R+=c*(.006+.004*niv); x=c; l=lum*(.34+.3*niv+.3*pow(.5+.5*sin(u+t*.9+f),4.)); gl_Position=projectionMatrix*modelViewMatrix*vec4(R*cos(u),R*sin(u),0.,1.); }`,
      fragmentShader: `uniform vec3 froid,chaud; uniform float ch; varying float x,l; void main(){ gl_FragColor=vec4(mix(mix(froid,vec3(.8,.93,1.),.35),chaud,ch)*l*(1.-.6*x*x),1.); }` }); const o = new T.Mesh(g, m); o.frustumCulled = false; this.g.add(o)
  }
  _anneau(r0, r1, a0, a1, p, ix, n = 6) { const b = p.length / 3; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push(Math.cos(a) * r0, Math.sin(a) * r0, 0, Math.cos(a) * r1, Math.sin(a) * r1, 0); if (i < n) ix.push(b + i * 2, b + i * 2 + 1, b + i * 2 + 2, b + i * 2 + 1, b + i * 2 + 3, b + i * 2 + 2) } }
  _plat(p, ix, c, o) { const g = new T.BufferGeometry; g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: T.AdditiveBlending, depthTest: false, depthWrite: false, side: T.DoubleSide })); m.frustumCulled = false; return m }
  _codeur() {
    this.disques = []; const D = Math.PI * 2; for (let j = 0; j < 4; j++) { const p = [], ix = [], n = 2 ** (j + 3), r = .27 + j * .062; for (let i = 0; i < n; i++) if (((i ^ (i >> 1)) & 1) == 0) this._anneau(r, r + .036, i / n * D, (i + 1) / n * D - .012, p, ix, Math.max(2, 24 >> j)); const m = this._plat(p, ix, 0x66baff, .2 - j * .02); this.g.add(m); this.disques.push(m) }
    { const p = [], ix = []; for (let i = 0; i < 180; i++) { const a = i / 180 * D, g = i % 15 == 0; this._anneau(1.80, g ? 1.865 : 1.825, a - .0025, a + .0025, p, ix, 1) } this.g.add(this.grad = this._plat(p, ix, 0x9fd6ff, .5)) }
    { const p = [], ix = []; this._anneau(1.795, 1.89, -.013, .013, p, ix, 2); this.g.add(this.aiguille = this._plat(p, ix, 0xffb454, 1)) }
  }
  _grains() {
    const N = 1100, p = new Float32Array(N * 3), s = new Float32Array(N); for (let i = 0; i < N; i++) { const a = Math.random() * 6.283, r = .2 + Math.pow(Math.random(), .6) * 3.4; p[i * 3] = Math.cos(a) * r; p[i * 3 + 1] = Math.sin(a) * r * .92; p[i * 3 + 2] = (Math.random() - .5) * 2.2; s[i] = Math.random() }
    const g = new T.BufferGeometry; g.setAttribute("position", new T.BufferAttribute(p, 3)); g.setAttribute("s", new T.BufferAttribute(s, 1))
    const m = new T.ShaderMaterial({ uniforms: this.u, transparent: true, depthTest: false, depthWrite: false, blending: T.AdditiveBlending, vertexShader: `attribute float s; uniform float t,niv; varying float f; void main(){ float a=t*(.04+.05*s); vec3 p=position; p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy*(1.+niv*.12*s); p.z+=sin(t*.5+s*40.)*.12; vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(1.+s*s*3.6)*6./-v.z; f=(.16+.55*s*s)*(.6+.4*sin(t*1.3+s*90.)); }`, fragmentShader: `uniform vec3 froid,chaud; uniform float ch; varying float f; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(mix(froid,chaud,ch)*f*smoothstep(.5,.1,d),1.); }` }); this.g.add(this.grains = new T.Points(g, m)); this.grains.frustumCulled = false
  }
  _coeur() { const t = halo(), f = (c, s, o) => { const m = new T.Sprite(new T.SpriteMaterial({ map: t, color: c, blending: T.AdditiveBlending, transparent: true, opacity: o, depthTest: false })); m.scale.setScalar(s); this.g.add(m); return m }; this.fondu = f(0x2f7fc4, 7.2, .3); this.noyau = f(0xffe2c4, .62, .95) }
  _image(m) {
    if (document.hidden) { this.av = m; return } const dt = m - this.av; if (dt < (this.etat == ETATS.pret && !document.hasFocus() ? 95 : 15.2)) return; // derrière une autre fenêtre, il tourne au ralenti
    this.av = m; const d = Math.min(.05, dt / 1000), u = this.u, e = this.etat, f = (x, y, k) => x + (y - x) * Math.min(1, d * k)
    // Si le PC peine, on enlève d'abord la lueur, puis on réduit la finesse
    if (this.temps > 2 && document.hasFocus()) { if (dt > 27) this.lents++; if (++this.images >= 150) { if (this.lents > 90 && this.qualite > 0) { this.qualite--; this.taille() } this.images = this.lents = 0 } } this.temps += d
    u.t.value += d * (1 + e.vit); this.niveau *= Math.exp(-d * 5); u.niv.value = f(u.niv.value, this.niveau, 16); u.amp.value = f(u.amp.value, e.amp, 3); u.puls.value = f(u.puls.value, e.puls, 4); const sobre = this.qualite < 2 || this.discret; u.lum.value = f(u.lum.value, e.lum * (sobre ? 1.9 : 1), 3); // sans la lueur, on dessine plus clair
    u.ch.value = f(u.ch.value, e.c, 5)
    const p = this.place, b = this.but; for (const k in p) p[k] = f(p[k], b[k], 4.2); const H = 2 * 6 * Math.tan(Math.PI / 9), L = H * this.cam.aspect, k = Math.min(1, this.cam.aspect / 1.15); this.g.position.set(p.x * L / 2, p.y * H / 2, 0); this.g.scale.setScalar(p.s * .74 * k); this.g.rotation.set(Math.sin(u.t.value * .21) * .2 - .12, Math.cos(u.t.value * .17) * .24, 0)
    this.disques.forEach((x, i) => x.rotation.z += d * (i % 2 ? -1 : 1) * (.12 + .5 * (e.vit - .3)) * (1.3 - i * .2)); const s = new Date; this.aiguille.rotation.z = Math.PI / 2 - (s.getSeconds() + s.getMilliseconds() / 1000) / 60 * Math.PI * 2
    this.noyau.scale.setScalar(.56 + u.niv.value * .5 + .05 * Math.sin(u.t.value * 2)); this.noyau.material.color.setRGB(1, .88 - .2 * u.ch.value, .78 - .45 * u.ch.value); this.fondu.material.color.setRGB(.18 + .5 * u.ch.value, .5 - .14 * u.ch.value, .77 - .6 * u.ch.value); this.fondu.material.opacity = (sobre ? .62 : .3) + u.niv.value * .22
    this.disques.forEach((x, i) => x.material.color.setRGB(.4 + .6 * u.ch.value, .73 - .13 * u.ch.value, 1 - .7 * u.ch.value)); if (this.qualite > 1 && !this.discret) this.co.render(d); else this.r.render(this.sc, this.cam)
  }
}
