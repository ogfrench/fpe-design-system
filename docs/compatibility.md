# Compatibility and acceptance matrix

| Target | Desired support | Current status |
| --- | --- | --- |
| shadcn/ui semantic variables | Light/dark CSS variable bridge | Implemented in source, generation checks required |
| Tailwind CSS v4 | `@theme inline` mapping | Built in all four consumer fixtures, 2026.12.4 |
| Base UI based shadcn | Theme only, no primitives replaced | Button, Input and Checkbox smoke-tested in Vite and Next.js, 2026.12.4 |
| Radix based shadcn | Theme only, no primitives replaced | Button, Input and Checkbox smoke-tested in Vite and Next.js, 2026.12.4 |
| Next.js App Router | Registry install, SSR, hydration | Install, production build and browser smoke test passed, 2026.12.4 |
| Vite + React | Registry install and production build | Install, production build and browser smoke test passed, 2026.12.4 |
| Standalone HTML | Offline reference file | Chromium `file://` check at 390 and 1440px with the network blocked, 2026.12.4 |
| Claude | Self-contained skill and plugin | Versioned ZIP in GitHub Releases; actual Claude installation and task acceptance unverified |
| ChatGPT | Private skills-only plugin | Versioned ZIP in GitHub Releases; private installation/activation remains separate and unverified |
| Figma Starter | Visual reference, limited native modes | Staging exists; audit ongoing |

[Latest GitHub Release](https://github.com/ogfrench/fpe-design-system/releases/latest) and the [release archive](https://github.com/ogfrench/fpe-design-system/releases) list source, Claude and ChatGPT ZIPs and checksums (last source-verified: v2027.1.8, released 28 December 2026, with five assets including the source build dependency SBOM). Check actual tags and SHAs rather than assuming every source commit was published. Publication establishes archive availability only; source builds, consumer fixture tests and actual assistant-host behavior must be verified separately.

“100% compatible” will only apply to a specific validated matrix at a specific release. Do not infer support for all upstream versions, every headless primitive behavior, or unspecified frameworks from the presence of CSS tokens.

## 2026.12.4 consumer run (22 December 2026)

Four fresh apps from `shadcn@4.24.1 init` (Vite 8 and Next.js 16.5.1, each with Radix and Base UI; React 19.3; Tailwind CSS 4) installed `fpe-theme`, `fpe-logo`, `fpe-hero`, Input and Checkbox from the candidate build served locally. Each production build passed, and a Chromium check found the gradient tokens, the hero and logo, working controls, a light/dark switch, no overflow at 390px and no console or hydration errors. The `fpe-hero` dependency URL was pointed at the local build for this run. That run's fixtures are not kept. The `Registry consumer smoke` workflow repeats install and production build for the same four combinations from the exact commit, without a browser check. Not covered: dialogs, selects, tabs, tables, toasts, navigation, other browsers.

## Planned consumer test fixtures

`Registry consumer smoke` already covers install and production build for fixtures 1 and 2 with both Radix and Base UI. The other checks below remain planned.

1. Fresh Next.js App Router scaffold with standard shadcn setup and token theme; assert build, interactive controls, theme toggle and hydration.
2. Fresh React/Vite scaffold with standard shadcn setup and token theme; assert build and controls.
3. Component smoke suite: Button, Dialog, Input, Select, Checkbox, Tabs, Table, Toast, Navigation, Skeleton; check states and keyboard.
4. Radix + Base UI comparison with preserved behavior and no code changes to upstream components.
5. Regression screenshots at 390px, 768px, 1440px, in light/dark and reduced-motion modes.

No fixture is described as executed unless an actual run and result is retained.
