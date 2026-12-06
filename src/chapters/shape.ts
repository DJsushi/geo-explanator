import * as THREE from 'three'
import { t } from '../i18n'
import { COLORS, earthMaterial } from './earth'
import type { ChapterDef, ChapterModule, Ctx } from './types'

const FLAT = 0.1 // exaggerated polar flattening (real value is about 30× smaller)
const BUMP = 0.016 // exaggerated geoid undulation
const TIDE = 0.12 // exaggerated tidal elongation
const MODES = 4 // sphere, rotation ellipsoid, geoid, tidal ellipsoid
const P2 = (x: number) => (3 * x * x - 1) / 2

let ctx: Ctx
let globe: THREE.Mesh
let ref: THREE.LineSegments
let moon: THREE.Mesh
let unit: Float32Array
let profile: THREE.LineLoop
let refCircle: THREE.LineLoop
const w: number[] = Array.from({ length: MODES }, (_, i) => (i === 0 ? 1 : 0))
let drawn = ''

/** radius in the direction of unit vector (x, y, z) for the current blend of shapes */
function radius(x: number, y: number, z: number): number {
  const lon = Math.atan2(z, x)
  const cl = 1 - y * y // cos² of latitude
  const bump = cl * Math.cos(2 * lon + 0.4) + 0.8 * Math.pow(cl, 1.5) * Math.sin(3 * lon - 1) + 0.9 * y * Math.sqrt(cl) * Math.cos(lon + 1) // schematic geoid undulation
  const flat = -FLAT * y * y
  return 1 + w[1] * flat + w[2] * (flat + BUMP * bump) + w[3] * TIDE * P2(x) // tide: Moon on the +x axis
}

function reshape() {
  const pos = globe.geometry.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) {
    const x = unit[i * 3]
    const y = unit[i * 3 + 1]
    const z = unit[i * 3 + 2]
    const r = radius(x, y, z)
    pos.setXYZ(i, x * r, y * r, z * r)
  }
  pos.needsUpdate = true
  globe.geometry.computeVertexNormals()
  // outline of the section through the axis and the Moon direction (z = 0)
  const o = profile.geometry.attributes.position as THREE.BufferAttribute
  for (let k = 0; k < o.count; k++) {
    const a = (k / o.count) * 2 * Math.PI
    const r = radius(Math.cos(a), Math.sin(a), 0)
    o.setXYZ(k, Math.cos(a) * r, Math.sin(a) * r, 0.02)
  }
  o.needsUpdate = true
}

const mod: ChapterModule = {
  build(scene, camera, c) {
    ctx = c
    const L = t.chapters.shape.labels
    camera.fov = 34
    camera.position.set(0, 0.5, 6.4)
    camera.lookAt(0, 0, 0)
    const sun = new THREE.DirectionalLight(0xfff1d6, 3)
    sun.position.set(-3, 2, 4)
    scene.add(sun, new THREE.AmbientLight(0x2a3c66, 0.7))

    const geo = new THREE.SphereGeometry(1, 128, 96)
    unit = new Float32Array(geo.attributes.position.array)
    globe = new THREE.Mesh(geo, earthMaterial())
    scene.add(globe)

    // outline of the shape (amber) against the exact circle (cyan)
    const ring = Array.from({ length: 180 }, (_, k) => new THREE.Vector3(Math.cos((k / 180) * 2 * Math.PI), Math.sin((k / 180) * 2 * Math.PI), 0.02))
    profile = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring), new THREE.LineBasicMaterial({ color: COLORS.amber, depthTest: false }))
    profile.renderOrder = 2
    profile.frustumCulled = false
    const circle = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring), new THREE.LineBasicMaterial({ color: COLORS.cool, transparent: true, opacity: 0.9, depthTest: false }))
    circle.renderOrder = 2
    scene.add(profile, circle)
    circle.userData.ref = true
    refCircle = circle

    // faint reference sphere of radius 1
    ref = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(1, 24, 16)), new THREE.LineBasicMaterial({ color: COLORS.cool, transparent: true, opacity: 0.35 }))
    scene.add(ref)
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -1.5, 0), new THREE.Vector3(0, 1.5, 0)]), new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity: 0.5 })))

    moon = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), new THREE.MeshStandardMaterial({ color: 0xcfc8b8, roughness: 1 }))
    moon.position.set(2.5, 0, 0)
    scene.add(moon)
    ctx.label(L.moon, moon, 'sm').offset = new THREE.Vector3(0, 0.32, 0)
    ctx.label(L.pole, new THREE.Vector3(0, 1.6, 0))
    ctx.label(L.equator, new THREE.Vector3(1.5, -0.05, 0.4), 'sm')
    ctx.label(L.axis, new THREE.Vector3(0, -1.62, 0), 'sm mid')
    drawn = ''
  },

  update(dt) {
    const target = Math.round(ctx.params.shape)
    let moved = false
    for (let i = 0; i < MODES; i++) {
      const goal = i === target ? 1 : 0
      const next = Math.abs(goal - w[i]) < 0.002 ? goal : w[i] + (goal - w[i]) * Math.min(1, dt * 5)
      if (next !== w[i]) moved = true
      w[i] = next
    }
    const key = w.map((x) => x.toFixed(3)).join()
    if (moved || key !== drawn) {
      reshape()
      drawn = key
    }
    ref.visible = !!ctx.params.ref
    refCircle.visible = !!ctx.params.ref
    moon.visible = w[3] > 0.4
    if (ctx.params.spin) globe.rotation.y += ctx.motion * dt * 0.25
    ctx.setReadout('real', t.chapters.shape.real[target])
  },

  dispose() {
    for (let i = 0; i < MODES; i++) w[i] = i === 0 ? 1 : 0
  },
}

const def: ChapterDef = {
  key: 'shape',
  module: mod,
  controls: [
    {
      id: 'shape', kind: 'range', section: 1, min: 0, max: MODES - 1, step: 1, value: 1,
      format: (v) => t.chapters.shape.modes[Math.round(v)],
    },
    { id: 'ref', kind: 'toggle', section: 1, value: 1 },
    { id: 'spin', kind: 'toggle', section: 1, value: 1 },
  ],
  formulas: [{ section: 1, tex: 'f = \\frac{a - c}{a}' }],
  readouts: [{ id: 'real', section: 1 }],
}
export default def

