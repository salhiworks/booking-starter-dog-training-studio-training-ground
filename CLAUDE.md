# Private Dog Training Studio "Training Ground" Starter — project rules

A one-page booking website for an independent dog trainer who works with one client and one dog at a
time, shipped as **Clear Cue Dog Training** (a fictional private, reward-based trainer in Bay View,
Milwaukee: an initial training consultation, puppy foundations, loose-leash walking, recall & focus,
everyday manners and a shorter follow-up — one dog per session, starting at the training ground) for
the owner to make their own. Its identity lives in `src/site.config.ts`; `CUSTOMIZE.md` is the prompt
that personalizes it. Built around **@profitstudio/booking-engine** **2.0.1** (pinned; lock in
`booking-engine.lock.json`). The engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md` — the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` — the full contract. It wins on technical points.
- `DESIGN.md` — the visual system. `PHOTOS.md` — photo sources and licences.

## The Live Demo layer — leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace — edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser — the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received — we'll review your session and confirm the time shortly.",
  confirmed → "Your session is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'` — never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What the engine does not do — never fake it

**One booking = one private session: a reserved block of the trainer's time with ONE client and ONE
dog, for one service, on one calendar (one trainer), starting at the training ground.** Its length is
the time spent training together; the buffer after it is notes and the walk back. Prices are paid on
the day — never online, no deposits. The trainer reviews and confirms every request
(`autoConfirm: false`). There are no group classes and no class capacity: never present a session as
a class, a course, a programme, a package or a pack.

**Kinds are read from names.** "Initial Training Consultation", "Puppy Foundations", "Loose-Leash
Walking", "Recall & Focus", "Everyday Manners", "Private Follow-Up Session" are ordinary engine
services; the website only reads their KIND (first · puppy · leash · recall · manners · follow-up)
from the words in the name (`src/lib/services.ts`) — to list the first session first and the
follow-up last, to give each session its cue word ("Come."), and to link each "What would you like
to work on?" answer to a session (`serviceFor`: the exact name, else a name containing the owner's
words from the start of a word, else the first session of the kind the words name; with none, the
answer has no Book button).

**Answers.** An answer's Book button opens its session and writes "Working on: Pulling on the lead"
into the booking note — replacing only a note an earlier answer wrote, never what the client typed
(`BookingFlow`, `intent.note`).

