import { useEffect, useState } from 'react';
import { FpeCredit } from '@/components/ui/fpe-logo';
import { Toaster } from '@/components/ui/toast';
import { Components } from './Components';
import { toasts } from './feedback';
import { Header } from './Header';
import { Materials } from './Materials';
import { Examples, Foundations, Hero, Install, Motion } from './Sections';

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
          <Foundations />
          <Materials />
          <Components />
          <Motion enabled={!reduced && !paused} />
          <Examples />
          <Install />
        </main>
        <footer className="site-footer section-wrap"><FpeCredit /></footer>
      </div>
      <Toaster toastManager={toasts} />
    </>
  );
}
