import * as THREE from 'three'
import { fmt, locale, t } from '../i18n'
import { COLORS, makeEarth } from './earth'
import { plot } from '../ui/plot'
import { I0, dailyInsolation, declination, distanceFactor } from './insolation'
import type { ChapterDef, ChapterModule, Ctx } from './types'

const EPS = (23.44 * Math.PI) / 180
const R_ORBIT = 3.4
const D_SOLSTICE = 172 // day of year of the June solstice
const DEG = Math.PI / 180

let ctx: Ctx
let earth: ReturnType<typeof makeEarth>
let tilt: THREE.Group
let decRing: THREE.LineLoop
let term: THREE.LineLoop
let subsolar: THREE.Mesh
let here: THREE.Mesh
let ray: THREE.Line
let horizon: THREE.LineLoop
const axisDir = new THREE.Vector3(Math.sin(EPS), Math.cos(EPS), 0) // fixed in space: the axis keeps its direction
const UP = new THREE.Vector3(0, 1, 0)
const Z = new THREE.Vector3(0, 0, 1)

const unitCircle = (n = 96) =>
  new THREE.BufferGeometry().setFromPoints(Array.from({ length: n }, (_, i) => new THREE.Vector3(Math.cos((i / n) * 2 * Math.PI), Math.sin((i / n) * 2 * Math.PI), 0)))

const dayDate = (d: number) => new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2027, 0, d)))
const orbitPos = (d: number) => {
  const a = Math.PI + (2 * Math.PI * (d - D_SOLSTICE)) / 365.25
  return new THREE.Vector3(R_ORBIT * Math.cos(a), 0, -R_ORBIT * Math.sin(a))
}
const signed = (v: number) => `${v < 0 ? '−' : '+'}${fmt(Math.abs(v), 1)}${t.units.deg}`

const mod: ChapterModule = {
  build(scene, camera, c) {
    ctx = c
    const L = t.chapters.orbit.labels
    camera.fov = 34
    camera.position.set(0, 7.4, 14.6)
    camera.lookAt(0, -0.1, 0)

    // Sun
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 24), new THREE.MeshBasicMaterial({ color: COLORS.amber }))
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.85, 32, 24), new THREE.MeshBasicMaterial({ color: COLORS.amber, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }))
    const light = new THREE.PointLight(0xfff1d6, 7, 0, 0)
    scene.add(sun, glow, light, new THREE.AmbientLight(0x2a3c66, 0.35))
    ctx.label(L.sun, new THREE.Vector3(0, 0.9, 0), 'accent')

    // orbit and the four dates
    const orbit = new THREE.LineLoop(unitCircle(160), new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.3 }))
    orbit.scale.set(R_ORBIT, R_ORBIT, 1)
    orbit.rotation.x = Math.PI / 2
    scene.add(orbit)
    // label offset keeps each caption clear of the Sun and of the Earth
    const marks: [number, string, number][] = [[80, L.spring, 0.5], [172, L.summer, -1.45], [266, L.autumn, -0.6], [356, L.winter, -1.45]]
    for (const [d, name, dy] of marks) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshBasicMaterial({ color: COLORS.paper }))
      m.position.copy(orbitPos(d))
      scene.add(m)
      const p = orbitPos(d)
      ctx.label(`${name}, ${dayDate(d)}`, p.clone().multiplyScalar(1.0).add(new THREE.Vector3(0, 0, 0.0)), 'sm mid').offset = new THREE.Vector3(0, dy, 0)
    }

    // Earth with a tilted, space-fixed axis
    earth = makeEarth()
    tilt = new THREE.Group()
    tilt.quaternion.setFromUnitVectors(UP, axisDir)
    tilt.add(earth.group)
    scene.add(tilt)
    const axis = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -1.55, 0), new THREE.Vector3(0, 1.55, 0)]),
      new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.6 }),
    )
    tilt.add(axis)

    // subsolar latitude, terminator, user's point
    decRing = new THREE.LineLoop(unitCircle(), new THREE.LineBasicMaterial({ color: COLORS.amber }))
    decRing.rotation.x = Math.PI / 2
    const decHolder = new THREE.Group() // lives in the tilted frame
    decHolder.add(decRing)
    tilt.add(decHolder)
    term = new THREE.LineLoop(unitCircle(), new THREE.LineBasicMaterial({ color: COLORS.cool, transparent: true, opacity: 0.8 }))
    scene.add(term)
    subsolar = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshBasicMaterial({ color: COLORS.amber }))
    here = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), new THREE.MeshBasicMaterial({ color: COLORS.paper }))
    ray = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, 1)]), new THREE.LineBasicMaterial({ color: COLORS.amber, transparent: true, opacity: 0.85 }))
    horizon = new THREE.LineLoop(unitCircle(48), new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.7 }))
    scene.add(subsolar, here, ray, horizon)
    ctx.label(L.subsolar, subsolar, 'accent', new THREE.Vector3()).offset = new THREE.Vector3(0, 0, 0)
    ctx.label(L.point, here, 'sm')
  },

  update(dt) {
    earth.body.rotation.y += ctx.motion * dt * 0.4
    const d = ctx.params.day
    const pos = orbitPos(d)
    tilt.position.copy(pos)

    // geometry: s = unit vector Earth → Sun, δ = latitude of the subsolar point
    const s = pos.clone().negate().normalize()
    const sinDec = axisDir.dot(s)
    const dec = Math.asin(sinDec)
    earth.sun.copy(s)

    // declination ring is in the tilted frame (axis = local y)
    decRing.position.y = Math.sin(dec) * 1.01
    decRing.scale.set(Math.cos(dec) * 1.01, Math.cos(dec) * 1.01, 1)

    term.position.copy(pos)
    term.quaternion.setFromUnitVectors(Z, s)
    term.scale.setScalar(1.015)
    subsolar.position.copy(pos).addScaledVector(s, 1.02)

    // the user's latitude, at local noon
    const phi = ctx.params.lat * DEG
    const cvec = s.clone().addScaledVector(axisDir, -sinDec).normalize() // towards the noon meridian, ⟂ axis
    const n = axisDir.clone().multiplyScalar(Math.sin(phi)).addScaledVector(cvec, Math.cos(phi))
    here.position.copy(pos).addScaledVector(n, 1.02)
    ray.position.copy(here.position)
    ray.quaternion.setFromUnitVectors(Z, s)
    ray.scale.setScalar(1.6)
    horizon.position.copy(here.position)
    horizon.quaternion.setFromUnitVectors(Z, n)
    horizon.scale.setScalar(0.38)

    const h = 90 - Math.abs(ctx.params.lat - dec / DEG)
    ctx.setReadout('decl', signed(dec / DEG))
    ctx.setReadout('noon', h >= 0 ? `${fmt(h, 1)} ${t.units.deg}` : t.chapters.orbit.labels.below)
    ctx.setReadout('insol', `${fmt(h > 0 ? I0 * distanceFactor(d) * Math.sin(h * DEG) : 0)} ${t.units.irr}`)
  },

  dispose() {},
}

