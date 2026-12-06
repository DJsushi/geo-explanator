import '@fontsource/newsreader/300.css'
import '@fontsource/newsreader/400.css'
import '@fontsource/newsreader/400-italic.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import 'katex/dist/katex.min.css'
import './style.css'

import * as THREE from 'three'
import { rich, t, tex } from './i18n'
import { chapters } from './chapters'
import { disposeScene } from './chapters/earth'
import type { ChapterDef, ChapterText, Ctx, Label } from './chapters/types'
import { makeControl } from './ui/controls'
import { makeOverview, type Entry } from './ui/overview'

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T

// ---------- document meta ----------
document.documentElement.lang = t.meta.lang
document.title = t.meta.title
document.querySelector('meta[name=description]')!.setAttribute('content', t.meta.description)

// ---------- text column ----------
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const textOf = (c: ChapterDef) => (t.chapters as Record<string, ChapterText>)[c.key]
const params = new Map<string, Record<string, number>>()
const readouts = new Map<string, HTMLElement>()
const plotEls = new Map<string, HTMLElement>()
const plotKey = new Map<string, string>()
const entries: Entry[] = []
const plain = (s: string) => s.replace(/\$[^$]*\$/g, ' ').replace(/\*\*/g, '')

function buildText() {
  const main = $('text')
  const intro = document.createElement('section')
  intro.className = 'masthead'
  intro.dataset.chapter = chapters[0].key
  intro.innerHTML = `<h1>${rich(t.masthead.title)}</h1><p class="lead">${rich(t.masthead.lead)}</p><p class="hint">${rich(t.masthead.scroll)}</p>`
  main.append(intro)

  chapters.forEach((c) => {
    const tx = textOf(c)
    const p: Record<string, number> = {}
    c.controls.forEach((d) => (p[d.id] = d.value ?? 0))
    params.set(c.key, p)

    const art = document.createElement('article')
    art.id = `ch-${c.key}`
    tx.sections.forEach((s, si) => {
      const sec = document.createElement('section')
      sec.dataset.chapter = c.key
      sec.id = `s-${c.key}-${si}`
      entries.push({ id: sec.id, chapter: c.key, heading: s.heading, text: plain(s.p.join(' ')) })
      if (si === 0) sec.innerHTML = `<h2>${rich(tx.title)}</h2>`
      sec.insertAdjacentHTML('beforeend', `<h3>${rich(s.heading)}</h3>`)
      const formulas = c.formulas.filter((f) => f.section === si)
      s.p.forEach((para, pi) => {
        sec.insertAdjacentHTML('beforeend', `<p>${rich(para)}</p>`)
        if (pi === Math.min(1, s.p.length - 1)) formulas.forEach((f) => sec.insertAdjacentHTML('beforeend', `<div class="formula">${tex(f.tex)}</div>`))
      })
      const here = c.controls.filter((d) => d.section === si)
      const ro = c.readouts.filter((r) => r.section === si)
      const pl = (c.plots ?? []).filter((q) => q.section === si)
      if (here.length || ro.length || pl.length) {
        const box = document.createElement('div')
        box.className = 'instrument'
        here.forEach((d) => box.append(makeControl(d, tx, p)))
        ro.forEach((r) => {
          const dl = document.createElement('dl')
          dl.className = 'readout'
          dl.innerHTML = `<dt>${rich(tx.readouts[r.id])}</dt><dd>–</dd>`
          readouts.set(`${c.key}.${r.id}`, dl.querySelector('dd')!)
          box.append(dl)
        })
        pl.forEach((q) => {
          const fig = document.createElement('figure')
          fig.className = 'plot'
          fig.innerHTML = `<div></div><figcaption>${rich(tx.plots![q.id])}</figcaption>`
          plotEls.set(`${c.key}.${q.id}`, fig.firstElementChild as HTMLElement)
          fig.firstElementChild!.innerHTML = q.draw(p) // reserve the height before the chapter is first shown
          box.append(fig)
        })
        sec.append(box)
      }
      art.append(sec)
    })
    main.append(art)
  })
}

// ---------- renderer / scene manager ----------
const canvas = $<HTMLCanvasElement>('gl')
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
const labelsEl = $('labels')
let labels: Label[] = []
const stage = $('stage')
let size = { w: 1, h: 1 }

new ResizeObserver(() => {
  size = { w: stage.clientWidth, h: stage.clientHeight }
  renderer.setSize(size.w, size.h, false)
  camera.aspect = size.w / size.h
  camera.zoom = size.h < 500 ? 0.9 : 1 // short mobile stage: pull back so models fit
  camera.updateProjectionMatrix()
}).observe(stage)

function makeCtx(c: ChapterDef): Ctx {
  const seen: Record<string, number> = { ...params.get(c.key) }
  return {
    pressed(id) {
      const n = params.get(c.key)![id] || 0
      const hit = n !== (seen[id] || 0)
      seen[id] = n
      return hit
    },
    params: params.get(c.key)!,
    text: textOf(c),
    motion: reduced ? 0.1 : 1,
    setReadout(id, text) {
      const el = readouts.get(`${c.key}.${id}`)
      if (el && el.dataset.v !== text) {
        el.dataset.v = text
        // "299 m·s⁻¹": number in mono, unit in sans
        const i = text.indexOf(' ')
        el.innerHTML = i < 0 ? text : `${text.slice(0, i)} <small>${text.slice(i + 1)}</small>`
      }
    },
    label(text, target, cls = '', center) {
      const el = document.createElement('span')
      el.className = `lbl ${cls}`
      el.textContent = text
      labelsEl.append(el)
      const l: Label = { el, target, center }
      labels.push(l)
      return l
    },
  }
}

