import { Fragment, useState } from 'react';
import type { SiteValues } from '../lib/content';
import { Cone } from './Cone';

/**
 * The cue words: a full-width band in the signal colour, the owner's cues set huge in ink capitals with
 * a cone between each, drifting slowly sideways (CSS). A Pause button stops it (WCAG 2.2.2); hovering or
 * focusing the band pauses it too. The words are read once by screen readers; the repeated copy that
 * makes the loop seamless is hidden. Under `prefers-reduced-motion` the band stands still (and the
 * button is not shown).
 */
export function CueBand({ values }: { values: SiteValues }) {
  const [paused, setPaused] = useState(false);
  const words = values['cues.words'].map((w) => w.word.trim()).filter(Boolean);
  if (words.length === 0) return null;
  const run = (hidden: boolean) => (
    <p className="cues__run" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="cues__word">{w}</span>
          <Cone className="cues__cone" />
        </Fragment>
      ))}
    </p>
  );
  return (
    <section className={`cues${paused ? ' is-paused' : ''}`} aria-label="Cues we practise">
      <div className="cues__track">
        {run(false)}
        {run(true)}
      </div>
      <button type="button" className="cues__toggle" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
        <span className="cues__toggle-icon" aria-hidden="true" />
        <span className="sr-only">Pause the moving words</span>
      </button>
    </section>
  );
}
