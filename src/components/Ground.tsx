import type { CSSProperties } from 'react';
import type { SiteImage } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { SectionLabel } from './SectionLabel';

const SLOTS = [1, 2, 3, 4, 5, 6] as const;

/**
 * On the training ground: six photographs in two level rows — each keeps its own shape (its frame's
 * ratio is the photo's own), rows share one height — with a short caption under each. Phones: one
 * swipeable strip at a fixed height. An owner's replacement keeps its own shape too.
 */
export function Ground({ values, ownerFields }: { values: SiteValues; ownerFields: string[] }) {
  const photos = SLOTS.map((n) => {
    const image = values[`ground.photo${n}` as const] as SiteImage | null;
    return image ? { n, image, caption: values[`ground.caption${n}` as const] as string, own: ownerFields.includes(`ground.photo${n}`) } : null;
  }).filter((p): p is NonNullable<typeof p> => p !== null);
  if (photos.length === 0) return null;
  const ratio = (img: SiteImage) => (img.width && img.height ? img.width / img.height : 1);
  return (
    <section className="ground section" id="ground" aria-labelledby="ground-title">
      <div className="shell">
        <SectionLabel n="05">Training ground</SectionLabel>
        <header className="ground__head">
          <h2 id="ground-title" className="section-title" data-reveal="">
            <Emphasis text={values['ground.title']} />
          </h2>
          {values['ground.intro'] && <p className="section-intro">{values['ground.intro']}</p>}
        </header>
        <ul className="ground__strip" role="list">
          {photos.map((p) => (
            <li className="shot" key={p.n} style={{ '--r': ratio(p.image) } as CSSProperties} data-reveal="">
              <figure>
                <Photo image={p.image} sizes="(min-width: 1080px) 34vw, (min-width: 760px) 46vw, 70vw" />
                {!p.own && <span className="photo-label">Sample photo</span>}
                {p.caption && <figcaption className="shot__caption">{p.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
