// Le poste en 3D. Lumière ambiante précalculée, lampe principale et reflets calculés en direct.
import * as T from "three"
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js"
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js"
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js"
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js"
import { PLAQUES } from "./etiquettes.js"
// couleur, rugosité, métal, matière, échelle du grain (répétitions par mètre), relief, effet du grain sur la brillance
const M = { alu: [.78, .79, .80, .34, 1, "alu", 7, .16, .7], alu_fonte: [.60, .61, .63, .52, 1, "fonte", 34, .9, .9], chrome: [.86, .87, .88, .08, 1], inox: [.64, .64, .645, .27, 1, "alu", 30, .14, .6], acier_noir: [.05, .05, .055, .42, .6, "peint", 20, .5, .6], laiton: [.83, .62, .28, .24, 1, "alu", 40, .14, .5],
  peint_gris: [.56, .58, .58, .44, 0, "peint", 15, .55, .7], peint_sombre: [.055, .075, .10, .42, 0, "peint", 15, .55, .7], peint_bleu: [.02, .11, .28, .38, 0, "peint", 15, .5, .6], robot: [.74, .75, .76, .30, 0, "plast", 30, .18, .35], robot2: [.10, .115, .14, .40, 0, "plast", 24, .4, .5], alu_noir: [.045, .047, .05, .38, .5, "peint", 24, .4, .6], bois: [.42, .29, .16, .6, 0, "fonte", 6, .25, .4], ecran2: [.01, .02, .03, .14, 0], teinte: [1, 1, 1, .40, 0, "plast", 24, .35, .5], teinte_m: [1, 1, 1, .30, 1, "alu", 30, .12, .5],
  stratifie: [.50, .515, .525, .36, 0, "plast", 9, .22, .55], plaque: [.66, .67, .66, .5, 0, "peint", 18, .5, .6],
  pl_noir: [.022, .022, .024, .46, 0, "plast", 22, .5, .7], pl_gris: [.38, .40, .41, .5, 0, "plast", 22, .45, .6], pl_clair: [.62, .63, .62, .47, 0, "plast", 26, .4, .6], pl_blanc: [.80, .80, .78, .42, 0, "plast", 26, .3, .5], pl_vert: [.03, .34, .13, .42, 0, "plast", 24, .4, .6], pl_rouge: [.55, .02, .02, .36, 0, "plast", 24, .3, .5],
  pl_bleu: [.02, .13, .45, .36, 0, "plast", 24, .4, .5], pl_jaune: [.88, .58, .02, .42, 0, "plast", 24, .4, .5], pl_orange: [.80, .25, .02, .42, 0, "plast", 24, .4, .5], caoutchouc: [.02, .02, .02, .78, 0, "plast", 20, .8, .4], tuyau_bleu: [.02, .19, .62, .24, 0], tuyau_noir: [.015, .015, .017, .3, 0], cable_gris: [.2, .21, .22, .55, 0], cable_noir: [.018, .018, .02, .5, 0], cable_orange: [.75, .22, .02, .5, 0],
  fil_bleu: [.02, .07, .35, .45, 0], fil_rouge: [.5, .02, .02, .45, 0], bac_rouge: [.50, .03, .025, .42, 0, "plast", 14, .8, .8], bac_vert: [.02, .30, .12, .42, 0, "plast", 14, .8, .8], verre: [.9, .95, 1, .04, 0], ecran: [.01, .012, .016, .1, 0], trou: [.01, .01, .01, .6, 0], etiquette: [.8, .8, .8, .42, 0], led: [.1, .1, .1, .3, 0], tapis: [.03, .115, .078, .62, 0, "tapis", 26, .8, .6] }
