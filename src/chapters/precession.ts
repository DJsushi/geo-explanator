import * as THREE from 'three'
import { fmt, t } from '../i18n'
import { COLORS, makeEarth } from './earth'
import { plot } from '../ui/plot'
import type { ChapterDef, ChapterModule, Ctx } from './types'

const DEG = Math.PI / 180
const EPS = 23.44 * DEG
const PERIOD = 25800 // years
const RS = 5 // celestial sphere radius
const NOW = 2000 // year at slider = 0 (Polaris is closest to the pole around then)
const NUT_AMP = 2.4 * DEG // exaggerated nutation

// azimuth of each pole star on the pole's circle, as years from now
const STARS = [
  { key: 'polaris', t0: 0 },
  { key: 'vega', t0: 12000 },
  { key: 'thuban', t0: 21100 },
] as const

/** direction of a point on the celestial sphere: polar angle th from the ecliptic pole, azimuth az */
const dirOf = (th: number, az: number) => new THREE.Vector3(Math.sin(th) * Math.cos(az), Math.cos(th), Math.sin(th) * Math.sin(az))
const azOf = (years: number) => (2 * Math.PI * years) / PERIOD

let ctx: Ctx
let earth: ReturnType<typeof makeEarth>
let axisLine: THREE.Line
let tip: THREE.Mesh
let vernal: THREE.Mesh
let equinoxLine: THREE.Line
const R_ECL = 3.2
let psi = 0
const UP = new THREE.Vector3(0, 1, 0)
const starDirs = STARS.map((s) => dirOf(EPS, azOf(s.t0)))

const mod: ChapterModule = {
  build(scene, camera, c) {
    ctx = c
    const L = t.chapters.precession.labels as Record<string, string>
    camera.fov = 34
    camera.position.set(0, 1.4, 14.5)
    camera.lookAt(0, 1.6, 0)

    scene.add(new THREE.AmbientLight(0x2a3c66, 0.7))
    const sun = new THREE.DirectionalLight(0xfff1d6, 3)
    sun.position.set(4, 2, 6)
    scene.add(sun)

    earth = makeEarth()
    earth.sun.copy(sun.position).normalize()
    earth.group.scale.setScalar(0.9)
    scene.add(earth.group)

    // background stars
    const pts: number[] = []
    for (let i = 0; i < 380; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(9 + Math.random() * 2)
      pts.push(v.x, v.y, v.z)
    }
    scene.add(
      new THREE.Points(
        new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)),
        new THREE.PointsMaterial({ color: COLORS.paper, size: 0.05, transparent: true, opacity: 0.65 }),
      ),
    )

    // pole circle on the celestial sphere + cone spokes + ecliptic plane
    const ringPts = Array.from({ length: 129 }, (_, i) => dirOf(EPS, (i / 128) * 2 * Math.PI).multiplyScalar(RS))
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(ringPts), new THREE.LineBasicMaterial({ color: COLORS.cool, transparent: true, opacity: 0.8 })))
    const spokes: THREE.Vector3[] = []
    for (let i = 0; i < 24; i++) spokes.push(new THREE.Vector3(), dirOf(EPS, (i / 24) * 2 * Math.PI).multiplyScalar(RS))
    scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(spokes), new THREE.LineBasicMaterial({ color: COLORS.cool, transparent: true, opacity: 0.12 })))
    const ecl = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(Array.from({ length: 96 }, (_, i) => new THREE.Vector3(Math.cos((i / 96) * 2 * Math.PI) * 3.2, 0, Math.sin((i / 96) * 2 * Math.PI) * 3.2))),
      new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.3 }),
    )
    scene.add(ecl)
    // ecliptic normal (dashed feel: faint)
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, RS + 0.4, 0)]), new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.25 })))

    // rotation axis, extended to the sky
    axisLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -1.5, 0), new THREE.Vector3(0, RS, 0)]), new THREE.LineBasicMaterial({ color: COLORS.amber }))
    tip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({ color: COLORS.amber }))
    scene.add(axisLine, tip)

    // vernal point on the ecliptic and the line of equinoxes (equator ∩ ecliptic); both turn with the pole
    vernal = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: COLORS.cool }))
    equinoxLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-R_ECL, 0, 0), new THREE.Vector3(R_ECL, 0, 0)]), new THREE.LineBasicMaterial({ color: COLORS.cool, transparent: true, opacity: 0.45 }))
    scene.add(vernal, equinoxLine)
    ctx.label(L.vernal, vernal, 'cool sm').offset = new THREE.Vector3(0, 0.22, 0)

    // the three pole stars
    STARS.forEach((s, i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff6dd }))
      m.position.copy(starDirs[i]).multiplyScalar(RS)
      scene.add(m)
      ctx.label(L[s.key], m, 'accent', new THREE.Vector3()).offset = new THREE.Vector3(0, 0.1, 0)
    })
    ctx.label(L.ecliptic, new THREE.Vector3(0, 0, 3.3), 'sm mid')
    ctx.label(L.path, dirOf(EPS, 2.4).multiplyScalar(RS), 'cool sm')
  },

  update(dt) {
    earth.body.rotation.y += ctx.motion * dt * 0.8
    psi += dt * 2.6
    const years = ctx.params.time
    let th = EPS
    let az = azOf(years)
    if (ctx.params.nutation) {
      th += NUT_AMP * Math.cos(psi)
      az += (NUT_AMP * 0.6 * Math.sin(psi)) / Math.sin(EPS)
    }
    const a = dirOf(th, az)
    earth.group.quaternion.setFromUnitVectors(UP, a)
    axisLine.quaternion.setFromUnitVectors(UP, a)
    tip.position.copy(a).multiplyScalar(RS)
    const az0 = azOf(years)
    vernal.position.set(Math.sin(az0), 0, -Math.cos(az0)).multiplyScalar(R_ECL)
    equinoxLine.rotation.y = Math.PI / 2 - az0 // the unit line along x turned to the node direction

    // which star is the pole near? (nutation ignored)
    const pole = dirOf(EPS, azOf(years))
    let best = -1
    let bestAng = 99
    starDirs.forEach((s, i) => {
      const ang = Math.acos(Math.min(1, pole.dot(s))) / DEG
      if (ang < bestAng) [best, bestAng] = [i, ang]
    })
    const L = t.chapters.precession.labels as Record<string, string>
    ctx.setReadout('year', String(NOW + years))
    ctx.setReadout('vernal', `${fmt((360 * years) / PERIOD)}${t.units.deg}`)
    ctx.setReadout('star', bestAng < 7 ? `${L[STARS[best].key + 'Dat']}, ${fmt(bestAng, 1)}${t.units.deg}` : L.none)
  },

  dispose() {
    psi = 0
  },
}

