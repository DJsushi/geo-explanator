import * as THREE from 'three'
import { fmt, t } from '../i18n'
import { COLORS, earthMaterial } from './earth'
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
let unit: Float32Array
const sunDir = new THREE.Vector3(1, 0, 0)
const moonDir = new THREE.Vector3()
const n = new THREE.Vector3()

/** equatorial tide height at angle a (Moon at angle alpha from the Sun), in units of the Moon-only bulge */
const height = (a: number, alpha: number) => P2(Math.cos(a - alpha)) + SUN_RATIO * P2(Math.cos(a))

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

    const orbit = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(Array.from({ length: 128 }, (_, i) => new THREE.Vector3(Math.cos((i / 128) * 2 * Math.PI) * R_MOON, 0, Math.sin((i / 128) * 2 * Math.PI) * R_MOON))),
      new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.18 }),
    )
    scene.add(orbit)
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
    moonDir.set(Math.cos(alpha), 0, -Math.sin(alpha))
    moon.position.copy(moonDir).multiplyScalar(R_MOON)

    // displace ocean vertices: r = r0 + A [P2(cos θM) + 0.46 P2(cos θS)]
    const pos = ocean.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      n.set(unit[i * 3], unit[i * 3 + 1], unit[i * 3 + 2]).normalize()
      const r = R_OCEAN + BULGE * (P2(n.dot(moonDir)) + SUN_RATIO * P2(n.dot(sunDir)))
      pos.setXYZ(i, n.x * r, n.y * r, n.z * r)
    }
    pos.needsUpdate = true

    // amplitude: range of the equatorial water level relative to the Moon-only tide (range 1.5)
    let lo = Infinity
    let hi = -Infinity
    for (let k = 0; k < 72; k++) {
      const h = height((k / 72) * 2 * Math.PI, alpha)
      lo = Math.min(lo, h)
      hi = Math.max(hi, h)
    }
    const amp = (hi - lo) / 1.5
    const c2 = Math.cos(2 * alpha)
    const L = t.chapters.tides.labels
    ctx.setReadout('amp', `${fmt(amp * 100)} ${t.units.percent}`)
    ctx.setReadout('kind', c2 > 0.7 ? L.spring : c2 < -0.7 ? L.neap : L.between)
  },

  dispose() {},
}

const def: ChapterDef = {
  key: 'tides',
  module: mod,
  controls: [
    {
      id: 'phase', kind: 'range', section: 1, min: 0, max: 1, step: 0.005, value: 0,
      format: (v) => {
        const L = t.chapters.tides.labels
        const eps = 0.03
        if (v < eps || v > 1 - eps) return L.new
        if (Math.abs(v - 0.5) < eps) return L.full
        if (Math.abs(v - 0.25) < eps || Math.abs(v - 0.75) < eps) return L.quarter
        return `${fmt(v * 29.53, 1)} ${t.units.day}`
      },
    },
    { id: 'spin', kind: 'toggle', section: 1, value: 1 },
  ],
  formulas: [{ section: 0, tex: '\\gamma_M = \\frac{2\\,G\\,M_M\\,r_Z}{r^3}' }],
  readouts: [{ id: 'amp', section: 1 }, { id: 'kind', section: 1 }],
}
export default def
