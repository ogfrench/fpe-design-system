import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { installs, logos, swatches, typeScale } from './content';
import { announce } from './feedback';
import { SilverDunes } from './SilverDunes';

export function Hero({ reduced, paused, setPaused }: { reduced: boolean; paused: boolean; setPaused: (paused: boolean) => void }) {
  const visual = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [foreground, setForeground] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setForeground(!document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (visual.current) observer.observe(visual.current);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (reduced || paused || !visible || !foreground) {
      element.pause();
      return;
    }
    let current = true;
    element.play().catch(() => { if (current) setPaused(true); });
    return () => { current = false; element.pause(); };
  }, [reduced, paused, visible, foreground, setPaused]);

  return (
      <section className="hero dark" id="top" tabIndex={-1} aria-labelledby="hero-title">
        <div className="hero-visual" ref={visual}>
          <video ref={video} className="hero-art" poster="assets/brand/fpe-monolith-poster.webp" width="960" height="540" loop muted playsInline preload="none" aria-hidden="true">
            <source src="assets/brand/fpe-monolith-loop.mp4" type="video/mp4" />
          </video>
          <img className={`hero-art hero-static-poster${reduced ? ' is-visible' : ''}`} src="assets/brand/fpe-monolith-poster.webp" width="960" height="540" alt="" aria-hidden="true" />
        </div>
        <div className="hero-story section-wrap fpe-enter">
          <h1 id="hero-title">FPE design system</h1>
          <p className="hero-lead">A flexible design system for websites and digital products, built around typography, materials and motion.</p>
          <div className="hero-actions">
            <a className="text-link editorial-primary" href="#materials">Explore materials</a>
            <a className="text-link" href="#install">Get started</a>
          </div>
        </div>
      </section>
  );
}

function Swatches({ items }: { items: typeof swatches }) {
  return (
    <div className="swatch-grid">
      {items.map((swatch) => (
        <div key={swatch.name} className="swatch">
          <span className={swatch.swatch} />
          <strong>{swatch.name}</strong>
          {swatch.values.map((value) => <small key={value}>{value}</small>)}
        </div>
      ))}
    </div>
  );
}

