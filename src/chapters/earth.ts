import * as THREE from 'three'

// One cached texture for every chapter; the scene disposer never touches textures.
let tex: THREE.Texture | null = null
const waiting: THREE.MeshStandardMaterial[] = []
new THREE.TextureLoader().load(import.meta.env.BASE_URL + 'earth.jpg', (t) => {
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  tex = t
  waiting.forEach((m) => {
    m.map = t
    m.emissiveMap = t
    m.color.set(0xffffff)
    m.needsUpdate = true
  })
})

export const COLORS = { amber: 0xf2a93b, cool: 0x6fd3e6, paper: 0xebe5d3, ink: 0x070b17 }

export function earthMaterial(): THREE.MeshStandardMaterial {
  // faint emissive copy of the map keeps the night side readable
  const m = new THREE.MeshStandardMaterial({
    color: tex ? 0xffffff : 0x1b3a63, map: tex, emissive: 0x7fa6d9, emissiveMap: tex, emissiveIntensity: 0.3, roughness: 0.85, metalness: 0,
  })
  if (!tex) waiting.push(m)
  return m
}

/** Lat/lon lines every `step` degrees on a sphere of radius r. */
export function graticule(r: number, step = 30, opacity = 0.22): THREE.LineSegments {
  const pts: number[] = []
  const seg = 96
  const at = (lat: number, lon: number) => {
    const p = (lat * Math.PI) / 180
    const l = (lon * Math.PI) / 180
    return [r * Math.cos(p) * Math.cos(l), r * Math.sin(p), -r * Math.cos(p) * Math.sin(l)]
  }
  for (let lat = -90 + step; lat < 90; lat += step)
    for (let i = 0; i < seg; i++) pts.push(...at(lat, (i / seg) * 360), ...at(lat, ((i + 1) / seg) * 360))
  for (let lon = 0; lon < 360; lon += step)
    for (let i = 0; i < seg / 2; i++) pts.push(...at(-90 + (i / (seg / 2)) * 180, lon), ...at(-90 + ((i + 1) / (seg / 2)) * 180, lon))
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
  return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: COLORS.paper, transparent: true, opacity }))
}

const atmoVert = `varying vec3 vN; varying vec3 vV;
void main(){ vec4 wp = modelMatrix*vec4(position,1.); vN = normalize(mat3(modelMatrix)*normal);
vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix*viewMatrix*wp; }`
const atmoFrag = `uniform vec3 sun; uniform vec3 color; varying vec3 vN; varying vec3 vV;
void main(){ float f = pow(1.0 - abs(dot(vN,vV)), 4.0);
float lit = 0.25 + 0.75*smoothstep(-0.3, 0.6, dot(vN, sun));
gl_FragColor = vec4(color, f*lit*0.55); }`

export interface Earth {
  group: THREE.Group
  /** spins with the planet; add markers here */
  body: THREE.Group
  /** world-space direction towards the Sun (for the rim shader) */
  sun: THREE.Vector3
}

/** Textured globe + graticule + atmosphere rim. Radius 1. */
export function makeEarth(): Earth {
  const group = new THREE.Group()
  const body = new THREE.Group()
  body.add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), earthMaterial()))
  body.add(graticule(1.004))
  const sun = new THREE.Vector3(1, 0.3, 0.6).normalize()
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(1.05, 64, 48),
    new THREE.ShaderMaterial({
      vertexShader: atmoVert,
      fragmentShader: atmoFrag,
      uniforms: { sun: { value: sun }, color: { value: new THREE.Color(COLORS.cool) } },
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  )
  group.add(body, atmo)
  return { group, body, sun }
}

/** Dispose geometries and materials (not textures) of everything in the scene, then empty it. */
export function disposeScene(scene: THREE.Scene) {
  scene.traverse((o) => {
    const m = o as THREE.Mesh
    m.geometry?.dispose()
    const mat = m.material as THREE.Material | THREE.Material[] | undefined
    if (Array.isArray(mat)) mat.forEach((x) => x.dispose())
    else mat?.dispose()
  })
  scene.clear()
}
