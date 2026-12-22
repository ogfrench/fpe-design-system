import { FpeCredit } from '@/components/ui/fpe-logo';
import { Toaster } from '@/components/ui/toast';
import { Components } from './Components';
import { toasts } from './feedback';
import { Header } from './Header';
import { Materials } from './Materials';
import { Examples, Foundations, Hero, Install, Motion } from './Sections';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-shell">
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero />
          <Foundations />
          <Materials />
          <Components />
          <Motion />
          <Examples />
          <Install />
        </main>
        <footer className="site-footer section-wrap"><FpeCredit /></footer>
      </div>
      <Toaster toastManager={toasts} />
    </>
  );
}
