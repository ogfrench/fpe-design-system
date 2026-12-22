# FPE Design System 2026.12.4

- Rebuild the reference website with Vite, React, TypeScript, Tailwind CSS v4 and shadcn/ui on Base UI. The look, public URLs and anchors are kept.
- Buttons, inputs, the checkbox, status badges, the material picker, the mobile menu and toasts are now shadcn/ui components.
- The mobile menu is now a side sheet with a focus trap.
- The page is prerendered, so it reads without JavaScript. The offline file is built from the same output and grows from about 6 MB to 8.5 MB.
- Building now needs `npm ci` and Node.js 20.19+ or 22.12+.
- Record registry install results for Vite and Next.js with Radix and Base UI.

No token values, registry item interfaces or skill instructions change.
