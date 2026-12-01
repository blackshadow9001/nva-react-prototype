# Waffles 2.0 · Stage 1 Vet Finder

The Stage 1 Vet Finder presentation as a React + TypeScript (Vite) app, ported 1:1 from the Claude artifact
[Waffles 2.0 · Stage 1 Vet Finder](https://claude.ai/artifact/Sv8nq9VzsU3476DTEEK7n2) (version `1796134340-9619`).

```bash
npm ci
npm run dev       # local dev server
npm run check     # every file copied from the artifact is still byte-identical
npm run build     # type-check + production build to dist/
```

## Controls

| Control | Mouse | Key |
| --- | --- | --- |
| Next / previous | dock arrows, “Continue” | → / ←, PageDown / PageUp, Space on cards |
| First / last step | | Home / End |
| All screens overview | grid icon, “All screens” | G |
| Replay this screen | replay icon | R |
| Presenter notes | notes icon | N |
| Full screen | full-screen icon | F |
| Device finish (iPhone colour) | half-circle icon | |
| Close overlays | click outside | Esc |

Deep links: `/#<step>` opens a step directly (1–22), e.g. `/#9` opens the laptop home screen.

## How it is built

- `src/presentation/Presentation.tsx`: the presentation markup as React components (ambient, iPhone, MacBook, cards, dock, overview, notes).
- `src/presentation/engine.ts`: the slideshow engine, a line-for-line TypeScript port of the artifact's script (timings, MacBook lift-and-zoom, device hand-offs, tap hints, keyboard, full screen). Mounted once by React, with teardown.
- `src/presentation/steps.ts`: the 22 steps, 4 chapters and image map, verbatim from the artifact.
- `src/presentation/presentation.css`: the artifact's stylesheet, byte-for-byte.
- `public/`: the 15 prototype screens (`*.dc.html`) with their runtime (`support.js`, `ds/shad/*` Syrup bundle), images and thumbnails, unchanged from the artifact. The devices load them in iframes, just as the artifact does.
- `source.json`: sha256 of every file taken from the artifact; `npm run check` fails if any of them drifts.
- `docs/original-index.html`: the artifact's original single-file shell, kept for reference.

## Deploy (Netlify)

`netlify.toml` builds with `npm ci && npm run build` and publishes `dist/`. Connect the repo in Netlify; each PR gets a deploy preview.
