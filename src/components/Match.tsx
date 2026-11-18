import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { MATCH_SAMPLE_PHOTOS } from '../content/samplePhotos';
import type { Resource } from '../lib/resource';
import { durationSpoken, minutesLabel, priceLabel, serviceFor, shortName } from '../lib/services';
import { Cone } from './Cone';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { SectionLabel } from './SectionLabel';

interface MatchProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/**
 * "What would you like to work on?" — the visitor picks the answer that sounds like home (a tab list:
 * arrow keys, Home, End) and the board shows its cue word very large, what the session works on, three
 * things you'd practise, a photo, and the session it points at with its LIVE length and price from the
 * engine (`serviceFor`: the owner names the session in the answer). Book opens that session with
 * "Working on: Pulling on the lead" written into the booking note (never over what the client typed).
 * An answer whose session isn't offered shows no Book button — never a stored price or id.
 * Below the board: a plain word about fear and aggression (see the vet first).
 */
export function Match({ values, services, business, onBook }: MatchProps) {
  const items = values['match.items'];
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  if (items.length === 0) return null;
  const index = Math.min(active, items.length - 1);
  const item = items[index];
  const list = services.status === 'ready' ? services.data : [];
  const service = serviceFor(list, item.session);
  const locale = business?.locale ?? 'en-US';
  const points = item.points
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, 4);
  const photo = item.photo ?? MATCH_SAMPLE_PHOTOS[index] ?? null;
  const samplePhoto = !item.photo;

  // A tap on a phone: the answers stack above the result, so bring the result into view.
  const choose = (i: number) => {
    setActive(i);
    if (!window.matchMedia('(max-width: 759.98px)').matches) return;
    requestAnimationFrame(() => {
      const el = panel.current;
      if (!el || el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    });
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = items.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowRight: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const next = moves[e.key];
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="match section" id="match" aria-labelledby="match-title">
      <div className="shell">
        <SectionLabel n="01">Find your session</SectionLabel>
        <header className="match__head">
          <h2 id="match-title" className="section-title" data-reveal="">
            <Emphasis text={values['match.title']} />
          </h2>
          {values['match.intro'] && <p className="section-intro">{values['match.intro']}</p>}
        </header>

        <div className="board">
          <div className="board__answers" role="tablist" aria-label="What would you like to work on?" aria-orientation="vertical">
            {items.map((it, i) => (
              <button
                key={`${i}-${it.answer}`}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={i === index}
                aria-controls={`${id}-panel`}
                tabIndex={i === index ? 0 : -1}
                className="answer"
                onClick={() => choose(i)}
                onKeyDown={onKey}
              >
                <Cone className="answer__cone" />
                <span className="answer__text">{it.answer}</span>
              </button>
            ))}
          </div>

          <div className="board__panel" ref={panel} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`} key={index}>
            <p className="board__cue" aria-hidden="true">
              {item.cue}
              <span className="board__dot">.</span>
            </p>
            <div className="board__body">
              {item.text && <p className="board__text">{item.text}</p>}
              {points.length > 0 && (
                <>
                  <h3 className="board__label">You’ll practise</h3>
                  <ul className="board__points" role="list">
                    {points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </>
              )}
              <BoardSession service={service} loading={services.status === 'loading'} locale={locale} answer={item.answer} onBook={onBook} />
            </div>
            {photo && (
              <figure className="board__photo">
                <Photo image={photo} sizes="(min-width: 1080px) 24vw, (min-width: 760px) 40vw, 88vw" />
                {samplePhoto && <figcaption className="photo-label">Sample photo</figcaption>}
              </figure>
            )}
          </div>
        </div>

        {values['match.care'] && (
          <p className="match__care">
            <span className="match__care-mark" aria-hidden="true">
              !
            </span>
            <span className="prewrap">{values['match.care']}</span>
          </p>
        )}
      </div>
    </section>
  );
}

function BoardSession({
  service,
  loading,
  locale,
  answer,
  onBook,
}: {
  service: Service | null;
  loading: boolean;
  locale: string;
  answer: string;
  onBook: StartBooking;
}) {
  if (loading) return <span className="skeleton skeleton--row board__skeleton" aria-hidden="true" />;
  if (!service) return null;
  return (
    <div className="board__session">
      <p className="board__session-name">
        <span className="board__session-label">The session</span>
        {shortName(service.name)}
      </p>
      <p className="board__session-meta">
        <span>
          <span aria-hidden="true">{minutesLabel(service.durationMinutes)}</span>
          <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>
        </span>
        <span className="board__price">{priceLabel(service, locale)}</span>
      </p>
      <a className="btn btn--signal" href="#book" onClick={bookLink(onBook, service.id, `Working on: ${answer}`)}>
        Book this session<span className="sr-only">: {service.name}</span>
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      </a>
    </div>
  );
}