const def: ChapterDef = {
  key: 'orbit',
  module: mod,
  controls: [
    { id: 'day', kind: 'range', section: 2, min: 1, max: 365, step: 1, value: D_SOLSTICE, format: dayDate },
    {
      id: 'lat', kind: 'range', section: 6, min: -90, max: 90, step: 1, value: 50,
      format: (v) => `${fmt(Math.abs(v))}${t.units.deg} ${v < 0 ? t.units.south : t.units.north}`,
    },
  ],
  formulas: [
    { section: 2, tex: '\\sin\\delta = \\sin\\varepsilon\\,\\sin\\lambda_\\odot,\\quad \\varepsilon \\approx 23{,}45^\\circ' },
    { section: 3, tex: 'h = 90^\\circ - |\\varphi - \\delta|' },
    { section: 4, tex: 'I_S = I_0 \\left(\\frac{r}{r_S}\\right)^{2}' },
    { section: 5, tex: 'I_h = I_S \\cos z_S' },
    { section: 5, tex: 'I_h = I_0 \\left(\\frac{r}{r_S}\\right)^{2} \\left(\\sin\\varphi\\sin\\delta_S + \\cos\\varphi\\cos\\delta_S\\cos t_S\\right)' },
  ],
  readouts: [{ id: 'decl', section: 2 }, { id: 'noon', section: 6 }, { id: 'insol', section: 6 }],
  plots: [
    {
      id: 'noon',
      section: 6,
      draw: (p) => {
        const pts: [number, number][] = Array.from({ length: 74 }, (_, i) => {
          const d = Math.min(365, 1 + i * 5)
          return [d, Math.max(0, 90 - Math.abs(p.lat - declination(d) / DEG))]
        })
        const m = t.chapters.orbit.axes.month
        return plot({
          x: [1, 365],
          y: [0, 90],
          series: [{ pts, cls: 'b' }],
          xticks: [1, 91, 182, 274].map((d, i) => [d, m[i]]),
          yticks: [0, 30, 60, 90].map((v) => [v, `${v}°`]),
          mark: p.day,
        })
      },
    },
    {
      id: 'milan',
      section: 8,
      // schematic: the three periods only, phases chosen arbitrarily
      draw: () => {
        const wave = (period: number): [number, number][] => Array.from({ length: 211 }, (_, i) => [i, Math.cos((2 * Math.PI * i) / period)])
        return plot({
          x: [0, 210],
          y: [-1.2, 1.2],
          series: [{ pts: wave(100), cls: 'c' }, { pts: wave(21), cls: 'b' }, { pts: wave(41), cls: 'a' }],
          xticks: [0, 50, 100, 150, 200].map((v) => [v, String(v)]),
          xlab: t.units.kyr,
        })
      },
    },
    {
      id: 'insol',
      section: 6,
      draw: (p) => {
        const days = Array.from({ length: 74 }, (_, i) => Math.min(365, 1 + i * 5))
        const curve = (lat: number): [number, number][] => days.map((d) => [d, dailyInsolation(lat, d)])
        const m = t.chapters.orbit.axes.month
        return plot({
          x: [1, 365],
          y: [0, 600],
          series: [{ pts: curve(0), cls: 'c' }, { pts: curve(p.lat), cls: 'a' }],
          xticks: [1, 91, 182, 274].map((d, i) => [d, m[i]]),
          yticks: [0, 200, 400, 600].map((v) => [v, String(v)]),
          mark: p.day,
          ylab: t.units.irr,
        })
      },
    },
  ],
}
export default def
