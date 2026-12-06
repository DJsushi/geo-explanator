import * as THREE from 'three'
import { fmt, t } from '../i18n'
import { COLORS, earthMaterial } from './earth'
import { DT, FOCUS_Y, R_CMB, R_ICB, R_MOHO, shadowZone, traceRay, type Ray } from './rays'
import { plot, type Series } from '../ui/plot'
import { makeSurfaceWaves } from './surfaceWaves'
import type { ChapterDef, ChapterModule, Ctx } from './types'

const DEG = Math.PI / 180
const S_COLOR = 0x5b8dff
const SPEED = 0.55 // model time per second
const N_RAYS = 121

let ctx: Ctx
let face: THREE.Group
let pRays: Ray[] = []
let sRays: Ray[] = []
let front: { p: THREE.LineSegments; s: THREE.LineSegments }
let trails: { line: THREE.Line; ray: Ray; kind: 'p' | 's' }[] = []
let tau = 0
let tMax = 0
let zone: [number, number] | null = null
let focus: THREE.Mesh
let layerLines: THREE.Group
let layerLabels: HTMLElement[] = []
let surf: ReturnType<typeof makeSurfaceWaves>

// Bullen layers: depth boundaries in km (33, 400, 1000, 2900, 4980, 5120) drawn at r = 1 − d/6378, with the upper mantle widened
const LAYER_R = [0.895, 0.843, 0.219]
const LAYER_MID: [number, number][] = [[0.97, 100], [0.917, 110], [0.869, 119], [0.7, 128], [0.42, 165], [0.208, 70], [0.14, 150]]
const LAYER_KEYS = ['la', 'lb', 'lc', 'ld', 'le', 'lf', 'lg']
const pow10 = (x: number) => 10 ** x
const STEP_MIN = (DT * 6378) / 13.7 / 60 // model minutes per ray step (R = 6378 km)

let hodo: Series[] | null = null
/** travel time (min) against epicentral distance (°) of the surface exits of the model rays, split where the curve jumps */
function hodochrones(): Series[] {
  if (hodo) return hodo
  hodo = []
  for (const kind of ['P', 'S'] as const) {
    // dense takeoffs, including the fine sweep where rays start to graze the core
    const angles = Array.from({ length: 600 }, (_, i) => (i / 600) * 1.5)
    if (kind === 'P') for (let x = 0.3; x < 0.4; x += 0.0004) angles.push(x)
    const hits = angles.map((a) => traceRay(kind, a))
      .filter((r) => r.stop === 'surface')
      .map((r): [number, number] => [r.exit, r.end * STEP_MIN])
      .sort((a, b) => a[0] - b[0])
    let seg: [number, number][] = []
    for (const h of hits) {
      const last = seg[seg.length - 1]
      if (last && (h[0] - last[0] > 4 || Math.abs(h[1] - last[1]) > 2)) {
        if (seg.length > 1) hodo.push({ pts: seg, cls: kind === 'P' ? 'a' : 'b' })
        seg = []
      }
      seg.push(h)
    }
    if (seg.length > 1) hodo.push({ pts: seg, cls: kind === 'P' ? 'a' : 'b' })
  }
  return hodo
}

const takeoffs = Array.from({ length: N_RAYS }, (_, i) => ((i / (N_RAYS - 1)) * 2 - 1) * 86 * DEG)

function ring(inner: number, outer: number, color: number, z: number, start = 0, len = Math.PI * 2, opacity = 1) {
  const m = new THREE.Mesh(
    new THREE.RingGeometry(inner, outer, 128, 1, start, len),
    new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, side: THREE.DoubleSide }),
  )
  m.position.z = z
  return m
}
const circleLine = (r: number, opacity: number) => {
  const l = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(Array.from({ length: 128 }, (_, i) => new THREE.Vector3(Math.cos((i / 128) * 2 * Math.PI) * r, Math.sin((i / 128) * 2 * Math.PI) * r, 0))),
    new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity }),
  )
  l.position.z = 0.002
  return l
}

function frontLines(color: number, opacity = 1) {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N_RAYS * 6), 3).setUsage(THREE.DynamicDrawUsage))
  g.setDrawRange(0, 0)
  const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity, linewidth: 2 }))
  l.position.z = 0.006
  l.frustumCulled = false
  return l
}

function updateFront(lines: THREE.LineSegments, rays: Ray[], K: number) {
  const a = lines.geometry.attributes.position as THREE.BufferAttribute
  let n = 0
  let prev = -1
  for (let i = 0; i < rays.length; i++) {
    const r = rays[i]
    if (K > r.end) {
      prev = -1
      continue
    }
    if (prev >= 0) {
      const q = rays[prev]
      a.setXYZ(n++, q.pts[K * 2], q.pts[K * 2 + 1], 0)
      a.setXYZ(n++, r.pts[K * 2], r.pts[K * 2 + 1], 0)
    }
    prev = i
  }
  a.needsUpdate = true
  lines.geometry.setDrawRange(0, n)
}

