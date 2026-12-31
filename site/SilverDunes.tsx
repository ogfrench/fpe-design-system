import { useEffect, useRef, useState } from 'react';

const poster = 'assets/brand/showcase/silver-dunes-v8-poster.webp';

export function SilverDunes({ reduced, paused }: { reduced: boolean; paused: boolean }) {
  const figure = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [foreground, setForeground] = useState(false);
  const [activated, setActivated] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const eligible = !reduced && !paused && visible && foreground;

  useEffect(() => {
    const updateVisibility = () => setForeground(!document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (figure.current) observer.observe(figure.current);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (eligible) setActivated(true);
  }, [eligible]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (!eligible || manualPaused) element.pause();
    else if (!element.ended) void element.play().catch(() => undefined);
  }, [activated, eligible, manualPaused, reduced]);

  return (
    <figure ref={figure} className="dunes-finale section-wrap" id="silver-dunes">
      {activated && !reduced ? (
        <video ref={video} controls muted playsInline preload="none" width="1920" height="1080" poster={poster} src="assets/brand/showcase/silver-dunes-v8-silent.mp4" aria-label="Silver Dunes, silent film"
          onPause={(event) => { if (eligible && !event.currentTarget.ended) setManualPaused(true); }}
          onPlay={(event) => { if (eligible) setManualPaused(false); else event.currentTarget.pause(); }} />
      ) : (
        <img src={poster} alt="Layered silver dunes receding into a glimmering sky" width="1440" height="810" loading="lazy" decoding="async" />
      )}
    </figure>
  );
}
