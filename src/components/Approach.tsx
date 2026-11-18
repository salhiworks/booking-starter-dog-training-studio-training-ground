import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { SectionLabel } from './SectionLabel';

/**
 * How I train: a few plain principles about METHOD (never outcomes), numbered in large condensed
 * figures, beside an upright photograph of a reward being given.
 */
export function Approach({ values, ownerFields }: { values: SiteValues; ownerFields: string[] }) {
  const items = values['approach.items'];
  const photo = values['approach.photo'];
  if (items.length === 0 && !photo) return null;
  return (
    <section className={`approach section${photo ? '' : ' approach--text'}`} id="approach" aria-labelledby="approach-title">
      <div className="shell">
        <SectionLabel n="04">Approach</SectionLabel>
        <div className="approach__grid">
          {photo && (
            <figure className="approach__photo" data-reveal="">
              <Photo image={photo} sizes="(min-width: 1080px) 34vw, (min-width: 760px) 44vw, 92vw" />
              {!ownerFields.includes('approach.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
            </figure>
          )}
          <div className="approach__copy">
            <h2 id="approach-title" className="section-title" data-reveal="">
              <Emphasis text={values['approach.title']} />
            </h2>
            <ol className="principles" role="list">
              {items.map((it, i) => (
                <li className="principle" key={`${i}-${it.title}`} data-reveal="">
                  <span className="principle__n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="principle__title">{it.title}</h3>
                  {it.text && <p className="principle__text">{it.text}</p>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
