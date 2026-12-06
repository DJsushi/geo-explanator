export interface Series {
  pts: [number, number][]
  cls?: 'a' | 'b' | 'c' // a = cool (main), b = amber, c = muted
}
export interface PlotSpec {
  x: [number, number]
  y: [number, number]
  series: Series[]
  xticks: [number, string][]
  yticks?: [number, string][]
  /** vertical marker in x units */
  mark?: number
  /** unit labels for the two axes */
  xlab?: string
  ylab?: string
}

const W = 340
const H = 168
const M = { l: 44, r: 12, t: 12, b: 34 }

/** Tiny line plot as an SVG string. Colours come from CSS classes (.plot .a/.b/.c). */
export function plot(s: PlotSpec): string {
  const px = (x: number) => M.l + ((x - s.x[0]) / (s.x[1] - s.x[0])) * (W - M.l - M.r)
  const py = (y: number) => H - M.b - ((y - s.y[0]) / (s.y[1] - s.y[0])) * (H - M.t - M.b)
  const f = (n: number) => n.toFixed(1)
  const path = (p: [number, number][]) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${f(px(x))} ${f(py(y))}`).join('')
  const out: string[] = [`<svg viewBox="0 0 ${W} ${H}" role="img" xmlns="http://www.w3.org/2000/svg">`]
  out.push(`<path class="axis" d="M${M.l} ${M.t}V${H - M.b}H${W - M.r}"/>`)
  for (const [x, l] of s.xticks) out.push(`<path class="tick" d="M${f(px(x))} ${H - M.b}v4"/><text x="${f(px(x))}" y="${H - M.b + 16}" text-anchor="middle">${l}</text>`)
  for (const [y, l] of s.yticks ?? []) out.push(`<path class="grid" d="M${M.l} ${f(py(y))}H${W - M.r}"/><text x="${M.l - 6}" y="${f(py(y) + 4)}" text-anchor="end">${l}</text>`)
  if (s.mark !== undefined) out.push(`<path class="mark" d="M${f(px(s.mark))} ${M.t}V${H - M.b}"/>`)
  for (const k of s.series) out.push(`<path class="s ${k.cls ?? 'a'}" d="${path(k.pts)}"/>`)
  if (s.xlab) out.push(`<text class="lab" x="${W - M.r}" y="${H - 4}" text-anchor="end">${s.xlab}</text>`)
  if (s.ylab) out.push(`<text class="lab" x="${M.l}" y="9" text-anchor="start">${s.ylab}</text>`)
  out.push('</svg>')
  return out.join('')
}