const mod: ChapterModule = {
  build(scene, camera, c) {
    ctx = c
    const L = t.chapters.seismic.labels
    camera.fov = 34
    camera.position.set(3.9, 1.3, 2.9)
    camera.lookAt(0, 0, 0)
    const sun = new THREE.DirectionalLight(0xfff1d6, 3)
    sun.position.set(4, 3, 5)
    scene.add(sun, new THREE.AmbientLight(0x2a3c66, 0.8))

    // outer half of the globe (x ≤ 0); uv remapped so the map is not squeezed into the half sphere
    const geo = new THREE.SphereGeometry(1, 96, 64, Math.PI / 2, Math.PI, 0, Math.PI)
    const uv = geo.attributes.uv as THREE.BufferAttribute
    for (let i = 0; i < uv.count; i++) uv.setX(i, (Math.PI / 2 + uv.getX(i) * Math.PI) / (2 * Math.PI))
    const shell = new THREE.Mesh(geo, earthMaterial())
    shell.rotation.y = Math.PI
    scene.add(shell)

    // the cut face: local x,y = screen right, up
    face = new THREE.Group()
    face.rotation.y = Math.PI / 2
    face.position.x = 0.004
    scene.add(face)
    face.add(
      ring(R_MOHO, 1, 0x9b7648, 0),
      ring(R_CMB, R_MOHO, 0x7a3b2b, 0),
      ring(R_ICB, R_CMB, 0xe3a23b, 0),
      new THREE.Mesh(new THREE.CircleGeometry(R_ICB, 64), new THREE.MeshBasicMaterial({ color: 0xf3e2b0 })),
      circleLine(R_MOHO, 0.85),
      circleLine(R_CMB, 0.85),
      circleLine(R_ICB, 0.5),
    )

    // rays and wavefronts, computed once per build
    pRays = takeoffs.map((a) => traceRay('P', a))
    sRays = takeoffs.map((a) => traceRay('S', a))
    zone ??= shadowZone()
    const [lo, hi] = zone
    tMax = Math.max(...pRays.map((r) => r.end), ...sRays.map((r) => r.end)) * DT
    front = { p: frontLines(COLORS.cool), s: frontLines(S_COLOR) }
    face.add(front.p, front.s)

    trails = []
    const addTrail = (ray: Ray, kind: 'p' | 's') => {
      const pts = new Float32Array((ray.end + 1) * 3)
      for (let k = 0; k <= ray.end; k++) pts.set([ray.pts[k * 2], ray.pts[k * 2 + 1], 0.004], k * 3)
      const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pts, 3))
      g.setDrawRange(0, 0)
      const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: kind === 'p' ? COLORS.cool : S_COLOR, transparent: true, opacity: 0.45 }))
      line.frustumCulled = false
      face.add(line)
      trails.push({ line, ray, kind })
    }
    for (let i = 4; i < N_RAYS; i += 8) {
      addTrail(pRays[i], 'p')
      addTrail(sRays[i], 's')
    }

    // shadow zones on the rim, both sides of the epicentre
    const sz = new THREE.Group()
    for (const side of [1, -1]) {
      const a0 = side > 0 ? Math.PI / 2 - hi * DEG : Math.PI / 2 + lo * DEG
      sz.add(ring(1.015, 1.05, COLORS.amber, 0.003, a0, (hi - lo) * DEG, 0.95))
      const b0 = side > 0 ? Math.PI / 2 - Math.PI : Math.PI / 2 + lo * DEG
      sz.add(ring(1.06, 1.085, S_COLOR, 0.003, b0, (180 - lo) * DEG, 0.9))
    }
    face.add(sz)

    // focus
    focus = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshBasicMaterial({ color: COLORS.amber }))
    focus.position.set(0, FOCUS_Y, 0.01)
    face.add(focus)
    const epi = new THREE.Mesh(new THREE.RingGeometry(0.02, 0.035, 24), new THREE.MeshBasicMaterial({ color: COLORS.amber, side: THREE.DoubleSide }))
    epi.position.set(0, 1.005, 0.012)
    face.add(epi)
    surf = makeSurfaceWaves(face)

    layerLines = new THREE.Group()
    LAYER_R.forEach((r) => layerLines.add(circleLine(r, 0.55)))
    layerLines.visible = false
    face.add(layerLines)

    // labels pinned in face coordinates
    const pin = (text: string, u: number, v: number, cls = '') => {
      const o = new THREE.Object3D()
      o.position.set(u, v, 0.01)
      face.add(o)
      ctx.label(text, o, cls)
    }
    const polar = (deg: number, r: number): [number, number] => [Math.sin(deg * DEG) * r, Math.cos(deg * DEG) * r]
    pin(L.epicentre, 0, 1.1, 'accent')
    pin(L.focus, 0, 0.915, 'accent mid sm')
    pin(L.crust, -1.07, 0.42, 'left')
    pin(L.mantle, -0.62, -0.5, 'mid')
    pin(L.outer, -0.28, -0.3, 'mid sm dark')
    pin(L.inner, 0, 0, 'mid sm dark')
    pin(L.moho, 0, -0.89, 'mid sm')
    pin(L.gutenberg, 0, -0.6, 'mid sm')
    pin(L.shadow, ...polar(122, 1.14), 'accent sm')
    pin(L.s, ...polar(150, 1.2), 'sm')
    layerLabels = LAYER_KEYS.map((k, i) => {
      const [r, a] = LAYER_MID[i]
      const pos = polar(-a, r)
      const o = new THREE.Object3D()
      o.position.set(pos[0], pos[1], 0.01)
      face.add(o)
      const lab = ctx.label(L[k as keyof typeof L], o, i >= 4 ? 'mid sm dark' : 'mid sm')
      lab.el.style.visibility = 'hidden'
      return lab.el
    })

    // reduced motion: show the finished picture until the user presses the button
    tau = ctx.motion < 0.5 ? tMax : 0
  },

  update(dt) {
    if (ctx.pressed('quake')) tau = 0
    tau += dt * SPEED
    if (tau > tMax + 2 * SPEED && ctx.motion > 0.5) tau = 0
    const K = Math.floor(Math.min(tau, tMax) / DT)
    const showP = !!ctx.params.showP
    const showS = !!ctx.params.showS
    front.p.visible = showP
    front.s.visible = showS
    updateFront(front.p, pRays, K)
    updateFront(front.s, sRays, K)
    for (const tr of trails) {
      tr.line.visible = tr.kind === 'p' ? showP : showS
      tr.line.geometry.setDrawRange(0, Math.min(K, tr.ray.end) + 1)
    }
    const reach = Math.min(tau, tMax) / tMax
    surf.update(reach * Math.PI * 0.8, !!ctx.params.surf)
    const show = !!ctx.params.layers
    layerLines.visible = show
    layerLabels.forEach((el) => (el.style.visibility = show ? 'visible' : 'hidden'))
    const M = ctx.params.mag
    focus.scale.setScalar(0.55 + (M - 2) * 0.22)
    const ratio = pow10(1.5 * (M - 5))
    ctx.setReadout('energy', `${ratio >= 10 ? fmt(Math.round(ratio)) : fmt(ratio, ratio >= 1 ? 1 : 3)}×`)
    if (zone) ctx.setReadout('shadow', `${fmt(zone[0])}–${fmt(zone[1])} ${t.units.deg}`)
  },

  dispose() {
    trails = []
    layerLabels = []
  },
}

