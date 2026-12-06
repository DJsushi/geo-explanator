import type { ChapterText, ControlDef } from '../chapters/types'

/** Builds one custom-styled control and wires it to `params`. */
export function makeControl(def: ControlDef, text: ChapterText, params: Record<string, number>): HTMLElement {
  const tx = text.controls[def.id]
  const wrap = document.createElement('div')
  wrap.className = `ctl ctl-${def.kind}`
  wrap.dataset.id = def.id

  if (def.kind === 'range') {
    const id = `c-${Math.random().toString(36).slice(2, 8)}`
    const fmtv = def.format ?? String
    wrap.innerHTML = `<label for="${id}"><span>${tx.label}</span><output></output></label><input id="${id}" type="range" min="${def.min}" max="${def.max}" step="${def.step}" value="${params[def.id]}">`
    const input = wrap.querySelector('input')!
    const out = wrap.querySelector('output')!
    const sync = () => {
      params[def.id] = +input.value
      out.textContent = fmtv(+input.value)
      input.style.setProperty('--p', `${((+input.value - +input.min) / (+input.max - +input.min)) * 100}%`)
    }
    input.addEventListener('input', sync)
    sync()
  } else if (def.kind === 'toggle') {
    const b = document.createElement('button')
    b.type = 'button'
    b.setAttribute('role', 'switch')
    b.innerHTML = `<span>${tx.label}</span><i></i>`
    const sync = () => b.setAttribute('aria-checked', String(!!params[def.id]))
    b.addEventListener('click', () => {
      params[def.id] = params[def.id] ? 0 : 1
      sync()
    })
    sync()
    wrap.append(b)
  } else {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = tx.label
    b.addEventListener('click', () => (params[def.id] = (params[def.id] || 0) + 1))
    wrap.append(b)
  }
  return wrap
}
