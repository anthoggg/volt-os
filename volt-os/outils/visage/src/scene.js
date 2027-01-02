// Le studio : lumières, fond, caméra.
import * as T from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"
export class Scene3 {
  constructor(c, o = {}) {
    const R = this.R = new T.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: !!o.photo, powerPreference: "high-performance" }); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = .78; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; this.S = new T.Scene; const p = new T.PMREMGenerator(R); this.S.environment = p.fromScene(new RoomEnvironment, .04).texture; this.S.environmentIntensity = .42
    this.cam = new T.PerspectiveCamera(20, 1, 5, 400); this.vise = new T.Vector3(0, -1.2, 0); this.orb = { a: 0, h: .02, d: 108 }; const L = (c, i, ...q) => { const l = new T.DirectionalLight(c, i); l.position.set(...q); this.S.add(l); return l }; this.cle = L("#fff1e2", 2.5, -34, 34, 52); this.cle.castShadow = true; const s = this.cle.shadow; s.mapSize.set(2048, 2048); Object.assign(s.camera, { left: -20, right: 20, top: 20, bottom: -24, near: 10, far: 140 }); s.bias = -.0006; s.normalBias = .09; s.radius = 5; L("#bcd2ff", .75, 44, 6, 30); this.contre = L("#dfe8ff", 2.2, 26, 26, -48); L("#ffd9bb", .7, -40, 10, -30); this.fond("#3b3c42")
  }
  fond(c) { this.S.background = null; const q = new T.Color(c), cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"), g = x.createRadialGradient(128, 110, 10, 128, 128, 190); g.addColorStop(0, "#" + q.clone().multiplyScalar(1.5).getHexString()); g.addColorStop(1, "#" + q.clone().multiplyScalar(.55).getHexString()); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; this.S.background = t }
  taille(l, h, dpr) { this.R.setPixelRatio(dpr || Math.min(2, devicePixelRatio || 1)); this.R.setSize(l, h, false); this.cam.aspect = l / h; const k = l / h; this.cam.fov = k < .8 ? 20 * Math.min(1.5, .8 / k) : 20; this.cam.updateProjectionMatrix() }
  rendre() { const { a, h, d } = this.orb, v = this.vise; this.cam.position.set(v.x + Math.sin(a) * Math.cos(h) * d, v.y + Math.sin(h) * d, v.z + Math.cos(a) * Math.cos(h) * d); this.cam.lookAt(v); this.R.render(this.S, this.cam) }
}
