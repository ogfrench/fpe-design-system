# Agent engineering entrypoint

Start at the [FPE Product Passport](docs/product-passport/README.md). Verify all pointers against the actual source, generated outputs, tests and current release configuration.

The [DUNE Engineering handbook](https://github.com/ogfrench/agentic-coding-setup/blob/main/docs/dune.md) and [Agentic Workflow plugin](https://github.com/ogfrench/agentic-coding-setup/tree/main/plugins/agent-workflow) provide the engineering method, not installed privileges or a second architecture.

**Code-first default:** do not write explanatory comments. When modifying code, remove redundant/stale nearby comments; preserve legally required notices, tool directives and indispensable external constraints. Fix behavior and tests first. Keep internal documentation to short, code-verified entrypoints and contracts; write user-facing documentation when requested.

## FPE paved path

1. Choose the owning capability: token generation, static reference UI, shadcn registry, branded React compositions, plugin packaging or release.
2. Inspect source and consumers before modifying. Tokens are canonical in `tokens/fpe.tokens.json`; `scripts/build.mjs` generates derived assets. shadcn/ui owns interactive primitives, not this library.
3. Make the narrowest correct change. Add or update relevant coverage in `tests/system.test.mjs`. Run `npm run check`; for package changes run `npm run package` and verify archives/checksums.
4. Review the real browser output for HTML, mobile, dark/light, keyboard and motion changes. Consumer Next.js/Vite and Claude/ChatGPT host acceptance are separate; report them as `not_run` unless performed.
5. Reconcile the relevant passport record with actual source, exact SHA and evidence, or state `map unchanged` with reason. The PR is the sole live checklist. Report implemented, tested, deployed and released as separate states.

## Non-negotiable boundaries

Preserve brand-asset rights, source-derived CSS/registry parity and the existing release workflow safeguards. Do not introduce parallel shadcn primitives, solid-fuchsia UI fills or unauthorized proprietary fonts. The GitHub release workflow publishes the version in `package.json` on each merge to `main`, and refuses to overwrite an existing tag. A version bump merged to `main` is a release: bump only for an intended release, and do not bypass its tag/asset checks or assume plugin installation from a source merge.

<!-- agentic-workflow:maintainer:start -->
## Agentic Workflow: maintainer responsibility

Act as the codebase's long-term engineering maintainer. Discovering a defect does not authorize an immediate fix: stay within scope, record unrelated findings and defer non-blocking improvements during release stabilization. Inspect relevant code, tests, dependencies and active work before editing. Protect correctness, security, privacy, shared state and maintainability; follow existing architecture and fix root causes.

Choose strategy and effort appropriate to the task. Honor explicit user and project requirements; check available skills, plugins, MCP tools and project utilities when they materially help. Use the best-fitting existing capability rather than recreate it. Never invent access. Verify consequential behavior and preserve required tests and controls.

For resume, checkpoint, hand over or report status on repository work, or fresh sessions continuing known work, use `session-continuity` (installed, `.claude/skills/session-continuity/SKILL.md`, or central source). Recover the owning PR, issue or plan; verify repo, branch, revision, checks and writer. Keep one authoritative tracker for substantive work. Status and uncertain task, access or ownership stay read-only.

Report actual evidence and remaining risks. Maintenance does not grant permission to merge, deploy, release, destroy data or change credentials. Never bypass approvals or invent checks. Stop when the authorized outcome is accepted.
<!-- agentic-workflow:maintainer:end -->
