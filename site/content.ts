export const sections = [
  ['foundations', 'Identity'],
  ['materials', 'Materials'],
  ['components', 'Components'],
  ['motion', 'Motion'],
  ['implementations', 'Examples'],
  ['install', 'Get started'],
] as const;

export const logos = [
  { tile: 'logo-tile-primary', file: 'fpe-mark-gradient.svg', alt: 'Signature FPE monogram in a fuchsia-to-violet gradient', label: 'Signature gradient' },
  { tile: 'logo-tile-black', file: 'fpe-mark-white.svg', alt: 'White FPE monogram on black', label: 'White on black' },
  { tile: 'logo-tile-white', file: 'fpe-mark-black.svg', alt: 'Black FPE monogram on white', label: 'Black on white' },
];

export const swatches = [
  { swatch: 'swatch-bright', name: 'Signature', values: ['#FF8FD3', '#F23D9F', '#C34BE5'] },
  { swatch: 'swatch-gradient', name: 'Depth', values: ['#C32083', '#941F61', '#2B0D42'] },
  { swatch: 'swatch-black', name: 'Black', values: ['#000000'] },
  { swatch: 'swatch-white', name: 'White', values: ['#FFFFFF'] },
];

export const roles = ['background', 'foreground', 'card', 'muted', 'muted-foreground', 'border', 'accent', 'destructive'];

export const typeScale = [
  ['display', 'Display', 'Obsidian', '100px / 600 / 1.13'],
  ['heading', 'Heading', 'Prismatic titanium', '68px / 600 / 1.17'],
  ['subheading', 'Subheading', 'Polished silver with liquid reflections', '22px / 600 / 1.34'],
  ['body', 'Body', 'Black and white form the base palette.', '16px / 400 / 1.6'],
  ['mono', 'Label, Plex Mono', '160 ms · standard', '12px / 500'],
] as const;

export const materials = [
  { name: 'Mercury', description: 'Polished silver with liquid reflections.', art: 'assets/materials/mercury-artwork.webp', thumb: 'assets/materials/mercury-thumbnail.webp', mark: 'assets/materials/fpe-mercury.png', filename: 'fpe-mercury.png' },
  { name: 'Prismatic titanium', description: 'Folded titanium with iridescent reflections.', art: 'assets/materials/hero.webp', thumb: 'assets/materials/prismatic-titanium-thumbnail.webp', mark: 'assets/materials/fpe-titanium.png', filename: 'fpe-titanium.png' },
  { name: 'Chromatic flux', description: 'Saturated color across curved surfaces.', art: 'assets/materials/chromatic-flux.webp', thumb: 'assets/materials/chromatic-flux-thumbnail.webp', mark: 'assets/materials/fpe-flux.png', filename: 'fpe-flux.png' },
  { name: 'Obsidian', description: 'Polished black surfaces with sharp highlights.', art: 'assets/materials/obsidian.webp', thumb: 'assets/materials/obsidian-thumbnail.webp', mark: 'assets/materials/fpe-obsidian.png', filename: 'fpe-obsidian.png' },
  { name: 'Diffraction', description: 'Spectral reflections on textured foil.', art: 'assets/materials/diffraction.webp', thumb: 'assets/materials/diffraction-thumbnail.webp', mark: 'assets/materials/fpe-foil.png', filename: 'fpe-foil.png' },
  { name: 'Liquid optics', description: 'Transparent forms that refract light.', art: 'assets/materials/liquid-optics.webp', thumb: 'assets/materials/liquid-optics-thumbnail.webp', mark: 'assets/materials/fpe-optics.png', filename: 'fpe-optics.png' },
];

export const statuses = [
  { label: 'Draft', icon: 'M3 8h10', strong: false },
  { label: 'Published', icon: 'M8 1.75a6.25 6.25 0 1 1 0 12.5a6.25 6.25 0 0 1 0-12.5ZM5.2 8.2l2 2l3.8-4.2', strong: false },
  { label: 'Needs review', icon: 'M8 2L14.5 13.5H1.5ZM8 6.5v3.2M8 11v1.1', strong: false },
  { label: 'Failed', icon: 'M8 1.75a6.25 6.25 0 1 1 0 12.5a6.25 6.25 0 0 1 0-12.5ZM5.75 5.75l4.5 4.5M10.25 5.75l-4.5 4.5', strong: true },
];

export const installs = [
  { id: 'install-theme', title: 'FPE theme', command: 'npx shadcn@latest add ogfrench/fpe-design-system/fpe-theme', note: 'Inspect the registry item and review its changes before installing.' },
  { id: 'install-hero', title: 'FPE hero', command: 'npx shadcn@latest add ogfrench/fpe-design-system/fpe-hero', note: 'A React hero component using the FPE theme.' },
];
