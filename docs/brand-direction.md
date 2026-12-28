# FPE brand direction

Decision record: 26 December 2026. Approved by François in the brand-direction discussion. This document defines the target identity. The repository source implements it from [PR #60](https://github.com/ogfrench/fpe-design-system/pull/60); releases from v2026.12.6 include it. Installed plugins change only when updated, and the Figma files have not been updated.

## Direction

**Hypermodern Expressive** remains the design philosophy. **Contextual art direction** is the method. **Atmospheric Monochrome** is the default public expression of FPE itself.

FPE is recognizable through its angular monogram, IBM Plex typography, deliberate composition, editorial hierarchy, material sensitivity, purposeful motion and accessible interfaces. The visual treatment adapts to the subject, audience and experience. Color is a creative choice, not a mandatory brand signature. FPE’s mark belongs to FPE-authored experiences. Independent projects should use their own logo, monogram or wordmark; the design system and its principles are not tied to FPE’s mark.

The previous fuchsia-to-violet gradient is one example of an implementation, not part of the visual identity (clarified by François, 26 December 2026). It remains in the repository for work that chooses it and is not shown on the landing page. Default surfaces, marks, actions, charts and material studies carry no fuchsia or violet. Do not force every experience to use monochrome.

### Default FPE public identity

- Charcoal and graphite grounds, white and silver highlights, carefully controlled tonal depth. The dark account mark is a white monogram on charcoal rather than pure black; exact application colors should be checked against approved assets and contrast requirements.
- Abstract sculptural forms, atmospheric lighting, fine organic photographic grain, soft optical diffusion and generous negative space. Aim for tactile, cinematic material studies rather than generic glossy 3D, neon glows, or indiscriminate texture overlays.
- Keep the monogram geometry unchanged. Use white, black or inherited color by default according to background and contrast. The original colored variants remain available when deliberately chosen.
- Keep grain, blur and sculptural expression in the art direction, not on small text, data, focus indicators, or every interface surface. Clean editorial typography and accessible controls remain the foundation. Preserve light-mode usability.
- Choose artwork for context; do not make a single shader, texture or image compulsory. In Blender studies, start with the actual form and lighting, then use restrained highlight rolloff, atmospheric tonal gradients and fine coherent photographic luminance grain in post-production. Keep the treatment consistent across stills and motion. See the [editorial guide implementation](../implementations/ai-first-design-guide/) for a practical example.

### Contextual art direction

Start from the subject, audience, tone and intended interaction. Select palette, imagery, materials, lighting, texture, composition and motion to serve that brief. Preserve the FPE constants without forcing a decorative motif. Existing semantic tokens, shadcn primitives and accessibility safeguards remain the functional foundation; allow contextual overrides through the established theme architecture when justified and validated. Preserve semantic status/data distinctions rather than forcing everything to grayscale.

The original fuchsia-to-violet palette is one example a project might select. Other projects may use monochrome, earthy tones, or entirely different contextual palettes. These are possibilities, not fixed presets or a required theme picker. Avoid building a new theming framework unless evidence warrants it.

Dune is a **practice case only**, for exploring environmental palette, monumental scale, chiaroscuro and cinematic material/texture. It is not a permanent FPE influence, a required website section, a default theme, or a request to reproduce third-party logos, film stills or proprietary artwork. Keep the exercise separate from public brand assets.

## Public copy

- Title: FPE | Design System
- Description: A flexible design system for websites and digital products, built around typography, materials and motion.
- Positioning: Hypermodern Expressive. A design system that adapts its visual language to the context.

## Evidence and open items

Implementation checklist, verification and proof gaps are recorded on PR #60. A private Dune-inspired practice case stays optional, separate from public assets and not a dependency.
