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
  { name: 'Liquid silver', description: 'Polished silver with soft reflections.', use: 'Hero images and introductions.', art: 'assets/materials/monochrome/liquid-silver.webp', thumb: 'assets/materials/monochrome/liquid-silver-thumbnail.webp' },
  { name: 'Porcelain', description: 'Matte white ceramic under one raking light.', use: 'Product images and editorial covers.', art: 'assets/materials/monochrome/porcelain.webp', thumb: 'assets/materials/monochrome/porcelain-thumbnail.webp' },
  { name: 'Silk', description: 'Folded fabric with a low satin sheen.', use: 'Backgrounds with text.', art: 'assets/materials/monochrome/silk.webp', thumb: 'assets/materials/monochrome/silk-thumbnail.webp' },
  { name: 'Smoked glass', description: 'Translucent volume with bright edges.', use: 'Layered systems and overlays.', art: 'assets/materials/monochrome/smoked-glass.webp', thumb: 'assets/materials/monochrome/smoked-glass-thumbnail.webp' },
  { name: 'Graphite', description: 'Brushed dark metal with a directional highlight.', use: 'Technical and engineering subjects.', art: 'assets/materials/monochrome/graphite.webp', thumb: 'assets/materials/monochrome/graphite-thumbnail.webp' },
  { name: 'Pumice', description: 'Porous stone, rough and dry.', use: 'Physical textures and archival subjects.', art: 'assets/materials/monochrome/pumice.webp', thumb: 'assets/materials/monochrome/pumice-thumbnail.webp' },
];

export const studies = [
  { name: 'Umbra', art: 'assets/materials/studies/umbra.webp', alt: 'A sweeping graphite fold with a grazing highlight fading into shadow' },
  { name: 'Speculum', art: 'assets/materials/studies/speculum.webp', alt: 'A cropped silver curve carrying a luminous band of reflected light' },
  { name: 'Penumbra', art: 'assets/materials/studies/penumbra.webp', alt: 'A soft smoked-glass contour fading into deep charcoal' },
  { name: 'Alba', art: 'assets/materials/studies/alba.webp', alt: 'A cropped matte opal silhouette against a dark background' },
  { name: 'Eidolon', art: 'assets/materials/studies/eidolon.webp', alt: 'A matte opalescent form stretched into two soft points against graphite' },
  { name: 'Scribe', art: 'assets/materials/studies/scribe.webp', alt: 'A folded graphite ribbon with a narrow silver highlight' },
  { name: 'Interstice', art: 'assets/materials/studies/interstice.webp', alt: 'Three suspended titanium planes separated by negative space' },
  { name: 'Caustic', art: 'assets/materials/studies/caustic.webp', alt: 'A translucent asymmetric optical lens with soft silver reflections' },
] as const;

export const statuses = [
  { label: 'Draft', icon: 'M3 8h10', strong: false },
  { label: 'Published', icon: 'M8 1.75a6.25 6.25 0 1 1 0 12.5a6.25 6.25 0 0 1 0-12.5ZM5.2 8.2l2 2l3.8-4.2', strong: false },
  { label: 'Needs review', icon: 'M8 2L14.5 13.5H1.5ZM8 6.5v3.2M8 11v1.1', strong: false },
  { label: 'Failed', icon: 'M8 1.75a6.25 6.25 0 1 1 0 12.5a6.25 6.25 0 0 1 0-12.5ZM5.75 5.75l4.5 4.5M10.25 5.75l-4.5 4.5', strong: true },
];

export const installs = [
  { id: 'install-theme', title: 'FPE theme', command: 'npx shadcn@latest add ogfrench/fpe-design-system/fpe-theme', note: 'Review the changes before installing.' },
  { id: 'install-hero', title: 'FPE hero', command: 'npx shadcn@latest add ogfrench/fpe-design-system/fpe-hero', note: 'An optional hero section for React projects.' },
];

export const profiles = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/fpe-prevot', icon: 'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z' },
  { name: 'GitHub', href: 'https://github.com/ogfrench', icon: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z' },
];
