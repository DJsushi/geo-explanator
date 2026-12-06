# Development notes

## Architecture

- `src/main.ts` builds the text column from the dictionary and the chapter definitions, owns the single `WebGLRenderer`, scene switching (always disposes the old scene), DOM labels, the nav, the overview dialog and the render loop (paused when the tab is hidden).
- Each `src/chapters/<key>.ts` default-exports a `ChapterDef`: `{ key, module: {build, update, dispose}, controls, formulas, readouts, plots? }`, registered in `src/chapters/index.ts`. Controls, readouts, formulas and plots attach to a **section index** of the chapter's `sections` array in `cs.ts`. Formulas appear after a section's second paragraph (or its only one). Controls, readouts and plots appear after its last paragraph.
- Text entry shape (`ChapterText` in `src/chapters/types.ts`): `nav, title, sections[{heading, p[]}], controls{id:{label}}, readouts{id: label}, plots{id: caption}, caption, labels{}`.
- Paragraph markup: `**bold**` and `$KaTeX$` only. `rich()` also adds Czech non-breaking spaces. Formulas in chapter files are language-neutral KaTeX; use `{,}` for decimal commas.
- A new section with no control, formula or plot needs no code change: add it to `sections`. If you insert a section before one that has a control, fix the section indexes in that chapter's `.ts` file.
- 3D labels are DOM spans projected each frame (`ctx.label`). `ctx.pressed(id)` is true once per button press. `ctx.motion` is about 1, or 0.1 under `prefers-reduced-motion`.
- `src/ui/plot.ts` draws a small SVG line plot from data; a chapter's `plots[].draw(params)` returns the SVG string and is redrawn when a control of that chapter changes.
- `src/chapters/rays.ts` is a small 2-D seismic ray tracer (P speed in the mantle `13.7 − 5.7·x^2.5`, constant 6.6 in the core, S stops at the core–mantle boundary). Its shadow zone is about 105°–139°.

## Rules of the project

- All user-visible strings live in `src/i18n/cs.ts`; no hardcoded text in code.
- No React, state library, router, lil-gui or unit tests. Keep modules small.
- Visual direction: dark blue-black "astronomical atlas at night", warm off-white text, amber (Sun) and cyan (vectors, waves) accents, Newsreader / IBM Plex Sans / IBM Plex Mono.
- Commit messages are Conventional Commits; the default branch is `master`.

## Checking by screenshot

`scripts/shot.py` opens the dev server, scrolls `#ch-<key> section[n]` into view, optionally runs a JS snippet, saves `shots/<prefix>-<key><n>.png` and prints console errors.

```sh
python scripts/shot.py 1440 900 d top rotation:0 tides:1 seismic:1
python scripts/shot.py 390 844 m top rotation:0            # mobile size
REDUCED=1 python scripts/shot.py 1440 900 r seismic:1       # prefers-reduced-motion
```

Environment: `CHROMIUM` (browser path, default `chromium` on PATH), `SHOT_DIR` (default `shots/`), `URL` (default `http://localhost:5173/`), `REDUCED=1`. Needs Python with Playwright; WebGL runs headless through SwiftShader. Software rendering is slow, so morphing scenes need a few seconds before the shot (`new Promise(r => setTimeout(r, 5000))` as the JS step).

## Where the site departs from the notes

- Semidiurnal tide period: the notes say 12 h 50 min, but their own lunar day (24 h 50 min) gives 12 h 25 min. The site shows 12 h 25 min.
- Typos not copied: deep earthquakes "700 m" are 700 km; tidal gravity "1,3·10⁶" is read as 10⁻⁶; "cirkumpolární" is circum-Pacific.
- The Coriolis derivation uses `(r₀ + vt)` instead of the notes' `(z₀ + vt)`, so that it differentiates to the stated result.
- Followed as in the notes although textbooks differ: the lunisolar precession split (Sun 60 %, Moon 40 %) and Polaris being closest to the pole in 2013.
- Skipped as too niche: Conrad's depth, single-port tide times, Greenwich latitude data, solar-constant history, disaster death tolls, pole-force drift angles, insolation table values.

## Gotchas

- Vite binds `localhost` (possibly IPv6 only), not `127.0.0.1`.
- After any `npm install`, check `git diff package.json`.
- Stale editor diagnostics appear after edits; trust `npx tsc --noEmit` and `npm run build`.
