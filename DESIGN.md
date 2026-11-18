# Training Ground — the visual system

**Idea:** a private trainer's training ground on a bright afternoon. A dry, golden field path and a
white fence, a few orange cones set out in a lane, a long lead, a pouch of treats, a black T-shirt —
and the trainer's voice: short, clear cues. *Sit. Wait. With me. Come.* Owners booking a trainer want
three things from the first screen: *this person is kind to dogs*, *they'll work on MY problem*, and
*what does a session cost*. The site answers in that order — a beagle watching its handler with
total attention, "Training for *real life,* one dog at a time.", and a scoreboard of live prices.

Kept clear of pet-shop clichés and of the collection: no paw prints, bones, cartoon dogs or pastel
pets; no cream-and-navy groom card (Groom Card); no steel-and-concrete plumb line (Tempo); no lime
highlighter (Margin Notes). Warmth comes from the photographs and the field paper; energy from the
condensed capitals, the signal colour and the cue words; trust from plain prices, plain methods and a
plain word about when a dog needs a vet first.

Every raw value lives in `src/styles/tokens.css`. Other stylesheets use the tokens only.

## Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--accent` (owner: *Signal colour*) | `#ff6b2c` signal orange | Every main button, the cue band, the cones, the chosen answer, the passed and chosen cones of the method, selected days and times, the open FAQ icon | ink on it 6.6:1 (the editor checks any new colour against ink `#15140f` at 4.5:1); as display text on spruce 5.4:1. **Never small text on paper.** |
| `--paper` | `#f5f1e8` field paper | The page | — |
| `--paper-2` | `#ece6d8` straw | The first session's row, Before you book, the booking summary | muted text 5.8:1 |
| `--raised` | `#fffdf8` | Inputs, the booking card and sheet | — |
| `--ink` / `--ink-soft` / `--muted` | `#15140f` / `#2c2a24` / `#5b564b` | Text | 16.8 / 13 / 6.6:1 on paper |
| `--grass` | `#2a6b41` | Emphasised words on paper, links, "Good for", the filled cue words of the line-up, the approach's numerals | 5.6:1 on paper |
| `--spruce` (`--spruce-2`, `--spruce-3`) | `#163222` | The answer board, How it works, the footer, the booking sheet's header | `--on-spruce` 13.9:1, `-soft` 10.4:1, `-faint` 7.2:1 |
| `--chalk-line` | paper at 32 % | Painted field markings on spruce (decorative) | — |
| `--clay` | `#b0281c` | Errors only, always with words | — |

Why signal orange: it is the colour of a training cone and a long line, and the shoot itself carries
it (an orange collar, orange weave poles, an orange tunnel). It is the only accent in the collection
that is **bright and carries dark text** — so the owner's colour is checked against ink, and the
alternatives offered are bright too (tennis-ball yellow, sky blue, coral). Spruce is its complement
and the golden photographs' complement; grass green carries emphasis where orange can't be text.

## Type

- **Big Shoulders Display** (variable, OFL) — headings, cue words, the name mark and the large
  figures (live facts, prices), always in **capitals**, weight 800, leading 0.86–0.92. Condensed and
  upright like the lettering on a sports field's signboard; set big without shouting.
- **Plus Jakarta Sans** (variable, OFL) — reading text at 1.6, labels in small capitals at 0.06em,
  buttons at 700, every small figure (lengths, times).
- **Emphasis.** The owner's `*emphasis*` in a heading is set in grass green on paper and in the
  signal colour on spruce. No underline, no highlight.
- **Outline cue words.** In the line-up each session's cue word is set in outline capitals and fills
  with grass green on hover or focus (and on the first session's row) (decorative, `aria-hidden`; the session's name is the text).

## The one ornament — the cone

A flat training cone (`Cone.tsx`): a tapered body with one paper-coloured band and a square base
plate, always decorative. It marks:

- every section label (cone · number · name · a painted lane line of dashes);
- the name mark in the header;
- each answer in *What would you like to work on?* (it turns ink on orange when chosen);
- the method's **lane** — one cone per step on a painted line: ahead = outline, passed = filled,
  chosen = filled and standing taller;
- the gaps between cue words in the band;
- the footer's lane of seven cones under the name, standing up as the footer arrives.

The board and the footer also carry faint **painted field markings** (a centre-circle arc, a
halfway line). Nothing else decorates the page.

## Layout

One centred shell (`--page-max` 104rem); every section answers one question an owner has before
booking.

1. **Header** — cone + CLEAR CUE + "Dog training", three section links, *Book a session* in the
   signal colour; phones fold the links into a menu, Book always visible.
2. **First screen** — kicker (an ink pill "Private dog training", the place, open now), the headline
   in condensed capitals, the introduction, *Book a session* + *Find the right session*, a
   scoreboard of live facts (first session · private sessions from · follow-up). The photo on the
   right at 4:5 with a spruce **"One trainer · One dog"** marker; its height follows the screen so the
   cue band peeks in below on laptops. Phones: the same moment at 16:10 first, then the words.
3. **Cue band** — signal orange, ink capitals drifting slowly, a cone between each; pause button;
   still under reduced motion.
4. **What would you like to work on?** — a spruce board: six answers (a tab list) and the result:
   the cue word very large in orange, what you'd work on, three things you'd practise, the session
   with its live length and price and *Book this session*, a square photo. A plain note below: fear,
   bites or sudden changes → the vet first.
5. **Sessions & prices** — the line-up: one row per engine service (first session set apart on
   straw), cue word · name, description, Good for · length · price · Book.
6. **How it works** — on spruce: "One step of *distraction* at a time." and the lane of five cones;
   the chosen step's photo (3:2), title, text, previous/next.
7. **Approach** — an upright photo and four principles about method with large grass-green numerals.
8. **Training ground** — six photos in two level rows (each keeps its shape), captions; a swipe
   strip on phones.
9. **Before you book** — sample policies (labelled), native disclosure rows.
10. **Book** — a wide photo with the booking card laid over its edge: three steps and *Choose a session*.
11. **Visit** — a tall photo, hours (today in bold), the training ground's address, finding us.
12. **Footer** — spruce, the tagline, links, contact, the name mark page-wide in condensed capitals
    and the lane of cones.

Booking opens in a sheet over the page (the shared booking flow), with a spruce header.

## Motion

The cue band drifts (46 s a loop; pauses on hover, focus or the button); the board's and the
method's panels settle in (320 ms); section lane lines draw out; rows and photographs rise a little
as they arrive; the chosen cone grows with a slight spring; the footer's cones stand up one by one.
All of it is off under `prefers-reduced-motion` (`tokens.css` sets every duration to 1 ms and the
band stands still), and nothing is hidden unless `html.js-reveal` is set.

## Responsive notes

- 1440 × 900: headline ~104 px, the photo 474 × 593, the cue band starting just above the fold.
- 1760 × 832: the headline is height-bound (11.6svh) and the lede steps down a size so the action
  stays in view.
- 2560 × 1440: everything stays inside the 1664 px shell; the headline grows to 12rem at most.
- 390 / 320: the photo first (16:10), the facts as three columns, answers in two columns (one at
  320), the training ground as a swipe strip.
