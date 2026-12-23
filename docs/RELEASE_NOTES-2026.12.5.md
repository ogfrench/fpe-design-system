# FPE Design System 2026.12.5

- Require reviewed, local or bundled skill instructions, with no external skill loading or activation.
- Package the same approved FPE brand skill and explicit design resources for Claude and ChatGPT; remove external instructional examples from the skill archives while retaining the public implementation example.
- Preserve licenses and brand rights. Make archives deterministic, validate their complete inventory and bytes, and fail closed for missing or symlinked resources.
- Retain and scan exact candidate archives in CI and bind release publication to the existing version, checksums and signed provenance controls.

No token values or registry interfaces change. Installed host acceptance and the coordinated downstream workflow sync remain separate from package publication.
