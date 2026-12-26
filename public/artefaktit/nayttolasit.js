import * as THREE from "three"

/* ── Laitteet ───────────────────────────────────────────────
   fov = lävistäjä asteina. screen = virtuaalisen näytön etäisyys (m), jolla silmien kuvat osuvat päällekkäin. */
const DEVICES = {
  air2: { name: "XREAL Air 2 Pro", w: 1920, h: 1080, fov: 46, screen: 4, stereo: true },
  one: { name: "XREAL One", w: 1920, h: 1080, fov: 50, screen: 4, stereo: true },
  pro: { name: "XREAL One Pro", w: 1920, h: 1080, fov: 57, screen: 4, stereo: true },
  beast: { name: "VITURE Beast", w: 1920, h: 1200, fov: 58, screen: 4, stereo: true },
  meta: { name: "Meta Ray-Ban Display", w: 600, h: 600, fov: 20, screen: 4, stereo: false },
}
const THINGS = [
  { id: "teekannu-aamu", name: "Aamu", kind: "Teekannu", price: "74,00 €", height: 0.23, lit: "#fff1c4" },
  { id: "usva-muki", name: "Usva", kind: "Muki", price: "18,90 €", height: 0.095, lit: "#cfe0ff" },
  { id: "poytavalaisin-tatti", name: "Tatti", kind: "Pöytävalaisin", price: "139,00 €", height: 0.32, lit: "#ffd9a0" },
  { id: "vesikarahvi-kaste", name: "Kaste", kind: "Vesikarahvi ja lasi", price: "39,50 €", height: 0.26, lit: "#c4f3ee" },
  { id: "jakkara-kolmijalka", name: "Kolmi", kind: "Jakkara", price: "98,00 €", height: 0.45, lit: "#ffe0c0" },
]
const READING = [14, 18, 22, 24, 28, 32, 40]
const EYES = 0.063
const COMFORT = 1 // astetta
const FONT = '"Atkinson Hyperlegible Next", system-ui, sans-serif'
const RAD = Math.PI / 180
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
const $ = (id) => document.getElementById(id)
const fi = (x, d = 1) => x.toFixed(d).replace(".", ",")

const store = {
  get() { try { return JSON.parse(localStorage.getItem("nayttolasit") ?? "{}") } catch { return {} } },
  set(patch) { try { localStorage.setItem("nayttolasit", JSON.stringify({ ...store.get(), ...patch })) } catch { /* yksityinen selaus */ } },
}
const saved = store.get()
const S = {
  device: DEVICES[saved.device] ? saved.device : "air2",
  scene: "shop", level: 1, index: 0, turn: 0, cart: 0, added: false,
  anchor: saved.anchor ?? true, dim: saved.dim ?? 55, output: "sim",
  line: 3, dioptre: 0.4, yaw: 0, pitch: 0,
}
const results = saved.results ?? {}

const dev = () => DEVICES[S.device]
/** Pikseliä radiaania kohti kuvan keskellä */
const focal = (d = dev()) => Math.hypot(d.w, d.h) / 2 / Math.tan((d.fov / 2) * RAD)
const ppd = () => focal() * RAD
const disparity = (z) => (EYES * (1 / z - 1 / dev().screen)) / RAD

/* ── Piirto ─────────────────────────────────────────────── */
const canvas = $("view")
const stage = $("stage")
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
renderer.setPixelRatio(1)
renderer.autoClear = false
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFShadowMap

function studio() {
  const s = new THREE.Scene()
  s.background = new THREE.Color(0.16, 0.17, 0.2)
  const panel = (x, y, z, w, h, p) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(p, p, p), side: THREE.DoubleSide }))
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m)
  }
  panel(-5, 4, 3, 3, 5, 9); panel(6, 2, 1, 1.5, 6, 6); panel(0, 7, 0, 7, 7, 2.5)
  const g = new THREE.PMREMGenerator(renderer)
  const t = g.fromScene(s, 0.03).texture
  g.dispose()
  return t
}
const env = studio()

