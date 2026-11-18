import { formatMoney } from '@profitstudio/booking-engine';
import type { Service } from '@profitstudio/booking-engine';

/**
 * The trainer's sessions. The engine (2.0.0-beta.3) has no service categories and no per-service
 * metadata, and a service's id is a database UUID this site cannot know when it is built — so
 * everything is read from the service's own engine data:
 *
 *   1. its KIND (first · puppy · leash · recall · manners · follow-up), from its NAME, else its
 *      description, else "other" — it orders the list (the first session first, the follow-up last),
 *      gives each session its cue word, and links the "What would you like to work on?" answers;
 *   2. who it is GOOD FOR: the part after "Good for:" in the description;
 *   3. its LENGTH: the time spent training; its PRICE: one session, paid on the day, never online.
 *
 * The site never invents a session: an owner who renames, removes or adds services sees exactly the
 * engine's list. Stable categories need an engine version — see docs/ENGINE-PROPOSAL-dog-training.md
 * in the Niche Pack workspace.
 */
export type SessionKind = 'first' | 'puppy' | 'leash' | 'recall' | 'manners' | 'followup' | 'other';

/** Checked in this order: "Private Follow-Up Session" is a follow-up before anything else matches. */
const KINDS: { id: Exclude<SessionKind, 'other'>; test: RegExp }[] = [
  { id: 'followup', test: /\b(follow[- ]?ups?|check[- ]?ins?|refresher|continuing|next steps?)\b/i },
  { id: 'first', test: /\b(initial|first|consult\w*|intro\w*|starter|getting started|meet)\b/i },
  { id: 'puppy', test: /\b(pupp(?:y|ies)|young dogs?)\b/i },
  { id: 'recall', test: /\b(recall|come when called|focus|off[- ]lead|long line)\b/i },
  { id: 'leash', test: /\b(leash|lead|loose|walk\w*|heel\w*|pull\w*)\b/i },
  { id: 'manners', test: /\b(manners|greet\w*|jump\w*|settl\w*|polite|household|door)\b/i },
];

/** Each kind's cue word — set huge beside the session (the design's typographic voice). */
export const KIND_CUE: Record<SessionKind, string> = {
  first: 'Start.',
  puppy: 'Hello.',
  leash: 'With me.',
  recall: 'Come.',
  manners: 'Wait.',
  followup: 'Again.',
  other: 'Train.',
};

export const KIND_LABEL: Record<SessionKind, string> = {
  first: 'Start here',
  puppy: 'Puppies',
  leash: 'On the lead',
  recall: 'Recall',
  manners: 'At home & out',
  followup: 'Already started',
  other: 'Session',
};

const norm = (s: string | null | undefined) => (s ?? '').trim().replace(/\s+/g, ' ');

function kindFromText(text: string): SessionKind | null {
  for (const k of KINDS) if (k.test.test(text)) return k.id;
  return null;
}

/** "Recall & Focus" → recall; "Initial Training Consultation" → first; "Agility Taster" → other. */
export function kindOf(service: Pick<Service, 'name' | 'description'>): SessionKind {
  return kindFromText(service.name) ?? kindFromText(lead(service.description)) ?? 'other';
}

const ORDER: SessionKind[] = ['first', 'puppy', 'leash', 'recall', 'manners', 'other', 'followup'];

/**
 * The name the page sets large: without the words every session shares
 * ("Private Follow-Up Session" → "Follow-Up"; "Initial Training Consultation" → "Initial Consultation").
 * The full name stays in the booking sheet, the summary and every email.
 */
export function shortName(name: string): string {
  const stripped = norm(name.replace(/\b(private|training|session)\b/gi, ' ').replace(/\s*[—–\-·:|/(),&]+\s*$/g, ''));
  return stripped || norm(name);
}

/** For the booking sheet: the first session apart, then the private sessions, then the follow-up. */
export interface Kind {
  id: 'start' | 'sessions' | 'next';
  label: string;
  services: Service[];
}

export function kinds(services: readonly Service[]): Kind[] {
  const start = services.filter((s) => kindOf(s) === 'first');
  const next = services.filter((s) => kindOf(s) === 'followup');
  const rest = services.filter((s) => {
    const k = kindOf(s);
    return k !== 'first' && k !== 'followup';
  });
  const groups: Kind[] = [];
  if (start.length) groups.push({ id: 'start', label: 'New here? Start with', services: start });
  if (rest.length) groups.push({ id: 'sessions', label: 'Private sessions', services: rest });
  if (next.length) groups.push({ id: 'next', label: 'Already started', services: next });
  return groups;
}

/** The services in page order: the first session, the skills in the owner's order, the follow-up last. */
export function indexOrder(services: readonly Service[]): Service[] {
  const rank = (s: Service) => {
    const k = kindOf(s);
    return k === 'first' ? 0 : k === 'followup' ? 2 : 1;
  };
  return services.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s) - rank(b.s) || a.i - b.i).map((x) => x.s);
}

/** The first service of a kind, in page order. */
export function firstOfKind(services: readonly Service[], kind: SessionKind): Service | null {
  return indexOrder(services).find((s) => kindOf(s) === kind) ?? null;
}

