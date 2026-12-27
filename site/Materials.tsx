import { useRef, useState } from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { earlierStudies, formStudies, materials, surfaceStudies } from './content';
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
        <h2 id="materials-title">Material studies</h2>
        <p>Six material studies, shown with the FPE monogram as an example.</p>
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
            <a id="material-download" className="text-link" aria-label={`Download monogram: ${selected.name} (PNG)`} href={selected.mark} download={selected.filename}>
              Download monogram <span aria-hidden="true">↓</span>
            </a>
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
      {[
        { title: 'Surface studies', id: 'surface-studies-title', studies: surfaceStudies },
        { title: 'Form studies', id: 'form-studies-title', studies: formStudies },
      ].map(({ title, id, studies }) => (
        <section className="form-studies" aria-labelledby={id} key={id}>
          <h3 id={id}>{title}</h3>
          <div className="form-studies-grid">
            {studies.map((study) => (
              <figure className="form-study" key={study.file}>
                <img src={study.art} alt={study.alt} width={1440} height={810} loading="lazy" decoding="async" />
                <figcaption>
                  <strong>{study.name}</strong>
                  <a className="text-link study-download" href={study.art} download={study.file} aria-label={`Download ${study.name} artwork (WebP)`}><span aria-hidden="true">↓</span></a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      <details className="material-archive">
        <summary>Earlier studies</summary>
        <p>Earlier experiments with color and reflections.</p>
        <ul>
          {earlierStudies.map((study) => (
            <li key={study.name}>
              <img src={study.art} alt={`${study.name} material artwork`} loading="lazy" decoding="async" />
              <strong>{study.name}</strong>
              <span>{study.description}</span>
              <a className="text-link" href={study.mark} download={study.filename} aria-label={`Download monogram: ${study.name} (PNG)`}>Download monogram <span aria-hidden="true">↓</span></a>
            </li>
          ))}
        </ul>
        <p className="material-note"><a className="text-link" href="https://github.com/ogfrench/fpe-design-system/tree/a3d779f8548e4fe1ca493d1eae55d3e6486a75ef/assets/materials">Browse the original artwork <span aria-hidden="true">↗</span></a></p>
      </details>
    </section>
  );
}
