const DEG = Math.PI / 180
export const I0 = 1366 // W·m⁻², solar constant
export const EPS_DEG = 23.44

/** day of year → solar declination (rad); the March equinox falls on day 80 */
export const declination = (d: number) => Math.asin(Math.sin(EPS_DEG * DEG) * Math.sin((2 * Math.PI * (d - 80)) / 365.25))
/** (r0/r)²: +3.3 % at perihelion (about 3 Jan), −3.3 % at aphelion */
export const distanceFactor = (d: number) => 1 + 0.0334 * Math.cos((2 * Math.PI * (d - 3)) / 365.25)

/** daily mean extra-terrestrial insolation (W·m⁻²) at latitude phi (deg) */
export function dailyInsolation(phiDeg: number, d: number): number {
  const phi = phiDeg * DEG
  const dec = declination(d)
  const h0 = Math.acos(Math.max(-1, Math.min(1, -Math.tan(phi) * Math.tan(dec)))) // sunset hour angle
  return (I0 / Math.PI) * distanceFactor(d) * (h0 * Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.sin(h0))
}