/** Lower-case words, accents and punctuation dropped: "Recall & Focus" → "recall focus". */
const words = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/**
 * The session an answer points at, from the owner's words ("Recall & Focus", or just "Recall"):
 *   1. a service with exactly that name; 2. a service whose name contains those words, from the start
 *   of a word; 3. the first service of the kind those words name. Null when nothing matches — the
 *   answer then shows no Book button.
 */
export function serviceFor(services: readonly Service[], sessionWords: string): Service | null {
  const want = words(sessionWords);
  if (!want) return null;
  const list = indexOrder(services);
  const exact = list.find((s) => words(s.name) === want);
  if (exact) return exact;
  const startOfWord = new RegExp(`(^| )${want.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( |$)`);
  const partial = list.find((s) => startOfWord.test(words(s.name)));
  if (partial) return partial;
  const kind = kindFromText(sessionWords);
  return kind ? firstOfKind(list, kind) : null;
}

export interface Described {
  lead: string;
  /** "Dogs that pull…" — the part after "Good for:", or null. */
  goodFor: string | null;
}

const GOOD_FOR = /(?:^|[\s.])(?:good for|best for|ideal for)\s*:\s*/i;

function lead(description: string | null | undefined): string {
  return splitDescription(description).lead;
}

/** "…on the street. Good for: dogs that pull" → { lead: "…on the street.", goodFor: "Dogs that pull" }. */
export function splitDescription(description: string | null | undefined): Described {
  const text = (description ?? '').trim();
  const m = GOOD_FOR.exec(text);
  if (!m) return { lead: text, goodFor: null };
  const raw = text.slice(m.index + m[0].length).trim().replace(/\.$/, '');
  return {
    lead: text.slice(0, m.index + (m[0].startsWith('.') ? 1 : 0)).trim(),
    goodFor: raw ? raw[0].toUpperCase() + raw.slice(1) : null,
  };
}

/** Kept for the shared booking flow: every session starts at the training ground, so there is no format to show. */
export function formatOf(_service: Pick<Service, 'description'>): { kind: 'studio'; label: string } | null {
  return null;
}

/** The booking sheet shows the session's full name. */
export function splitName(name: string): { base: string; size: string | null } {
  return { base: name, size: null };
}

export type Role = SessionKind;
export function roleOf(service: Pick<Service, 'name'>): Role {
  return kindOf({ name: service.name, description: null });
}

/** "45 min", "1 h 30 min", "2 h" — the session's length, straight from the engine. */
export function durationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** "45 min", "60 min", "90 min", then "2 h". */
export function minutesLabel(minutes: number): string {
  return minutes <= 90 ? `${minutes} min` : durationLabel(minutes);
}

/** The same, for screen readers. */
export function durationSpoken(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${minutes} minutes`;
  const hours = `${h} hour${h > 1 ? 's' : ''}`;
  return m ? `${hours} ${m} minutes` : hours;
}

/** What the booking's LENGTH means: the time spent training together. */
export interface TimeTerms {
  role: Role;
  label: string;
  note: string | null;
}

export function timeTerms(service: Pick<Service, 'name' | 'description'>): TimeTerms {
  const role = kindOf(service);
  if (role === 'first') return { role, label: 'Length', note: 'Where every new dog starts' };
  if (role === 'followup') return { role, label: 'Length', note: 'After your initial consultation' };
  return { role, label: 'Length', note: null };
}

type PriceInput = Pick<Service, 'priceCents' | 'priceFrom' | 'currency' | 'name' | 'description'>;

/** Whole dollars print without ".00" — "$105", not "$105.00". */
const money = (cents: number, currency: string, locale: string) => formatMoney(cents, currency, locale).replace(/([.,])00(?!\d)/, '');

/**
 * What the engine's price MEANS on this site:
 *   free    → no charge
 *   from    → a starting price; the trainer confirms it before the session
 *   fixed   → the price of this one session, paid on the day — not online
 *   request → no price shown: ask the trainer
 */
export interface PriceTerms {
  kind: 'free' | 'from' | 'fixed' | 'request';
  label: string;
  amount: string;
  note: string | null;
}

export function priceTerms(service: PriceInput, locale: string): PriceTerms {
  if (service.priceCents === null) return { kind: 'request', label: 'Price', amount: 'Ask the trainer', note: null };
  if (service.priceCents === 0) return { kind: 'free', label: 'Price', amount: 'Free', note: 'No charge' };
  const amount = money(service.priceCents, service.currency, locale);
  if (service.priceFrom) return { kind: 'from', label: 'From', amount, note: 'Confirmed with you before the session' };
  return { kind: 'fixed', label: 'Per session', amount, note: null };
}

/** One line: "$105", "from $105", "Free", "Ask the trainer". */
export function priceLabel(service: PriceInput, locale: string): string {
  const t = priceTerms(service, locale);
  if (t.kind === 'from') return `from ${t.amount}`;
  return t.amount;
}

/** The lowest priced service in a list (for "Sessions from $95"), or null. */
export function cheapest(services: readonly Service[]): Service | null {
  const priced = services.filter((s) => s.priceCents !== null && s.priceCents > 0);
  priced.sort((a, b) => (a.priceCents ?? 0) - (b.priceCents ?? 0));
  return priced[0] ?? null;
}

/** The order the page lists kinds in (the first session first, the follow-up last). */
export const KIND_ORDER = ORDER;