**Honest training.** Never invent the trainer's name, certifications, memberships, years, awards,
press, reviews, testimonials, client stories or before/after results. Never promise what a dog will
learn, how fast, or how many sessions it takes ("fixed in one session", "guaranteed", "100 %
reliable recall"). Reward-based methods only — no shock, prong or choke collars, no "dominance". The
*Good for:* line names a dog or a situation ("dogs that pull on walks") — never an outcome.

**Behaviour and health.** The site never claims to assess, diagnose or treat fear, aggression,
reactivity or anxiety: it sends those owners to their vet first (pain and health change behaviour)
and says a veterinary behaviourist may be needed (`match.care`, the FAQ). The booking form never
asks for medical, vaccination or behaviour-history details; the notes field asks for the dog's name,
age and what to work on and says not to include medical details. The booking system screens nobody
and the site never implies it does.

A new booking feature needs a new engine version — never custom database code or browser-side logic:

- group classes, class capacity, courses or programmes booked as one;
- packages, session packs, memberships, subscriptions, deposits or any online payment;
- intake or vaccination forms, file uploads;
- several trainers or calendars, home visits with travel time;
- linked or recurring bookings, waitlists.

The booking notes field is **Your dog, and what you'd like to work on (optional)** with the helper
"For example your dog's name, age and breed, and what you'd like to change. Please don't include
medical details here — if your dog has a health or behaviour concern, call the trainer first." The
name field's hint: an adult books when the person coming is under 18. Proposed engine work:
`docs/ENGINE-PROPOSAL-dog-training.md` in the Niche Pack workspace.

## Where things live

| What | Where |
|---|---|
| Engine instance (preview: name, `America/Chicago`, placeholder contact) | `src/lib/engine.ts` |
| This site's preset (sample sessions, hours, policies; "clients"/"sessions") — also the dashboard's starter set | `src/lib/preset.ts` (`sitePreset`) |
| Kind (first · puppy · leash · recall · manners · follow-up · other) from the name, its cue word (`KIND_CUE`) and label, page order (`indexOrder`), booking-sheet groups (`kinds`), `serviceFor` (answer → session), "Good for:" parsing, length and price terms | `src/lib/services.ts` |
| What the owner can edit (every text and photo — hero, cue words, the answers (words, cue, session, text, three practice points, photo) and the fear/aggression note, sessions words, the method's steps, the approach's principles and photo, six training-ground photos and captions, questions & policies, booking words and photo, finding-us note and photo, logo, signal colour) | `src/content/site.ts` (`defineSiteContent`); sample photos for list items by position in `src/content/samplePhotos.ts` (lists can't carry image defaults) |
| Content store + brand → CSS variable (`--accent`) | `src/lib/content.ts` |
| Design tokens — the ONLY file with raw colours, fonts, sizes, spacing | `src/styles/tokens.css` |
| Base / page / booking styles (tokens only) | `src/styles/base.css`, `site.css`, `booking.css` (note: booking.css owns `.sheet` (the booking dialog), `.rail`, `.parts`, `.part`, `.pick`, `.time`, `.summary` — the page uses its own names: `.board`, `.answer`, `.lineup`, `.lane`, `.shot`, `.principle`, `.cues`) |
| Sections | `src/components/*.tsx` (Header, Hero `#top` (live facts, open-now, the "one trainer, one dog" marker), CueBand (moving cue words, pause), Match `#match` (tab list → board), Sessions `#sessions` (line-up), Method `#method` (the lane of cones, a tab list), Approach `#approach`, Ground `#ground` (level rows; a swipe strip on phones), GoodToKnow `#questions`, BookingSection `#book`, Visit `#visit`, Footer); the cone `Cone.tsx`; section labels `SectionLabel.tsx`; scroll reveals `src/lib/reveal.ts` (`data-reveal`); the section list for header, phone menu and footer is `src/lib/nav.ts` |
| Booking sheet (a modal `<dialog>` at `#book`; Back/Esc/✕ close it) + the `#book` band | `src/App.tsx` (open/close + history, `startBooking(serviceId, note)`), `src/components/booking/BookingSheet.tsx`, `BookingSection.tsx`, `src/lib/dialog.ts` |
| Booking flow | `src/components/booking/` (BookingFlow = state + engine calls, root `#book-flow`; DayPicker, TimePicker, DetailsForm, CodeStep, Summary, Done) |
| "Open now" + hours changes | `src/lib/useOpening.ts`, `src/lib/hours.ts` |
| Photo variant map | `public/photos/`, `src/content/photoVariants.ts` (generated by `concepts/dog-training-studio-training-ground/photo-pipeline/photos.mjs`) |
| Content baked into `index.html` at build | `vite.config.ts` (`publishedSiteContent`) |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved
  `src`/`alt`. Never rename or reuse a field id on a live site — add a new id. Sessions, prices,
  lengths, hours, the address, phone and email are NOT content: they come from the engine.
- `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Every Book button** calls `startBooking()` (App): it opens the sheet, or — while online booking is off,
  unconfigured or failing — leads to the `#book` section and its contact details. A session's or an
  answer's Book button passes THAT service's engine id — never a stored price or id.
- **Lengths and prices:** always from the engine (`minutesLabel`, `durationLabel`, `priceLabel`, `priceTerms`).
  Never hard-code a session, length, price or id in copy (questions, answers and steps included).
- **Sample photos:** every photo carries a "Sample photo" label until the owner replaces that field
  (`ownerFields`; for list items, while the item's photo is empty). Never present a stock photograph
  as the trainer, a client, a client's dog or a result.
- **Default photos:** add variants to `public/photos/` via the photo pipeline, keep the default `src`
  in `site.ts` / `samplePhotos.ts` equal to a key in `photoVariants.ts`, record the source in
  `PHOTOS.md`. If the first-screen default changes, update the two `<link rel="preload">` in
  `index.html` (`imagesizes` must match `HERO_SIZES` in `src/components/Hero.tsx`).
- **Policies:** Before you book shows a "Sample policies" label until the owner edits `faq.items`.
- **Copy:** warm, plain, confident ("one dog at a time"); no "best trainer", "award-winning",
  "guaranteed", "fixed", "dominance", "alpha", no pressure, no promised outcomes.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the
  `prefers-reduced-motion` path (the cue band stands still; it also has a Pause button), every
  text/background pair at 4.5:1 (`contrast.mjs` in the concept folder). The signal colour is
  owner-editable and is a BRIGHT colour that always carries ink text (the editor checks 4.5:1 against
  ink); it is never small text on paper. Emphasised words are grass green on paper and the signal
  colour on spruce (display sizes only). The spruce bands, field paper and straw are fixed.
- **Composition (DESIGN.md):** field paper, straw, spruce and one signal orange; Big Shoulders
  Display in condensed capitals for headings, cue words and figures; Plus Jakarta Sans for text,
  labels and every small figure; the cone as the one ornament (section labels, the wordmark, the
  answers, the method's lane, the cue band, the footer lane); every section inside the one centred
  shell (`.shell`, `--page-max`). Motion — the cue band drifting, the board and method panels
  settling, cones standing up — is off under `prefers-reduced-motion`; never hide content without
  `html.js-reveal`.
- The public site stays one page (sections + in-page booking flow); no client-side path routes.

## Commands

```bash
npm run dev                              # http://localhost:5263 (preview mode without a backend)
npm run build                            # tsc -b && vite build (multi-page: / and /admin/)
npm run lint                             # oxlint (supabase/functions is ignored)
npm run dev:demo                         # the Live Demo: in-browser engine + dashboard, nothing sent
npm run build:demo                       # the public Live Demo build — never the production site
npx booking-engine doctor                # project check
npx booking-engine doctor --dist dist    # after a build: scans the output for secrets
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11 — only with the owner's go-ahead.
