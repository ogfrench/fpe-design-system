# FPE Design System: phased roadmap

## P0. Identity [logo correction committed on main]
- [x] Continuous compound-path master SVG
- [x] Pink, white-on-black and black-on-white mark assets
- [x] Brand usage and rights notes
- [ ] Optical geometry validation against the original Figma file at very small sizes
- [ ] Figma staging specimen updated to corresponding true backgrounds

## P1. Portable foundations [released in v2026.11.3]
- [x] Mode-aware semantic tokens and contrast-aware primary foreground
- [x] CSS theme bridge to shadcn/Tailwind v4
- [x] Motion durations, easings, reduced-motion CSS
- [x] Root GitHub registry with theme, logo and optional hero
- [x] Validate shadcn CLI resolving `owner/repo/item` from the repository (`Registry consumer smoke`, pinned to a commit)

## P2. Reference experience [released in v2026.11.3]
- [x] Responsive HTML brand guide, including true monochrome marks
- [x] Components and motion specimens, theme toggle, copy controls, mobile navigation
- [x] Single-file offline HTML export
- [ ] Visual browser QA in a testable headless browser or Netlify preview
- [ ] WCAG 2.2 AA manual review and assistive technology tests

## P3. Integration [released in v2026.11.3]
- [x] Claude Code skill plugin package
- [x] ChatGPT private skills-only plugin package
- [x] Netlify static build and security headers
- [ ] Activate plugin installations in Claude and ChatGPT
- [x] Validate Next.js, Vite, Base UI and Radix consumer fixtures: install, build and a limited browser smoke test ([compatibility](compatibility.md))
- [ ] Netlify deploy preview and performance scores

## P4. Full production system [future version]
- [ ] Foundation scales: opacity, typography across breakpoints, more motion patterns, elevation and surface materials
- [ ] shadcn registry blocks for application shells, dashboards, data displays and presentations
- [ ] Figma component reconciliation and native variable modes when plan supports it
- [ ] Localization/RTL and content design system
- [ ] Automated component interaction, accessibility and screenshot regression suite
- [ ] Public contribution policy, CalVer migration guides, and release cadence

The v2026.11.3 release is intentionally a foundation, **not** a claim that the entire design system is finished. Each later milestone needs evidence and published compatibility support.

## Digital visual direction

Hypermodern Expressive with contextual art direction; atmospheric monochrome is FPE's default; the original gradient is only an example implementation. See [brand direction](brand-direction.md). Supersedes the earlier black, white and fuchsia direction.

- [ ] Figma styles and specimens updated to the new default
- [ ] Real-host skill acceptance with contrasting briefs