const bytes = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0)).buffer
function model(id) {
  const group = new THREE.Group()
  for (const p of MODELS[id].parts) {
    const g = new THREE.BufferGeometry()
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(bytes(p.pos)), 3))
    g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(bytes(p.nor)), 3, true))
    if (p.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(bytes(p.uv)), 2))
    g.setIndex(new THREE.BufferAttribute(p.wide ? new Uint32Array(bytes(p.idx)) : new Uint16Array(bytes(p.idx)), 1))
    let m
    if (p.kind === "glass" || p.kind === "water") {
      m = new THREE.MeshPhysicalMaterial({ color: p.kind === "glass" ? "#e9fbff" : "#8fd8ee", transparent: true, opacity: p.kind === "glass" ? 0.28 : 0.5, roughness: 0.02, envMapIntensity: 2.6, side: THREE.DoubleSide, depthWrite: false })
    } else if (p.kind === "glow") {
      m = new THREE.MeshStandardMaterial({ color: "#ffe2b8", emissive: "#ffa843", emissiveIntensity: 2.4 })
    } else {
      m = new THREE.MeshStandardMaterial({ roughness: p.rough ?? 0.8, metalness: p.metal ?? 0 })
      if (p.map) {
        const t = new THREE.TextureLoader().load(p.map, () => { roomDirty = true; wake() })
        t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 8
        m.map = t
      }
    }
    const mesh = new THREE.Mesh(g, m)
    mesh.castShadow = mesh.receiveShadow = p.kind === "solid"
    group.add(mesh)
  }
  return group
}

