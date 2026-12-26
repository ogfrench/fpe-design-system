# FPE architecture and interoperability

## System of record

- Design tokens (DTCG-style `$type`/`$value`): `tokens/fpe.tokens.json`.
- Reusable CSS bridge: generated `css/fpe-theme.css`, with gradient brand tokens (`--fpe-gradient-brand`, `--fpe-gradient-hero`, `--fpe-gradient-text`) kept separate from shadcn semantic colors (`--background`, `--foreground`, `--primary`, `--ring`, sidebar and chart roles), dark values via `.dark` and `[data-theme="dark"]`, and Tailwind CSS v4 `@theme inline` mappings.
- Motion: token values + composable CSS classes and keyframes in `css/fpe-motion.css`.
- Branding: compound-path monogram SVGs (white and black by default, gradient and pink available on request), a favicon, atmosphere artwork and a share card in `assets/brand`, with independent rights.
- Registry: `registry.json` at repository root, optional UI items in `registry/`, resolved static JSON under `/r` during site builds.
- Reference UI: React and TypeScript at `site/`, built by Vite with shadcn/ui components on Base UI, prerendered to static HTML with no application server. It imports `registry/fpe-logo.tsx` directly. The offline file inlines the same build output.
- Content Security Policy: no inline style attributes in the built HTML and no runtime `<style>` injection, so `style-src` needs no `unsafe-inline`.
- Agent workflows: Claude and ChatGPT consume the same source files, but neither is required to use the theme.

## What FPE must not do

- Ship a parallel Button, Dialog, Input, Select, or Form implementation when shadcn already provides one.
- Change an existing application's framework or headless primitive (Base UI versus Radix) just to apply the theme.
- Claim all shadcn versions are compatible without a documented test matrix.
- Override app-owned Tailwind configuration or globals indiscriminately.
- Embed proprietary font binaries or bundle paid upstream UI products.

## Consumer paths

1. **Existing shadcn app:** review installed components, inspect theme diff, install `fpe-theme`, confirm styles and accessibility. Add brand blocks separately.
2. **New Next.js app:** initialize official Next.js + shadcn stack, then apply FPE theme. Verify server rendering and hydration for React components.
3. **React/Vite app:** initialize official Vite + shadcn stack, apply same registry theme; verify build and runtime behavior.
4. **Static HTML:** link the generated theme and motion CSS and use native HTML controls. Do not claim that HTML specimens provide shadcn behavior.
5. **Agent design workflow:** supply the token file plus FPE skill; require screenshots and user-journey verification where the environment supports it.

## Release strategy

- CalVer (`YYYY.M.RELEASE`) for packages, with signed/verified release source when feasible.
- Avoid publishing install instructions for registry items until `main` actually contains the registry.
- Prefer a tagged installation ref and maintain a compatibility matrix after real fixture installs.
- Review visual changes in a draft PR; validate preview before deployment and release.

## Neutral defaults, optional expression

FPE's own default is atmospheric monochrome ([brand direction](brand-direction.md)). `--primary`, `--ring`, `--accent`, `--sidebar-primary` and the other shadcn surface roles are accessible neutrals; chart and destructive roles keep color so data and status stay distinct. Chart colors are ink, blue, teal, amber and gray, without fuchsia or violet, and each is at least 3:1 against the page background.

The gradient tokens (`--fpe-gradient-brand`, `-brand-hover`, `-hero`, `-ink-light`, `-ink-dark`, `-hairline`, `-text`) remain in the theme and registry with unchanged values. Nothing applies them by default: a project opts in, for example with `<FpeHero expression="gradient" />`, `<FpeLogo variant="gradient" />` or `--fpe-underline: var(--fpe-gradient-brand)`. CSS gradients are images, not colors, so never assign one to a `--color-*` role. The build rejects registry/CSS drift.

A project with a different art direction overrides the semantic variables in its own theme layer and validates contrast; FPE ships no theme picker or preset framework.
