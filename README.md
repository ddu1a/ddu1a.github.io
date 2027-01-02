# duaa — Archive

A pixel-styled photography archive published with GitHub Pages at <https://ddu1a.github.io/>.

## Adding or editing a photo

1. Put the full-size image in `display/` (JPG) and a small WebP thumbnail in `thumbs/`, using the same stem:
   `display/nature-example.jpg` and `thumbs/nature-example.webp`.
2. Add an entry to the matching category in `photos.json`:

```json
{
  "display": "display/nature-example.jpg",
  "thumb": "thumbs/nature-example.webp",
  "w": 2000,
  "h": 1500,
  "alt": "Description of what is in the photo",
  "caption": "Short title",
  "tag": "one word label",
  "exif": [["80", "ISO"], ["5.8MM", "FOCAL LENGTH"], ["F/2.8", "APERTURE"], ["1/250S", "SHUTTER"], ["Canon IXUS 70", "CAMERA"]]
}
```

   `tag` and `exif` are optional; `exif` powers the green data readout beside the photo in the viewer (press `I` or tap the photo to toggle it).
   Stable deep links are derived from `display`: `#photo=<category>-<filename stem>`.
3. Run `node build.js` to regenerate `script.js`, then commit all three (`photos.json`, `gallery.js` if changed, and `script.js`) plus the new images.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, cover screen and photo viewer |
| `style.css` | Pixel theme, light/dark and sepia modes, layout |
| `photos.json` | Source of truth for categories, captions, alt text, tags and EXIF |
| `gallery.js` | Runtime behaviour (gallery, viewer, Luna, themes, easter eggs) |
| `build.js` | Validates `photos.json` and generates `script.js` |
| `script.js` | Generated bundle loaded by `index.html` — do not edit directly |
| `display/` | Full-size photos shown in the viewer |
| `thumbs/` | WebP thumbnails shown in the grids |
| `fonts/` | Pixel font |

## Keyboard shortcuts

- `←` / `→` — previous / next photo in the viewer
- `Esc` — close the viewer
- `I` — toggle the EXIF readout
- `↑ ↑ ↓ ↓ ← → ← →` — secret sepia paper mode (on the cover or index)