/* ── Huone, jota lasien läpi katsotaan. Silmä on origossa, lattia 1,25 m alempana. */
const room = new THREE.Scene()
const roomCam = new THREE.PerspectiveCamera(50, 1, 0.1, 60)
let roomDirty = true
{
  const FLOOR = -1.25, BACK = -4.6
  room.environment = env
  room.environmentIntensity = 0.5
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, ...o })
  const box = (w, h, d, x, y, z, m) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
    b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; room.add(b); return b
  }
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h
    draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t
  }
  const boards = paint(1024, 1024, (x) => {
    for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) {
      x.fillStyle = ["#b98a5e", "#c2946a", "#b0825a", "#c99c70"][(i * 3 + j * 5) % 4]
      x.fillRect(i * 128, ((j * 420 + i * 170) % 1024) - 20, 126, 420)
      x.fillRect(i * 128, ((j * 420 + i * 170) % 1024) - 1044, 126, 420)
    }
    x.fillStyle = "#8a6242"; for (let i = 0; i < 8; i++) x.fillRect(i * 128 + 126, 0, 2, 1024)
  })
  boards.wrapS = boards.wrapT = THREE.RepeatWrapping; boards.repeat.set(5, 4)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), mat("#ffffff", { map: boards, roughness: 0.7 }))
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, FLOOR, -1.5); floor.receiveShadow = true; room.add(floor)

  // Seinä, jossa on ikkuna-aukko
  const wall = mat("#cf9c84")
  const W = { x0: -2.55, x1: -0.95, y0: -0.25, y1: 1.15 }
  box(6 + W.x0, 3.4, 0.2, (W.x0 - 6) / 2, 0.45, BACK - 0.1, wall)
  box(6 - W.x1, 3.4, 0.2, (6 + W.x1) / 2, 0.45, BACK - 0.1, wall)
  box(W.x1 - W.x0, W.y0 - FLOOR, 0.2, (W.x0 + W.x1) / 2, (W.y0 + FLOOR) / 2, BACK - 0.1, wall)
  box(W.x1 - W.x0, 2.15 - W.y1, 0.2, (W.x0 + W.x1) / 2, (2.15 + W.y1) / 2, BACK - 0.1, wall)
  const left = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.4), wall); left.rotation.y = Math.PI / 2; left.position.set(-3.9, 0.45, -0.5); room.add(left)
  const view = paint(512, 448, (x) => {
    const s = x.createLinearGradient(0, 0, 0, 300); s.addColorStop(0, "#8fc4ea"); s.addColorStop(1, "#f6e6cf"); x.fillStyle = s; x.fillRect(0, 0, 512, 448)
    const hill = (y, a, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, 448); for (let i = 0; i <= 512; i += 8) x.lineTo(i, y + Math.sin(i / 90 + a) * 16 + Math.sin(i / 23 + a * 3) * 5); x.lineTo(512, 448); x.fill() }
    hill(270, 0, "#8fb0a8"); hill(310, 2, "#547f6a"); x.fillStyle = "#bcd6de"; x.fillRect(0, 350, 512, 98)
    hill(405, 4, "#2f5a41")
    for (const [i, h] of [[60, 150], [96, 120], [410, 180], [452, 130]]) { x.fillStyle = "#2b5140"; x.beginPath(); x.moveTo(i, 410 - h); x.lineTo(i - 24, 420); x.lineTo(i + 24, 420); x.fill() }
  })
  const out = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.2), new THREE.MeshBasicMaterial({ map: view, color: new THREE.Color(1.5, 1.5, 1.5) }))
  out.position.set((W.x0 + W.x1) / 2, 0.45, BACK - 0.7); room.add(out)
  const frame = mat("#f3ece0", { roughness: 0.6 })
  const cx = (W.x0 + W.x1) / 2, cy = (W.y0 + W.y1) / 2
  box(0.07, W.y1 - W.y0, 0.1, W.x0 + 0.03, cy, BACK, frame); box(0.07, W.y1 - W.y0, 0.1, W.x1 - 0.03, cy, BACK, frame)
  box(W.x1 - W.x0, 0.07, 0.1, cx, W.y1 - 0.03, BACK, frame); box(W.x1 - W.x0 + 0.16, 0.05, 0.3, cx, W.y0, BACK + 0.05, frame)
  box(0.045, W.y1 - W.y0, 0.06, cx, cy, BACK, frame)
  box(12, 0.12, 0.03, 0, FLOOR + 0.06, BACK + 0.015, frame)

  // Lipasto ja esineet oikeassa koossa
  const teal = mat("#1f5f63", { roughness: 0.55 })
  box(1.9, 0.52, 0.45, 0.95, FLOOR + 0.42, -4.2, teal)
  for (const x of [0.33, 0.95, 1.57]) { box(0.58, 0.42, 0.02, x, FLOOR + 0.42, -3.97, mat("#27737a", { roughness: 0.5 })); box(0.12, 0.018, 0.03, x, FLOOR + 0.55, -3.95, mat("#e0b04c", { metalness: 0.8, roughness: 0.3 })) }
  for (const x of [0.12, 1.78]) box(0.05, 0.16, 0.35, x, FLOOR + 0.08, -4.2, mat("#7c5233"))
  const put = (id, h, x, y, z, turn = 0) => { const m = model(id); m.scale.setScalar(h / MODELS[id].top); m.position.set(x, y, z); m.rotation.y = turn; room.add(m) }
  const TOP = FLOOR + 0.68
  put("poytavalaisin-tatti", 0.32, 1.6, TOP, -4.2)
  put("ruukku-savi", 0.34, 0.28, TOP, -4.2)
  put("teekannu-aamu", 0.23, 0.95, TOP, -4.15, 0.6)
  put("jakkara-kolmijalka", 0.45, -0.65, FLOOR, -3.5, 0.4)
  const print = paint(256, 340, (x) => { x.fillStyle = "#f7efe0"; x.fillRect(0, 0, 256, 340); x.fillStyle = "#1f5f63"; x.beginPath(); x.arc(128, 130, 74, 0, 7); x.fill(); x.fillStyle = "#e9a13b"; x.fillRect(54, 190, 148, 96) })
  const art = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.8), mat("#ffffff", { map: print })); art.position.set(2.3, 0.42, BACK + 0.03); room.add(art)
  const rug = new THREE.Mesh(new THREE.CircleGeometry(1.25, 64), mat("#e8d9bd")); rug.rotation.x = -Math.PI / 2; rug.scale.x = 1.5; rug.position.set(0.1, FLOOR + 0.008, -2.7); rug.receiveShadow = true; room.add(rug)

  const sun = new THREE.DirectionalLight("#fff0d8", 3)
  sun.position.set(-3, 3.2, 1.5); sun.target.position.set(0.4, -1, -4); sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 3, bottom: -3, near: 0.5, far: 12 })
  const lamp = new THREE.PointLight("#ffc88a", 0.8, 3); lamp.position.set(1.6, TOP + 0.3, -3.95)
  room.add(sun, sun.target, new THREE.HemisphereLight("#dfeaff", "#a0694a", 0.9), lamp)
}

/* ── Lasien näyttämä valo. Musta = ei valoa = läpinäkyvä. */
const ui = new THREE.Scene()
ui.environment = env
ui.environmentIntensity = 0.75
{
  const key = new THREE.DirectionalLight("#ffffff", 2.6); key.position.set(-2, 3, 3)
  const rim = new THREE.DirectionalLight("#bcd4ff", 2); rim.position.set(3, 1.5, -4); rim.target.position.set(0, 0, -3)
  ui.add(key, rim, rim.target)
}
const uiCam = new THREE.PerspectiveCamera(30, 1, 0.05, 80)
const stereo = new THREE.StereoCamera()
stereo.eyeSep = EYES

/** Paikka kuvassa: pikselit keskeltä oikealle ja alas, etäisyys metreinä */
const place = (o, x, y, z) => o.set((x * z) / focal(), (-y * z) / focal(), -z)

