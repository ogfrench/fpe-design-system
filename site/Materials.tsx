import { useRef, useState } from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { materials, studies } from './content';
import { announce, prefersReducedMotion } from './feedback';

export function Materials() {
  const [selected, setSelected] = useState(materials[0]);
  const [changed, setChanged] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  const request = useRef(0);

  const select = async (name: string | undefined) => {
    const material = materials.find((item) => item.name === name);
    if (!material) return;
    const current = ++request.current;
    const next = new Image();
    next.src = material.art;
    try {
      await next.decode();
    } catch {
      if (current === request.current) announce('Artwork unavailable. Please try another material.');
      return;
    }
    if (current !== request.current) return;
    setSelected(material);
    setChanged(true);
    if (!prefersReducedMotion()) image.current?.animate?.([{ opacity: 0.4 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
  };

  return (
    <section id="materials" tabIndex={-1} className="content-section section-wrap" aria-labelledby="materials-title">
      <div className="section-heading">
        <h2 id="materials-title">Materials</h2>
        <p>Six monochrome materials for hero images, covers and backgrounds.</p>
      </div>
      <div className="material-explorer">
        <div className="material-main">
          <div className="material-stage">
            <img ref={image} id="material-image" src={selected.art} alt={changed ? `${selected.name} material artwork` : `${materials[0].name} material artwork`} loading="lazy" decoding="async" />
          </div>
          <div className="material-caption">
            <div aria-live="polite">
              <h3 id="material-name">{selected.name}</h3>
              <p id="material-description">{selected.description}</p>
              <p className="material-use">Use for: {selected.use}</p>
            </div>
          </div>
        </div>
        <ToggleGroup className="material-options w-auto items-stretch gap-y-0 rounded-none" aria-label="Choose a material study" value={[selected.name]} onValueChange={(value) => select(value[0])}>
          {materials.map((material) => (
            <ToggleGroupItem
              key={material.name}
              value={material.name}
              className="material-option h-auto justify-start rounded-none whitespace-normal hover:bg-transparent aria-pressed:bg-transparent focus-visible:ring-0"
              aria-controls="material-image material-name material-description"
            >
              <img src={material.thumb} alt="" loading="lazy" decoding="async" />
              <span>{material.name}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <section className="studies" aria-labelledby="studies-title">
        <h3 id="studies-title">More studies</h3>
        <div className="studies-grid">
          {studies.map((study) => (
            <figure className="study" key={study.name}>
              <img src={study.art} alt={study.alt} width={1440} height={810} loading="lazy" decoding="async" />
              <figcaption>{study.name}</figcaption>
            </figure>
          ))}
        </div>
        <a className="text-link" href="https://github.com/ogfrench/fpe-design-system/tree/main/assets/materials">Get the artwork and monograms on GitHub <span aria-hidden="true">↗</span></a>
      </section>
    </section>
  );
}