const def: ChapterDef = {
  key: 'precession',
  module: mod,
  controls: [
    { id: 'time', kind: 'range', section: 0, min: 0, max: PERIOD, step: 100, value: 0, format: (v) => `+${fmt(v)} ${t.units.year}` },
    { id: 'nutation', kind: 'toggle', section: 1, value: 0 },
  ],
  formulas: [],
  readouts: [{ id: 'year', section: 0 }, { id: 'star', section: 0 }, { id: 'vernal', section: 0 }],
  plots: [
    {
      id: 'wobble',
      section: 3,
      draw: () => {
        // Chandler (14 months) and annual (12 months) circular components beat with a period of about 7 years
        const pts: [number, number][] = Array.from({ length: 421 }, (_, i) => {
          const yr = (i / 420) * 7
          const c = (2 * Math.PI * yr) / (14 / 12)
          const e = 2 * Math.PI * yr
          return [Math.cos(c) + 0.6 * Math.cos(e), Math.sin(c) + 0.6 * Math.sin(e)]
        })
        return plot({ x: [-4, 4], y: [-1.7, 1.7], series: [{ pts, cls: 'a' }], xticks: [] })
      },
    },
    {
      id: 'force',
      section: 4,
      draw: () => {
        const pts: [number, number][] = Array.from({ length: 46 }, (_, i) => [i * 2, Math.sin(2 * i * 2 * DEG)])
        return plot({
          x: [0, 90],
          y: [0, 1],
          series: [{ pts, cls: 'b' }],
          xticks: [0, 30, 45, 60, 90].map((v) => [v, `${v}°`]),
          yticks: [0, 1].map((v) => [v, String(v)]),
        })
      },
    },
  ],
}
export default def