const haloTexture = (() => {
  const c = document.createElement("canvas"); c.width = c.height = 256
  const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128)
  for (const [o, a] of [[0, 0.32], [0.62, 0.12], [0.74, 0.22], [0.78, 1], [0.81, 0.24], [1, 0]]) g.addColorStop(o, `rgba(255,255,255,${a})`)
  x.fillStyle = g; x.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(c)
})()
const things = THINGS.map((t) => {
  const root = new THREE.Group(), body = model(t.id), m = MODELS[t.id]
  body.traverse((o) => { o.castShadow = o.receiveShadow = false })
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: haloTexture, color: t.lit, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
  // Hieman katsojaan päin, jotta kehä erottuu myös silmien korkeudella
  halo.rotation.x = -Math.PI / 2 + 0.16
  halo.scale.setScalar(m.wide * 3.1)
  root.add(halo, body); root.visible = false; ui.add(root)
  return { ...t, root, body, halo, top: m.top, now: null }
})

/* Teksti piirretään samaan tilaan esineiden kanssa, jotta se saa oikean syvyyden kummallekin silmälle */
const labels = new THREE.Group(); ui.add(labels)
/** runs: [{ t, deg, w, a }] riveittäin. Koko annetaan asteina, joten se on sama kaikissa laseissa. */
function label(runs, x, y, z, { align = "left", pill = null } = {}) {
  const k = 2, px = (r) => r.px ?? r.deg * ppd()
  const c = document.createElement("canvas"), g = c.getContext("2d")
  const font = (r) => `${r.w ?? 500} ${px(r) * k}px ${FONT}`
  const pad = pill ? px(runs[0]) * 0.7 : 4
  let w = 0, h = 0
  for (const r of runs) { g.font = font(r); w = Math.max(w, g.measureText(r.t).width / k); h += px(r) * 1.3 }
  w += pad * 2; h += pill ? pad : 4
  c.width = Math.ceil(w * k); c.height = Math.ceil(h * k)
  if (pill) {
    g.beginPath(); g.roundRect(3, 3, c.width - 6, c.height - 6, c.height / 2)
    if (pill === "on") { g.fillStyle = "#fff"; g.fill() } else { g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 5; g.stroke() }
  }
  g.textBaseline = "middle"
  let cy = (pill ? pad / 2 : 2) * k
  for (const r of runs) {
    g.font = font(r); g.fillStyle = pill === "on" ? "#000" : `rgba(255,255,255,${r.a ?? 1})`
    const tw = g.measureText(r.t).width
    g.fillText(r.t, align === "center" ? (c.width - tw) / 2 : pad * k, cy + px(r) * 0.65 * k)
    cy += px(r) * 1.3 * k
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  const m = new THREE.Mesh(new THREE.PlaneGeometry((w * z) / focal(), (h * z) / focal()), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }))
  m.renderOrder = 5
  place(m.position, align === "center" ? x : x + w / 2, y + h / 2, z)
  labels.add(m)
  return { w, h }
}

/* ── Asettelu ───────────────────────────────────────────── */
const small = () => dev().w === dev().h
let targets = new Map()

