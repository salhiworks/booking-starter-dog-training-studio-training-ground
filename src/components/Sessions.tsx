import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { KIND_CUE, KIND_LABEL, durationSpoken, indexOrder, kindOf, minutesLabel, priceTerms, shortName, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';
import { SectionLabel } from './SectionLabel';

interface SessionsProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * Sessions & prices as a line-up: one row per engine service, in page order (the first session first,
 * the follow-up last). Each row leads with its cue word set huge in outline capitals (decorative — it
 * fills in as the row is hovered or focused), then the name, what it works on and who it suits, the
 * live length and price, and its own Book. Nothing here is stored: rename a service in the dashboard and
 * the row follows (an unknown kind gets "Train.").
 */
export function Sessions({ values, services, business, onRetry, onBook }: SessionsProps) {
  const locale = business?.locale ?? 'en-US';
  return (
    <section className="sessions section" id="sessions" aria-labelledby="sessions-title">
      <div className="shell">
        <SectionLabel n="02">Sessions & prices</SectionLabel>
        <header className="sessions__head">
          <h2 id="sessions-title" className="section-title" data-reveal="">
            <Emphasis text={values['sessions.title']} />
          </h2>
          {values['sessions.intro'] && <p className="section-intro">{values['sessions.intro']}</p>}
        </header>
        <Lineup services={services} locale={locale} onRetry={onRetry} onBook={onBook} />
        {values['sessions.footnote'] && services.status === 'ready' && services.data.length > 0 && (
          <p className="sessions__footnote">{values['sessions.footnote']}</p>
        )}
      </div>
    </section>
  );
}

function Lineup({ services, locale, onRetry, onBook }: { services: Resource<Service[]>; locale: string; onRetry: () => void; onBook: StartBooking }) {
  if (services.status === 'loading') {
    return (
      <div className="lineup lineup--loading" aria-busy="true">
        <p className="sr-only" role="status">
          Loading sessions…
        </p>
        {[0, 1, 2].map((i) => (
          <span className="skeleton skeleton--block lineup__skeleton" key={i} aria-hidden="true" />
        ))}
      </div>
    );
  }
  if (services.status === 'error') {
    if (services.error.code === 'NOT_CONFIGURED') {
      return <p className="quiet-state">Sessions and prices will be listed here soon.</p>;
    }
    return (
      <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
        <p>We couldn’t load the sessions just now.</p>
      </Notice>
    );
  }
  if (services.data.length === 0) return <p className="quiet-state">Sessions will be listed here soon — call or email to book in the meantime.</p>;

  return (
    <ol className="lineup" role="list">
      {indexOrder(services.data).map((s, i) => {
        const kind = kindOf(s);
        const { lead, goodFor } = splitDescription(s.description);
        const price = priceTerms(s, locale);
        return (
          <li className={`lineup__row lineup__row--${kind}`} key={s.id} data-reveal="">
            <p className="lineup__cue" aria-hidden="true">
              {KIND_CUE[kind]}
            </p>
            <div className="lineup__main">
              <p className="lineup__kind">
                <span className="lineup__n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {KIND_LABEL[kind]}
              </p>
              <h3 className="lineup__name">{shortName(s.name)}</h3>
              {lead && <p className="lineup__desc">{lead}</p>}
              {goodFor && (
                <p className="lineup__good">
                  <span className="lineup__good-label">Good for</span> {goodFor}
                </p>
              )}
            </div>
            <dl className="lineup__figures">
              <div>
                <dt>Length</dt>
                <dd>
                  <span aria-hidden="true">{minutesLabel(s.durationMinutes)}</span>
                  <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                </dd>
              </div>
              <div>
                <dt>{price.label}</dt>
                <dd className="lineup__price">{price.amount}</dd>
              </div>
            </dl>
            <a className={`btn ${kind === 'first' ? 'btn--signal' : 'btn--outline'} lineup__book`} href="#book" onClick={bookLink(onBook, s.id)}>
              Book<span className="sr-only"> {s.name}</span>
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
