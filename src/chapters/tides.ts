import * as THREE from 'three'
import { fmt, t } from '../i18n'
import { COLORS, earthMaterial } from './earth'
import { plot } from '../ui/plot'
import type { ChapterDef, ChapterModule, Ctx } from './types'

const R_OCEAN = 1.22 // lowest water level (1.22 − 0.73·0.26 ≈ 1.03) stays above the solid Earth
const BULGE = 0.26 // exaggeration: height of the Moon-only bulge
const SUN_RATIO = 0.46 // solar tide ≈ 0.46 × lunar tide
const R_MOON = 2.9
const P2 = (x: number) => (3 * x * x - 1) / 2

let ctx: Ctx
let earthBody: THREE.Mesh
let ocean: THREE.Mesh
let wire: THREE.LineSegments
let moon: THREE.Mesh
let orbit: THREE.LineLoop
let critN: THREE.LineLoop
let critS: THREE.LineLoop
let mine: THREE.LineLoop
let unit: Float32Array
const sunDir = new THREE.Vector3(1, 0, 0)
const moonDir = new THREE.Vector3()
const n = new THREE.Vector3()
const RAD = Math.PI / 180
const SYNODIC = 29.53 // days
const LUNAR_DAY = 24 + 50 / 60 // hours between two upper culminations of the Moon

/** latitude circle on the solid Earth: unit circle, scaled and lifted by update */
function parallel(color: number, opacity: number) {
  const pts = Array.from({ length: 129 }, (_, i) => new THREE.Vector3(Math.cos((i / 128) * 2 * Math.PI), 0, Math.sin((i / 128) * 2 * Math.PI)))
  return new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity }))
}
function setParallel(l: THREE.LineLoop, latDeg: number) {
  const c = Math.cos(latDeg * RAD)
  l.scale.set(c * 1.01, 1, c * 1.01)
  l.position.y = Math.sin(latDeg * RAD) * 1.01
  l.visible = c > 0.02
}

/** equatorial tide height at angle a (Moon at angle alpha from the Sun), in units of the Moon-only bulge */
const height = (a: number, alpha: number) => P2(Math.cos(a - alpha)) + SUN_RATIO * P2(Math.cos(a))

/** range of the equatorial water level relative to the Moon-only tide (range 1.5) for a Moon at phase angle alpha */
function ampAt(alpha: number) {
  let lo = Infinity
  let hi = -Infinity
  for (let k = 0; k < 72; k++) {
    const h = height((k / 72) * 2 * Math.PI, alpha)
    lo = Math.min(lo, h)
    hi = Math.max(hi, h)
  }
  return (hi - lo) / 1.5
}

const mod: ChapterModule = {
  build(scene, camera, c) {
    ctx = c
    const L = t.chapters.tides.labels
    camera.fov = 34
    camera.position.set(0, 11.3, 10.3)
    camera.lookAt(0, 0, 0.3)

    const sun = new THREE.DirectionalLight(0xfff1d6, 3)
    sun.position.set(3, 7, 4) // lit from above so the north pole view is readable
    scene.add(sun, new THREE.AmbientLight(0x2a3c66, 0.6))

    earthBody = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), earthMaterial())
    scene.add(earthBody)

    // the deformed ocean shell: same geometry drawn as a faint surface and as a mesh of lines
    const geo = new THREE.SphereGeometry(1, 72, 48)
    unit = new Float32Array(geo.attributes.position.array)
    ocean = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: COLORS.cool, transparent: true, opacity: 0.2, depthWrite: false }))
    // every 3rd parallel/meridian as line segments that share the surface's position buffer
    const W = 72
    const H = 48
    const idx: number[] = []
    for (let y = 0; y <= H; y += 3) for (let x = 0; x < W; x++) idx.push(y * (W + 1) + x, y * (W + 1) + x + 1)
    for (let x = 0; x < W; x += 3) for (let y = 0; y < H; y++) idx.push(y * (W + 1) + x, (y + 1) * (W + 1) + x)
    const wg = new THREE.BufferGeometry()
    wg.setAttribute('position', geo.attributes.position)
    wg.setIndex(idx)
    wire = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: COLORS.cool, transparent: true, opacity: 0.35 }))
    scene.add(ocean, wire)

    orbit = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(Array.from({ length: 128 }, (_, i) => new THREE.Vector3(Math.cos((i / 128) * 2 * Math.PI) * R_MOON, 0, Math.sin((i / 128) * 2 * Math.PI) * R_MOON))),
      new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.18 }),
    )
    scene.add(orbit)
    critN = parallel(COLORS.amber, 0.9)
    critS = parallel(COLORS.amber, 0.9)
    mine = parallel(COLORS.cool, 1)
    scene.add(critN, critS, mine)
    moon = new THREE.Mesh(new THREE.SphereGeometry(0.27, 32, 24), new THREE.MeshStandardMaterial({ color: 0xcfc8b8, roughness: 1 }))
    scene.add(moon)
    ctx.label(L.moon, moon).offset = new THREE.Vector3(0.3, 0, 0)

    // sunlight: parallel amber arrows from the right edge
    for (let i = -2; i <= 2; i++) {
      const a = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(4.15, 0, i * 0.7), 0.85, COLORS.amber, 0.22, 0.12)
      scene.add(a)
    }
    ctx.label(L.sun, new THREE.Vector3(3.2, 0, -2.0), 'accent mid sm')
  },

  update(dt) {
    if (ctx.params.spin) earthBody.rotation.y += ctx.motion * dt * 0.5
    const alpha = ctx.params.phase * 2 * Math.PI // 0 = new moon (Moon on the Sun's side)
    const dec = ctx.params.dec * RAD
    moonDir.set(Math.cos(dec) * Math.cos(alpha), Math.sin(dec), -Math.cos(dec) * Math.sin(alpha))
    moon.position.copy(moonDir).multiplyScalar(R_MOON)
    // the Moon keeps its declination: its path is a small circle parallel to the equator
    orbit.scale.set(Math.cos(dec), 1, Math.cos(dec))
    orbit.position.y = R_MOON * Math.sin(dec)
    // parallels beyond 90° − δ see one tide a day
    const crit = 90 - ctx.params.dec
    setParallel(critN, crit)
    setParallel(critS, -crit)
    setParallel(mine, ctx.params.lat)

    // displace ocean vertices: r = r0 + A [P2(cos θM) + 0.46 P2(cos θS)]
    const pos = ocean.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      n.set(unit[i * 3], unit[i * 3 + 1], unit[i * 3 + 2]).normalize()
      const r = R_OCEAN + BULGE * (P2(n.dot(moonDir)) + SUN_RATIO * P2(n.dot(sunDir)))
      pos.setXYZ(i, n.x * r, n.y * r, n.z * r)
    }
    pos.needsUpdate = true

    const amp = ampAt(alpha)
    const c2 = Math.cos(2 * alpha)
    const L = t.chapters.tides.labels
    ctx.setReadout('amp', `${fmt(amp * 100)} ${t.units.percent}`)
    ctx.setReadout('kind', c2 > 0.7 ? L.spring : c2 < -0.7 ? L.neap : L.between)
    ctx.setReadout('crit', `${fmt(crit, 1)}${t.units.deg}`)
    const dayOnly = ctx.params.lat >= crit && ctx.params.dec > 0.5
    const unequal = ctx.params.lat > 0.5 && ctx.params.dec > 0.5
    ctx.setReadout('type', dayOnly ? L.diurnal : unequal ? L.unequal : L.semidiurnal)
  },

  dispose() {},
}

