// Simplified 2-D seismic ray tracing in a cross-section of the Earth (R = 1).
// Radial velocity model: P speed rises with depth in the mantle and drops sharply at the core (kept constant inside it);
// S = 0.575 P in the mantle and cannot enter the liquid outer core. Rays bend by the continuous gradient and refract (Snell) at boundaries.

export const R_MOHO = 0.94 // exaggerated crust
export const R_CMB = 0.546
export const R_ICB = 0.19
export const FOCUS_Y = 0.97
export const DT = 0.012
const V_MAX = 13.7
const S_RATIO = 0.575
const MAX_STEPS = 1400

// mantle: v = 13.7 − 5.7·x^P with x = (r − R_CMB)/(1 − R_CMB): steep near the surface, flat above the core
const P = 2.5
const X = 1 - R_CMB
const vP = (r: number) => (r > R_CMB ? 13.7 - 5.7 * ((r - R_CMB) / X) ** P : 6.6)
const dvdr = (r: number) => (r > R_CMB ? (-5.7 * P * ((r - R_CMB) / X) ** (P - 1)) / X : 0)

export interface Ray {
  /** x,y pairs sampled every DT */
  pts: Float32Array
  /** last valid sample index */
  end: number
  /** how it ended */
  stop: 'surface' | 'cmb' | 'lost'
  /** angular distance of the surface exit from the epicentre, degrees */
  exit: number
  /** deepest radius reached */
  minR: number
}

export function traceRay(kind: 'P' | 'S', takeoff: number): Ray {
  const sf = kind === 'S' ? S_RATIO : 1
  let x = 0
  let y = FOCUS_Y
  let tx = Math.sin(takeoff)
  let ty = -Math.cos(takeoff)
  const pts = new Float32Array(MAX_STEPS * 2)
  pts[0] = x
  pts[1] = y
  let k = 0
  let stop: Ray['stop'] = 'lost'
  let exit = 0
  let minR = 1
  while (k < MAX_STEPS - 1) {
    const r = Math.hypot(x, y)
    const rx = x / r
    const ry = y / r
    const v = vP(r) * sf
    // d t/ds = (∇n − (∇n·t) t) / n with n = 1/v, ∇n = n'(r) r̂ ; the ray turns towards slower (shallower) rock
    const g = (-dvdr(r) * sf) / (v * v)
    const gt = g * (rx * tx + ry * ty)
    const ds = (v / V_MAX) * DT
    tx += (g * rx - gt * tx) * v * ds
    ty += (g * ry - gt * ty) * v * ds
    const tl = Math.hypot(tx, ty)
    tx /= tl
    ty /= tl
    const nx = x + tx * ds
    const ny = y + ty * ds
    const rn = Math.hypot(nx, ny)
    if (rn < minR) minR = rn

    for (const b of [R_CMB]) {
      if ((r - b) * (rn - b) >= 0) continue
      const goingIn = rn < r
      if (kind === 'S' && b === R_CMB && goingIn) {
        k++
        pts[k * 2] = nx
        pts[k * 2 + 1] = ny
        return { pts, end: k, stop: 'cmb', exit: 0, minR: R_CMB }
      }
      // Snell's law at the boundary, normal = outward radial vector
      const v1 = vP(b + (goingIn ? 1e-6 : -1e-6)) * sf
      const v2 = vP(b + (goingIn ? -1e-6 : 1e-6)) * sf
      const eta = v2 / v1
      const bx = nx / rn
      const by = ny / rn
      const tn = tx * bx + ty * by
      const ttx = tx - tn * bx
      const tty = ty - tn * by
      const s2 = eta * eta * (ttx * ttx + tty * tty)
      if (s2 >= 1) {
        // total internal reflection inside the core: we simply end the ray there
        k++
        pts[k * 2] = nx
        pts[k * 2 + 1] = ny
        return { pts, end: k, stop: 'lost', exit: 0, minR }
      }
      const c = Math.sqrt(1 - s2) * Math.sign(tn)
      tx = eta * ttx + c * bx
      ty = eta * tty + c * by
      break
    }
    x = nx
    y = ny
    k++
    if (rn >= 1) {
      x /= rn
      y /= rn
      pts[k * 2] = x
      pts[k * 2 + 1] = y
      exit = (Math.acos(Math.max(-1, Math.min(1, y))) * 180) / Math.PI
      stop = 'surface'
      break
    }
    pts[k * 2] = x
    pts[k * 2 + 1] = y
  }
  return { pts, end: k, stop, exit, minR }
}

/** Shadow zone of P waves in degrees: from the last arrival that stayed in the mantle to the first that crossed the core. */
export function shadowZone(): [number, number] {
  let lo = 0
  let hi = 180
  // coarse sweep plus a fine one around the angle where rays start to graze the core
  const angles = Array.from({ length: 1000 }, (_, i) => (i / 1000) * 1.5)
  for (let a = 0.3; a < 0.4; a += 0.0002) angles.push(a)
  for (const a of angles) {
    const r = traceRay('P', a)
    if (r.stop !== 'surface') continue
    if (r.minR > R_CMB) lo = Math.max(lo, r.exit)
    else if (r.minR < R_CMB - 0.03) hi = Math.min(hi, r.exit)
  }
  return [lo, hi]
}