function layout() {
  for (const m of [...labels.children]) { m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); labels.remove(m) }
  targets = new Map()
  const D = ppd(), { w: W, h: H } = dev(), n = things.length, t = things[S.index]
  const put = (i, x, y, z, deg, glow) => targets.set(i, { x, y, z, size: (deg * D * z) / focal() / Math.max(things[i].top, 1), glow })
  const say = []

  if (S.scene === "shop" && S.level === 0) {
    // Vilkaisu: alareunassa, huone jää vapaaksi
    const y = H / 2 - 1.6 * D
    if (small()) { put(S.index, -4.4 * D, y + 0.5 * D, 3, 2.4, 0.5); label([{ t: `${t.kind} ${t.name}`, deg: 0.67, w: 600 }, { t: t.price, deg: 0.67, a: 0.85 }], -2.6 * D, y - 1 * D, 3.4) }
    else { put(S.index, -3.6 * D, y + 0.4 * D, 3, 3, 0.5); label([{ t: `${t.kind} ${t.name}`, deg: 0.76, w: 600 }, { t: t.price, deg: 0.76, a: 0.85 }], -1.3 * D, y - 1.3 * D, 3.4) }
    say.push(`Vilkaisu: ${t.kind} ${t.name}, ${t.price}`)
  }

  if (S.scene === "shop" && S.level === 1) {
    const s = small()
    for (let i = 0; i < n; i++) {
      const d = ((i - S.index + n + 2) % n) - 2, a = Math.abs(d)
      if (s && a > 1) continue
      const x = Math.sign(d) * (s ? 5.4 : a === 1 ? 9.6 : 16.2) * D
      put(i, x, (s ? [1.6, 0.6][a] : [3.6, 1.6, 0.4][a]) * D, [2.4, 3.6, 5][a], (s ? [6, 2.4] : [9, 5, 3.4])[a], a ? 0.18 : 1)
    }
    const y = (s ? 3.3 : 5.4) * D
    label([{ t: t.name, deg: s ? 1.1 : 1.5, w: 700 }, { t: `${t.kind}, ${t.price}`, deg: 0.72 }], 0, y, 3, { align: "center" })
    if (S.cart) label([{ t: `Korissa ${S.cart}`, deg: 0.6, a: 0.9 }], 0, y + (s ? 2.4 : 3.1) * D, 3, { align: "center" })
    say.push(`Selaus: ${t.kind} ${t.name}, ${t.price}`)
  }

  if (S.scene === "shop" && S.level === 2) {
    const s = small(), deg = s ? 5.6 : 12, z = 2.2
    put(S.index, s ? 0 : -7.6 * D, (s ? -0.6 : 5) * D, z, deg, 1)
    const zoom = ((deg * D * z) / focal() / Math.max(t.top, 1)) * t.top / t.height
    const scale = zoom < 1 ? `näkyy pienennettynä, 1:${fi(1 / zoom)}` : `näkyy ${fi(zoom)}-kertaisena`
    const runs = [{ t: t.name, deg: s ? 1.1 : 1.6, w: 700 }, { t: `${t.kind}, ${t.price}`, deg: s ? 0.67 : 0.8 }]
    const real = `Korkeus ${fi(t.height * 100, t.height < 0.1 ? 1 : 0)} cm`
    if (s) {
      const b = label(runs, 0, 0.5 * D, 2.8, { align: "center" })
      label([{ t: `${real}, ${scale}`, deg: 0.52, a: 0.85 }], 0, 0.5 * D + b.h, 2.8, { align: "center" })
      label([{ t: S.added ? "Lisätty koriin" : "Lisää koriin", deg: 0.67, w: 600 }], -2.6 * D, 4.4 * D, 2.8, { pill: "on" })
    } else {
      const x = 1.6 * D
      const b = label([...runs, { t: " ", deg: 0.3 }, { t: real, deg: 0.67, a: 0.9 }, { t: scale[0].toUpperCase() + scale.slice(1), deg: 0.67, a: 0.9 }], x, -4.4 * D, 2.8)
      label([{ t: S.added ? "Lisätty koriin" : "Lisää koriin", deg: 0.76, w: 600 }], x, -4.4 * D + b.h + 0.9 * D, 2.8, { pill: "on" })
    }
    say.push(`Tarkastelu: ${t.kind} ${t.name}, ${t.price}. ${real}, ${scale}. ${S.added ? "Lisätty koriin." : ""}`)
  }

  if (S.scene === "read") {
    const lines = small() ? READING.slice(0, 6) : READING
    S.line = Math.min(S.line, lines.length - 1)
    let y = -(small() ? 4.6 : 6.2) * D
    lines.forEach((px, i) => {
      const on = i === S.line, x = small() ? -6 * D : -9 * D
      if (on) label([{ t: "›", px: Math.max(px, 24), w: 700 }], x - 0.9 * D, y - 0.1 * D, dev().screen)
      const b = label([{ t: small() ? `${px} px: jakkara 98 €` : `${px} px: kolmijalkainen jakkara, vahattu saarni, 98,00 €`, px, w: 500, a: on ? 1 : 0.8 }], x, y, dev().screen)
      y += b.h + (small() ? 0.55 : 0.75) * D
    })
    say.push(`Lukutesti: valittu ${lines[S.line]} pikseliä, ${fi(lines[S.line] / D, 2)} astetta`)
  }

  if (S.scene === "depth") {
    const z = 1 / S.dioptre, a = disparity(z), big = small() ? 5 : 9
    put(0, 0, 2.6 * D, z, big, 1)
    const state = Math.abs(a) <= COMFORT ? "Mukavalla alueella" : "Mukavan alueen ulkopuolella"
    label([{ t: `${fi(z)} m`, deg: 1.5, w: 700 }, { t: dev().stereo ? `${state}, ${fi(Math.abs(a))}°` : "Ei syvyyttä: kuva vain toisessa silmässä", deg: small() ? 0.52 : 0.76 }], 0, 3.9 * D, z, { align: "center" })
    say.push(`Syvyystesti: ${fi(z)} metriä, ero silmien välillä ${fi(Math.abs(a))} astetta. ${state}.`)
  }

  things.forEach((o, i) => {
    const target = targets.get(i)
    if (target && !o.now) o.now = { ...target, size: target.size * 0.6, glow: 0 }
    if (!target) o.now = null
    if (calm && target) o.now = { ...target }
  })
  $("say").textContent = say.join(" ")
  drawControls()
  wake()
}

