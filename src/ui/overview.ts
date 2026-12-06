export interface Entry {
  id: string
  chapter: string
  heading: string
  /** plain text of the section (no markup) */
  text: string
}
export interface OverviewText {
  title: string
  search: string
  none: string
  close: string
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
/** lower case without diacritics, one output character per input character so positions line up */
const fold = (s: string) => Array.from(s, (c) => c.normalize('NFD').replace(/\p{M}/gu, '')[0] ?? c).join('').toLowerCase()

/** Dialog with the chapter/section overview and a search box. Returns a function that opens it. */
export function makeOverview(chapters: { key: string; title: string }[], entries: Entry[], ui: OverviewText, go: (id: string) => void): () => void {
  const dlg = document.createElement('dialog')
  dlg.className = 'overview'
  dlg.setAttribute('aria-label', ui.title)
  dlg.innerHTML = `<header><input type="search" placeholder="${esc(ui.search)}" aria-label="${esc(ui.search)}" autocomplete="off"><button type="button" aria-label="${esc(ui.close)}">×</button></header><div class="ov-body"></div>`
  const input = dlg.querySelector('input')!
  const body = dlg.querySelector<HTMLElement>('.ov-body')!
  const folded = entries.map((e) => ({ head: fold(e.heading), text: fold(e.text) }))
  const title = (key: string) => chapters.find((c) => c.key === key)!.title

  const link = (e: Entry, extra = '') => `<a href="#${e.id}" data-id="${e.id}"><b>${esc(e.heading)}</b>${extra}</a>`

  function render(q: string) {
    const needle = fold(q.trim())
    if (!needle) {
      body.innerHTML = chapters
        .map((c, i) => `<section><h3><span>${i + 1}</span>${esc(c.title)}</h3>${entries.filter((e) => e.chapter === c.key).map((e) => link(e)).join('')}</section>`)
        .join('')
      return
    }
    const hits = entries
      .map((e, i) => ({ e, h: folded[i].head.indexOf(needle), t: folded[i].text.indexOf(needle) }))
      .filter((x) => x.h >= 0 || x.t >= 0)
      .sort((a, b) => Number(b.h >= 0) - Number(a.h >= 0))
      .slice(0, 30)
    body.innerHTML = hits.length
      ? hits
          .map(({ e, t: at }) => {
            let snip = ''
            if (at >= 0) {
              let a = Math.max(0, at - 50)
              if (a) a = Math.min(at, e.text.indexOf(' ', a) + 1) // start at a word boundary
              const z = Math.min(e.text.length, at + needle.length + 90)
              snip = `<small>${a ? '…' : ''}${esc(e.text.slice(a, at))}<mark>${esc(e.text.slice(at, at + needle.length))}</mark>${esc(e.text.slice(at + needle.length, z))}${z < e.text.length ? '…' : ''}</small>`
            }
            return link(e, `<em>${esc(title(e.chapter))}</em>${snip}`)
          })
          .join('')
      : `<p>${esc(ui.none)}</p>`
  }

  input.addEventListener('input', () => render(input.value))
  dlg.querySelector('button')!.addEventListener('click', () => dlg.close())
  dlg.addEventListener('click', (ev) => {
    if (ev.target === dlg) dlg.close() // click on the backdrop
    const a = (ev.target as HTMLElement).closest<HTMLAnchorElement>('a[data-id]')
    if (a) {
      ev.preventDefault()
      dlg.close()
      go(a.dataset.id!)
    }
  })
  document.body.append(dlg)
  render('')

  return () => {
    if (dlg.open) return
    dlg.showModal()
    input.select()
  }
}
