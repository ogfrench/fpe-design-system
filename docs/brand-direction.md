# FPE brand direction

Decision record: 26 December 2026. Approved by François in the brand-direction discussion. This document defines the target identity; it does not claim that existing implementation or published packages already comply.

## Direction

**Hypermodern Expressive** remains the design philosophy. **Contextual art direction** is the method. **Atmospheric Monochrome** is the default public expression of FPE itself.

FPE is recognizable through its angular monogram, IBM Plex typography, deliberate composition, editorial hierarchy, material sensitivity, purposeful motion and accessible interfaces. The visual treatment adapts to the subject, audience and experience. Color is a creative choice, not a mandatory brand signature.

The previous fuchsia-to-violet gradient remains a valued, supported expression. Do not remove it from the creative vocabulary or force every experience to use monochrome. Stop treating it as the universal default.

### Default FPE public identity

- Charcoal and graphite grounds, white and silver highlights, carefully controlled tonal depth. The dark account mark is a white monogram on charcoal rather than pure black; exact application colors should be checked against approved assets and contrast requirements.
- Abstract sculptural forms, atmospheric lighting, fine organic photographic grain, soft optical diffusion and generous negative space. Aim for tactile, cinematic material studies rather than generic glossy 3D, neon glows, or indiscriminate texture overlays.
- Keep the monogram geometry unchanged. Use white, black or inherited color by default according to background and contrast. The original colored variants remain available when deliberately chosen.
- Keep grain, blur and sculptural expression in the art direction, not on small text, data, focus indicators, or every interface surface. Clean editorial typography and accessible controls remain the foundation. Preserve light-mode usability.
- Choose artwork for context; do not make a single shader, texture or image compulsory.

### Contextual art direction

Start from the subject, audience, tone and intended interaction. Select palette, imagery, materials, lighting, texture, composition and motion to serve that brief. Preserve the FPE constants without forcing a decorative motif. Existing semantic tokens, shadcn primitives and accessibility safeguards remain the functional foundation; allow contextual overrides through the established theme architecture when justified and validated. Preserve semantic status/data distinctions rather than forcing everything to grayscale.

The original fuchsia-to-violet palette can be selected for an energetic expressive project. Other projects may use monochrome, earthy tones, or entirely different contextual palettes. These are possibilities, not fixed presets or a required theme picker. Avoid building a new theming framework unless evidence warrants it.

Dune is a **practice case only**, for exploring environmental palette, monumental scale, chiaroscuro and cinematic material/texture. It is not a permanent FPE influence, a required website section, a default theme, or a request to reproduce third-party logos, film stills or proprietary artwork. Keep the exercise separate from public brand assets.

## Proposed public copy

These are starting points, to refine against the actual rendered site:

- Title: FPE | Design System
- Description: FPE is a personal design system built around contextual art direction, expressive materials, precise typography, accessible interfaces and considered motion.
- Brand positioning: Hypermodern Expressive. A design system that adapts its visual language to the context.
- Social preview: use original FPE-owned atmospheric monochrome artwork and the unchanged monochrome mark; confirm composition at social-preview aspect ratios. No fuchsia gradient as default.
- Favicon and default account/plugin identity: monochrome mark with an appropriate contrasting ground; match the approved account icon where applicable.

## Implementation handover

Use the repository's existing architecture and instructions. Inspect current main and branch state before changing anything. Treat this decision as the target direction, not a claim that the old implementation already matches.

Known source map from initial inspection:
- `site/index.html`: description, theme color, title, version, gradient SVG favicon; add coherent canonical/social metadata where needed (Open Graph and X/Twitter). Use the verified public URL https://fpedesign.xyz and an actual published, FPE-owned preview asset. Confirm asset path and deployed response; do not invent URLs. Maintain the offline export contract.
- `site/Sections.tsx`, `site/content.ts`, `site/styles.css`, `site/Header.tsx` and other site components: current hero, logo gallery, swatches, color copy, gradient styling, component examples and motion. Review as a whole; update default expression and explicitly present color expressions as optional. Preserve original material studies as historical or contextual examples rather than deleting them.
- `tokens/fpe.tokens.json`, `scripts/build.mjs`, `css/fpe-theme.css`, `registry.json`, `registry/fpe-logo.tsx`, `registry/fpe-hero.tsx`: canonical tokens, generated outputs, registry and React defaults. Replace mandatory gradient use in defaults (including keylines, gradient text and marks) with appropriate neutral treatment. Preserve intentionally available gradient variants and token/API compatibility wherever practical; inspect consumers and avoid gratuitous breaking changes. Regenerate outputs from their source, not by patching generated CSS alone.
- `assets/brand/` and `assets/materials/`: canonical monogram, original artwork, rights and inventory. Reuse verified owned assets where suitable. New default artwork must match the reference direction and be reviewed, not simply presumed correct. The user's chat reference images have not been copied into this repository.
- `README.md`, `docs/architecture.md`, `docs/typography.md`, `docs/accessibility.md`, `docs/figma.md`, `AGENTS.md`, relevant product passport/roadmap and brand README: reconcile current instructions, including old requirements to use gradient edges or treat fuchsia as obligatory. Preserve rights and security instructions. Audit rather than rewrite unrelated docs or historical releases.
- `plugins/chatgpt/skills/fpe-design/SKILL.md`, `plugins/claude/skills/fpe-design/SKILL.md`: keep both source skills aligned. Teach art direction based on context, default to the monochrome mark and neutral UI, choose the original gradient only when it serves the brief. Update manifest descriptions and brand colors/icons where relevant, and packaged references. Installed copies remain stale until a separately authorized release/install.
- `tests/system.test.mjs`: current checks intentionally enforce old gradient default favicon, keylines, styling and skill language. Update only expectations superseded by this decision; retain tests for optional gradient support, contrast, geometry, generated registry parity, packaging and actual behavior. Add regressions proving neutral defaults and coherent metadata.

## Acceptance

- [ ] Baseline captured and full inventory of active gradient defaults and old brand claims reviewed; distinguish intentionally retained assets, history and optional APIs.
- [ ] Default website is atmospheric monochrome with coherent visual hierarchy and original mark. Compare real rendered desktop and mobile screenshots in dark and light modes; inspect grain, imagery, contrast, controls, navigation, focus and motion. No blanket gradient enforcement or texture on functional text.
- [ ] Metadata, favicon, social preview and public copy match the default identity; preview assets exist in the actual static build and offline behavior is accounted for. Validate the share card visually.
- [ ] Token source, generated CSS, registry, logo and hero defaults agree; contextual color and original gradient remain available by intentional choice. Verify representative consumer apps and semantic/accessibility behavior rather than only static strings.
- [ ] Documentation, both AI skill sources, package metadata and brand assets agree. The skills can produce distinct context-appropriate treatments without inventing compulsory palettes or frameworks.
- [ ] A private contextual practice case (Dune-inspired, original assets only) can demonstrate flexibility; it is not a public-site deliverable or dependency.
- [ ] Run `npm run check` and `npm run package` when affected; inspect archive contents/checksums, consumer and host acceptance as applicable. Preserve release/security gates. Record actual evidence on exact PR head.
- [ ] Review final diff, reconcile product passport and document unresolved proof gaps. Stop before merge, release, production deployment or installation unless separately authorized.

## Handover boundary

This initial change is a design decision and implementation brief only. No UI, metadata, runtime token, plugin release or production change is represented as implemented. The next agent owns implementation after transfer; verify branch/PR status first and keep one writer. No version bump, merge, deployment, release or installation is authorized by this brief.
