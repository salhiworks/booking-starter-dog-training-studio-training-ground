import { useId, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import type { SiteValues } from '../lib/content';
import { METHOD_SAMPLE_PHOTOS } from '../content/samplePhotos';
import { Cone } from './Cone';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { SectionLabel } from './SectionLabel';

/**
 * One step of distraction at a time — the method, on the spruce band. A lane of cones, one per step,
 * painted on a field line: the chosen step's cone stands tall in the signal colour, the cones already
 * passed are filled, the ones ahead are outlines. It is a tab list (← → Home End); the panel shows the
 * step's photograph, title and text, with Previous / Next. Every step's text is in the page (only one
 * panel is visible at a time, as tabs).
 */
export function Method({ values }: { values: SiteValues }) {
  const steps = values['method.steps'];
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  if (steps.length === 0) return null;
  const index = Math.min(active, steps.length - 1);
  const step = steps[index];
  const photo = step.photo ?? METHOD_SAMPLE_PHOTOS[index] ?? null;
  const sample = !step.photo;
  const go = (next: number, focus = false) => {
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = steps.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: Math.min(last, index + 1),
      ArrowLeft: Math.max(0, index - 1),
      Home: 0,
      End: last,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    go(moves[e.key], true);
  };

  return (
    <section className="method section" id="method" aria-labelledby="method-title">
      <div className="shell">
        <SectionLabel n="03" tone="night">
          How it works
        </SectionLabel>
        <div className="method__grid">
          <header className="method__head">
            <h2 id="method-title" className="section-title" data-reveal="">
              <Emphasis text={values['method.title']} />
            </h2>
            {values['method.intro'] && <p className="section-intro">{values['method.intro']}</p>}
          </header>

          <div className="lane" style={{ '--steps': steps.length, '--at': index } as CSSProperties}>
            <span className="lane__line" aria-hidden="true" />
            <div className="lane__cones" role="tablist" aria-label="Steps, from easy to real life">
              {steps.map((s, i) => (
                <button
                  key={`${i}-${s.title}`}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${i}`}
                  aria-selected={i === index}
                  aria-controls={`${id}-panel`}
                  tabIndex={i === index ? 0 : -1}
                  className={`lane__step${i < index ? ' is-passed' : ''}`}
                  onClick={() => go(i)}
                  onKeyDown={onKey}
                >
                  <Cone className="lane__cone" />
                  <span className="lane__n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="lane__title">{s.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="method__panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`}>
            {photo && (
              <figure className="method__photo" key={`p-${index}`}>
                <Photo image={photo} sizes="(min-width: 1080px) 46vw, 92vw" />
                {sample && <figcaption className="photo-label">Sample photo</figcaption>}
              </figure>
            )}
            <div className="method__copy" key={`c-${index}`}>
              <p className="method__count" aria-hidden="true">
                <span>{String(index + 1).padStart(2, '0')}</span> / {String(steps.length).padStart(2, '0')}
              </p>
              <h3 className="method__title">{step.title}</h3>
              {step.text && <p className="method__text">{step.text}</p>}
              <div className="method__nav">
                <button type="button" className="round-button" onClick={() => go(Math.max(0, index - 1))} disabled={index === 0}>
                  <span aria-hidden="true">←</span>
                  <span className="sr-only">Previous step</span>
                </button>
                <button type="button" className="round-button" onClick={() => go(Math.min(steps.length - 1, index + 1))} disabled={index === steps.length - 1}>
                  <span aria-hidden="true">→</span>
                  <span className="sr-only">Next step</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
