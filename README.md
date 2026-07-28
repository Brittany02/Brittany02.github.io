# Brittany02.github.io

**Bern · Travel Concept** — a naked-eye 3D travel app concept, built as a single
static page.

The landscape has no pre-authored depth map. On load the photo is downsampled to
340px wide and a depth map is derived from it in JavaScript (luminance, a
green-minus-blue vegetation term, and a vertical gradient), blurred, then packed
into a texture: red = smooth depth driving the parallax, green = a sharp
foreground-foliage mask. Two WebGL layers sample it — one for the photo, one for
the foliage that spills over the content sheet — and the UI layers slide at
different rates, so the scene gains depth as you move the cursor or tilt a phone.

## Files

```
index.html      the whole page — markup, styles and the WebGL renderer
assets/         landscape, cards, avatar and icons
```

No build step and no dependencies. Because the depth map is built with
`getImageData`, the page must be served over HTTP rather than opened as a
`file://` URL, or the canvas is tainted and the 3D layers stay blank:

```bash
python3 -m http.server 4173
```

## Tuning

The `CFG` object at the top of the script in `index.html` holds the knobs:

| Key | Default | Effect |
| --- | --- | --- |
| `depthStrength` | `1` | Overall parallax amount (0–2) |
| `popOut` | `true` | Foliage spilling over the content sheet |
| `popCutoff` | `0.38` | How much foliage counts as foreground (0.2–0.8) |
| `autoSway` | `true` | Idle drift when the pointer is still |
| `showDepth` | `false` | Debug: render the depth map instead of the photo |

## Fallbacks

Without WebGL the flat landscape is shown behind the UI and the pop-out layer is
dropped. `prefers-reduced-motion` turns off the idle sway. The 375×812 frame is
scaled down to fit short or narrow viewports.
