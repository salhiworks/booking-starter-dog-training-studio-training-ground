import { Cone } from './Cone';

/**
 * A section's label: a cone, its number and its name in small capitals, then a painted field line run
 * out to the edge of the text (decorative). Like the cones set out along a training lane — one per step.
 */
export function SectionLabel({ n, children, tone }: { n?: string; children: string; tone?: 'night' }) {
  return (
    <div className={`label${tone ? ` label--${tone}` : ''}`} data-reveal="">
      <Cone className="label__cone" />
      <p className="label__name">
        {n && (
          <span className="label__n" aria-hidden="true">
            {n}
          </span>
        )}
        <span className="label__text">{children}</span>
      </p>
      <span className="label__line" aria-hidden="true" />
    </div>
  );
}
