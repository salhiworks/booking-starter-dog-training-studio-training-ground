# Private Dog Training Booking Website — "Training Ground" Starter

A finished, premium booking website for an independent dog trainer who works with one dog at a time,
ready to make your own with Claude Code and publish on Hostinger. It ships as **Clear Cue Dog
Training**, a fictional private, reward-based trainer in Bay View, Milwaukee:

- a one-page website set on a training ground on a bright afternoon — field paper, deep spruce bands
  and one signal-orange accent, the colour of a training cone. A first screen with a very large
  headline in condensed capitals ("Training for *real life,* one dog at a time."), **Book a
  session**, a scoreboard of live facts from the booking system (the first session, private
  sessions from, the follow-up) and a photograph of a beagle watching its handler; a band of **cue
  words** (SIT · WAIT · WITH ME · COME…) drifting past on signal orange (with a pause button);
  **What would you like to work on?** — pick "Pulling on the lead" or "Coming back when called" and
  see its cue word huge, what you'd practise, and the session for it with its live length and price
  and a Book button that writes your answer into the booking note; **sessions & prices** as a
  line-up, each led by its cue word; **one step of distraction at a time** — the method as a lane of
  cones you walk along; the approach (reward-based, no shock, prong or choke collars); the training
  ground in photographs; questions and sample policies (labelled); the booking band; directions —
  from 320 px phones to ultrawide monitors, with booking in a sheet over the page;
- online booking — **one private session per booking**, a day and time, contact details and an
  optional note about the dog, and an emailed 6-digit code; the trainer confirms each request;
- the owner dashboard at `/admin/` — requests to confirm, sessions and prices, hours and closures,
  email health, and the website's own text, photos and signal colour.

The look — *Training Ground*: field paper, straw and deep spruce, with one signal-orange accent that
carries dark text (every main button, the cones, the chosen answer); Big Shoulders Display in
condensed capitals for headings and cue words, Plus Jakarta Sans for reading and every figure; one
ornament, the training cone.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine)
**2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then manage it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser — nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in
[`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files
(name, city, words, colours) — the booking system, the dashboard and the layout stay as they are.

Sessions, prices, hours and contact details are **not** code: you set them in the dashboard once
the booking backend is connected. The page reads each session's kind from the words in its name
(first session · puppy · lead walking · recall · manners · follow-up — see `CUSTOMIZE.md`). **Your
own photographs** go in the dashboard → Website. Each sample photo stays labelled "Sample photo"
until you replace it; use only your own photos, and clients and their dogs only with their written
permission. Your name, qualifications, memberships and years are yours to add: the starter invents
none, and it never shows a review, a testimonial or a before/after story it doesn't have.

**A booking is one private session.** The booking engine books single sessions on one calendar — one
trainer's time, one client, one dog, one service. It does not run group classes or class capacity,
sell packages or session packs, take deposits or payments, collect vaccination or health records, or
run several trainers' calendars (see *What the engine does not do* in `CLAUDE.md`). Everything is
paid on the day. Fear, aggression and anxiety are sent to a vet first — the site says so plainly.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you
exactly what is left for you to do (your dashboard login and the two email secrets). Full steps:
the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or
`node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in
Hostinger — the Resend key lives only in Supabase's Edge Function secrets.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it
(Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and photos (`samplePhotos.ts`: the sample photos for list items) |
| `src/styles/tokens.css` | The design's colours, type and spacing (one file); `DESIGN.md` explains the system |
| `src/components/` | The website (`Hero`, `CueBand`, `Match` (what would you like to work on?), `Sessions`, `Method` (the lane of cones), `Approach`, `Ground`, `GoodToKnow`, `Visit`…), the cone (`Cone.tsx`, `SectionLabel.tsx`) and the booking flow (`src/components/booking/`) |
| `src/lib/preset.ts` | The sample sessions and hours used by preview mode and offered in a new dashboard |
| `src/lib/services.ts` | How sessions find their kind and cue word (by the words in their names), how an answer finds its session, "Good for:", lengths and prices |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data — used only by `dev:demo` / `build:demo`; a normal build contains none of it |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md` | The Pexels photos (Pexels License), credited file by file |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists — http://localhost:5263
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed — see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi).
Photographs and other third-party assets keep their own terms, listed in [`ASSETS.md`](ASSETS.md)
(the photographs file by file in [`PHOTOS.md`](PHOTOS.md)).
