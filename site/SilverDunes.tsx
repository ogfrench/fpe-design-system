import { useLayoutEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

const poster = 'assets/brand/showcase/silver-dunes-v8-poster.webp';

function inViewport(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth;
}

export function SilverDunes({ reduced, paused }: { reduced: boolean; paused: boolean }) {
  const figure = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const intersecting = useRef(false);
  const request = useRef(0);
  const allowed = useRef(false);
  const [visible, setVisible] = useState(false);
  const [foreground, setForeground] = useState(false);
  const [activated, setActivated] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [ended, setEnded] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const eligible = !reduced && !paused && visible && foreground;

  function canPlay(element: HTMLVideoElement) {
    return video.current === element && allowed.current && intersecting.current && !document.hidden && inViewport(element);
  }

  function stop() {
    request.current += 1;
    video.current?.pause();
  }

  function start(element: HTMLVideoElement) {
    if (!canPlay(element) || element.ended) return;
    const current = ++request.current;
    element.muted = true;
    void element.play().then(() => {
      if (!canPlay(element)) element.pause();
    }).catch(() => {
      if (current === request.current && canPlay(element) && !element.ended) setBlocked(true);
    });
  }

  useLayoutEffect(() => {
    const target = figure.current;
    if (!target) return;
    let mounted = true;
    const updateVisibility = () => {
      if (!mounted) return;
      if (document.hidden) stop();
      setForeground(!document.hidden);
    };
    const observer = new IntersectionObserver((entries) => {
      if (!mounted) return;
      const entry = entries[entries.length - 1];
      if (!entry) return;
      const next = entry.isIntersecting && entry.intersectionRect.width > 0 && entry.intersectionRect.height > 0 && inViewport(target);
      intersecting.current = next;
      if (!next) stop();
      setVisible(next);
    }, { threshold: [0, 0.001] });
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    observer.observe(target);
    return () => {
      mounted = false;
      intersecting.current = false;
      allowed.current = false;
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
      stop();
    };
  }, []);

  useLayoutEffect(() => {
    if (eligible) setActivated(true);
  }, [eligible]);

  useLayoutEffect(() => {
    const element = video.current;
    allowed.current = eligible && !manualPaused && !ended && !blocked;
    if (!element) return;
    if (!eligible || manualPaused) element.pause();
    else if (ended || blocked || element.ended || !canPlay(element)) element.pause();
    else start(element);
    return () => {
      allowed.current = false;
      request.current += 1;
      element.pause();
    };
  }, [activated, eligible, manualPaused, ended, blocked, reduced]);

  const toggle = () => {
    const element = video.current;
    if (!element || !eligible || !intersecting.current || document.hidden || !inViewport(element)) return;
    if (ended || element.ended) {
      element.currentTime = 0;
      setEnded(false);
      setBlocked(false);
      setManualPaused(false);
      return;
    }
    if (manualPaused || blocked) {
      setBlocked(false);
      setManualPaused(false);
      return;
    }
    allowed.current = false;
    stop();
    setManualPaused(true);
  };

  const resume = manualPaused || blocked || paused;
  const label = ended ? 'Replay Silver Dunes' : resume ? 'Play Silver Dunes' : 'Pause Silver Dunes';

  return (
    <figure ref={figure} className="dunes-finale section-wrap" id="silver-dunes">
      <div className="dunes-frame">
        {activated && !reduced ? (
          <>
            <video
              ref={video}
              muted
              playsInline
              preload="none"
              width="1920"
              height="1080"
              poster={poster}
              src="assets/brand/showcase/silver-dunes-v8-silent.mp4"
              aria-label="Silver Dunes, silent film"
              onPlay={(event) => {
                if (!canPlay(event.currentTarget)) event.currentTarget.pause();
              }}
              onPlaying={(event) => {
                if (!canPlay(event.currentTarget)) event.currentTarget.pause();
              }}
              onEnded={(event) => {
                if (!event.currentTarget.ended) return;
                allowed.current = false;
                request.current += 1;
                setEnded(true);
              }}
            />
            <Button
              type="button"
              variant="ghost"
              className="dunes-control"
              aria-label={label}
              disabled={paused}
              onClick={toggle}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                {ended ? (
                  <path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                ) : resume ? (
                  <path d="M7 4.5v15L20 12z" />
                ) : (
                  <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
                )}
              </svg>
            </Button>
          </>
        ) : (
          <img src={poster} alt="Layered silver dunes receding into a glimmering sky" width="1440" height="810" loading="lazy" decoding="async" />
        )}
      </div>
    </figure>
  );
}
