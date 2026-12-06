# Země v pohybu

**An interactive 3D atlas of the Earth's motions, tides and seismology.** Scroll through seven chapters; the model on the right changes with the text on the left. Text is in Czech and prepared for translation.

**[Open the live version](https://djsushi.github.io/geo-explanator/)**

![Země v pohybu: rotation chapter with the text column and the 3D globe](docs/img/hero.png)

The content follows Czech university notes on physical geography (Earth's motions, tidal phenomena, seismology). Everything is a model you can poke: sliders, toggles and small plots update live.

## Chapters

| # | Chapter | What you can do |
|---|---------|-----------------|
| 1 | Rotation | move a point along a meridian and see its speed and centrifugal acceleration; plot of day length from fossil corals |
| 2 | Shapes of the Earth | morph between sphere, rotation ellipsoid, geoid and tidal ellipsoid against a reference sphere |
| 3 | Coriolis force | launch a ball over a spinning disc; Foucault pendulum rate and ω₁/ω₂ by latitude |
| 4 | Orbit and seasons | drag the date, watch the subsolar point and terminator; annual insolation and noon sun height plots; Milanković cycles |
| 5 | Precession and nutation | scrub 26 000 years of the pole path, the vernal point and pole stars; pole wobble and pole force |
| 6 | Tides | Moon phase and declination, the 61.5° latitude rule, tide curve for a lunar day, spring/neap amplitude over a month |
| 7 | Earth structure and seismic waves | P/S rays and the shadow zone, surface waves, Bullen layers A–G, hodochrones, magnitude and energy |

A search box and chapter overview open with the `⌕` button, `/` or `Ctrl+K`.

<p>
  <img src="docs/img/shape.png" width="49%" alt="Tidal ellipsoid in the shapes chapter">
  <img src="docs/img/tides.png" width="49%" alt="Tides chapter with declination control and tide curve">
  <img src="docs/img/seismic.png" width="49%" alt="Seismic chapter with Bullen layers">
  <img src="docs/img/orbit.png" width="49%" alt="Orbit chapter with insolation plot">
</p>

## Run it

```sh
npm install
npm run dev        # http://localhost:5173
```

Production build (strict `tsc`, then Vite into `dist/`):

```sh
npm run build
npm run preview
```

Needs Node 20.19+ and a browser with WebGL. Pushing to `master` deploys `dist/` to GitHub Pages through `.github/workflows/pages.yml`.

## How it is built

Vite + TypeScript, vanilla [three.js](https://threejs.org/) and [KaTeX](https://katex.org/). No UI framework, no state library.

- `src/i18n/cs.ts` holds every user-visible string. A future `src/i18n/en.ts` typed as `Dict` is picked up with `?lang=en`.
- `src/chapters/*.ts`: one module per chapter with its scene, controls, formulas, readouts and plots.
- `src/ui/`: custom controls, tiny SVG plots, the overview/search dialog.
- `src/main.ts`: builds the text column, owns the single WebGL renderer and switches scenes by chapter.

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for the architecture, how to add a chapter and the screenshot script.

## Credits

- Earth texture: NASA Blue Marble (public domain, via Wikimedia Commons).
- Fonts: Newsreader, IBM Plex Sans and IBM Plex Mono through Fontsource (SIL OFL).
- Source material: lecture notes on physical geography (not included in this repository).

Some values (for example the real polar flattening, the geoid amplitude) are marked in the text as going beyond the notes. Scenes are didactic models, not simulations: shapes and the seismic crust are exaggerated, and the caption of each chapter says how.

## License

[MIT](LICENSE)
