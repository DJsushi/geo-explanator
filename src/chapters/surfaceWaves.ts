import * as THREE from 'three'
import { COLORS } from './earth'

const N = 181 // markers from the epicentre (top of the disc) to the antipode, mirrored to both sides
const K = 16 // phase per radian along the rim
const SIDES = [1, -1]
const LOVE_COLOR = 0xe86f4c

/** Rayleigh (cyan, elliptical motion in the plane) and Love waves (red, motion across the plane) travelling along the rim of the cut disc. */
export function makeSurfaceWaves(face: THREE.Group) {
  const group = new THREE.Group()
  const count = N * SIDES.length
  const rest = new Float32Array(count * 2)
  const mk = (color: number, size: number) => {
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
    const p = new THREE.Points(g, new THREE.PointsMaterial({ color, size, sizeAttenuation: false, transparent: true, opacity: 0.95 }))
    p.frustumCulled = false
    return p
  }
  const ray = mk(COLORS.cool, 5)
  const love = mk(LOVE_COLOR, 5)
  const stems = new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 6), 3)),
    new THREE.LineBasicMaterial({ color: LOVE_COLOR, transparent: true, opacity: 0.5 }),
  )
  stems.frustumCulled = false
  group.add(ray, love, stems)
  group.position.z = 0.02
  group.visible = false
  face.add(group)

  SIDES.forEach((s, si) =>
    Array.from({ length: N }, (_, i) => {
      const th = (i / (N - 1)) * Math.PI
      rest.set([Math.sin(th) * s, Math.cos(th)], (si * N + i) * 2)
    }),
  )

  return {
    /** front: angular distance reached by the packet (rad) */
    update(front: number, on: boolean) {
      group.visible = on
      if (!on) return
      const a = ray.geometry.attributes.position as THREE.BufferAttribute
      const b = love.geometry.attributes.position as THREE.BufferAttribute
      const st = stems.geometry.attributes.position as THREE.BufferAttribute
      for (let si = 0; si < SIDES.length; si++)
        for (let i = 0; i < N; i++) {
          const j = si * N + i
          const th = (i / (N - 1)) * Math.PI
          const d = front - th
          const env = d < 0 ? 0 : Math.exp(-(((d - 0.5) / 0.5) ** 2)) / Math.sqrt(Math.max(Math.sin(th), 0.25)) // fades behind the packet and with distance
          const ph = Math.sin(K * d)
          const ph2 = Math.cos(K * d)
          const x = rest[j * 2]
          const y = rest[j * 2 + 1]
          const s = SIDES[si]
          const tx = Math.cos(th) * s // tangent (direction of travel)
          const ty = -Math.sin(th)
          const rr = 0.045 * env * ph // radial, then tangential: retrograde ellipse
          const tt = -0.025 * env * ph2
          a.setXYZ(j, x + x * rr + tx * tt, y + y * rr + ty * tt, 0)
          const lz = 0.09 * env * ph
          b.setXYZ(j, x * 1.012, y * 1.012, lz)
          st.setXYZ(j * 2, x * 1.012, y * 1.012, 0)
          st.setXYZ(j * 2 + 1, x * 1.012, y * 1.012, lz)
        }
      a.needsUpdate = b.needsUpdate = st.needsUpdate = true
    },
  }
}
