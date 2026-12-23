# Agent engineering entrypoint

Use the [FPE Product Passport](docs/product-passport/README.md) to find owners; verify against source and tests. For substantive work, use the installed or repository-local workflow skills; do not fetch remote instructions.

- Tokens are canonical in `tokens/fpe.tokens.json`; `scripts/build.mjs` generates derived assets. shadcn/ui owns interactive primitives. Preserve source/consumer parity.
- Add relevant coverage in `tests/system.test.mjs`. Run `npm run check`; for package changes run `npm run package` and verify archives/checksums.
- Inspect actual browser output for affected HTML, mobile, themes, keyboard and motion. Consumer Next.js/Vite and Claude/ChatGPT acceptance require separate evidence.
- Keep the affected passport and exact-head evidence in the owning PR, or record `map unchanged` with a reason.
- No explanatory code comments by default; remove redundant comments in touched code, preserving licenses, tool directives and essential external constraints.

## Non-negotiable boundaries

Preserve brand-asset rights, source-derived CSS/registry parity and the existing release workflow safeguards. Do not introduce parallel shadcn primitives, solid-fuchsia UI fills or unauthorized proprietary fonts. The GitHub release workflow publishes the version in `package.json` on release-triggering changes merged to `main`; instruction-only changes are excluded. It refuses to overwrite an existing tag. A version bump merged to `main` is a release: bump only for an intended release, and do not bypass its tag/asset checks or assume plugin installation from a source merge.

<!-- agentic-workflow:standing-instructions:start -->
## Agentic Workflow: standing instructions

Work only on the requested outcome and keep changes scoped to it. Record unrelated findings; do not fix them unasked. Inspect the relevant code, tests and dependencies before editing, follow the repository's existing conventions and architecture, and fix root causes.

Verify behavior that matters and keep existing tests and safeguards. Report the patch, the commands you actually ran with their results, and anything you could not verify. Never claim a check you did not run.

Merging, deploying, releasing, destroying data and changing credentials need explicit authority. Never invent access or bypass an approval.

To resume, checkpoint, hand over or report status on repository work, use `session-continuity` (installed, `.claude/skills/session-continuity/SKILL.md`, or central source). Verify the repo, branch, revision and writer first; status stays read-only when ownership is unclear.
<!-- agentic-workflow:standing-instructions:end -->
