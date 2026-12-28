import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { statuses } from './content';

const flat = 'h-auto focus-visible:ring-0';
const field = 'h-auto focus-visible:ring-0 md:text-[13px]';
const labelText = 'leading-[var(--fpe-leading-body)]';

export function Components() {
  const [feedback, setFeedback] = useState('Try a button.');
  const [response, setResponse] = useState('This is a demo. No data is submitted.');

  return (
    <section id="components" tabIndex={-1} className="content-section section-wrap" aria-labelledby="components-title">
      <div className="section-heading">
        <h2 id="components-title">Components</h2>
        <p>FPE uses shadcn/ui for actions and inputs, with quiet text links for navigation.</p>
      </div>
      <div className="component-grid">
        <article className="specimen specimen-controls">
          <h3>Actions and links</h3>
          <div className="demo-buttons">
            <Button className={`button-primary sample-button ${flat}`} id="demo-action" onClick={() => setFeedback('Primary action confirmed.')}>Primary action</Button>
            <Button variant="ghost" className={`button-secondary sample-button ${flat}`} id="demo-secondary" onClick={() => setFeedback('Secondary action confirmed.')}>Secondary</Button>
            <Button variant="link" className={`button-text-action sample-button ${flat}`} id="demo-text" onClick={() => setFeedback('Text action confirmed.')}>Text action</Button>
          </div>
          <div className="demo-links"><a className="text-link" href="#materials">Explore materials</a></div>
          <p className="specimen-caption" id="demo-feedback" role="status" aria-live="polite">{feedback}</p>
        </article>
        <article className="specimen specimen-forms">
          <h3>Inputs</h3>
          <Label htmlFor="sample-email" className={`field-label ${labelText}`}>Email address</Label>
          <div className="input-row">
            <Input id="sample-email" type="email" className={`${field} rounded-none border-0 px-0 dark:bg-transparent`} placeholder="name@example.com" autoComplete="off" />
          </div>
          <Label className={`checkbox-row font-normal ${labelText}`}>
            <Checkbox defaultChecked className="size-[17px] data-checked:border-foreground data-checked:bg-foreground data-checked:text-background dark:data-checked:bg-foreground" />
            <span>Receive product updates</span>
          </Label>
        </article>
        <article className="specimen specimen-states">
          <h3>States</h3>
          <ul className="badge-row" aria-label="Status examples">
            {statuses.map((status) => (
              <Badge key={status.label} variant="outline" render={<li />} className={`pill ${status.strong ? 'pill-strong' : 'pill-neutral'} h-auto font-normal [&>svg]:size-3.5!`}>
                <svg className="status-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
                  <path d={status.icon} />
                </svg>
                {status.label}
              </Badge>
            ))}
          </ul>
          <p className="specimen-caption">Icons and labels make each status recognizable without color.</p>
        </article>
      </div>
      <details className="component-detail">
        <summary>Try an interface example</summary>
        <div className="hero-preview" aria-label="FPE brand and component preview">
          <div className="preview-brand">
            <img src="assets/brand/fpe-mark-white.svg" width="293" height="250" alt="FPE geometric monogram in white" />
          </div>
          <div className="preview-interface">
            <div className="preview-toolbar"><strong>Component preview</strong><span>Theme: FPE</span></div>
            <div className="preview-body">
              <p className="preview-heading">Create a project</p>
              <p className="preview-description">Enter an email address and try the project action.</p>
              <div className="preview-buttons">
                <Button className={`button-primary ${flat}`} id="preview-action" onClick={() => setResponse('Demo project action confirmed. No data was submitted.')}>Create project</Button>
                <a className="text-link" href="#components">View components</a>
              </div>
              <div className="preview-control">
                <Label htmlFor="preview-email" className={labelText}>Email address</Label>
                <Input type="email" id="preview-email" className={field} placeholder="you@company.com" />
              </div>
              <p className="preview-response" id="preview-response" role="status" aria-live="polite">{response}</p>
            </div>
          </div>
        </div>
      </details>
    </section>
  );
}