/* ── Ohjaus: neljä suuntaa ja valinta. Samat viisi käskyä tulevat Metan rannekkeesta, näppäimistöstä ja puhelimesta. */
function act(key) {
  const step = key === "left" ? -1 : key === "right" ? 1 : 0
  if (S.scene === "shop") {
    if (step && S.level < 2) S.index = (S.index + step + things.length) % things.length
    if (step && S.level === 2) S.turn += step * (Math.PI / 6)
    if (key === "down") S.level = Math.max(0, S.level - 1)
    if (key === "up" || key === "enter") {
      if (S.level < 2) { S.level++; S.turn = 0 } else if (key === "enter") { S.cart++; S.added = true }
    }
    if (key !== "enter" || S.level < 2) S.added = false
  } else if (S.scene === "read") {
    if (key === "up" || key === "left") S.line = Math.max(0, S.line - 1)
    if (key === "down" || key === "right") S.line = Math.min((small() ? 6 : 7) - 1, S.line + 1)
    if (key === "enter") save("read", `${READING[S.line]} px = ${fi(READING[S.line] / ppd(), 2)}°`)
  } else {
    // Askel dioptrioina, jolloin silmien tekemä työ kasvaa tasaisesti
    if (key === "up" || key === "left") S.dioptre = Math.min(1.5, S.dioptre + 0.05)
    if (key === "down" || key === "right") S.dioptre = Math.max(0.05, S.dioptre - 0.05)
    if (key === "enter") save("depth", `${fi(1 / S.dioptre)} m = ${fi(Math.abs(disparity(1 / S.dioptre)))}°`)
  }
  layout()
}
function save(key, value) {
  results[key] = `${value} (${dev().name}${S.output === "glasses" ? ", laseissa" : ", simulaattorissa"})`
  store.set({ results }); drawResults()
}
function drawResults() {
  $("r-read").textContent = results.read ?? "Ei vielä testattu"
  $("r-depth").textContent = results.depth ?? "Ei vielä testattu"
}
const KEYS = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", Enter: "enter" }
addEventListener("keydown", (e) => {
  const full = document.fullscreenElement === stage
  if (!KEYS[e.key] || (!full && document.activeElement !== stage)) return
  e.preventDefault(); act(KEYS[e.key])
})
document.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => act(b.dataset.act)))

let drag = null
stage.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, yaw: S.yaw, pitch: S.pitch, moved: false } })
addEventListener("pointermove", (e) => {
  if (!drag || S.output !== "sim") return
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y
  if (Math.hypot(dx, dy) > 6) drag.moved = true
  const k = (roomCam.fov * RAD) / stage.clientHeight
  S.yaw = THREE.MathUtils.clamp(drag.yaw + dx * k, -0.5, 0.5)
  if (e.pointerType === "mouse") S.pitch = THREE.MathUtils.clamp(drag.pitch + dy * k, -0.22, 0.2)
  roomDirty = true; wake()
})
addEventListener("pointerup", (e) => {
  if (!drag) return
  const tap = !drag.moved; drag = null
  if (!tap || !stage.contains(e.target)) return
  const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width
  // Puhelin ohjaimena: laidoista vaihdetaan, keskeltä valitaan
  act(x < 0.3 ? "left" : x > 0.7 ? "right" : "enter")
})
addEventListener("pointercancel", () => { drag = null })

