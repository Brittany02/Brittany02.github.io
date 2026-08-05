# Brittany02.github.io

Portfolio of Yingyang (Brittany) Zhou — six rooms (Home, About, Projects,
Photography, Resume, Contact), bilingual EN/中文, day/night, and six project
stories that open as full-screen overlays.

Static: no build step, no framework, no dependencies beyond Google Fonts.

## Files

```
index.html    markup + styles + the room shell
app.js        rooms, language, night mode, bubbles, story overlay, lightbox
projects.js   all project copy, resume rows, photo captions, media wiring
assets/
  photos/     p01–p22, the photography grid
  work/       project imagery used in covers, heroes and chapters
  media/      the three project videos
  posters/    poster5.jpg
  resume/     Yingyang-Zhou-Resume.pdf
bern/         the earlier naked-eye 3D page, kept at /bern/
```

Serve over HTTP rather than opening as `file://`:

```bash
python3 -m http.server 4173
```

## Where this came from

Ported from `Brittany Portfolio.dc.html`. That file is a design-tool document:
an `<x-dc>` template plus a `DCLogic` component, driven by `support.js`, which
requires `window.React` and `window.ReactDOM`. Neither is ever loaded — not in
the design file and not in the `github-pages/` export — so the export renders
nothing in a browser. The template and component were rewritten here as plain
DOM code. Behaviour is unchanged; project text is copied verbatim.

Two things were fixed on the way:

- **`componentDidMount` was declared twice** (design file lines 1262 and 1399).
  The second declaration silently replaced the first, so `applyTheme`,
  `buildBlobs`, `buildDecor` and the pointer-parallax listeners never ran — the
  drifting blobs and floating poppable bubbles were dead. Both bodies run now.
- **`<image-slot>` state was missing.** That element persists dropped images in
  a `.image-slots.state.json` sidecar which the export did not include, so all
  17 slots arrived empty. See below.

## Images

The design file referenced `assets/photos/p01–p22.jpg`, `assets/posters/`
and the resume PDF, but the export shipped no `assets/` directory at all —
only `uploads/`, holding 57 files under names like `截屏2026-08-05 16.05.01.png`.
Those were matched to the page's own alt text and renamed:

| Where | Source |
| --- | --- |
| `photos/p01–p22` | the 22 unique photos in `uploads/`, matched one-to-one against the captions in the design file, resized to 1600px (55MB → 6.6MB) |
| `photos/p23` | added in the second drop |
| `portraits/` | the three portrait/working shots |
| `posters/poster5.jpg` | `ChatGPT Image 2025年12月15日 02_09_39.png` — the Artistry Hub poster named in the alt text |
| `work/*` | the project screenshots, renamed from CJK filenames to ASCII |
| `media/*` | the three referenced videos |
| `resume/` | `Resume修改 - Yingyang Zhou V3.pdf` |

Three of the four Caruth Hall shots (`p18`, `p19`, `p20`) are the one guess in
that table — all three are the same building from similar angles, so swap them
in `projects.js` if they landed in the wrong order.

Files in `uploads/` that nothing referenced — the project PDFs, duplicate
videos, two error screenshots — were left out of the repo. They are still in
`Portfolio site with interactive rooms.zip`.

## Filling the empty slots

A second drop of `uploads/` supplied the posters, portraits and project slides,
so fifteen of the sixteen placeholders are now filled. One is left:
`story-travel-03` ("Survey findings / persona boards") — nothing in `uploads/`
matches it. To fill it, or to change any other, put a path in `SLOTS` at the
bottom of `projects.js`:

```js
const SLOTS = {
  "story-travel-03": "assets/work/survey.jpg",   // was ""
  ...
};
```

That object is the only place to edit — it replaces the design tool's
drag-and-drop sidecar.

## Tuning

`CFG` at the top of `app.js`: `language` (`'en'`/`'zh'`), `motionLevel` (1–10,
controls how many blobs, bubbles and twinkles spawn), `nightMode`.
`prefers-reduced-motion` disables the animation and parallax.
