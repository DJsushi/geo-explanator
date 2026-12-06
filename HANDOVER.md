# Handover

Status: the site works (six chapters, desktop and mobile, no console errors, `npm run build` passes).
The next job is to **add more of the notes' content**. See "Next task" below.

## The project in one paragraph

Single-page interactive 3D explainer of the Czech physical-geography notes in `podklady.pdf` (29 pages: Earth's
motions, tides, seismology). Vite + TypeScript + vanilla three.js + KaTeX, no framework. Czech text, prepared for a
later English translation. A sticky WebGL canvas sits on the right and the text scrolls on the left. An
IntersectionObserver swaps the scene by chapter, with a short fade. Read `README.md` for the file layout and for how
to run it and take screenshots.

## Rules from the user (keep following them)

- Reply in the user's language (English). The user's prompts arrive with caveman and ponytail style hooks; follow them.
- Git: Conventional Commits, default branch `master`, commit regularly. **Never commit `podklady.pdf`.** It is in
  `.gitignore`. The repo root also holds machine dotfiles (`.bashrc`, `.idea`, ...) that are ignored. Always
  `git add` explicit paths (`src README.md scripts ...`), never `git add -A` at the root.
- NixOS: missing programs run through `nix-shell -p <pkg> --run '...'`. Never install anything permanently.
  `python3` is not on PATH outside nix-shell; use `node` for scripted edits.
- Sandbox is off. `poppler-utils` and the TypeScript language server are installed.
- All user-visible strings live in `src/i18n/cs.ts` (typed object, `Dict = typeof cs`). No hardcoded text in code.
  Formulas are language-neutral KaTeX in the chapter files. Use `{,}` for decimal commas inside KaTeX.
- Not allowed: React, state libraries, routers, lil-gui, unit tests, extra build plugins. Keep modules small.
- Visual direction: dark blue-black "astronomical atlas at night", warm off-white text, amber (Sun) and cyan (vectors,
  waves) accents, Newsreader / IBM Plex Sans / IBM Plex Mono. Avoid purple, glass cards, emoji, centered hero.
- Controls are custom-styled inside the text column, next to the explanation they belong to.

## Architecture

- `src/main.ts` builds the text column from the dictionary and the chapter definitions, owns the single
  `WebGLRenderer`, scene switching (always disposes the old scene), labels, nav and the render loop (paused when the
  tab is hidden).
- Each `src/chapters/<key>.ts` default-exports a `ChapterDef`: `{ key, module: {build, update, dispose}, controls,
  formulas, readouts }`. Registered in `src/chapters/index.ts`. Controls and readouts attach to a **section index** of
  the chapter's `sections` array in `cs.ts`. Formulas appear after the section's second paragraph (or its only one).
  Controls and readouts appear after its last paragraph.
- `chapters/<key>` dictionary entry shape (`ChapterText` in `src/chapters/types.ts`): `nav, title, sections[{heading,
  p[]}], controls{id:{label}}, readouts{id: label}, caption, labels{}`.
- Paragraph markup: `**bold**` and `$KaTeX$` only. `rich()` also adds Czech non-breaking spaces.
- Extra text sections need no new scene: just append to `sections` of the nearest chapter. A new section with no
  control or formula needs no code change at all.
- 3D labels are DOM spans projected each frame (`ctx.label`). Optional `center` hides a label behind a sphere.
- `ctx.pressed(id)` is true once per button press. `ctx.motion` is about 1 normally and 0.1 under
  prefers-reduced-motion; use it for ambient animation.
- Chapters, in order: `rotation`, `coriolis`, `orbit` (seasons), `precession`, `tides`, `seismic`.
- `src/chapters/rays.ts` is a small 2-D seismic ray tracer. P speed in the mantle is
  `13.7 - 5.7*x^2.5`, and it is constant 6.6 in the core. S rays stop at the core-mantle boundary. The shadow zone
  it computes is about 105°-139°. Do not tune it again without a reason.

## Gotchas

- The Playwright MCP browser does not work here (no Chrome). Use `scripts/shot.py` (Python Playwright + system
  Chromium); see README. Export `CHROMIUM=/etc/profiles/per-user/djsushi/bin/chromium`, run it via
  `nix-shell -p python3Packages.playwright`, and start `npm run dev` first. A dev server started in one command
  must run in the background and is not reachable from a sandboxed command.
- A first `npm i` once overwrote `package.json` and dropped the `scripts` block; it is restored now. Check
  `git diff package.json` after any install.
- `earth.jpg` is a 3840×1920 NASA Blue Marble from Wikimedia Commons (public domain). Textures are cached and never
  disposed with the scene.
- Stale `tsc`/LSP diagnostics showed up several times after edits. Trust `npx tsc --noEmit` and `npm run build`.

## Content expansion (done)

All five planned chapters now carry most of the notes' material (pages 1-29 viewed). New in code:
- `src/ui/plot.ts` + `ChapterDef.plots`: small SVG line plots under a section, redrawn when a chapter control changes.
  Captions are in `cs.ts` under `plots`. Used for: annual insolation (orbit), tide curve for a lunar day (tides),
  ω₁/ω₂ by latitude (coriolis), pole wobble and pole force (precession).
- `src/chapters/insolation.ts` (daily extraterrestrial insolation), `surfaceWaves.ts` (Rayleigh/Love markers).
- tides: Moon declination and observer latitude controls, 61.5° critical parallels; seismic: Bullen A-G layers toggle,
  surface-wave toggle, magnitude/energy slider; rotation: exaggerated flattening toggle; precession: vernal point.
- Section indexes of controls/formulas/readouts were renumbered in every chapter .ts; check them if you insert sections.
- Dev server on NixOS binds `localhost` (not 127.0.0.1); use `URL=http://localhost:5173/` for shot.py.

Notes' own errors, not copied: semidiurnal period (notes 12 h 50 min, but lunar day 24 h 50 min gives 12 h 25 min);
"hluboká až 700 m" is 700 km; tidal gravity "1,3·10⁶" taken as 10⁻⁶; Conrad "18 km" and the Hamburg/Hull port times,
Greenwich latitudes, solar-constant history, Bangladesh toll, meteors-only-one-line were skipped.

## Done before this handover

- All six chapter scenes with physics checked visually: the north pole leans toward the Sun at the June solstice, the
  Coriolis trace deflects right for a counterclockwise disc, the tide shell is Legendre P2 for Moon plus 0.46 Sun,
  S waves stop at the outer core, and the shadow zone is drawn from the ray tracer.
- Reduced motion, mobile layout (45svh sticky stage, nav scroll offset), label occlusion, and chapter nav progress.
- Commits so far: scaffold, feature, docs, fix. Make the next commits small (for example one per chapter's added text).
