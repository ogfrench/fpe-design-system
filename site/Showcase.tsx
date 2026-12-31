import { useEffect, useRef, useState } from 'react';
import { profiles } from './content';

function SilverDunes() {
  const [opened, setOpened] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (opened) video.current?.focus();
  }, [opened]);

  return (
    <article className="showcase-project showcase-film" id="silver-dunes">
      {opened ? (
        <video ref={video} className="showcase-film-video" controls muted autoPlay playsInline preload="none" width="1920" height="1080" poster="assets/brand/showcase/silver-dunes-v8-poster.webp" src="assets/brand/showcase/silver-dunes-v8-silent.mp4" aria-label="Silver Dunes, silent motion study" />
      ) : (
        <button className="showcase-film-poster" type="button" aria-label="Play Silver Dunes silent film" onClick={() => setOpened(true)}>
          <img src="assets/brand/showcase/silver-dunes-v8-poster.webp" alt="Layered silver dunes receding into a glimmering sky" width="1440" height="810" loading="lazy" decoding="async" />
          <span className="showcase-film-play" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M5 2.5 14 8l-9 5.5V2.5Z" /></svg>Play film</span>
        </button>
      )}
      <div className="project-copy">
        <div><h3>Silver Dunes</h3><p>A silent motion study moving from sculpted dunes into a glimmering sky.</p></div>
        <span className="showcase-film-meta">0:54 · Silent film</span>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="content-section section-wrap selected-work" tabIndex={-1} aria-labelledby="work-title">
      <div className="section-heading"><h2 id="work-title">Selected work</h2></div>
      <div className="showcase-grid">
        <article className="showcase-project">
          <a className="project-art" href="#design-system" aria-label="Explore the FPE design system">
            <img src="assets/brand/fpe-guide-cover.webp" alt="" width="1920" height="1080" loading="lazy" decoding="async" />

            <img className="project-monogram" src="assets/brand/fpe-mark-white.svg" alt="" width="96" height="82" />
          </a>
          <div className="project-copy"><div><h3>FPE Design System</h3><p>A flexible design system for websites and digital products, built around typography, materials and motion.</p></div><a className="text-link editorial-primary" href="#design-system">Explore <span aria-hidden="true">↗</span></a></div>
        </article>
        <article className="showcase-project">
          <a className="project-art project-art-agent" href="https://github.com/ogfrench/fpe-agentic-workflow" aria-label="Explore Agentic Workflow on GitHub">
            <img src="assets/materials/studies/interstice.webp" alt="" width="1440" height="810" loading="lazy" decoding="async" />

            <div className="agent-art" aria-hidden="true"><span>Read</span><i></i><span>Build</span><i></i><span>Verify</span></div>
          </a>
          <div className="project-copy"><div><h3>Agentic Workflow</h3><p>An open-source toolkit for building and maintaining software with AI agents, grounded in code and evidence.</p></div><a className="text-link editorial-primary" href="https://github.com/ogfrench/fpe-agentic-workflow">Explore <span aria-hidden="true">↗</span></a></div>
        </article>
        <SilverDunes />
      </div>
    </section>
  );
}

export function DesignSystemIntro() {
  return (
    <section id="design-system" className="content-section section-wrap system-intro" tabIndex={-1} aria-labelledby="system-title">
      <div className="section-heading"><h2 id="system-title">FPE design system</h2><p>A practical reference for the visual language behind this site.</p></div>
      <nav className="system-index" aria-label="Design system sections">
        <a className="text-link" href="#foundations">Identity</a><a className="text-link" href="#components">Components</a><a className="text-link" href="#motion">Motion</a><a className="text-link" href="#implementations">Examples</a><a className="text-link" href="#install">Installation</a>
      </nav>
    </section>
  );
}

export function Connect() {
  return (
    <section id="connect" className="content-section section-wrap connect" tabIndex={-1} aria-labelledby="connect-title">
      <div className="connect-inner">
        <div><h2 id="connect-title">Connect</h2></div>
        <div className="connect-links">
          {profiles.map(({ name, href }) => (
            <a key={name} className="text-link" href={href}>{name} <span aria-hidden="true">↗</span></a>
          ))}
        </div>
      </div>
    </section>
  );
}
