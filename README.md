# Země v pohybu: interaktivní 3D atlas

Single-page explainer of Czech physical-geography notes (Earth's motions, tides, seismology).
Vite + TypeScript + three.js (vanilla) + KaTeX. No framework, no state library.

## Run it

```sh
npm install        # once
npm run dev        # http://localhost:5173
```

Production check (strict `tsc`, then Vite build into `dist/`):

```sh
npm run build
npm run preview    # serves dist/
```

Requires Node 20+ and a browser with WebGL.

## Layout

- `src/i18n/cs.ts`: every user-visible string (Czech). `Dict = typeof cs`; a future `en.ts` typed as `Dict` must
  have all keys. `?lang=en` is read only if `src/i18n/en.ts` exists.
- `src/i18n/index.ts`: `t` (active dictionary), `fmt()` (Intl number format), `rich()` (`**bold**`, `$KaTeX$`).
- `src/chapters/*.ts`: one module per chapter exporting `{ build, update, dispose }` plus its controls, formulas and
  readouts. Registered in `src/chapters/index.ts`.
- `src/chapters/rays.ts`: the 2-D seismic ray tracer used by the last chapter.
- `src/main.ts`: builds the text column, the single WebGL renderer, scene switching (IntersectionObserver + fade).
- `public/earth.jpg`: NASA Blue Marble (public domain, via Wikimedia Commons).

## Checking the page by screenshot

`scripts/shot.py` opens the dev server (`http://localhost:5173/`), scrolls `#ch-<key> section[n]` into view,
optionally runs a JS snippet, saves `shots/<prefix>-<key><n>.png` and prints console errors. Start `npm run dev` first.

```sh
# python3 + playwright + a system Chromium (NixOS example)
nix-shell -p python3Packages.playwright --run \
  'python scripts/shot.py 1440 900 d top rotation:0 tides:1 seismic:1'
python scripts/shot.py 390 844 m top rotation:0          # mobile size
REDUCED=1 python scripts/shot.py 1440 900 r seismic:1     # prefers-reduced-motion
```

Environment: `CHROMIUM` (path to the browser, default: `chromium` on PATH), `SHOT_DIR` (default `shots/`),
`REDUCED=1`, `URL` (default `http://localhost:5173/`). Chromium is launched with `--use-angle=swiftshader --enable-unsafe-swiftshader` so WebGL works
headless. The step syntax is `key:sectionIndex[:js]`; `top` scrolls to the page top.