export function Foundations() {
  return (
    <section id="foundations" tabIndex={-1} className="content-section section-wrap" aria-labelledby="foundations-title">
      <div className="section-heading"><h2 id="foundations-title">Visual identity</h2><p>Use your own logo or monogram. FPE is the example shown here. Typography, color and materials adapt to each project.</p></div>
      <div className="logo-gallery">
        {logos.map((logo) => (
          <article key={logo.file} className={`logo-tile ${logo.tile}`}>
            <img src={`assets/brand/${logo.file}`} alt={logo.alt} width="117" height="100" />
            <span>{logo.label}</span>
            <a className="logo-download" href={`assets/brand/${logo.file}`} download={logo.file} aria-label={`Download ${logo.label} SVG`}>SVG ↓</a>
          </article>
        ))}
      </div>
      <div className="foundation-grid">
        <div className="foundation-panel colors-panel">
          <h3>Color</h3>
          <p>Charcoal, graphite, silver and white form the default palette. Color adapts to the project.</p>
          <Swatches items={swatches} />
        </div>
        <div className="foundation-panel type-panel">
          <h3>Typography</h3>
          <p>IBM Plex Sans for headings and text, IBM Plex Mono for code, labels and numbers. Type scales on smaller screens.</p>
          <dl className="type-scale">
            {typeScale.map(([type, label, sample, spec]) => (
              <div key={type} className="type-row"><dt>{label}</dt><dd className={`type-sample type-sample-${type}`}>{sample}</dd><dd className="type-spec">{spec}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Motion({ enabled }: { enabled: boolean }) {
  const grid = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [gridVisible, setGridVisible] = useState(false);
  const [filmVisible, setFilmVisible] = useState(false);
  const [foreground, setForeground] = useState(false);
  useEffect(() => {
    const updateVisibility = () => setForeground(!document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === grid.current) setGridVisible(entry.isIntersecting);
        if (entry.target === film.current) setFilmVisible(entry.isIntersecting);
      }
    });
    if (grid.current) observer.observe(grid.current);
    if (film.current) observer.observe(film.current);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);
  useEffect(() => {
    const element = grid.current;
    if (!element || !enabled || !foreground || !gridVisible) return;
    let timer = 0;
    const show = () => {
      element.classList.remove('is-reset');
      timer = window.setTimeout(reset, 2400);
    };
    const reset = () => {
      element.classList.add('is-reset');
      timer = window.setTimeout(show, 900);
    };
    reset();
    return () => { window.clearTimeout(timer); element.classList.remove('is-reset'); };
  }, [enabled, foreground, gridVisible]);
  useEffect(() => {
    const video = film.current;
    if (!video) return;
    if (!enabled || !foreground || !filmVisible) { video.pause(); return; }
    void video.play().catch(() => undefined);
    return () => video.pause();
  }, [enabled, foreground, filmVisible]);
  return (
      <section id="motion" tabIndex={-1} className="content-section section-wrap" aria-labelledby="motion-title">
        <div className="section-heading"><h2 id="motion-title">Motion</h2><p>Short animations for feedback, longer ones for transitions and visual effects.</p></div>
        <div ref={grid} className="motion-grid" id="motion-examples">
          <div className="motion-demo">
            <div className="motion-demo-stage motion-interaction" aria-hidden="true"><div className="motion-switch"><i /></div></div>
            <strong>Interaction</strong><span>160 ms · standard</span>
          </div>
          <div className="motion-demo">
            <div className="motion-demo-stage motion-transition" aria-hidden="true"><div className="motion-window"><div className="motion-page"><i /><i /><i /></div><div className="motion-panel"><i /><i /><i /><i /></div></div></div>
            <strong>Transition</strong><span>380 ms · emphasized</span>
          </div>
          <div className="motion-demo">
            <div className="motion-demo-stage motion-expression" aria-hidden="true"><img src="assets/brand/fpe-mark-white.svg" alt="" width="117" height="100" /></div>
            <strong>Brand expression</strong><span>720 ms · emphasized</span>
          </div>
        </div>
        <figure className="motion-feature"><video ref={film} preload="none" loop muted playsInline width={1280} height={720} poster="assets/materials/monochrome/motion-study-poster.webp" aria-hidden="true"><source src="assets/materials/monochrome/motion-study.mp4" type="video/mp4" />Your browser does not support video playback.</video><figcaption><h3>Liquid silver</h3><p>Light and reflections across a moving silver surface.</p></figcaption></figure>
        <SilverDunes />
      </section>
  );
}

const exampleHref = "implementations/ai-first-design-guide/view.html";

export function Examples() {
  const standalone = exampleHref.startsWith("data:");
  return (
      <section id="implementations" tabIndex={-1} className="content-section section-wrap" aria-labelledby="implementations-title">
        <div className="section-heading"><h2 id="implementations-title">Examples</h2></div>
        <article className="implementation-feature">
          <div className="example-visual" aria-hidden="true">
            <img className="example-art" src="assets/brand/fpe-guide-cover.webp" alt="" width={1920} height={1080} loading="lazy" decoding="async" />
            <div className="example-header"><img src="assets/brand/fpe-mark-white.svg" alt="" width="28" height="24" /><span>FPE / Design guide</span></div>
          </div>
          <div className="example-copy"><h3>Applying in an <span className="nowrap">AI-first</span> design world</h3><p>A guide to applying for strategic design roles, with a fictional case study, interview exercises and AI prompts.</p><div className="example-actions"><a className="text-link editorial-primary" href={exampleHref} download={standalone ? "Applying-in-an-AI-first-Design-World.html" : undefined}>{standalone ? "Download example" : "Open example"} <span aria-hidden="true">{standalone ? "↓" : "↗"}</span></a><a className="text-link" href="https://github.com/ogfrench/fpe-design-system/tree/main/implementations/ai-first-design-guide">View source <span aria-hidden="true">↗</span></a></div></div>
        </article>
      </section>
  );
}

export function Install() {
  const copy = async (command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      announce('Command copied to clipboard');
    } catch {
      announce('Clipboard unavailable. Select the command to copy it.');
    }
  };
  return (
    <section id="install" tabIndex={-1} className="content-section section-wrap" aria-labelledby="install-title">
      <div className="section-heading"><h2 id="install-title">Installation</h2><p>Add the FPE theme to a shadcn/ui project. The hero is optional.</p></div>
      <div className="install-grid">
        {installs.map((install) => (
          <article key={install.id} className="terminal">
            <div className="terminal-header">
              <strong>{install.title}</strong>
              <Button variant="ghost" className="h-auto rounded-none focus-visible:ring-0" data-copy-target={install.id} aria-label={`Copy ${install.title} command`} onClick={() => copy(install.command)}>Copy</Button>
            </div>
            <pre><code id={install.id}>{install.command}</code></pre>
            <p>{install.note}</p>
          </article>
        ))}
      </div>
      <div className="adoption-links">
        <a href="https://github.com/ogfrench/fpe-design-system/releases/latest"><strong>Claude and ChatGPT</strong><span>Download the plugins ↗</span></a>
        <a href="https://github.com/ogfrench/fpe-design-system#licensing"><strong>Licensing</strong><span>Code, documentation and brand rights ↗</span></a>
        <a href="https://github.com/ogfrench/fpe-design-system"><strong>Source</strong><span>Source code, tokens and documentation ↗</span></a>
      </div>
      <article className="implementation-feature related-tool" id="agentic-workflow">
        <a className="example-visual agent-tool-art" href="https://github.com/ogfrench/fpe-agentic-workflow" aria-label="Explore Agentic Workflow on GitHub">
          <img className="example-art" src="assets/materials/studies/interstice.webp" alt="" width="1440" height="810" loading="lazy" decoding="async" />
          <div className="agent-art" aria-hidden="true"><span>Read</span><i></i><span>Build</span><i></i><span>Verify</span></div>
        </a>
        <div className="example-copy"><h3>Agentic Workflow</h3><p>An open-source toolkit for building and maintaining software with AI agents, grounded in code and evidence.</p><div className="example-actions"><a className="text-link editorial-primary" href="https://github.com/ogfrench/fpe-agentic-workflow">Explore <span aria-hidden="true">↗</span></a></div></div>
      </article>
    </section>
  );
}
