import * as THREE from 'three'
import { fmt, t } from '../i18n'
import { plot } from '../ui/plot'
import { COLORS } from './earth'
import type { ChapterDef, ChapterModule, Ctx, Label } from './types'

const R = 2 // disc radius
const OMEGA = 0.55 // rad/s, exaggerated
const SPEED = 1.15 // ball speed
const X0 = -1.75
const FLIGHT = (2 * Math.abs(X0)) / SPEED
const MAX_PTS = 400

let ctx: Ctx
let disc: THREE.Group
let ball: THREE.Mesh
let trace: THREE.Line
let tracePts: Float32Array
let nTrace = 0
let flight = 0 // seconds since launch; > FLIGHT + hold means idle
let traceLabel: Label
let waiting = false
const p = new THREE.Vector3()

function launch() {
  flight = 0
  nTrace = 0
  trace.geometry.setDrawRange(0, 0)
}

const mod: ChapterModule = {
  build(scene, camera, c) {
    ctx = c
    camera.fov = 34
    camera.position.set(0, 9.2, 7.2)
    camera.lookAt(0, 0, 0.1)
    scene.add(new THREE.AmbientLight(0xffffff, 1))

    // the disc: polar grid so the rotation is visible
    disc = new THREE.Group()
    const face = new THREE.Mesh(new THREE.CircleGeometry(R, 96), new THREE.MeshBasicMaterial({ color: 0x0f1c3d }))
    face.rotation.x = -Math.PI / 2
    disc.add(face)
    const grid: number[] = []
    for (let k = 1; k <= 4; k++)
      for (let i = 0; i < 96; i++) {
        const a = (i / 96) * Math.PI * 2
        const b = ((i + 1) / 96) * Math.PI * 2
        const r = (k / 4) * R
        grid.push(r * Math.cos(a), 0.005, r * Math.sin(a), r * Math.cos(b), 0.005, r * Math.sin(b))
      }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      grid.push(0, 0.005, 0, R * Math.cos(a), 0.005, R * Math.sin(a))
    }
    disc.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(grid, 3)),
        new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.16 }),
      ),
    )
    // a slightly thicker rim and a notch, so spin reads clearly
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.025, 8, 128), new THREE.MeshBasicMaterial({ color: COLORS.paper }))
    rim.rotation.x = Math.PI / 2
    const notch = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.1), new THREE.MeshBasicMaterial({ color: COLORS.amber }))
    notch.position.set(R, 0.02, 0)
    disc.add(rim, notch)
    scene.add(disc)

    // straight path in the room (inertial) frame
    const straight = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(X0, 0.06, 0), new THREE.Vector3(-X0, 0.06, 0)]),
      new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.9 }),
    )
    scene.add(straight)

    // the trace lives in disc coordinates, so it is carried round with the disc
    tracePts = new Float32Array(MAX_PTS * 3)
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(tracePts, 3).setUsage(THREE.DynamicDrawUsage))
    trace = new THREE.Line(g, new THREE.LineBasicMaterial({ color: COLORS.cool }))
    trace.frustumCulled = false
    disc.add(trace)

    ball = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), new THREE.MeshBasicMaterial({ color: COLORS.amber }))
    scene.add(ball)

    const L = t.chapters.coriolis.labels
    ctx.label(L.start, new THREE.Vector3(X0 - 0.2, 0.06, 0.15), 'accent')
    ctx.label(L.straight, new THREE.Vector3(R + 0.1, 0.06, -0.1), 'sm')
    traceLabel = ctx.label(L.trace, ball, 'cool')
    traceLabel.offset = new THREE.Vector3(0, 0.1, 0.25)

    waiting = ctx.motion < 0.5 // reduced motion: stay still until the button is pressed
    launch()
  },

  update(dt) {
    if (ctx.pressed('launch')) {
      launch()
      waiting = false
    }
    const rotate = ctx.params.rotate && !waiting ? 1 : 0
    const dir = ctx.params.south ? -1 : 1
    disc.rotation.y += rotate * dir * OMEGA * dt
    disc.updateMatrixWorld()

    if (!waiting) flight += dt
    // idle pause, then repeat on its own (unless the user prefers reduced motion)
    if (!waiting && flight > FLIGHT + 1.4 && ctx.motion > 0.5) launch()

    const tf = Math.min(flight, FLIGHT)
    p.set(X0 + SPEED * tf, 0.11, 0)
    ball.position.copy(p)
    ball.visible = flight < FLIGHT + 0.6

    if (!waiting && flight <= FLIGHT && nTrace < MAX_PTS) {
      const q = disc.worldToLocal(p.clone())
      tracePts.set([q.x, 0.04, q.z], nTrace * 3)
      nTrace++
      trace.geometry.attributes.position.needsUpdate = true
      trace.geometry.setDrawRange(0, nTrace)
    }
    const L = t.chapters.coriolis.labels
    const s = Math.sin(ctx.params.lat * (Math.PI / 180))
    ctx.setReadout('foucault', `${fmt(15 * s, 1)} ${t.units.degph}`)
    ctx.setReadout('share', `${fmt(100 * s)} ${t.units.percent}`)
    ctx.setReadout('dir', ctx.params.rotate && !waiting ? (dir > 0 ? L.right : L.left) : L.none)
  },

  dispose() {},
}

const def: ChapterDef = {
  key: 'coriolis',
  module: mod,
  controls: [
    { id: 'rotate', kind: 'toggle', section: 0, value: 1 },
    { id: 'south', kind: 'toggle', section: 0, value: 0 },
    { id: 'launch', kind: 'button', section: 0 },
    { id: 'lat', kind: 'range', section: 3, min: 0, max: 90, step: 1, value: 50, format: (v) => `${fmt(v)}${t.units.deg}` },
  ],
  formulas: [
    { section: 0, tex: 'a_C = 2\\,v\\,\\omega' },
    { section: 1, tex: 'a_C = 2\\,v\\,\\omega\\,\\sin\\alpha' },
    { section: 2, tex: '\\omega_1 = \\omega_Z \\sin\\varphi, \\qquad \\omega_2 = \\omega_Z \\cos\\varphi' },
    { section: 2, tex: 'F_C = 2\\,m\\,\\omega_Z\\,v\\,\\sin\\varphi' },
    { section: 3, tex: '\\varphi_A = 15^\\circ \\cdot \\sin\\varphi \\;\\text{/ h}' },
  ],
  readouts: [{ id: 'dir', section: 0 }, { id: 'foucault', section: 3 }, { id: 'share', section: 3 }],
  plots: [
    {
      id: 'omega',
      section: 3,
      draw: (p) => {
        const curve = (f: (a: number) => number): [number, number][] => Array.from({ length: 46 }, (_, i) => [i * 2, f(i * 2 * (Math.PI / 180))])
        return plot({
          x: [0, 90],
          y: [0, 1],
          series: [{ pts: curve(Math.sin), cls: 'a' }, { pts: curve(Math.cos), cls: 'b' }],
          xticks: [0, 30, 60, 90].map((v) => [v, `${v}°`]),
          yticks: [0, 0.5, 1].map((v) => [v, fmt(v, 1)]),
          mark: p.lat,
          ylab: t.chapters.coriolis.axes.y,
        })
      },
    },
  ],
}
export default def
