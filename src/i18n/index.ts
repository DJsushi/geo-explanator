import katex from 'katex'
import { cs, type Dict } from './cs'

// Optional English dictionary: picked up only if src/i18n/en.ts exists and ?lang=en is set.
const extra = import.meta.glob<{ default: Dict }>('./en.ts', { eager: true })
const wantEn = new URLSearchParams(location.search).get('lang') === 'en' && extra['./en.ts']

export const t: Dict = wantEn ? extra['./en.ts'].default : cs
export const locale = t.meta.lang

const nf = new Map<number, Intl.NumberFormat>()
/** Locale-aware number (Czech decimal comma). */
export function fmt(n: number, digits = 0): string {
  let f = nf.get(digits)
  if (!f) nf.set(digits, (f = new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })))
  return f.format(n)
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const NB = ' '
/** Czech typesetting: no line break after one-letter words or between number and unit. */
function nbsp(s: string): string {
  const one = /(^|[\s(„])([vkszouaiVKSZOUAI]) /g
  return s.replace(/\b([sj])\. ([šz])\./g, `$1.${NB}$2.`).replace(one, `$1$2${NB}`).replace(one, `$1$2${NB}`).replace(/° ([sj]\.)/g, `°${NB}$1`).replace(/(\d) (?=[a-zA-Z°%µ])/g, `$1${NB}`)
}

/** Minimal inline markup: **bold** and $KaTeX$. Everything else is escaped text. */
export function rich(s: string): string {
  return s
    .split(/(\$[^$]+\$)/)
    .map((part) =>
      part.startsWith('$')
        ? katex.renderToString(part.slice(1, -1), { throwOnError: false })
        : esc(nbsp(part)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'),
    )
    .join('')
}

export const tex = (s: string, display = true) => katex.renderToString(s, { displayMode: display, throwOnError: false })
