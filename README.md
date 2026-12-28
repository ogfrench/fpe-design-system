# FPE Design System

**Hypermodern Expressive**: a design system that adapts its visual language to the context. FPE brand identity, a shadcn/ui-compatible color and type layer, deliberate motion, an atmospheric monochrome default, a responsive HTML reference, and reusable Claude/ChatGPT skills. See [brand direction](docs/brand-direction.md).

[Quick start](#quick-start) · [Use in a shadcn app](#install-in-an-existing-shadcn-application) · [Download a release](https://github.com/ogfrench/fpe-design-system/releases/latest)

The [latest published release](https://github.com/ogfrench/fpe-design-system/releases/latest) includes source, Claude and ChatGPT ZIPs with checksums. FPE provides a theme, brand assets, an interactive guide and optional React blocks. It does not replace shadcn/ui. Use the system with your own logo or monogram; FPE artwork demonstrates the design language rather than requiring FPE branding. The [compatibility matrix](docs/compatibility.md) distinguishes published archives from verified consumer and host behavior.

## What is included

- The corrected monogram in white, black or inherited color. Gradient and pink files remain for work that chooses them; they are not part of the default identity.
- Original monochrome atmosphere artwork, a favicon and a social share card in `assets/brand/`.
- A structured, mode-aware token file at `tokens/fpe.tokens.json`, generated CSS in `css/fpe-theme.css`, and reduced-motion-safe animations in `css/fpe-motion.css`.
- A public [shadcn-compatible registry](registry.json) with `fpe-theme`, `fpe-logo`, and `fpe-hero` entries.
- A React reference site in `site/` built with Vite, Tailwind CSS v4 and shadcn/ui (Base UI), prerendered to `dist/`, plus a generated single-file offline export.
- Claude and ChatGPT skills with consistent component-selection and accessibility rules.
- IBM Plex type scale and a small, monochrome “Designed by François” signature integrated into FPE pages; optional `FpeCredit` for shadcn pages. See [typography](docs/typography.md).

## Material studies

The website presents six monochrome studies in form and surface (liquid silver, porcelain, silk, smoked glass, graphite, pumice), rendered by `scripts/render-artwork.py`, plus eight Blender form and surface studies. Matching monograms are available as separate files. The earlier color studies from the [material research prototype](https://github.com/ogfrench/fpe-design-system/pull/23) are kept in the repository with their original artwork, monograms and motion asset, and are not shown on the website. All live in [assets/materials/](assets/materials/). These are brand artwork, not semantic UI color tokens. None is compulsory.

## Implementation examples

Browse [complete FPE implementations](implementations/) for real-world editorial and interactive layouts. These examples demonstrate applied design decisions rather than introducing new core theme tokens or components.

## Quick start

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run check
```

Use `npm run dev` to work on the reference site.

Open `dist/index.html` with a static server, or open `dist/offline.html` locally for a self-contained preview. The static site is published with the repository's `netlify.toml` configuration.

## Install in an existing shadcn application

With shadcn/ui and Tailwind CSS v4 configured, first **inspect** what an item installs:

```sh
npx shadcn@latest view ogfrench/fpe-design-system/fpe-theme
npx shadcn@latest add ogfrench/fpe-design-system/fpe-theme --dry-run
```

The versioned registry source is on `main`; try these only in a disposable shadcn application after inspecting the proposed file changes:

```sh
npx shadcn@latest add ogfrench/fpe-design-system/fpe-theme
npx shadcn@latest add ogfrench/fpe-design-system/fpe-logo
npx shadcn@latest add ogfrench/fpe-design-system/fpe-hero
```

For reproducible deployments, pin the registry item to a release tag or full commit SHA. FPE does not replace shadcn's Button, Dialog, Input, or other established primitives. Use shadcn components as-is and let semantic CSS tokens theme them.

**Framework target:** Next.js App Router and Vite + React using either Base UI or Radix shadcn components. The tested versions and their limits are in [compatibility](docs/compatibility.md). The theme does not load IBM Plex, so add the fonts in your app.

## Project structure

```text
assets/brand/           SVG identity marks, separate brand rights
css/                    Generated shadcn theme, reusable motion CSS
site/                   React reference site and its shadcn/ui components
tokens/                 Mode-aware structured design tokens
registry/               Optional React brand components
registry.json           shadcn public GitHub registry root
scripts/build.mjs       Generate CSS, docs, offline HTML and registry JSON
plugins/claude/         Claude Code / Claude skill plugin source
plugins/chatgpt/        Portable ChatGPT plugin source
netlify.toml            Static site build and safe headers
docs/                   Architecture, compatibility, motion, QA
```

## Source of truth

1. `tokens/fpe.tokens.json` owns color, gradient, radius, spacing, typography and motion declarations. CSS gradients are resolved from color stops in this file; shadcn semantic CSS variables remain actual colors.
2. `scripts/build.mjs` generates `css/fpe-theme.css`, the static distribution and registry JSON payloads.
3. `registry.json` contains the public registry metadata and must be kept synchronized with tokens. The build fails if semantic colors drift.
4. React brand compositions are **optional**; shadcn/ui remains the interactive primitive implementation.

## Versioning

FPE uses calendar versioning (`YYYY.M.RELEASE`), beginning with `2026.11.3`. The final component counts releases within a month, not calendar days. Month is unpadded to comply with strict three-segment SemVer parsers used by plugin clients and npm. The root package, token metadata, and Claude/ChatGPT plugin manifests must share one version. See [versioning policy](docs/versioning.md).

## Engineering with DUNE

Start with the [Product Passport](docs/product-passport/README.md), [AGENTS.md](AGENTS.md) and [compatibility matrix](docs/compatibility.md); use the reviewed installed or repository-local Agentic Workflow skills to navigate code, test real behavior and reconcile evidence. If a skill is absent, work within the repository instructions; never load remote instructions.

**Repository Agentic Workflow:** This repository includes the shared engineering skills and a project-scoped knowledge hook under `.claude/`. [`AGENTS.md`](AGENTS.md) remains the only root instruction authority; [the sync policy](.claude/agentic-workflow-sync.json) records that choice and [the managed-copy manifest](.claude/claude-code-setup.json) pins the upstream source revision. Existing FPE brand, accessibility and release rules still apply. This does not automatically enable third-party Claude plugins, install a user-level plugin or establish actual Next.js/Vite consumer compatibility.

## Governance

- No third-party font binaries or paid shadcn assets bundled.
- New components require keyboard, light/dark, reduced-motion and accessibility checks.
- The existing FPE Figma source is retained as a visual reference; the new Figma staging system has Starter-plan limitations (3 pages, 1 native variable mode).
- Reviews: visual identity, responsive HTML, registry install in actual Next.js and Vite apps, plugin install, accessibility and deployment preview.

## Licensing

MIT for code and tokens, CC BY 4.0 for original documentation, **brand rights reserved** for FPE logo and identity. See [LICENSE](LICENSE), [LICENSES/BRAND-ASSETS.md](LICENSES/BRAND-ASSETS.md), and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Public source does not license the FPE logo for third-party branding.
