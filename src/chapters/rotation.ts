import * as THREE from 'three'
import { fmt, t } from '../i18n'
import { COLORS, makeEarth } from './earth'
import { plot } from '../ui/plot'
import type { ChapterDef, ChapterModule, Ctx } from './types'

const V_EQ = 465 // m/s, 2πR/T
const A_EQ = 0.0339 // m/s², ω²R at the equator
const FLAT = 0.86 // exaggerated polar flattening (axis ratio)

let ctx: Ctx
let earth: ReturnType<typeof makeEarth>
let arrow: THREE.ArrowHelper
let ring: THREE.LineLoop
let dot: THREE.Mesh
let marker: THREE.Group
let flat = 1

const mod: ChapterModule = {
  build(scene, camera, c) {
    ctx = c
    camera.fov = 36
    camera.position.set(0, 1.1, 5.2)
    camera.lookAt(0, 0, 0)

    const sun = new THREE.DirectionalLight(0xfff1d6, 3.2)
    sun.position.set(2, 1, 4)
    scene.add(sun, new THREE.AmbientLight(0x2a3c66, 0.7))

    earth = makeEarth()
    earth.sun.copy(sun.position).normalize()
    scene.add(earth.group)

    // rotation axis
    const axis = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -1.45, 0), new THREE.Vector3(0, 1.45, 0)]),
      new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.5 }),
    )
    scene.add(axis)

    // latitude circle, point and speed arrow ride on the rotating body
    const circle = Array.from({ length: 129 }, (_, i) => {
      const a = (i / 128) * Math.PI * 2
      return new THREE.Vector3(Math.cos(a), 0, Math.sin(a))
    })
    ring = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(circle),
      new THREE.LineBasicMaterial({ color: COLORS.amber, transparent: true, opacity: 0.8 }),
    )
    dot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshBasicMaterial({ color: COLORS.amber }))
    arrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), new THREE.Vector3(), 0.5, COLORS.amber, 0.14, 0.08)
    // the marker group does not spin: the point is turned to face the viewer while the map slides under it
    marker = new THREE.Group()
    marker.rotation.y = (-105 * Math.PI) / 180
    marker.add(ring, dot, arrow)
    scene.add(marker)

    ctx.label(t.chapters.rotation.labels.pole, new THREE.Vector3(0, 1.5, 0))
    ctx.label(t.chapters.rotation.labels.equator, new THREE.Vector3(1.05, 0, 0.5), '', new THREE.Vector3())
    ctx.label(t.chapters.rotation.labels.point, dot, 'accent', new THREE.Vector3())
  },

  update(dt) {
    const spin = ctx.params.spin ? 1 : 0
    earth.body.rotation.y += spin * ctx.motion * dt * ((Math.PI * 2) / 16)

    flat += ((ctx.params.oblate ? FLAT : 1) - flat) * Math.min(1, dt * 5)
    earth.group.scale.y = flat
    const phi = (ctx.params.lat * Math.PI) / 180
    const c = Math.cos(phi)
    const p = new THREE.Vector3(c, Math.sin(phi) * flat, 0) // lon 0 of the body
    dot.position.copy(p).multiplyScalar(1.01)
    ring.scale.set(c, 1, c)
    ring.position.y = Math.sin(phi) * flat
    ring.visible = c > 0.02

    // eastward tangent for a +y rotation: (z, 0, -x)
    const len = 1.25 * c
    arrow.visible = len > 0.04
    if (arrow.visible) {
      arrow.position.copy(dot.position)
      arrow.setDirection(new THREE.Vector3(p.z, 0, -p.x).normalize())
      arrow.setLength(len, Math.min(0.16, len * 0.45), 0.08)
    }
    ctx.setReadout('speed', `${fmt(V_EQ * c)} ${t.units.speed}`)
    ctx.setReadout('centr', `${fmt(A_EQ * c, 4)} ${t.units.acc}`)
  },

  dispose() {},
}

const def: ChapterDef = {
  key: 'rotation',
  module: mod,
  controls: [
    { id: 'lat', kind: 'range', section: 0, min: 0, max: 90, step: 1, value: 50, format: (v) => `${fmt(v)}${t.units.deg}` },
    { id: 'spin', kind: 'toggle', section: 0, value: 1 },
    { id: 'oblate', kind: 'toggle', section: 5, value: 0 },
  ],
  formulas: [
    { section: 0, tex: 'v = \\frac{2\\pi R_Z \\cos\\varphi}{T} \\approx 465\\,\\cos\\varphi \\;\\mathrm{m\\,s^{-1}}' },
    { section: 1, tex: 'I_Z\\,\\omega_Z = \\text{const}' },
  ],
  readouts: [{ id: 'speed', section: 0 }, { id: 'centr', section: 0 }],
  plots: [
    {
      id: 'day',
      section: 2,
      // day length from fossil corals: Cambrian 21 h, Permian–Carboniferous 22.5–22.8 h, late Cretaceous 23.67 h; 24 h today
      draw: () =>
        plot({
          x: [-500, 0],
          y: [20, 25],
          series: [{ pts: [[-500, 21], [-280, 22.65], [-70, 23.67], [0, 24]], cls: 'a' }],
          xticks: [-500, -400, -300, -200, -100, 0].map((v) => [v, String(-v)]),
          yticks: [21, 22, 23, 24].map((v) => [v, String(v)]),
          xlab: t.units.mya,
          ylab: t.units.hour,
        }),
    },
  ],
}
export default def
