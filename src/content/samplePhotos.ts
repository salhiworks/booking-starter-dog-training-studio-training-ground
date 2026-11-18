import type { SiteImage } from '@profitstudio/booking-engine';

/**
 * Sample photos for list items (the engine's content lists cannot carry an image default): an answer or a
 * method step whose photo field is empty shows the sample photo in its place, labelled "Sample photo".
 * Keys are photo-variant keys (src/content/photoVariants.ts). Generated photos: see PHOTOS.md.
 */
const S = (name: string, alt: string): SiteImage => ({ src: `/photos/${name}-800.webp`, alt, width: 800, height: 800 });
const L = (name: string, alt: string): SiteImage => ({ src: `/photos/${name}-960.webp`, alt, width: 960, height: 640 });

/** "What would you like to work on?" — by position. */
export const MATCH_SAMPLE_PHOTOS: readonly SiteImage[] = [
  S('work-start', 'A woman kneeling on a dirt path ruffles the neck of a border collie sitting in front of her.'),
  S('work-puppy', 'A young black-and-white border collie lies on bright grass with a red lead held in its mouth.'),
  S('work-leash', 'A beagle walks beside a woman in pale jeans on a loose black lead along a dry path.'),
  S('work-recall', 'A border collie bounds towards a laughing woman who opens her arms on a sunny field path.'),
  S('work-manners', 'A chocolate labrador jumps up on its hind legs towards a woman in a flowered dress on an artificial lawn.'),
  S('work-settle', 'A border collie lies relaxed on dry ground in warm light, mouth open, looking to the side.'),
];

/** The method's steps — by position. */
export const METHOD_SAMPLE_PHOTOS: readonly SiteImage[] = [
  L('step-close', 'A beagle sits on a long lead in the middle of a dirt path, watching a woman crouched a few metres in front of it.'),
  L('step-distance', 'A border collie sits waiting on a dirt path while a woman crouches facing it.'),
  L('step-moving', 'A beagle walks on a loose lead beside a pair of legs in ripped pale jeans on a dirt path.'),
  L('step-distraction', 'A woman bends towards a labrador and a sheltie standing by a white wooden fence in long dry grass.'),
  L('step-real', 'A woman and a border collie run side by side down a dirt path between dry grass.'),
];
