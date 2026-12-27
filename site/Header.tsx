import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { sections } from './content';

type Theme = 'dark' | 'light';

const storedTheme = (): Theme => {
  try {
    return localStorage.getItem('fpe-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (typeof document === 'undefined' ? 'dark' : storedTheme()));
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101012' : '#FFFFFF');
  }, [theme]);
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('fpe-theme', next);
    } catch {}
  };
  return [theme, toggle] as const;
}

const quiet = 'h-auto rounded-none focus-visible:ring-0';

export function Header({ motionAvailable, motionPaused, onToggleMotion }: { motionAvailable: boolean; motionPaused: boolean; onToggleMotion: () => void }) {
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const header = useRef<HTMLElement>(null);
  const target = useRef<HTMLElement | null>(null);
  const openRef = useRef(open);
  openRef.current = open;

  useEffect(() => {
    let lastY = Math.max(0, scrollY);
    let direction = 0;
    let travel = 0;
    const updateHero = () => setOverHero((document.getElementById('top')?.getBoundingClientRect().bottom ?? 0) > (header.current?.offsetHeight ?? 0));
    const onScroll = () => {
      updateHero();
      const y = Math.max(0, scrollY);
      const delta = y - lastY;
      lastY = y;
      if (!delta) return;
      if (Math.sign(delta) !== direction) {
        direction = Math.sign(delta);
        travel = 0;
      }
      travel += Math.abs(delta);
      if (y < 70 || header.current?.matches(':focus-within') || openRef.current) setHidden(false);
      else if (direction > 0 && travel > 32) setHidden(true);
      else if (direction < 0 && travel > 14) setHidden(false);
    };
    const wide = matchMedia('(max-width: 960px)');
    const close = () => setOpen(false);
    updateHero();
    addEventListener('resize', updateHero);
    addEventListener('scroll', onScroll, { passive: true });
    wide.addEventListener('change', close);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', updateHero);
      wide.removeEventListener('change', close);
    };
  }, []);

  return (
    <header ref={header} className={['site-header', hidden && 'is-hidden', overHero && 'is-over-hero'].filter(Boolean).join(' ')} onFocus={() => setHidden(false)}>
      <a className="brand" href="#top" aria-label="FPE Design System, home">
        <img className="brand-mark" src="assets/brand/fpe-mark-white.svg" alt="" width="31" height="26" />
        <span>FPE</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`}>{label}</a>
        ))}
      </nav>
      <div className="header-actions">
        <Button variant="ghost" className={`theme-toggle ${quiet}`} id="theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={toggleTheme}>
          <svg className="control-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5Z" fill="currentColor" />
          </svg>
          <span id="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </Button>
        <Sheet
          open={open}
          onOpenChange={(next) => {
            if (next) target.current = null;
            setOpen(next);
          }}
          onOpenChangeComplete={(next) => {
            if (!next) target.current?.focus({ preventScroll: true });
          }}
        >
          <SheetTrigger render={<Button variant="ghost" className={`menu-toggle ${quiet}`} id="menu-toggle" aria-label="Toggle navigation" />}>
            <svg className="control-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M1 3.5h14M1 8h14M1 12.5h14" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </SheetTrigger>
          <SheetContent side="right" className="bg-background" finalFocus={() => !target.current}>
            <SheetTitle className="sheet-title">Navigation</SheetTitle>
            <nav className="sheet-nav" aria-label="Main navigation">
              {sections.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => {
                    target.current = document.getElementById(id);
                    setOpen(false);
                  }}
                >
                  {label}
                </a>
              ))}
              <a href="https://github.com/ogfrench/fpe-design-system" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              {motionAvailable && <Button variant="ghost" type="button" className="sheet-motion" id="motion-toggle" onClick={onToggleMotion}>{motionPaused ? 'Resume animations' : 'Pause animations'}</Button>}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
