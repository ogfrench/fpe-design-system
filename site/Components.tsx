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
  return (
    <section id="components" tabIndex={-1} className="content-section section-wrap" aria-labelledby="components-title">
      <div className="section-heading">
        <h2 id="components-title">Components</h2>
        <p>Buttons, inputs and status labels, built on shadcn/ui.</p>
      </div>
      <div className="component-grid">
        <article className="specimen specimen-controls">
          <h3>Buttons</h3>
          <div className="demo-buttons">
            <Button className={`button-primary sample-button ${flat}`}>Primary</Button>
            <Button variant="ghost" className={`button-secondary sample-button ${flat}`}>Secondary</Button>
            <Button variant="link" className={`button-text-action sample-button ${flat}`}>Text</Button>
          </div>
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
    </section>
  );
}
