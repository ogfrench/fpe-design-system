# Figma integration

Existing FPE source: https://www.figma.com/design/NbFXdD8CGq2PfSLSjj7pfj

New staging: https://www.figma.com/design/l5VvZI5ubmVcfpQCNruBqG

The original has three connected FPE libraries (Style Guide, UI Kit, Icons), 55 paint styles, 84 text styles, no local token variables. The staging currently has three pages, 46 variables across three collections, eight text styles, an early button variant set and a logo specimen. Treat this as a design **staging** file, not the released library.

Starter plan limitations observed: three pages and one mode per variable collection. CSS/registry support both themes; we cannot claim Figma's native variables support both under this plan.

Reconciliation path:

1. Inspect logo variants against the original vector and exact SVG assets.
2. Preserve the monogram. The direction is atmospheric monochrome by default with fuchsia and violet outside the identity ([brand direction](brand-direction.md)); the Figma files have not been updated to it. Do not bring mint into the released identity.
3. Upgrade/merge semantic tokens in Figma when variable mode limits allow.
4. Develop component specimen sheets, using FPE theme on established shadcn patterns rather than redesigning the primitive behavior.
5. Publish only after visual and functional validation.
