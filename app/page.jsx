import PreviewInteractions from "./preview-interactions";
import tokens from "../tokens/fpe.tokens.json";

const swatches = [
  ["graphite", "Canvas"],
  ["graphite-panel", "Panel"],
  ["graphite-raised", "Raised"],
  ["graphite-line", "Divider"],
  ["graphite-input", "Input border"],
  ["paper", "Paper"],
];

export default function Page() {
  return (
    <>
      <PreviewInteractions />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="header">
        <div className="wrap navwrap">
          <a aria-label="FPE Design System home" className="brand" href="#top">
            <img
              alt=""
              className="brand-mark"
              height="28"
              src="/assets/brand/fpe-mark-white.svg"
              width="32"
            />{" "}
            FPE <span>Design system</span>
          </a>
          <nav aria-label="Main navigation" id="main-nav">
            <a href="#foundations">Identity</a>
            <a href="#finishes">Finishes</a>
            <a href="#components">Components</a>
            <a href="#motion">Motion</a>
            <a href="#install">Get started</a>
          </nav>
          <div className="head-actions">
            <button
              aria-label="Switch to light theme"
              aria-pressed="true"
              className="bare"
              id="theme-toggle"
              type="button"
            >
              ◐ <span id="theme-label">Dark</span>
            </button>
            <a
              className="github bare"
              href="https://github.com/ogfrench/fpe-design-system"
            >
              GitHub ↗
            </a>
            <button
              aria-controls="main-nav"
              aria-expanded="false"
              aria-label="Toggle navigation"
              className="menu bare"
              id="menu-toggle"
              type="button"
            >
              Menu
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section aria-labelledby="top-title" className="hero" id="top">
          <div className="hero-visual">
            <img
              alt=""
              decoding="async"
              fetchPriority="high"
              id="hero-material"
              src="/assets/materials/hero.webp"
            />
          </div>
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <div className="mono">
                Hypermodern Expressive / FPE Design System
              </div>
              <h1 id="top-title">Shape the interface.</h1>
              <p>
                Brand, components and motion for interfaces built with
                shadcn/ui, React and the open web.
              </p>
              <div className="hero-actions">
                <a className="button-primary" href="#foundations">
                  Explore materials <span aria-hidden="true">↓</span>
                </a>
                <a className="textlink" href="#install">
                  Get started →
                </a>
              </div>
            </div>
            <div className="hero-foot hero-selector">
              <button
                type="button"
                data-hero-step="-1"
                aria-label="Previous hero material"
              >
                ←
              </button>
              <span className="mono" aria-live="polite">
                <strong id="hero-material-name">Prismatic titanium</strong>
                <span id="hero-material-count">02 / 06</span>
              </span>
              <button
                type="button"
                data-hero-step="1"
                aria-label="Next hero material"
              >
                →
              </button>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="foundations-title"
          className="section"
          id="foundations"
        >
          <div className="wrap">
            <div className="section-heading">
              <div>
                <h2 id="foundations-title">Material as identity.</h2>
              </div>
              <p>
                Organic forms, industrial surfaces and chromatic light. The
                expressive artwork layer built around the original FPE monogram.
              </p>
            </div>
            <div className="gallery">
              <div className="gallery-visual">
                <img
                  alt="Mercury artwork"
                  id="material-image"
                  loading="lazy"
                  decoding="async"
                  src="/assets/materials/mercury-artwork.webp"
                />
                <div aria-live="polite" className="gallery-caption">
                  <h3 id="material-name">Mercury</h3>
                  <span className="mono" id="material-number">
                    01 / 06
                  </span>
                </div>
              </div>
              <div className="gallery-side">
                <div>
                  <h3>Fluid Materialism</h3>
                  <p id="material-desc">
                    Polished liquid silver and graphite reflections.
                  </p>
                </div>
                <div
                  aria-label="Material studies"
                  role="group"
                  className="material-options"
                  id="material-options"
                >
                  <button
                    aria-pressed="true"
                    className="material-option"
                    data-material-desc="Polished liquid silver and graphite reflections."
                    data-material-name="Mercury"
                    data-material-src="/assets/materials/mercury-artwork.webp"
                    type="button"
                  >
                    <img
                      alt=""
                      decoding="async"
                      loading="lazy"
                      src="/assets/materials/mercury-thumbnail.webp"
                    />
                    Mercury
                  </button>
                  <button
                    aria-pressed="false"
                    className="material-option"
                    data-material-desc="Anodized reflections across folded, sculptural metal."
                    data-material-name="Prismatic titanium"
                    data-material-src="/assets/materials/hero.webp"
                    type="button"
                  >
                    <img
                      alt=""
                      decoding="async"
                      loading="lazy"
                      src="/assets/materials/prismatic-titanium-thumbnail.webp"
                    />
                    Prismatic titanium
                  </button>
                  <button
                    aria-pressed="false"
                    className="material-option"
                    data-material-desc="Thermal fields and saturated optical color."
                    data-material-name="Chromatic flux"
                    data-material-src="/assets/materials/chromatic-flux.webp"
                    type="button"
                  >
                    <img
                      alt=""
                      decoding="async"
                      loading="lazy"
                      src="/assets/materials/chromatic-flux-thumbnail.webp"
                    />
                    Chromatic flux
                  </button>
                  <button
                    aria-pressed="false"
                    className="material-option"
                    data-material-desc="Dark, reflective forms and controlled studio light."
                    data-material-name="Obsidian"
                    data-material-src="/assets/materials/obsidian.webp"
                    type="button"
                  >
                    <img
                      alt=""
                      decoding="async"
                      loading="lazy"
                      src="/assets/materials/obsidian-thumbnail.webp"
                    />
                    Obsidian
                  </button>
                  <button
                    aria-pressed="false"
                    className="material-option"
                    data-material-desc="Spectral interference over tactile foil."
                    data-material-name="Diffraction"
                    data-material-src="/assets/materials/diffraction.webp"
                    type="button"
                  >
                    <img
                      alt=""
                      decoding="async"
                      loading="lazy"
                      src="/assets/materials/diffraction-thumbnail.webp"
                    />
                    Diffraction
                  </button>
                  <button
                    aria-pressed="false"
                    className="material-option"
                    data-material-desc="Translucency, refraction and concentrated light."
                    data-material-name="Liquid optics"
                    data-material-src="/assets/materials/liquid-optics.webp"
                    type="button"
                  >
                    <img
                      alt=""
                      decoding="async"
                      loading="lazy"
                      src="/assets/materials/liquid-optics-thumbnail.webp"
                    />
                    Liquid optics
                  </button>
                </div>
              </div>
            </div>
            <p className="art-caption">
              FPE master artwork studies. Select a material to compare the
              original images.
            </p>
            <div className="identity-grid">
              <div
                aria-label="Original FPE logo variants"
                className="logo-system"
              >
                <div className="logo-cell grad">
                  <img
                    alt=""
                    height="250"
                    src="/assets/brand/fpe-mark-gradient.svg"
                    width="293"
                  />
                  <span>Signature gradient</span>
                </div>
                <div className="logo-cell">
                  <img
                    alt=""
                    height="250"
                    src="/assets/brand/fpe-mark-white.svg"
                    width="293"
                  />
                  <span>White on graphite</span>
                </div>
                <div className="logo-cell white">
                  <img
                    alt=""
                    height="250"
                    src="/assets/brand/fpe-mark-black.svg"
                    width="293"
                  />
                  <span>Black on white</span>
                </div>
              </div>
              <div className="foundation">
                <div className="palette">
                  <h3>Color</h3>
                  <div className="swatches">
                    {swatches.map(([name, label]) => {
                      const value = tokens.color[name].$value;
                      return (
                        <button
                          className="swatch"
                          key={name}
                          type="button"
                          aria-label={`Copy ${label} ${value}`}
                          data-copy-target={`color-${name}`}
                        >
                          <i className={`swatch-${name}`} aria-hidden="true" />
                          <span>{label}</span>
                          <code id={`color-${name}`}>{value}</code>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="type">
                  <h3>Typography</h3>
                  <div className="type-preview">
                    <strong>Aa.</strong>
                    <span>
                      IBM Plex Sans
                      <br />
                      IBM Plex Mono
                      <br />
                      0123456789
                    </span>
                  </div>
                  <p>
                    Precise, readable typography. The expressive layer never
                    competes with the content.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="finishes-title"
          className="finish-section"
          id="finishes"
        >
          <div className="wrap">
            <div className="section-heading">
              <h2 id="finishes-title">Material identity.</h2>
              <p>
                Six optical finishes, cropped at material scale. The original
                FPE geometry stays unchanged.
              </p>
            </div>
            <div className="finish-grid">
              <article className="finish-card">
                <div className="finish-stage">
                  <img
                    alt="Original FPE monogram, Diffraction macro material finish"
                    height="774"
                    loading="lazy"
                    src="/assets/materials/finish-diffraction.webp"
                    width="903"
                  />
                </div>
                <div className="finish-meta">
                  <strong>Diffraction</strong>
                  <a
                    aria-label="Save Diffraction transparent PNG"
                    download="fpe-foil.png"
                    href="/assets/materials/fpe-foil.png"
                  >
                    PNG ↓
                  </a>
                </div>
              </article>
              <article className="finish-card">
                <div className="finish-stage">
                  <img
                    alt="Original FPE monogram, Prismatic titanium macro material finish"
                    height="774"
                    loading="lazy"
                    src="/assets/materials/finish-prismatic-titanium.webp"
                    width="903"
                  />
                </div>
                <div className="finish-meta">
                  <strong>Prismatic titanium</strong>
                  <a
                    aria-label="Save Prismatic titanium transparent PNG"
                    download="fpe-titanium.png"
                    href="/assets/materials/fpe-titanium.png"
                  >
                    PNG ↓
                  </a>
                </div>
              </article>
              <article className="finish-card">
                <div className="finish-stage">
                  <img
                    alt="Original FPE monogram, Chromatic flux macro material finish"
                    height="774"
                    loading="lazy"
                    src="/assets/materials/finish-chromatic-flux.webp"
                    width="903"
                  />
                </div>
                <div className="finish-meta">
                  <strong>Chromatic flux</strong>
                  <a
                    aria-label="Save Chromatic flux transparent PNG"
                    download="fpe-flux.png"
                    href="/assets/materials/fpe-flux.png"
                  >
                    PNG ↓
                  </a>
                </div>
              </article>
              <article className="finish-card">
                <div className="finish-stage">
                  <img
                    alt="Original FPE monogram, Mercury macro material finish"
                    height="774"
                    loading="lazy"
                    src="/assets/materials/finish-mercury.webp"
                    width="903"
                  />
                </div>
                <div className="finish-meta">
                  <strong>Mercury</strong>
                  <a
                    aria-label="Save Mercury transparent PNG"
                    download="fpe-mercury.png"
                    href="/assets/materials/fpe-mercury.png"
                  >
                    PNG ↓
                  </a>
                </div>
              </article>
              <article className="finish-card">
                <div className="finish-stage">
                  <img
                    alt="Original FPE monogram, Liquid optics macro material finish"
                    height="774"
                    loading="lazy"
                    src="/assets/materials/finish-liquid-optics.webp"
                    width="903"
                  />
                </div>
                <div className="finish-meta">
                  <strong>Liquid optics</strong>
                  <a
                    aria-label="Save Liquid optics transparent PNG"
                    download="fpe-optics.png"
                    href="/assets/materials/fpe-optics.png"
                  >
                    PNG ↓
                  </a>
                </div>
              </article>
              <article className="finish-card">
                <div className="finish-stage">
                  <img
                    alt="Original FPE monogram, Obsidian macro material finish"
                    height="774"
                    loading="lazy"
                    src="/assets/materials/finish-obsidian.webp"
                    width="903"
                  />
                </div>
                <div className="finish-meta">
                  <strong>Obsidian</strong>
                  <a
                    aria-label="Save Obsidian transparent PNG"
                    download="fpe-obsidian.png"
                    href="/assets/materials/fpe-obsidian.png"
                  >
                    PNG ↓
                  </a>
                </div>
              </article>
            </div>
            <div className="canonical-strip">
              <svg aria-hidden="true" viewBox="0 0 293 250">
                <path
                  d="M0 0H293V148H168V205H293V250H124V148H46V102H124V45H0Z M168 45H249V102H168Z"
                  fill="currentColor"
                  fillRule="evenodd"
                ></path>
              </svg>
              <span>
                Monochrome remains the primary mark for navigation, small sizes
                and functional interfaces.
              </span>
            </div>
            <p className="finish-note">
              Artwork treatments use the approved master studies and an inward
              bevel. The silhouette is unchanged.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="components-title"
          className="section"
          id="components"
        >
          <div className="wrap">
            <div className="section-heading">
              <div>
                <h2 id="components-title">Quiet by design.</h2>
              </div>
              <p>
                Established shadcn primitives with FPE styling. Functional
                interfaces remain restrained while artwork carries the
                expression.
              </p>
            </div>
            <div className="component-layout hero-preview">
              <article className="specimen">
                <h3>Made to work together.</h3>
                <p>Existing components. A more distinct visual language.</p>
                <div className="actions">
                  <button
                    className="button-primary"
                    id="preview-action"
                    type="button"
                  >
                    Create project <span aria-hidden="true">↗</span>
                  </button>
                  <a className="button-outline" href="#components">
                    View components
                  </a>
                </div>
                <p aria-live="polite" id="preview-response" role="status">
                  Try the project action.
                </p>
                <div className="field">
                  <label htmlFor="preview-email">Email address</label>
                  <input
                    id="preview-email"
                    placeholder="you@company.com"
                    type="email"
                  />
                </div>
                <label className="check">
                  <input defaultChecked type="checkbox" /> Receive product
                  updates
                </label>
              </article>
              <article className="specimen">
                <h3>Actions and states</h3>
                <div className="actions">
                  <button
                    className="button-primary"
                    id="demo-action"
                    type="button"
                  >
                    Primary action <span aria-hidden="true">↗</span>
                  </button>
                  <button
                    className="button-outline"
                    id="secondary-action"
                    type="button"
                  >
                    Secondary
                  </button>
                  <button
                    className="button-ghost"
                    id="text-action"
                    type="button"
                  >
                    Text action <span aria-hidden="true">→</span>
                  </button>
                </div>
                <p aria-live="polite" id="demo-feedback" role="status">
                  Try the interaction.
                </p>
                <div className="field">
                  <label htmlFor="sample-email">Email address</label>
                  <input
                    autoComplete="off"
                    id="sample-email"
                    placeholder="name@example.com"
                    type="email"
                  />
                </div>
                <div className="status-row">
                  <span className="status">New release</span>
                  <span className="status">In review</span>
                  <span className="status">Archived</span>
                </div>
                <p>
                  State is conveyed through text, shape and contrast, never
                  through color alone.
                </p>
              </article>
            </div>
            <p className="component-caption">
              Install the FPE theme to apply these styles to your shadcn
              components.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="motion-title"
          className="section motion-section"
          id="motion"
        >
          <div className="wrap">
            <div className="section-heading">
              <div>
                <h2 id="motion-title">Living materials.</h2>
              </div>
              <p>
                From responsive interactions to expressive shader studies.
                Motion supports the experience without becoming a requirement.
              </p>
            </div>
            <div className="motion-film">
              <div className="film-stage">
                <video
                  aria-label="FPE material motion study"
                  controls
                  id="film"
                  loop
                  playsInline
                  poster="/assets/materials/shader-poster.webp"
                  preload="none"
                >
                  <source
                    src="/assets/materials/fpe-motion-study.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
              <div className="film-info">
                <div>
                  <h3>Light in motion.</h3>
                  <p>
                    Six-second study rendered from the FPE material shader. Play
                    to explore the shifting surface.
                  </p>
                </div>
                <a
                  className="button-primary"
                  download="fpe-motion-study.mp4"
                  href="/assets/materials/fpe-motion-study.mp4"
                >
                  Save motion study ↓
                </a>
              </div>
            </div>
            <div className="motion-specs">
              <div className="motion-spec">
                <div className="motion-demo-stage">
                  <span
                    aria-hidden="true"
                    className="motion-object interaction"
                  ></span>
                </div>
                <button
                  aria-label="Replay interaction motion sample"
                  className="motion-replay"
                  type="button"
                >
                  Replay
                </button>
                <strong>160 ms</strong>
                <span>Interaction · ease-out</span>
              </div>
              <div className="motion-spec">
                <div className="motion-demo-stage">
                  <span
                    aria-hidden="true"
                    className="motion-object transition"
                  ></span>
                </div>
                <button
                  aria-label="Replay transition motion sample"
                  className="motion-replay"
                  type="button"
                >
                  Replay
                </button>
                <strong>380 ms</strong>
                <span>Transition · emphasized</span>
              </div>
              <div className="motion-spec">
                <div className="motion-demo-stage">
                  <span
                    aria-hidden="true"
                    className="motion-object expression"
                  ></span>
                </div>
                <button
                  aria-label="Replay expression motion sample"
                  className="motion-replay"
                  type="button"
                >
                  Replay
                </button>
                <strong>720 ms</strong>
                <span>Brand expression</span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="install-title"
          className="section"
          id="install"
        >
          <div className="wrap">
            <div className="section-heading">
              <div>
                <h2 id="install-title">Build with FPE.</h2>
              </div>
              <p>
                Apply the theme to an existing shadcn project. Branded blocks
                are optional. Inspect the registry before installing.
              </p>
            </div>
            <div className="install-grid">
              <article className="terminal">
                <div className="terminal-head">
                  <strong>FPE theme</strong>
                  <button data-copy-target="install-theme" type="button">
                    Copy
                  </button>
                </div>
                <pre>
                  <code id="install-theme">
                    npx shadcn@latest add ogfrench/fpe-design-system/fpe-theme
                  </code>
                </pre>
                <p>
                  Review registry changes before applying them to your project.
                </p>
              </article>
              <article className="terminal">
                <div className="terminal-head">
                  <strong>FPE hero</strong>
                  <button data-copy-target="install-hero" type="button">
                    Copy
                  </button>
                </div>
                <pre>
                  <code id="install-hero">
                    npx shadcn@latest add ogfrench/fpe-design-system/fpe-hero
                  </code>
                </pre>
                <p>
                  Optional brand composition. Native shadcn controls stay in
                  charge of behavior.
                </p>
              </article>
            </div>
            <div className="integration">
              <p className="muted">
                HTML, React, Next.js, Figma, Claude and ChatGPT.
              </p>
              <a
                className="textlink"
                href="https://github.com/ogfrench/fpe-design-system"
              >
                View source ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer section-wrap">
        <span className="design-credit">
          Designed by François
          <svg
            className="design-credit-mark"
            viewBox="0 0 293 250"
            fill="none"
            focusable="false"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M0 0H293V148H168V205H293V250H124V148H46V102H124V45H0Z M168 45H249V102H168Z"
            />
          </svg>
        </span>
      </footer>
      <div
        aria-live="polite"
        className="toast"
        hidden
        id="toast"
        role="status"
      ></div>
    </>
  );
}
