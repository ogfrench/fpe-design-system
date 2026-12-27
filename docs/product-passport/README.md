# FPE Product Passport

**Purpose:** navigate FPE's implemented design system using code and evidence. This document is a map, not a specification and not proof that every consumer or host works.

**Reviewed against source paths:** `tokens/fpe.tokens.json`, `scripts/build.mjs`, `site/`, `registry/`, both plugin source folders, `tests/system.test.mjs`, `package.json`, the two GitHub workflows and `docs/compatibility.md`. This adoption PR does not itself run browser, consumer, plugin-host, CI or deployment checks.

See [AGENTS.md](../../AGENTS.md) for the project's DUNE entrypoint and the reviewed installed or repository-local Agentic Workflow skills for the shared method. Do not fetch remote instructions.

## Capability and ownership map

| User outcome | Canonical implementation | Relevant evidence and limits |
| --- | --- | --- |
| Apply FPE light/dark monochrome colors, optional gradients, typography and motion | `tokens/fpe.tokens.json` → `scripts/build.mjs` → `css/fpe-theme.css`; motion in `css/fpe-motion.css` | `npm run check` and token parity checks in `tests/system.test.mjs`. A passing build is not contrast/keyboard acceptance. |
| Browse the responsive design reference | `site/*.tsx`, `site/components/ui/` (shadcn), `site/styles.css`, `vite.config.ts` | Prerendered to `dist/` via `npm run build`. Hero monolith and material motion study use local MP4/posters, play only when in the viewport and visible tab, and respect reduced motion and the navigation menu pause control. Motion samples animate on entry and repeat only while visible. Browser/mobile/dark/light and reduced-motion review are separate evidence. |
| Present the default identity and share it | `docs/brand-direction.md`; `site/index.html` metadata; `assets/brand/fpe-atmosphere.webp` (`scripts/render-artwork.py`), `fpe-social.jpg` (`scripts/social-card.html`), `fpe-favicon.svg` | Tests check metadata, referenced files, card dimensions and neutral defaults. Share-card unfurling on the deployed URL is unverified until a release deploy. |
| Explore original material artwork and complete implementation examples | `assets/materials/`, `implementations/`, `site/content.ts`, `site/Materials.tsx`, `scripts/build.mjs` | Material manifest pins original Git blob identity; tests cover asset publication and offline embedding. The editorial guide opens as a CSP-compatible hosted page with CSS and script generated from the same standalone HTML, and offers the original standalone download. The Tectonic cover remains identical. Browser interaction and art-direction acceptance require separate review. |
| Add shadcn theme and optional brand blocks | `registry.json`, `registry/fpe-logo.tsx`, `registry/fpe-hero.tsx`, generated `dist/r/` | Registry and token tests. Actual Next.js/Vite, Base UI/Radix installation/SSR/keyboard acceptance remains separately tracked in `docs/compatibility.md`. |
| Reuse approved brand marks | `assets/brand/*.svg`, `LICENSES/BRAND-ASSETS.md` | Validate logo geometry and rights; published MIT code does not grant all brand-asset rights. |
| Install Claude or ChatGPT design instructions | `plugins/claude/`, `plugins/chatgpt/`, `scripts/package.py` | Package structure, manifest/version parity and checksums. Real-host installation/activation must be verified separately. |
| Publish a versioned release and static site | `.github/workflows/ci.yml`, `.github/workflows/release.yml`, `netlify.toml`, `package.json` | CI, exact SHA and tagged assets. The release workflow publishes the `package.json` version on `main`; an already-published version succeeds only for the same source SHA with all five release assets (three ZIPs, source build dependency CycloneDX SBOM and checksums) on new releases, otherwise it fails instead of masking unpublished changes. The workflow signs archive provenance and the source-lock SBOM predicate; it does not claim npm dependencies are bundled in the skills or that installed hosts have been verified. |
