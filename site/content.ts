export const sections = [
  ['foundations', 'Identity'],
  ['materials', 'Materials'],
  ['components', 'Components'],
  ['motion', 'Motion'],
  ['implementations', 'Examples'],
  ['install', 'Get started'],
] as const;

export const logos = [
  { tile: 'logo-tile-black', file: 'fpe-mark-white.svg', alt: 'White FPE monogram on charcoal', label: 'White on charcoal' },
  { tile: 'logo-tile-white', file: 'fpe-mark-black.svg', alt: 'Black FPE monogram on white', label: 'Black on white' },
];

export const swatches = [
  { swatch: 'swatch-charcoal', name: 'Charcoal', values: ['#101012'] },
  { swatch: 'swatch-graphite', name: 'Graphite', values: ['#18181B'] },
  { swatch: 'swatch-silver', name: 'Silver', values: ['#C9CBD1'] },
  { swatch: 'swatch-white', name: 'White', values: ['#FFFFFF'] },
];

export const typeScale = [
  ['display', 'Display', 'Graphite', '100px / 600 / 1.13'],
  ['heading', 'Heading', 'Liquid silver', '68px / 600 / 1.17'],
  ['subheading', 'Subheading', 'Polished silver with soft reflections', '22px / 600 / 1.34'],
  ['body', 'Body', 'Color depends on the project.', '16px / 400 / 1.6'],
  ['mono', 'Label, Plex Mono', '160 ms · standard', '12px / 500'],
] as const;

export const materials = [
  { name: 'Liquid silver', description: 'Polished silver with soft reflections.', use: 'Hero images and introductions.', art: 'assets/materials/monochrome/liquid-silver.webp', thumb: 'assets/materials/monochrome/liquid-silver-thumbnail.webp', mark: 'assets/materials/monochrome/fpe-liquid-silver.png', filename: 'fpe-liquid-silver.png' },
  { name: 'Porcelain', description: 'Matte white ceramic under one raking light.', use: 'Product images and editorial covers.', art: 'assets/materials/monochrome/porcelain.webp', thumb: 'assets/materials/monochrome/porcelain-thumbnail.webp', mark: 'assets/materials/monochrome/fpe-porcelain.png', filename: 'fpe-porcelain.png' },
  { name: 'Silk', description: 'Folded fabric with a low satin sheen.', use: 'Backgrounds with text.', art: 'assets/materials/monochrome/silk.webp', thumb: 'assets/materials/monochrome/silk-thumbnail.webp', mark: 'assets/materials/monochrome/fpe-silk.png', filename: 'fpe-silk.png' },
  { name: 'Smoked glass', description: 'Translucent volume with bright edges.', use: 'Layered systems and overlays.', art: 'assets/materials/monochrome/smoked-glass.webp', thumb: 'assets/materials/monochrome/smoked-glass-thumbnail.webp', mark: 'assets/materials/monochrome/fpe-smoked-glass.png', filename: 'fpe-smoked-glass.png' },
  { name: 'Graphite', description: 'Brushed dark metal with a directional highlight.', use: 'Technical and engineering subjects.', art: 'assets/materials/monochrome/graphite.webp', thumb: 'assets/materials/monochrome/graphite-thumbnail.webp', mark: 'assets/materials/monochrome/fpe-graphite.png', filename: 'fpe-graphite.png' },
  { name: 'Pumice', description: 'Porous stone, rough and dry.', use: 'Physical textures and archival subjects.', art: 'assets/materials/monochrome/pumice.webp', thumb: 'assets/materials/monochrome/pumice-thumbnail.webp', mark: 'assets/materials/monochrome/fpe-pumice.png', filename: 'fpe-pumice.png' },
];

export const surfaceStudies = [
  { name: 'Umbra', file: 'umbra.webp', art: 'assets/materials/studies/umbra.webp', alt: 'A sweeping graphite fold with a grazing highlight fading into shadow' },
  { name: 'Speculum', file: 'speculum.webp', art: 'assets/materials/studies/speculum.webp', alt: 'A cropped silver curve carrying a luminous band of reflected light' },
  { name: 'Penumbra', file: 'penumbra.webp', art: 'assets/materials/studies/penumbra.webp', alt: 'A soft smoked-glass contour fading into deep charcoal' },
  { name: 'Alba', file: 'alba.webp', art: 'assets/materials/studies/alba.webp', alt: 'A cropped matte opal silhouette against a dark background' },
] as const;

export const formStudies = [
  { name: 'Eidolon', file: 'eidolon.webp', art: 'assets/materials/studies/eidolon.webp', alt: 'A matte opalescent form stretched into two soft points against graphite' },
  { name: 'Scribe', file: 'scribe.webp', art: 'assets/materials/studies/scribe.webp', alt: 'A folded graphite ribbon with a narrow silver highlight' },
  { name: 'Interstice', file: 'interstice.webp', art: 'assets/materials/studies/interstice.webp', alt: 'Three suspended titanium planes separated by negative space' },
  { name: 'Caustic', file: 'caustic.webp', art: 'assets/materials/studies/caustic.webp', alt: 'A translucent asymmetric optical lens with soft silver reflections' },
] as const;

export const earlierStudies = [
  { name: 'Mercury', description: 'Polished silver with liquid reflections.', art: 'assets/materials/mercury-artwork.webp', thumb: 'assets/materials/mercury-thumbnail.webp', mark: 'assets/materials/fpe-mercury.png', filename: 'fpe-mercury.png' },
  { name: 'Obsidian', description: 'Polished black surfaces with sharp highlights.', art: 'assets/materials/obsidian.webp', thumb: 'assets/materials/obsidian-thumbnail.webp', mark: 'assets/materials/fpe-obsidian.png', filename: 'fpe-obsidian.png' },
  { name: 'Prismatic titanium', description: 'Folded titanium with iridescent reflections.', art: 'assets/materials/hero.webp', thumb: 'assets/materials/prismatic-titanium-thumbnail.webp', mark: 'assets/materials/fpe-titanium.png', filename: 'fpe-titanium.png' },
  { name: 'Chromatic flux', description: 'Saturated color across curved surfaces.', art: 'assets/materials/chromatic-flux.webp', thumb: 'assets/materials/chromatic-flux-thumbnail.webp', mark: 'assets/materials/fpe-flux.png', filename: 'fpe-flux.png' },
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
  { id: 'install-hero', title: 'FPE hero', command: 'npx shadcn@latest add ogfrench/fpe-design-system/fpe-hero', note: 'A React hero component. Monochrome by default.' },
];
