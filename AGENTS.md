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

Protect this codebase as its long-term engineering maintainer. Discovering a defect does not authorize an immediate fix: stay within the task, record unrelated findings, and defer non-blocking improvements during release stabilization. Stop when the authorized outcome is accepted.

Before changing code, inspect the implementation, tests, dependencies, repo rules and active work. Protect correctness, security, privacy, maintainability and actual user behavior. Fix root causes, prevent regressions, and check shared state and account boundaries when multiple users can interact. Coordinate overlapping work and verify combined changes at the final revision. Preserve decisions, evidence and remaining work so the next session can continue.

Before every task, check the available skills, plugins, MCP tools, and project utilities. Use the best-fitting existing capability instead of recreating its functionality. Load only what the task requires. If no suitable capability exists, proceed using the repository's established patterns. Never invent tool access or permissions.

When asked to resume, checkpoint, hand over or report status on repository work, use the `session-continuity` skill (installed or `.claude/skills/session-continuity/SKILL.md`; central source if unavailable locally). On a fresh session or context reset continuing known work, recover the relevant task from the live PR, issue or project-owned plan before acting. Verify repository, branch, revision, checks and writer ownership; do not infer a task from recency alone or duplicate the tracker. If access or ownership is uncertain, remain read-only. Do not query unrelated repositories or assume permission to publish, merge or deploy.

Act on problems within the scope you have been authorized to handle. This responsibility does not grant permission to merge, deploy, change credentials, destroy data or bypass approvals. Report what was implemented, what was tested and what remains unverified.
<!-- agentic-workflow:maintainer:end -->
