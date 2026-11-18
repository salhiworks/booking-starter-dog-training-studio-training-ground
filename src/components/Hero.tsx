import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { firstOfKind, indexOrder, kindOf, minutesLabel, priceLabel } from '../lib/services';
import type { OpeningInfo } from '../lib/useOpening';
import { Cone } from './Cone';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** imagesizes must match the preloads in index.html. */
export const HERO_SIZES = '(min-width: 1024px) min(38vw, 42rem), 50vw';
const HERO_SMALL = { key: '/photos/hero-focus-wide-960.webp', media: '(max-width: 759.98px)', sizes: '100vw' };

interface HeroProps {
  values: SiteValues;
  ownerFields: string[];
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}

/**
 * The first screen, on field paper. The headline in condensed capitals, very large, on the left (its
 * emphasised words in grass green), the introduction, the main action in the signal colour, and a
 * scoreboard of live facts — the first session, private sessions from, the follow-up — all from the
 * engine. On the right an upright photograph (phones: a 4:3 crop of the same moment) with a spruce
 * marker in its corner: one trainer, one dog. The type scales by width AND height, so the action stays
 * in the first screen from 320 × 568 to 2560 × 1440.
 */
export function Hero({ values, ownerFields, services, business, opening, onBook }: HeroProps) {
  const photo = values['hero.photo'];
  const own = ownerFields.includes('hero.photo');
  const kicker = values['hero.kicker'].trim();
  const place = values['hero.place'].trim();
  const secondary = values['hero.secondary'].trim();
  return (
    <section className={`hero${photo ? '' : ' hero--no-photo'}`} id="top" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">
            {kicker && <span className="hero__kicker-what">{kicker}</span>}
            {place && <span>{place}</span>}
            {opening.status && (
              <span className="hero__open" data-open={opening.status.open}>
                <span className="hero__open-dot" aria-hidden="true" />
                {opening.status.text}
              </span>
            )}
          </p>
          <h1 id="hero-title" className="hero__title">
            <Emphasis text={values['hero.title']} />
          </h1>
          {values['hero.lede'] && <p className="hero__lede">{values['hero.lede']}</p>}
          <div className="hero__actions">
            <a className="btn btn--signal btn--large" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </a>
            {secondary && (
              <a className="text-link" href="#match">
                {secondary}
              </a>
            )}
          </div>
          <Facts services={services} business={business} />
        </div>
        {photo && (
          <figure className="hero__figure">
            <Photo image={photo} sizes={HERO_SIZES} priority className="frame--hero" small={own ? undefined : HERO_SMALL} />
            {!own && <figcaption className="photo-label">Sample photo</figcaption>}
            <p className="hero__marker" aria-hidden="true">
              <Cone className="hero__marker-cone" />
              <span>
                One trainer
                <br />
                One dog
              </span>
            </p>
          </figure>
        )}
      </div>
    </section>
  );
}

/** First session · private sessions from · follow-up — live from the engine, each only if offered. */
function Facts({ services, business }: { services: Resource<Service[]>; business: Business | null }) {
  if (services.status !== 'ready' || services.data.length === 0) return null;
  const locale = business?.locale ?? 'en-US';
  const list = services.data;
  const first = firstOfKind(list, 'first');
  const skills = indexOrder(list)
    .filter((s) => {
      const k = kindOf(s);
      return k !== 'first' && k !== 'followup' && s.priceCents !== null;
    })
    .sort((a, b) => (a.priceCents ?? 0) - (b.priceCents ?? 0));
  const follow = firstOfKind(list, 'followup');
  const rows: { term: string; value: string; detail?: string }[] = [];
  if (first) rows.push({ term: 'First session', value: priceLabel(first, locale), detail: minutesLabel(first.durationMinutes) });
  if (skills[0]) {
    const lengths = [...new Set(skills.map((s) => s.durationMinutes))];
    rows.push({
      term: 'Private sessions',
      value: `${skills.length > 1 ? 'from ' : ''}${priceLabel(skills[0], locale).replace(/^from /, '')}`,
      detail: lengths.length === 1 ? minutesLabel(lengths[0]) : undefined,
    });
  }
  if (follow) rows.push({ term: 'Follow-up', value: priceLabel(follow, locale), detail: minutesLabel(follow.durationMinutes) });
  if (rows.length === 0) return null;
  return (
    <dl className="facts">
      {rows.map((r) => (
        <div className="facts__row" key={r.term}>
          <dt>{r.term}</dt>
          <dd>
            <span className="facts__value">{r.value}</span>
            {r.detail && <span className="facts__detail">{r.detail}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