const def: ChapterDef = {
  key: 'seismic',
  module: mod,
  controls: [
    { id: 'quake', kind: 'button', section: 1 },
    { id: 'showP', kind: 'toggle', section: 1, value: 1 },
    { id: 'showS', kind: 'toggle', section: 1, value: 1 },
    { id: 'surf', kind: 'toggle', section: 2, value: 0 },
    { id: 'layers', kind: 'toggle', section: 4, value: 0 },
    { id: 'mag', kind: 'range', section: 8, min: 2, max: 9, step: 0.1, value: 5, format: (v) => fmt(v, 1) },
  ],
  formulas: [
    { section: 0, tex: 'V\\,t \\;\\ge\\; r \\;\\ge\\; V\\,(t-\\delta T)' },
    { section: 1, tex: 'V_S \\approx (0{,}5\\text{–}0{,}6)\\,V_P' },
    { section: 3, tex: 'R = \\varrho\\,V' },
    { section: 8, tex: 'M = \\log a' },
    { section: 8, tex: '\\log E = 11{,}8 + 1{,}5\\,M' },
  ],
  readouts: [{ id: 'shadow', section: 1 }, { id: 'energy', section: 8 }],
  plots: [
    {
      id: 'hodo',
      section: 1,
      draw: () => {
        const series = hodochrones()
        const top = Math.max(...series.flatMap((s) => s.pts.map((p) => p[1])))
        return plot({
          x: [0, 180],
          y: [0, Math.ceil(top / 5) * 5],
          series,
          xticks: [0, 45, 90, 135, 180].map((v) => [v, `${v}°`]),
          yticks: [0, 10, 20].map((v) => [v, String(v)]),
          ylab: t.units.min,
        })
      },
    },
  ],
}
export default def
