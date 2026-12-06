import type * as THREE from 'three'

export interface ChapterText {
  nav: string
  title: string
  sections: { heading: string; p: string[] }[]
  controls: Record<string, { label: string; unit?: string; on?: string; off?: string }>
  readouts: Record<string, string>
  caption: string
  labels: Record<string, string>
  /** figcaptions of the plots, by plot id */
  plots?: Record<string, string>
}

export interface Label {
  el: HTMLElement
  /** world position, or an object whose world position is followed */
  target: THREE.Vector3 | THREE.Object3D
  offset?: THREE.Vector3
  /** centre of an opaque sphere the label can hide behind */
  center?: THREE.Vector3
}

export interface Ctx {
  /** values written by the DOM controls; buttons increment a counter */
  params: Record<string, number>
  text: ChapterText
  /** 1 normally, small when the user prefers reduced motion (use for ambient animation) */
  motion: number
  setReadout(id: string, text: string): void
  label(text: string, target: Label['target'], cls?: string, center?: THREE.Vector3): Label
  /** true once per button press (presses made before the chapter was built are ignored) */
  pressed(id: string): boolean
}

export interface ChapterModule {
  build(scene: THREE.Scene, camera: THREE.PerspectiveCamera, ctx: Ctx): void
  update(dt: number): void
  dispose(): void
}

export interface ControlDef {
  id: string
  kind: 'range' | 'toggle' | 'button'
  /** index of the text section the control sits under */
  section: number
  value?: number
  min?: number
  max?: number
  step?: number
  format?: (v: number) => string
}

export interface ChapterDef {
  key: string
  module: ChapterModule
  controls: ControlDef[]
  /** language-neutral KaTeX, placed under a section */
  formulas: { section: number; tex: string }[]
  /** live readout ids, placed under a section */
  readouts: { id: string; section: number }[]
  /** small SVG plots under a section, redrawn when a control of the chapter changes */
  plots?: { id: string; section: number; draw(p: Record<string, number>): string }[]
}
