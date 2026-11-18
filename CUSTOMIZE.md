# Make this starter yours — the Claude Code prompt

Fill in the four lines at the top, then paste the whole prompt into a Claude Code session opened in
this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this private dog training starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA>
Time zone (IANA): <e.g. America/Denver>
How and where I train, in a few words: <e.g. reward-based, puppies and city walking, sessions at my training field and the streets nearby>

Follow CLAUDE.md (already loaded in this session — no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts — name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html — the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts — rewrite every DEFAULT text for my business: the name mark and the line
   beside it, what I am and where, the headline (short — it is set very large, in capitals),
   introduction, main button and second link, the cue words, "What would you like to work on?"
   (heading, introduction, each answer in a visitor's words, its cue word, the session it points at
   — the exact name of one of my sessions or a word from it — what we work on and three things
   practised, and the note on fear and aggression), the sessions heading, introduction and small
   print, the method heading, introduction and steps, the approach heading and principles, the
   training-ground heading, introduction and six captions, the questions & policies (my real
   policies), the booking heading and introduction, the finding-us note, the footer line and the
   search title and description. Keep field ids, types, limits and photos. Keep the sample photos
   (they stay labelled "Sample photo" until I upload my own).
   Keep the honesty rules: one booking is one private session with one client and one dog — no group
   classes, packages, memberships or session packs; no invented certifications, memberships, years of
   experience, awards, press, reviews, testimonials or before/after stories; never promise what a
   dog will learn or how many sessions it takes; never claim to assess, diagnose or treat fear,
   aggression or anxiety — those start with a vet; reward-based methods only; the booking form never
   asks for medical details; nothing is paid online and there are no deposits; no session lengths
   or prices written into the copy.
4. Only if signal orange clearly doesn't fit my brand (otherwise skip this step): change the
   default of brand.accent in src/content/site.ts (a BRIGHT colour that keeps dark text at 4.5:1 —
   tennis-ball yellow, sky blue, coral) and both colours in src/admin-theme.css. The spruce bands,
   the field paper and the grass-green emphasis are part of the design and stay.

Do not change the layout, the booking flow, src/lib/engine.ts, src/lib/preset.ts,
src/lib/services.ts, src/demo/, supabase/, booking-engine.lock.json or package.json. Do not invent
sessions, prices, opening hours or credentials I haven't told you about — sessions, prices and hours
are set in the dashboard. When done, run npm run build and fix any error, then show me the result
with npm run dev.
```

## After the prompt

- **Your sessions:** dashboard → Services. One booking is one private session with you, for one
  service, with one client and one dog.
  - **Kinds.** The page reads each session's kind from the words in its name (then its
    description): *follow-up, check-in, refresher* → **Follow-up** (listed last); *initial, first,
    consultation, intro* → **First session** (listed first, set apart); *puppy* → **Puppies**;
    *leash, lead, loose, walk, heel, pull* → **On the lead**; *recall, focus, off-lead, long line*
    → **Recall**; *manners, greeting, jump, settle, door* → **At home & out**. Anything else is a
    plain session ("Train.").
  - **Who it's for.** End a description with `Good for:` — `Good for: dogs that pull on walks`.
    Describe a dog or a situation, never a promised result.
  - **Credentials.** If you hold real qualifications or memberships, add them in your own words
    (for example in the approach section). The starter invents none.
- **What would you like to work on?:** Website → that section. Each answer names a session by its
  exact name or a word from it ("Recall"); its Book button opens that session and writes "Working
  on: Pulling on the lead" into the booking note. An answer whose session can't be found shows no
  Book button. Leave an answer's photo empty to keep the sample photo in that place.
- **Headings:** wrap a word or two in *asterisks* to set them in green (in orange on the dark bands).
- **Photos:** Website → each section. Use only your own photos, and clients and their dogs only with
  written permission. The "Sample photo" label disappears from each one you replace.
- **Online booking:** dashboard → Settings, once email sending works (see BOOKING_ENGINE.md).