/* ── Säätimet ───────────────────────────────────────────── */
const HINTS = {
  shop: ["← → vaihtaa esinettä. Enter tuo lähemmäs, ↓ vie takaisin.", "← → vaihtaa esinettä. Enter tuo lähemmäs, ↓ jättää vain vilkaisun.", "← → kääntää esinettä. Enter lisää koriin, ↓ vie takaisin."],
  read: "↑ ↓ valitsee rivin. Paina Enter pienimmällä rivillä, jonka luet vaivatta.",
  depth: "↑ tuo lähemmäs, ↓ vie kauemmas. Paina Enter lähimmällä etäisyydellä, joka tuntuu vielä mukavalta.",
}
function drawControls() {
  $("device").value = S.device
  document.querySelectorAll("[data-scene]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.scene === S.scene))
  document.querySelectorAll("[data-anchor]").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.anchor === "room") === S.anchor))
  $("dim").value = S.dim
  $("hint").textContent = S.scene === "shop" ? HINTS.shop[S.level] : HINTS[S.scene]
  $("sbs").disabled = !dev().stereo
  $("ghost").hidden = S.scene !== "depth" || !dev().stereo
}
$("device").addEventListener("change", (e) => { S.device = e.target.value; store.set({ device: S.device }); things.forEach((t) => (t.now = null)); roomDirty = true; layout() })
document.querySelectorAll("[data-scene]").forEach((b) => b.addEventListener("click", () => { S.scene = b.dataset.scene; layout() }))
document.querySelectorAll("[data-anchor]").forEach((b) => b.addEventListener("click", () => { S.anchor = b.dataset.anchor === "room"; store.set({ anchor: S.anchor }); layout() }))
$("dim").addEventListener("input", (e) => { S.dim = +e.target.value; store.set({ dim: S.dim }); wake() })

async function open(output) {
  try { await stage.requestFullscreen(); S.output = output; stage.focus(); layout() }
  catch { $("full-error").hidden = false }
}
$("sbs").addEventListener("click", () => open("glasses"))
$("flat").addEventListener("click", () => open("flat"))
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) { S.output = "sim"; roomDirty = true; layout() } })
$("copy").addEventListener("click", async () => {
  const text = `Pienin luettava teksti: ${$("r-read").textContent}\nLähin mukava etäisyys: ${$("r-depth").textContent}`
  try { await navigator.clipboard.writeText(text); $("copy").textContent = "Kopioitu" } catch { $("copy").textContent = "Kopiointi ei onnistunut" }
  setTimeout(() => { $("copy").textContent = "Kopioi tulokset" }, 1800)
})