const LED = { v: [.12, 1, .28], r: [1, .07, .04], o: [1, .42, .03], b: [.25, .55, 1], w: [1, .97, .92] }
// courbe AgX, un peu plus contrastée et saturée, comme une photo développée
T.ShaderChunk.tonemapping_pars_fragment = T.ShaderChunk.tonemapping_pars_fragment.replace("color = agxDefaultContrastApprox( color );", "color = agxDefaultContrastApprox( color ); { float gris = dot( color, vec3( .2126, .7152, .0722 ) ); color = max( vec3( 0. ), pow( max( color, 0. ), vec3( 1.32 ) ) * 1.08 ); gris = dot( color, vec3( .2126, .7152, .0722 ) ); color = mix( vec3( gris ), color, 1.20 ); }")
const ROT = new T.Matrix4().makeRotationX(-Math.PI / 2)
export const VUES = { ensemble: [[1.02, -2.02, 1.86], [-.02, -.02, 1.03]], verin: [[.10, -.92, 1.38], [-.27, .01, .985]], tapis: [[.62, -.88, 1.50], [.24, -.02, .97]], armoire: [[-.06, -.80, 1.43], [-.06, .17, 1.38]], pupitre: [[-.17, -1.10, 1.44], [-.15, -.42, .83]], controle: [[.33, -.50, 1.24], [.0, 0, 1.03]] }
const b2t = p => new T.Vector3(p[0], p[2], -p[1])
const ECL = `
float lumi = -1.;
#if defined( RE_IndirectDiffuse )
  #ifdef USE_LIGHTMAP
    vec3 cuit = texture2D( lightMap, vLightMapUv ).rgb; cuit *= cuit * uLmax; irradiance += cuit * PI * uAmb; lumi = dot( cuit, vec3( .33 ) );
  #elif defined( LUM_SOMMET )
    vec3 cuit = vLum * vLum * 8.; irradiance += cuit * PI * uAmb; lumi = dot( cuit, vec3( .33 ) );
  #elif defined( AO_SOMMET )
    irradiance += getIBLIrradiance( geometryNormal ) * vLum.r * uOcc;
  #elif defined( USE_ENVMAP )
    irradiance += getIBLIrradiance( geometryNormal ) * uOcc;
  #endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  #ifdef AO_SOMMET
    float cache = uOcc * ( smoothstep( .05, .95, vLum.r ) * .92 + .08 );
  #else
    float cache = lumi < 0. ? uOcc : smoothstep( -.05, .42, lumi ) * .93 + .07;
  #endif
  cache = mix( cache, sqrt( cache ), material.roughness );
  radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * cache;
  #ifdef USE_CLEARCOAT
    clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness ) * cache;
  #endif
#endif`
export class Vue {
  constructor(toile, o = {}) {
    this.q = o.qualite ?? 2; this.toile = toile; this.sur = o.surClic || (() => { }); this.surE = o.surEcran || (() => { })
    const r = this.r = new T.WebGLRenderer({ canvas: toile, antialias: this.q < 2, powerPreference: "high-performance", preserveDrawingBuffer: !!o.photo }); r.toneMapping = T.AgXToneMapping; r.toneMappingExposure = 1.18; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false; r.info.autoReset = true
    this.sc = new T.Scene; this.cam = new T.PerspectiveCamera(30, 1, .02, 60); this.monde = new T.Group; this.monde.matrixAutoUpdate = false; this.monde.matrix.copy(ROT); this.sc.add(this.monde); this.sc.matrixWorldAutoUpdate = true
    const c = this.ctl = new OrbitControls(this.cam, toile); c.enableDamping = true; c.dampingFactor = .09; c.minDistance = .25; c.maxDistance = 3.4; c.maxPolarAngle = 1.62; c.minPolarAngle = .25; c.panSpeed = .6; c.rotateSpeed = .6; c.zoomSpeed = .7
    this.uni = { uAmb: { value: .86 }, uLmax: { value: 2 }, uTemps: { value: 0 } }; this.lim = [[-.8, .9], [.6, 1.7], [-.4, .5]]; this.noeuds = {}; this.leds = {}; this.cibles = []; this.sale = true; this.anim = null; this._clics(); this.cadrer("ensemble", true)
  }
  async charger(base = "") {
    const tl = new T.TextureLoader, tex = (n, rep = true) => tl.loadAsync(base + n).catch(async () => { const r = await fetch(base + n); if (!r.ok) throw new Error(n); return new T.Texture(await createImageBitmap(await r.blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" })) }).then(t => { t.needsUpdate = true; t.flipY = false; t.colorSpace = T.NoColorSpace; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t })
    const noms = ["alu", "peint", "plast", "fonte", "tapis", "beton"]; const [buf, hdr, fond, lm, ls, ...g] = await Promise.all([fetch(base + "poste.bin").then(r => r.arrayBuffer()), new HDRLoader().loadAsync(base + "sonde.hdr"), tex("fond.webp", false), tex("lumiere.webp", false), tex("lumiere_sol.webp", false), ...noms.map(n => tex(n + ".webp"))])
    this.tex = Object.fromEntries(noms.map((n, i) => [n, g[i]])); lm.channel = ls.channel = 1; lm.anisotropy = 4; this.lm = lm
    hdr.mapping = T.EquirectangularReflectionMapping; const pm = new T.PMREMGenerator(this.r); this.env = pm.fromEquirectangular(hdr).texture; hdr.dispose(); pm.dispose(); this.sc.environment = this.env
    const n = new DataView(buf).getUint32(4, true), d = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))), D0 = 8 + n; this.sol = d.sol; this.reperes = d.reperes
    for (const e of d.mailles) this._maille(e, buf, D0, ls)
    this._fond(fond); this._lampes(); this._pieces(); if (this.q >= 2) this._effets(); this.taille()
  }
  _geo(e, buf, D0) {
    const g = new T.BufferGeometry, p = new Float32Array(e.nv * 3), q = new Uint16Array(buf, D0 + e.p, e.nv * 4); for (let i = 0; i < e.nv; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = q[i * 4 + k] / 65535 * e.hi[k] + e.lo[k]
    g.setAttribute("position", new T.BufferAttribute(p, 3)); g.setAttribute("normal", new T.BufferAttribute(new Int8Array(buf, D0 + e.no, e.nv * 4), 4, true)); g.setAttribute("uv", new T.BufferAttribute(Float32Array.from(new Uint16Array(buf, D0 + e.uv, e.nv * 2), T.DataUtils.fromHalfFloat), 2)); g.setIndex(new T.BufferAttribute(e.w == 4 ? new Uint32Array(buf, D0 + e.ix, e.ni) : new Uint16Array(buf, D0 + e.ix, e.ni), 1))
    if (e.lm != null) g.setAttribute("uv1", new T.BufferAttribute(new Uint16Array(buf, D0 + e.lm, e.nv * 2), 2, true)); if (e.l != null) g.setAttribute("lum", new T.BufferAttribute(new Uint8Array(buf, D0 + e.l, e.nv * 4), 4, true)); return g
  }
  matiere(nom, { lm, lum, ao, occ = .8, clone } = {}) {
    const cle = nom + (lm ? "+" : "") + (lum ? "*" : "") + (ao ? "o" : "") + occ; this._m ??= {}; if (!clone && this._m[cle]) return this._m[cle]
    const [r, g, b, ru, me, tx, ech, rel = 0, kb = 0] = M[nom], m = new T.MeshStandardMaterial({ color: new T.Color(r, g, b), roughness: ru, metalness: me, envMapIntensity: 1 }); m.userData.occ = { value: occ }
    if (tx) { const t = this.tex[tx].clone(); t.repeat.set(ech, ech); t.needsUpdate = true; m.normalMap = t; m.normalScale.set(rel, rel) }
    if (lm) m.lightMap = this.lm; if (lum) m.defines = { ...m.defines, LUM_SOMMET: "" }; if (ao) { m.defines = { ...m.defines, AO_SOMMET: "" }; lum = true }
    if (nom == "verre") { m.transparent = true; m.opacity = .16; m.depthWrite = false }
    const u = this.uni; m.onBeforeCompile = s => {
      s.uniforms.uAmb = u.uAmb; s.uniforms.uLmax = u.uLmax; s.uniforms.uOcc = m.userData.occ
      if (lum) s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 lum; varying vec3 vLum;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvLum = lum.rgb;")
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nuniform float uAmb, uLmax, uOcc;${lum ? "varying vec3 vLum;" : ""}`)
        .replace("#include <roughnessmap_fragment>", tx ? `vec3 grain = texture2D( normalMap, vNormalMapUv ).xyz; float roughnessFactor = clamp( roughness * ( 1. + ( grain.z - .5 ) * ${kb.toFixed(2)} * 2. ), .04, 1. );` : "float roughnessFactor = roughness;")
        .replace("#include <normal_fragment_maps>", tx ? "vec3 mapN; mapN.xy = ( grain.xy * 2. - 1. ) * normalScale; mapN.z = sqrt( max( 0., 1. - dot( mapN.xy, mapN.xy ) ) ); normal = normalize( tbn * mapN );" : "")
        .replace("#include <lights_fragment_maps>", ECL).replace("#include <opaque_fragment>", "outgoingLight = clamp( outgoingLight, vec3( 0. ), vec3( 7. ) );\n#include <opaque_fragment>")
    }; m.customProgramCacheKey = () => "p" + !!tx + kb + !!lm + !!lum + !!ao; if (!clone) this._m[cle] = m; return m
  }
  _maille(e, buf, D0, ls) {
    const n = e.n, geo = this._geo(e, buf, D0); let m, mob = n.startsWith("D_")
    if (n == "SOL") { m = this._matSol(ls); const o = new T.Mesh(geo, m); o.receiveShadow = false; o.renderOrder = -1; this.monde.add(o); return }
    if (n.startsWith("E_")) m = this._plaque(n, geo)
    else if (n == "D_ecran") { m = new T.MeshStandardMaterial({ color: 0x050607, roughness: .12, metalness: 0, emissive: 0xffffff, emissiveIntensity: .9 }); this.ecran = m }
    else if (e.m == "led") { m = this.matiere("led", { clone: true, occ: .8 }); this._led(n, m) }
    else m = this.matiere(e.m, { lm: n == "G", lum: n == "P", occ: mob ? .82 : 1, clone: n == "D_tapis" })
    if (n.startsWith("D_piece")) { (this._pc ??= []).push([n, geo, m]); return }
    const o = new T.Mesh(geo, m); o.castShadow = e.m != "verre" && !n.startsWith("E_") && e.m != "led"; o.receiveShadow = true; o.name = n
    if (!mob) { o.matrixAutoUpdate = false; this.monde.add(o); return }
    let g = this.noeuds[n]; if (!g) { g = this.noeuds[n] = new T.Group; if (this.reperes[n]) { g.matrix.fromArray(this.reperes[n]); g.matrix.decompose(g.position, g.quaternion, g.scale) } g.userData.q0 = g.quaternion.clone(); g.userData.p0 = g.position.clone(); this.monde.add(g) } g.add(o)
    if (n == "D_tapis") this.tapis = m
  }
  _led(n, m) {
    const c = /h1|col_v|li|lq|l_run|l_stat|l_pwr|l_24v|l_ihm/.test(n) ? "v" : /h2|col_r|l_err/.test(n) ? "r" : /h3|col_o/.test(n) ? "o" : n == "D_anneau" ? "w" : /1S|l_rel|ev|B\d/.test(n) ? "o" : "v", k = LED[c], gros = /h\d$|col_/.test(n)
    m.color.setRGB(...k.map(x => gros ? .05 + x * .42 : .03 + x * .13)); m.roughness = gros ? .18 : .3; m.emissive = new T.Color(...k); m.emissiveIntensity = 0; this.leds[n.slice(2)] = { m, v: 0, but: 0, f: gros ? 2.6 : n == "D_anneau" ? 1.7 : 5.5 }
  }
  _plaque(n, geo) {
    const p = geo.attributes.position, uv = geo.attributes.uv, a = new T.Vector3, b = new T.Vector3; let W = .02, H = .02
    for (let i = 0; i < p.count; i++) for (let j = 0; j < i; j++) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, j); const d = a.distanceTo(b), du = Math.abs(uv.getX(i) - uv.getX(j)), dv = Math.abs(uv.getY(i) - uv.getY(j)); if (du > .9 && dv < .1) W = d; if (dv > .9 && du < .1) H = d }
    const k = Math.min(14000, 1024 / W, 1024 / H), c = document.createElement("canvas"); c.width = Math.max(16, W * k); c.height = Math.max(16, H * k); PLAQUES[n]?.(c.getContext("2d"), c.width, c.height)
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const m = this.matiere("etiquette", { clone: true, occ: .75 }); m.color.set(0xffffff); m.map = t; if (/_au$|mano/.test(n)) { m.alphaTest = .5; const x = c.getContext("2d"); x.globalCompositeOperation = "destination-in"; x.beginPath(); x.arc(c.width / 2, c.height / 2, c.width / 2 - 1, 0, 7); x.fill() } m.polygonOffset = true; m.polygonOffsetFactor = -1; return m
  }
  _matSol(ls) {
    return new T.ShaderMaterial({ uniforms: this.uSol = { ls: { value: ls }, fond: { value: null }, beton: { value: this.tex.beton }, lmax: this.uni.uLmax, ref: { value: .86 } }, transparent: true, depthWrite: true,
      vertexShader: "attribute vec2 uv1; varying vec2 vU; varying vec3 vP; void main(){ vU=uv1; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",
      fragmentShader: `uniform sampler2D ls,fond,beton; uniform float lmax,ref; varying vec2 vU; varying vec3 vP;
        void main(){ vec3 d=normalize(vP-vec3(0.,1.25,.25)); vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,.5-asin(d.y)/3.14159265); vec3 f=textureLod(fond,u,0.).rgb; f*=f*8.;
        vec3 l=texture2D(ls,vU).rgb; l*=l*lmax; float r=length(vP.xz-vec2(.1,-.1)); float k=mix(clamp(dot(l,vec3(.333))/ref,0.,1.1),1.,smoothstep(1.7,2.45,r));
        float b=texture2D(beton,vP.xz*.55).g*.6+texture2D(beton,vP.zx*1.9).g*.4; gl_FragColor=vec4(f*k*mix(.62+.76*b,1.,smoothstep(1.2,3.,r)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }` })
  }
  _fond(fond) {
    fond.wrapS = T.RepeatWrapping; fond.generateMipmaps = false; fond.minFilter = T.LinearFilter; if (this.uSol) this.uSol.fond.value = fond
    const g = new T.BoxGeometry(30, 7.5, 26); g.translate(0, 3.75 - .002, 0); const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { fond: { value: fond } }, vertexShader: "varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",
      fragmentShader: `uniform sampler2D fond; varying vec3 vP; void main(){ vec3 d=normalize(vP-vec3(0.,1.25,.25)); vec3 f=textureLod(fond,vec2(atan(d.z,d.x)/6.2831853+.5,.5-asin(d.y)/3.14159265),0.).rgb; gl_FragColor=vec4(f*f*8.,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` }); const o = new T.Mesh(g, m); o.renderOrder = -2; o.frustumCulled = false; this.sc.add(this.fondM = o)
  }
  _lampes() {
    const l = this.cle = new T.DirectionalLight(0xfff1e0, 2.9); l.position.copy(b2t([-1.15, -1.55, 3.2])); l.target.position.set(0, 1.05, 0); this.sc.add(l, l.target); l.castShadow = true; const s = l.shadow; s.mapSize.setScalar([1024, 2048, 4096][this.q]); s.radius = 2.4; s.bias = -.0002; s.normalBias = .0012; const c = s.camera; c.left = -.82; c.right = .82; c.top = .82; c.bottom = -.78; c.near = 1.2; c.far = 4.2
    this.spot = []; for (const [n, k] of [["col_v", "v"], ["col_o", "o"], ["col_r", "r"]]) { const p = new T.PointLight(new T.Color(...LED[k]), 0, .9, 2); p.position.copy(b2t([.565, .20, 1.79])); this.sc.add(p); this.spot.push([n, p]) }
  }
  _pieces() {
    this.inst = []; const N = 40; for (const [n, geo, m] of this._pc) { const mm = new T.InstancedMesh(geo, m, N); mm.castShadow = mm.receiveShadow = true; mm.frustumCulled = false; mm.count = 0; this.monde.add(mm); this.inst.push([n == "D_piece" ? 0 : n == "D_piece_ok" ? 1 : 2, mm]) }
  }
  _effets() {
    const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }); const c = this.comp = new EffectComposer(this.r, rt); c.addPass(new RenderPass(this.sc, this.cam)); this.bloom = new UnrealBloomPass(new T.Vector2(256, 256), .20, .55, 1.6); c.addPass(this.bloom); c.addPass(new OutputPass)
  }
  taille() { const t = this.toile, L = t.clientWidth || 800, H = t.clientHeight || 500, dpr = Math.min(window.devicePixelRatio || 1, this.q >= 2 ? 2 : 1.25) * (this.echelle || 1); this.r.setPixelRatio(dpr); this.r.setSize(L, H, false); this.comp?.setPixelRatio(dpr); this.comp?.setSize(L, H); this.cam.aspect = L / H; this.cam.fov = L / H < 1.45 ? 2 * Math.atan(Math.tan(15.5 * Math.PI / 180) * 1.45 / (L / H)) * 180 / Math.PI : 31; this.cam.updateProjectionMatrix() }
  cadrer(n, vite) { const [p, v] = Array.isArray(n) ? n : VUES[n], a = b2t(p), b = b2t(v); if (vite) { this.cam.position.copy(a); this.ctl.target.copy(b); this.ctl.update(); return } this.anim = { t: 0, p0: this.cam.position.clone(), v0: this.ctl.target.clone(), a, b } }
  /** s : { pos, tapis, pieces:[{x,y,z,rx,ry,rz,ko}], led:{nom:0..1}, s1,s2,s3,au, bar } */
  etat(s) {
    const N = this.noeuds, d = (a, b) => Math.abs(a - b) > 1e-5; if (!this._e || d(this._e.pos, s.pos)) { N.D_tige.position.x = s.pos * .11; this.sale = true }
    if (!this._e || d(this._e.tapis, s.tapis)) { const r = this.tapis.normalMap; r.offset.x = -(s.tapis * r.repeat.x % 1); N.D_gal1 && (N.D_gal1.rotation.y = 0) }
    const enf = (n, v, h) => { const g = N[n]; if (!g) return; const k = g.userData.v ??= 0, b = k + (v - k) * .5; if (d(k, b)) { g.userData.v = b; const z = new T.Vector3(0, 0, 1).applyQuaternion(g.userData.q0); g.position.copy(g.userData.p0).addScaledVector(z, -b * h); this.sale = true } }; enf("D_s1", s.s1 ? 1 : 0, .0032); enf("D_s2", s.s2 ? 1 : 0, .0032); enf("D_au", s.au ? 1 : 0, .0050)
    const tourne = (n, a, k) => { const g = N[n]; if (!g) return; const v = g.userData.a ??= 0, b = v + (a - v) * k; if (d(v, b)) { g.userData.a = b; g.quaternion.copy(g.userData.q0).multiply(new T.Quaternion().setFromAxisAngle(n == "D_aiguille" ? new T.Vector3(0, 1, 0) : new T.Vector3(0, 0, 1), b)); this.sale = true } }; tourne("D_s3", s.s3 ? -.79 : .79, .35); tourne("D_aiguille", (-135 + s.bar * 27) * Math.PI / 180, .08)
    const c = [0, 0, 0], m = new T.Matrix4, q = new T.Quaternion, e = new T.Euler, u = new T.Vector3(1, 1, 1), l = s.pieces.map(p => [m.compose(new T.Vector3(p.x, p.y, p.z), q.setFromEuler(e.set(p.rx || 0, p.ry || 0, p.rz || 0)), u).clone(), p.ko]); let cl = ""
    for (const [k, mm] of this.inst) { let i = 0; for (const [x, ko] of l) if (k == 0 || (k == 2) == !!ko) mm.setMatrixAt(i++, x); if (mm.count != i) this.sale = true; mm.count = i; mm.instanceMatrix.needsUpdate = true } const sg = s.pieces.reduce((a, p) => a + p.x * 3.1 + p.y * 7.7 + p.z * 13.3 + (p.rx || 0), 0); if (d(sg, this._sg || 0)) this.sale = true; this._sg = sg
    for (const k in this.leds) { const L = this.leds[k], b = +(s.led[k] || 0); L.v += (b - L.v) * (b > L.v ? .75 : .45); L.m.emissiveIntensity = L.v * L.f } for (const [n, p] of this.spot) p.intensity = (this.leds[n]?.v || 0) * .05
    this._e = { pos: s.pos, tapis: s.tapis }
  }
  ecranSur(c) { if (!this.ecran) return; if (!this.ecran.emissiveMap) { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; this.ecran.emissiveMap = t; this.ecran.needsUpdate = true } this.ecran.emissiveMap.needsUpdate = true }
  _clics() {
    const t = this.toile, rc = new T.Raycaster, v = new T.Vector2, qui = e => { if (!this.noeuds.D_s1 || this.libre) return; const r = t.getBoundingClientRect(); v.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); rc.setFromCamera(v, this.cam); let best = null, bd = 1e9; for (const [n, R] of [["s1", .0185], ["s2", .0185], ["s3", .0195], ["au", .0270]]) { const g = this.noeuds["D_" + n], c = g.userData.p0.clone().applyMatrix4(ROT), d = rc.ray.distanceToPoint(c), D = c.distanceTo(this.cam.position); if (d < R + D * .004 && d < bd) { bd = d; best = n } } return best }
    const ihm = () => { if (this.libre) return null; const m = this.noeuds.D_ecran?.children[0]; if (!m) return null; const i = rc.intersectObject(m)[0]; return i?.uv ? [i.uv.x, 1 - i.uv.y] : null }
    let tenu = null; t.addEventListener("pointerdown", e => { const n = e.button == 0 && qui(e); if (!n) { const z = e.button == 0 && ihm(); if (z && this.surE(...z, true)) { tenu = "ecran"; this.ctl.enabled = false; t.setPointerCapture(e.pointerId); e.stopImmediatePropagation() } return } tenu = n; this.ctl.enabled = false; t.setPointerCapture(e.pointerId); this.sur(n, true); e.stopImmediatePropagation() }, { capture: true }); const fin = e => { if (!tenu) return; tenu == "ecran" ? this.surE(0, 0, false) : this.sur(tenu, false); tenu = null; this.ctl.enabled = true; e.stopImmediatePropagation() }; t.addEventListener("pointerup", fin, { capture: true }); t.addEventListener("pointercancel", fin, { capture: true }); t.addEventListener("pointermove", e => { if (!tenu && !e.buttons) t.style.cursor = qui(e) ? "pointer" : "grab" })
  }
  /** Machine trop lente : moins de pixels, puis sans halo ni ombres fines. */
  baisser() { if (this.allegerLibre?.()) return; this._n = (this._n || 0) + 1; if (this._n == 1) this.echelle = .8; else if (this._n == 2) { this.echelle = .66; if (this.bloom) this.bloom.enabled = false } else if (this._n == 3) { this.cle.shadow.mapSize.setScalar(1024); this.cle.shadow.map?.dispose(); this.cle.shadow.map = null; this.sale = true } else if (this._n == 4) this.echelle = .5; else return; this.taille() }
  ecranDe(p) { const v = b2t(p).project(this.cam); return [(v.x + 1) / 2 * this.toile.clientWidth, (1 - v.y) / 2 * this.toile.clientHeight, v.z] }
  rendre(dt = .016) {
    if (this.anim) { const a = this.anim; a.t = Math.min(1, a.t + dt / .9); const k = a.t * a.t * (3 - 2 * a.t); this.cam.position.lerpVectors(a.p0, a.a, k); this.ctl.target.lerpVectors(a.v0, a.b, k); if (a.t >= 1) this.anim = null } const g = this.ctl.target; const B = this.lim; g.x = Math.max(B[0][0], Math.min(B[0][1], g.x)); g.y = Math.max(B[1][0], Math.min(B[1][1], g.y)); g.z = Math.max(B[2][0], Math.min(B[2][1], g.z)); this.ctl.update()
    if (this.sale) { this.r.shadowMap.needsUpdate = true; this.sale = false } this.comp ? this.comp.render(dt) : this.r.render(this.sc, this.cam)
  }
}
