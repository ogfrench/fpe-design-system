import { useEffect, useRef, useState } from 'react';

export function SilverDunes() {
  const [opened, setOpened] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (opened) video.current?.focus();
  }, [opened]);

  return (
    <figure className="motion-feature" id="silver-dunes">
      {opened ? (
        <video ref={video} className="motion-film-video" controls muted autoPlay playsInline preload="none" width="1920" height="1080" poster="assets/brand/showcase/silver-dunes-v8-poster.webp" src="assets/brand/showcase/silver-dunes-v8-silent.mp4" aria-label="Silver Dunes, silent motion study" />
      ) : (
        <button className="motion-film-poster" type="button" aria-label="Play Silver Dunes silent film" onClick={() => setOpened(true)}>
          <img src="assets/brand/showcase/silver-dunes-v8-poster.webp" alt="Layered silver dunes receding into a glimmering sky" width="1440" height="810" loading="lazy" decoding="async" />
          <span className="motion-film-play" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M5 2.5 14 8l-9 5.5V2.5Z" /></svg>Play film</span>
        </button>
      )}
      <figcaption><h3>Silver Dunes</h3><p>Sculpted dunes recede into a glimmering sky.</p></figcaption>
    </figure>
  );
}