let current: ChapterDef | null = null
/** redraw a chapter's plots only when its control values changed */
function drawPlots(c: ChapterDef) {
  const p = params.get(c.key)!
  const key = Object.values(p).join(',')
  if (plotKey.get(c.key) === key) return
  plotKey.set(c.key, key)
  c.plots?.forEach((q) => (plotEls.get(`${c.key}.${q.id}`)!.innerHTML = q.draw(p)))
}
function activate(c: ChapterDef) {
  current?.module.dispose()
  disposeScene(scene)
  labels.forEach((l) => l.el.remove())
  labels = []
  camera.fov = 36
  camera.up.set(0, 1, 0)
  current = c
  c.module.build(scene, camera, makeCtx(c))
  camera.updateProjectionMatrix()
  const n = chapters.indexOf(c) + 1
  const tx = textOf(c)
  $('plate').innerHTML = `${t.nav.plate} ${n}<em>${rich(tx.title)}</em>`
  $('caption').textContent = tx.caption
}

let target: ChapterDef = chapters[0]
let fading = false
function setTarget(c: ChapterDef) {
  target = c
  document.querySelectorAll<HTMLElement>('#nav button').forEach((b) => {
    b.classList.toggle('on', b.dataset.key === c.key)
    b.classList.toggle('done', chapters.findIndex((x) => x.key === b.dataset.key) < chapters.indexOf(c))
  })
  if (!fading && c !== current) fadeTo()
}
function fadeTo() {
  fading = true
  stage.classList.add('swap')
  setTimeout(() => {
    if (target !== current) activate(target)
    stage.classList.remove('swap')
    setTimeout(() => {
      fading = false
      if (target !== current) fadeTo()
    }, 260)
  }, 260)
}

// ---------- nav ----------
function buildNav() {
  const nav = $('nav')
  nav.setAttribute('aria-label', t.nav.label)
  chapters.forEach((c, i) => {
    const b = document.createElement('button')
    b.dataset.key = c.key
    b.title = textOf(c).nav
    b.innerHTML = `<span class="n">${i + 1}</span><span class="name">${rich(textOf(c).nav)}</span>`
    b.addEventListener('click', () => $(`ch-${c.key}`).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }))
    nav.append(b)
  })
}

// ---------- which chapter is active ----------
let io: IntersectionObserver | null = null
const mq = matchMedia('(max-width: 799px)')
function observe() {
  io?.disconnect()
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) setTarget(chapters.find((c) => c.key === (e.target as HTMLElement).dataset.chapter)!)
    },
    { rootMargin: mq.matches ? '-58% 0px -22% 0px' : '-45% 0px -45% 0px' },
  )
  document.querySelectorAll('#text section').forEach((s) => io!.observe(s))
}
mq.addEventListener('change', observe)

// ---------- loop ----------
const v = new THREE.Vector3()
let last = performance.now()
let raf = 0
function frame(now: number) {
  raf = requestAnimationFrame(frame)
  const dt = Math.min((now - last) / 1000, 0.05)
  last = now
  current?.module.update(dt)
  if (current) drawPlots(current)
  camera.updateMatrixWorld()
  for (const l of labels) {
    if (l.target instanceof THREE.Object3D) l.target.getWorldPosition(v)
    else v.copy(l.target)
    if (l.offset) v.add(l.offset)
    let hidden = false
    if (l.center) hidden = v.clone().sub(l.center).dot(camera.position.clone().sub(v)) < 0
    v.project(camera)
    hidden = hidden || v.z > 1
    l.el.style.display = hidden ? 'none' : ''
    l.el.style.transform = `translate(${((v.x + 1) / 2) * size.w}px, ${((1 - v.y) / 2) * size.h}px)`
  }
  renderer.render(scene, camera)
}
document.addEventListener('visibilitychange', () => {
  cancelAnimationFrame(raf)
  if (!document.hidden) {
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
})

buildText()
buildNav()

// overview + search dialog, opened from the nav button, "/" or Ctrl/Cmd+K
const goTo = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', '#' + id)
  el.classList.remove('flash')
  void el.offsetWidth
  el.classList.add('flash')
}
const openOverview = makeOverview(chapters.map((c) => ({ key: c.key, title: textOf(c).title })), entries, t.overview, goTo)
const findBtn = document.createElement('button')
findBtn.className = 'find'
findBtn.setAttribute('aria-label', t.overview.title)
findBtn.innerHTML = `<span aria-hidden="true">⌕</span><span class="name">${t.overview.title}</span>`
findBtn.addEventListener('click', openOverview)
$('nav').prepend(findBtn)
document.addEventListener('keydown', (e) => {
  const typing = /^(input|textarea|select)$/i.test((e.target as HTMLElement).tagName)
  if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
    e.preventDefault()
    openOverview()
  }
})
if (location.hash) requestAnimationFrame(() => goTo(location.hash.slice(1)))
activate(chapters[0])
setTarget(chapters[0])
observe()
raf = requestAnimationFrame(frame)