/* ── Yhdistäminen: huoneen valo lasien läpi + näytön valo ── */
const target = () => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })
const rtRoom = target(), rtA = target(), rtB = target()
const mix = new THREE.ShaderMaterial({
  uniforms: { room: { value: rtRoom.texture }, a: { value: rtA.texture }, b: { value: rtB.texture }, rect: { value: new THREE.Vector4() }, pass: { value: 1 }, two: { value: 0 }, px: { value: new THREE.Vector2() } },
  vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",
  fragmentShader: `
    uniform sampler2D room, a, b; uniform vec4 rect; uniform float pass, two; uniform vec2 px; varying vec2 v;
    void main(){
      vec3 c = texture2D(room, v).rgb * pass;
      vec2 q = (v - rect.xy) / rect.zw;
      if (all(greaterThan(q, vec2(0.))) && all(lessThan(q, vec2(1.)))) {
        vec3 l = texture2D(a, q).rgb;
        if (two > .5) l = (l + texture2D(b, q).rgb) * .5;
        c += l;
      }
      // Kuva-alan kulmamerkit
      vec2 e = min(abs(v - rect.xy), abs(v - rect.xy - rect.zw)) / px;
      vec2 inside = step(rect.xy - px * 2., v) * step(v, rect.xy + rect.zw + px * 2.);
      float corner = inside.x * inside.y * (step(e.x, 1.5) * step(e.y, 22.) + step(e.y, 1.5) * step(e.x, 22.));
      c = mix(c, vec3(1.), clamp(corner, 0., 1.) * .8);
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  depthTest: false, depthWrite: false,
})
const flatScene = new THREE.Scene(); flatScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mix))
flatScene.children[0].frustumCulled = false
const flatCam = new THREE.Camera()

function aim() {
  const d = dev()
  uiCam.fov = (2 * Math.atan(d.h / 2 / focal())) / RAD
  uiCam.aspect = d.w / d.h
  uiCam.focus = d.screen
  // Huoneeseen kiinnitetty kuva ei seuraa päätä
  uiCam.rotation.set(S.output === "sim" && S.anchor ? S.pitch : 0, S.output === "sim" && S.anchor ? S.yaw : 0, 0, "YXZ")
  uiCam.updateProjectionMatrix(); uiCam.updateMatrixWorld(true)
  stereo.update(uiCam)
}

let frame = 0, last = 0
function wake() { if (!frame) { last = 0; frame = requestAnimationFrame(tick) } }
function tick(now) {
  frame = 0
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016
  last = now
  const k = calm ? 1 : 1 - Math.exp(-8 * dt)
  let moving = false
  const ease = (o, key, to) => { const d = to - o[key]; if (Math.abs(d) > 0.0015 * Math.max(1, Math.abs(to))) moving = true; o[key] += d * k }
  things.forEach((t, i) => {
    const to = targets.get(i)
    t.root.visible = !!to
    if (!to) return
    for (const key of ["x", "y", "z", "size", "glow"]) ease(t.now, key, to[key])
    place(t.root.position, t.now.x, t.now.y, t.now.z)
    t.root.scale.setScalar(t.now.size)
    t.halo.material.opacity = t.now.glow
    const base = -0.35 + (S.scene === "shop" && S.level === 2 && i === S.index ? S.turn : 0)
    t.angle ??= { v: base }
    ease(t.angle, "v", base)
    t.body.rotation.y = t.angle.v
  })
  draw()
  if (moving) frame = requestAnimationFrame(tick)
  else last = 0
}

function draw() {
  const ratio = Math.min(devicePixelRatio, 2)
  const w = Math.max(2, Math.round(stage.clientWidth * ratio)), h = Math.max(2, Math.round(stage.clientHeight * ratio))
  if (canvas.width !== w || canvas.height !== h) { renderer.setSize(w, h, false); roomDirty = true }
  aim()
  renderer.toneMapping = THREE.NeutralToneMapping
  if (S.output !== "sim") {
    // Laseille: musta tausta, ei huonetta. Kummallekin silmälle oma puolikas.
    renderer.setRenderTarget(null); renderer.setScissorTest(false); renderer.setClearColor(0, 1); renderer.clear()
    if (S.output === "glasses") {
      const half = Math.floor(w / 2)
      renderer.setScissorTest(true)
      for (const [x, cam] of [[0, stereo.cameraL], [half, stereo.cameraR]]) { renderer.setViewport(x, 0, half, h); renderer.setScissor(x, 0, half, h); renderer.render(ui, cam) }
      renderer.setScissorTest(false)
    } else {
      const s = Math.min(w / dev().w, h / dev().h), vw = Math.round(dev().w * s), vh = Math.round(dev().h * s)
      renderer.setViewport((w - vw) >> 1, (h - vh) >> 1, vw, vh); renderer.render(ui, uiCam)
    }
    return
  }
  // Lasien kuva-ala sovitetaan ruutuun, ja huone näytetään samassa mittakaavassa
  const d = dev(), narrow = stage.clientWidth < 620
  let fw = w * (small() ? (narrow ? 0.72 : 0.4) : narrow ? 0.94 : 0.7), fh = (fw * d.h) / d.w
  const most = h * 0.9
  if (fh > most) { fw *= most / fh; fh = most }
  roomCam.fov = (2 * Math.atan((d.h / 2 / focal()) * (h / fh))) / RAD
  roomCam.aspect = w / h; roomCam.rotation.set(S.pitch, S.yaw, 0, "YXZ"); roomCam.updateProjectionMatrix()
  if (roomDirty) {
    rtRoom.setSize(w, h); renderer.setRenderTarget(rtRoom); renderer.setClearColor(0, 1); renderer.clear(); renderer.render(room, roomCam); roomDirty = false
  }
  const two = S.scene === "depth" && d.stereo
  const rw = Math.round(fw), rh = Math.round(fh)
  for (const [rt, cam] of two ? [[rtA, stereo.cameraL], [rtB, stereo.cameraR]] : [[rtA, uiCam]]) {
    if (rt.width !== rw || rt.height !== rh) rt.setSize(rw, rh)
    renderer.setRenderTarget(rt); renderer.setClearColor(0, 1); renderer.clear(); renderer.render(ui, cam)
  }
  renderer.setRenderTarget(null)
  const u = mix.uniforms
  u.rect.value.set((w - fw) / 2 / w, (h - fh) / 2 / h, fw / w, fh / h)
  u.pass.value = 1 - S.dim / 100; u.two.value = two ? 1 : 0; u.px.value.set(ratio / w, ratio / h)
  renderer.setViewport(0, 0, w, h); renderer.clear(); renderer.render(flatScene, flatCam)
}

const watch = new ResizeObserver(() => { roomDirty = true; wake() }); watch.observe(stage)
drawResults(); layout()
stage.classList.add("ready")
document.fonts.load(`600 32px ${FONT}`).then(() => layout(), () => {})
Promise.all([500, 600, 700].map((w) => document.fonts.load(`${w} 32px "Atkinson Hyperlegible Next"`))).then(layout, () => {})
/* Konsolista ja testeistä käytettäväksi */
window.lab = { S, act, dev, ppd, disparity, place, stereo, uiCam, THREE }
