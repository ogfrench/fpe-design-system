import { useEffect, useState } from 'react';
import { FpeCredit } from '@/components/ui/fpe-logo';
import { Toaster } from '@/components/ui/toast';
import { Components } from './Components';
import { profiles } from './content';
import { toasts } from './feedback';
import { Header } from './Header';
import { Materials } from './Materials';
import { Examples, Foundations, Hero, Install, Motion } from './Sections';
import { SelectedWork, Connect, DesignSystemIntro } from './Showcase';

export function App() {
  const [reduced, setReduced] = useState(true);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-shell">
        <Header motionAvailable={!reduced} motionPaused={paused} onToggleMotion={() => setPaused((value) => !value)} />
        <main id="main" tabIndex={-1}>
          <Hero reduced={reduced} paused={paused} setPaused={setPaused} />
          <SelectedWork />
          <Materials />
          <DesignSystemIntro />
          <Foundations />
          <Components />
          <Motion enabled={!reduced && !paused} />
          <Examples />
          <Install />
          <Connect />
        </main>
        <footer className="site-footer section-wrap">
          <FpeCredit />
          <ul className="profile-links">
            {profiles.map((profile) => (
              <li key={profile.name}>
                <a href={profile.href} aria-label={`François on ${profile.name}`}>
                  <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><path d={profile.icon} /></svg>
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
      <Toaster toastManager={toasts} />
    </>
  );
}
