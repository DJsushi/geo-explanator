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

## Next task: add more of the notes, skip the niche

The user's last instruction: "don't condense as much, add more stuff, but skip stuff that is too niche, keep only the
most important stuff. Also check the diagrams." The diagrams were rendered with
`pdftoppm -r 70 -png podklady.pdf <dir>/p` and **pages 2, 4, 5, 6, 7, 8, 10, 12, 14, 15, 16 and 18 were viewed**. The
other figure pages were **not** yet viewed: 9, 11, 13, 17 and 19-29. Of these, look mainly at 19-20 (tides) and
22-26 (seismology). Use `pdftotext -layout -f N -l N podklady.pdf -` for the text of one page.

What the viewed diagrams contain (mostly standard textbook figures by Mietelski, Vanýska and others):
- p2: vector interpretation of Coriolis acceleration on a disc; decomposition of $\omega_Z$ into $\omega_Z\sin\varphi$
  and $\omega_Z\cos\varphi$ at two latitudes on a sphere.
- p4: seasonal and long-term changes of the length of day (graphs).
- p5: tectonic pole-flattening figure; p6: annual parallax and aberration geometry (a moving-car analogy).
- p7: axis tilt 23.5° / 66.5° to the ecliptic; the four seasonal Earth positions with day/night.
- p8: the solstice and equinox noon-ray diagrams with latitude angles.
- p10: insolation geometry and table 13.5 (extraterrestrial insolation by latitude).
- p12: graphs of equivalent latitudes for 65° N over 1 Myr (glacials Donau/Günz/Mindel/Riss/Würm).
- p14-16: precession force diagram, shift of the vernal point, pole-force diagram.
- p18: tidal gravity vectors (Earth-Moon barycentre, forces at points Z, S, N), tide-curve elements
  (SUM, 0H, B1/B2, C1/C2, D1/D2) and the lunar-day tidal ellipsoid mechanism.

Content that is **still missing** and worth adding (keep it compact; the existing text is deliberately short):
- Ch. 1-2: the Coriolis vector derivation and the $\omega_1,\omega_2$ decomposition (one paragraph and a formula);
  day and night, the tidal wave and the Earth's shape as consequences of rotation; the Foucault pendulum rate.
- Ch. 3: ecliptic and zodiac, Kepler laws (name them in one line), sidereal vs tropical year, the insolation
  formula and the annual insolation regime (equator: two maxima; pole at the summer solstice +36 %), the climate
  belts, the Milanković Π cycle (0°/90°/180°/270°), the glacials Günz-Mindel-Riss-Würm.
- Ch. 4: the vernal-point shift and its consequences, pole motion (Chandler 14 months, Euler 12 months), pole force.
- Ch. 5 (largest gap): barycentre of Earth-Moon and the Sun tidal formula $\gamma_S$, tide terms (high/low water,
  SUM, 0H, tidal interval), the lunar day 24 h 50 min, the tide inequalities (Moon orbit tilt 5°9′, declination
  28°36′, the 61.5° rule, half-monthly 14.8 d, parallactic about 40 %), the tide types in more detail
  (mixed irregular), port time, bores (Elbe 150 km, Amazon pororoca), the Bay of Fundy, storm surge, crust tides,
  atmosphere tides, the tidal slowdown of rotation (about 25 s per 50 years), libration.
- Ch. 6: elastic wave basics (wavefront, hodochrone, Huygens/Fermat/superposition), surface waves
  (Rayleigh, Love), reflection/refraction/conversion with Snell's law, why wave energy decays, Bullen layers A-G,
  Conrad discontinuity and asthenosphere (100-150 km), epicentral and hypocentral time, pleistoseist area, swarms,
  the MCS scale and isoseist maps, how a seismograph works, Richter vs moment scale details, seismic zones
  (circum-Pacific 80 %, Mediterranean, mid-ocean ridges), seismic noise.
- Skip as too niche: the history of solar-constant values, Greenwich latitude data, meteor counts, port-time numbers
  for single ports, the Hull/Hamburg values, the Bangladesh death toll, individual coral counts, the pole-force
  drift angles, and similar.

Constraints when adding text: keep sentences short and in the user's own-words Czech style. Add paragraphs to the
existing `sections` or append new sections; keep control and formula section indexes in the chapter files correct
if you insert a section before one that has a control. Two figures in the notes differ from textbooks (lunisolar
precession Sun 60 % / Moon 40 %; Polaris closest in 2013 versus the usual about 2100); the site follows the notes
and the user was told so. Check every new Czech paragraph and every number against the PDF text.

## Done before this handover

- All six chapter scenes with physics checked visually: the north pole leans toward the Sun at the June solstice, the
  Coriolis trace deflects right for a counterclockwise disc, the tide shell is Legendre P2 for Moon plus 0.46 Sun,
  S waves stop at the outer core, and the shadow zone is drawn from the ray tracer.
- Reduced motion, mobile layout (45svh sticky stage, nav scroll offset), label occlusion, and chapter nav progress.
- Commits so far: scaffold, feature, docs, fix. Make the next commits small (for example one per chapter's added text).
