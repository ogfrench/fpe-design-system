# FPE Logo Assets

All SVG marks share the exact same repaired angular FPE monogram geometry. They use a compound fill path, without strokes or fragmented paths.

| File | Usage | Backdrop |
| --- | --- | --- |
| `fpe-mark-white.svg` | Default on dark | Charcoal (#101012) or other dark grounds |
| `fpe-mark-black.svg` | Default on light | White or very light grounds |
| `fpe-mark-gradient.svg` | One example expression, not part of the default identity | Ink or white, with sufficient contrast |
| `fpe-mark.svg` | Optional solid pink (#F23D9F), kept for compatibility | Ink or white |
| `fpe-favicon.svg` | Favicon: white mark on charcoal | Self-contained |

## Artwork

`fpe-atmosphere.webp` is original procedural FPE artwork: a matte ribbon form with raking light, diffusion and grain. Regenerate it with `python3 scripts/render-artwork.py` (NumPy and Pillow). `fpe-social.jpg` is the 1200×630 share card: a screenshot of `scripts/social-card.html` in a browser at that size with IBM Plex loaded.

`fpe-monolith-loop.mp4` is a silent 27.37-second loop of the original Blender sculpture (960 × 540, 30 fps); `fpe-monolith-poster.webp` is its matching initial frame. Six original monochrome materials unfold across 367 original native frames, hold the open form for 1.8 seconds, close using the same frames in reverse, hold the closed form for 1.2 seconds, and repeat without a jump or dissolve. The first and last frames use the same source pose; no interpolation or new rendering was needed. The post-processing grade uses a broad atmospheric tonal gradient, restrained highlight rolloff and fine coherent photographic luminance grain, preserving the original geometry, lighting, framing and complete unfolding sequence. The editable Blender source, original rendered frames and post-processing proof are retained separately in the owner’s production workspace.

`fpe-guide-cover.webp` is the original Blender Tectonic study (1920 × 1080), with the same photographic monochrome grading and fine grain as the other FPE artwork. The standalone example embeds these exact image bytes.

Backgrounds remain **transparent** in the SVGs for use across applications. Place them on the corresponding background, rather than encoding the background inside the symbol.

Do not stretch, recolor inconsistently, crop, outline, or reconstruct the symbol.

FPE logo, name and brand artwork are proprietary brand assets. Their inclusion in this public repository does not grant trademark or identity reuse rights. See [Brand Assets License](../../LICENSES/BRAND-ASSETS.md) for the complete scope.
