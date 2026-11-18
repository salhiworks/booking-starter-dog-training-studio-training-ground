import type { Preset } from '@profitstudio/booking-engine';

/**
 * Clear Cue Dog Training's own preset (INTEGRATION.md §5): the sample sessions, hours and policies
 * preview mode shows, and the starter set the dashboard offers an owner who has no services yet
 * (<BookingAdmin presets>). Prices are in US dollars, in cents.
 *
 * WHAT A BOOKING IS HERE. One booking = ONE private session: a reserved block of the trainer's time with
 * ONE client and ONE dog, on the business's one calendar (one trainer), starting at the training ground.
 * Its length is the time spent training together; the buffer after it is notes, water bowls and the walk
 * back. There are no group classes, no class capacity and no packages: every session is booked on its
 * own. The trainer reviews and confirms every request (`autoConfirm: false`).
 *
 * WHAT A PRICE IS HERE. The engine has one price per service: the price of that one session, paid on the
 * day — never online, no deposits, no session packs (they need an engine with payments).
 *
 * Honest training: a description says what the session WORKS ON, never what a dog WILL do afterwards —
 * no "fixed in one session", no guaranteed behaviour, no claim to assess or treat fear, aggression or
 * anxiety (those start with a vet; see CLAUDE.md). A description may end with "Good for: …" — who it
 * usually suits, in plain terms. The website shows it as its own line.
 *
 * The website reads each session's KIND (first · puppy · leash · recall · manners · follow-up) from its
 * name (src/lib/services.ts) — to put the first session first, to give each session its cue word, and
 * to link the "What would you like to work on?" answers to a session.
 */
export const sitePreset = {
  id: 'dog-training-studio',
  label: 'Private Dog Training Studio',
  terminology: { customer: 'client', customers: 'clients', booking: 'session', bookings: 'sessions' },
  previewBusiness: {
    name: 'Sample Dog Training',
    currency: 'USD',
    locale: 'en-US',
    contact: {
      email: 'hello@example.com',
      phone: '+1 414-555-0100',
      address: '100 Example Street, Milwaukee, WI',
    },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 42,
    autoConfirm: false,
    requirePhone: true,
    pendingHoldMinutes: 1440,
    verificationWindowMinutes: 15,
  },
  // One trainer: early starts Tuesday to Friday (cooler for dogs, quieter streets), a later Thursday,
  // a Saturday morning; closed Sunday and Monday.
  workingHours: [
    { weekday: 2, start: '08:00', end: '16:00' },
    { weekday: 3, start: '08:00', end: '16:00' },
    { weekday: 4, start: '11:00', end: '19:00' },
    { weekday: 5, start: '08:00', end: '16:00' },
    { weekday: 6, start: '08:00', end: '13:00' },
  ],
  services: [
    {
      name: 'Initial Training Consultation',
      description:
        'Where every new dog starts. We meet at the training ground, talk through daily life with your dog and what you would like to change, and try the first exercises together. You leave with a short written plan and know which session to book next. Good for: every new client and dog, puppies included',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 14000,
      priceFrom: false,
    },
    {
      name: 'Puppy Foundations',
      description:
        'Name, handling, settling on a mat, first steps on a lead and the household questions that come with a puppy — at a pace a young dog can manage, with plenty of breaks. Good for: puppies from about 8 weeks to 6 months, and everyone who lives with them',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 9500,
      priceFrom: false,
    },
    {
      name: 'Loose-Leash Walking',
      description:
        'How to hold the lead, where the reward goes and what to do the moment your dog pulls — practised on the field first, then on the street outside. Good for: dogs that pull, zig-zag or stop dead on walks',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 10500,
      priceFrom: false,
    },
    {
      name: 'Recall & Focus',
      description:
        'A recall cue built up from a few steps to across the field, on a long line, and a dog that checks in with you on its own. Good for: dogs who would rather keep sniffing, and owners hoping to give more freedom one day',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 10500,
      priceFrom: false,
    },
    {
      name: 'Everyday Manners',
      description:
        'Saying hello without jumping up, waiting at doors and kerbs, “leave it”, and settling on a mat while you sit down for a coffee. Good for: friendly, busy dogs and households with visitors',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 10500,
      priceFrom: false,
    },
    {
      name: 'Private Follow-Up Session',
      description:
        'A shorter session to look at the homework, sort out what came up during the week and take the next step. Good for: clients who have had their initial consultation',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 8000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