const def: ChapterDef = {
  key: 'tides',
  module: mod,
  controls: [
    {
      id: 'phase', kind: 'range', section: 2, min: 0, max: 1, step: 0.005, value: 0,
      format: (v) => {
        const L = t.chapters.tides.labels
        const eps = 0.03
        if (v < eps || v > 1 - eps) return L.new
        if (Math.abs(v - 0.5) < eps) return L.full
        if (Math.abs(v - 0.25) < eps || Math.abs(v - 0.75) < eps) return L.quarter
        return `${fmt(v * 29.53, 1)} ${t.units.day}`
      },
    },
    { id: 'spin', kind: 'toggle', section: 2, value: 1 },
    { id: 'dec', kind: 'range', section: 4, min: 0, max: 28.5, step: 0.5, value: 0, format: (v) => `${fmt(v, 1)}${t.units.deg}` },
    { id: 'lat', kind: 'range', section: 4, min: 0, max: 90, step: 1, value: 45, format: (v) => `${fmt(v)}${t.units.deg}` },
  ],
  formulas: [
    { section: 0, tex: '\\gamma_M = \\frac{2\\,G\\,M_M\\,r_Z}{r^3}' },
    { section: 1, tex: '\\gamma_S = \\frac{2\\,G\\,M_S\\,r_Z}{r^3}' },
  ],
  readouts: [{ id: 'amp', section: 2 }, { id: 'kind', section: 2 }, { id: 'crit', section: 4 }, { id: 'type', section: 4 }],
  plots: [
    {
      id: 'month',
      section: 2,
      draw: (p) => {
        const L = t.chapters.tides.labels
        const pts: [number, number][] = Array.from({ length: 60 }, (_, i) => [(i / 59) * SYNODIC, ampAt((i / 59) * 2 * Math.PI) * 100])
        return plot({
          x: [0, SYNODIC],
          y: [0, 160],
          series: [{ pts: [[0, 100], [SYNODIC, 100]], cls: 'c' }, { pts, cls: 'a' }],
          xticks: [[0, L.new], [SYNODIC / 4, L.quarter], [SYNODIC / 2, L.full], [(3 * SYNODIC) / 4, L.quarter], [SYNODIC, L.new]],
          yticks: [0, 50, 100, 150].map((v) => [v, `${v}`]),
          mark: p.phase * SYNODIC,
          ylab: t.units.percent,
        })
      },
    },
    {
      id: 'tide',
      section: 4,
      draw: (p) => {
        // lunar-day water level at latitude φ for a Moon of declination δ: P2(sin φ sin δ + cos φ cos δ cos H)
        const phi = p.lat * RAD
        const dec = p.dec * RAD
        const pts: [number, number][] = Array.from({ length: 101 }, (_, i) => {
          const H = (i / 100) * 2 * Math.PI
          return [(i / 100) * LUNAR_DAY, P2(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H))]
        })
        const mean = pts.reduce((a, q) => a + q[1], 0) / pts.length
        return plot({
          x: [0, LUNAR_DAY],
          y: [-0.6, 1.1],
          series: [{ pts: [[0, mean], [LUNAR_DAY, mean]], cls: 'c' }, { pts, cls: 'a' }],
          xticks: [0, 6, 12, 18, 24].map((h) => [h, String(h)]),
          xlab: t.units.hour,
        })
      },
    },
  ],
}
export default def
