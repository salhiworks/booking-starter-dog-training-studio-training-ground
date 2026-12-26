import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the
 * website's own copy and photos: until the owner publishes, the page shows
 * exactly these. Sessions, prices, lengths, hours, the address, phone and
 * email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is
 * stored under it. Add a new id instead.
 *
 * This file is also imported by vite.config.ts (Node), so it imports nothing
 * local. Default photo `src` values are keys of src/content/photoVariants.ts.
 *
 * Headings may wrap words in *asterisks*: those words are set in grass green on
 * the paper (and in the signal colour on the dark green bands).
 *
 * Copy rules (CLAUDE.md): honest training — no invented qualifications,
 * certificates, memberships, years, awards, press, reviews, testimonials or
 * before/after stories; no promised outcome ("fixed in one session",
 * "guaranteed"); no claim to assess, diagnose or treat fear, aggression or
 * anxiety (those start with a vet); reward-based methods only.
 */
const SAMPLE_HELP =
  'A “Sample photo” label stays on it until you replace it with your own photo — use only photos of your own training, of clients and their dogs only with their written permission, or photos you have the right to use. Never present a stock photo as you, a client or a client’s dog.';

type Img = { src: string; alt: string; width: number; height: number };
const U = (name: string, alt: string): Img => ({ src: `/photos/${name}-800.webp`, alt, width: 800, height: 1000 });
const T = (name: string, alt: string): Img => ({ src: `/photos/${name}-800.webp`, alt, width: 800, height: 1200 });
const L = (name: string, alt: string): Img => ({ src: `/photos/${name}-960.webp`, alt, width: 960, height: 640 });
const EMPHASIS = 'Wrap a word or two in *asterisks* to set them in green (in the signal colour on the dark bands).';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name mark or logo and the signal colour.',
      fields: [
        {
          type: 'text',
          id: 'brand.wordmark',
          label: 'Name mark',
          help: 'The name in the header and, very large, in the footer. Set in capitals. Up to 40 characters, so your full name fits.',
          default: 'Clear Cue',
          maxLength: 40,
          required: true,
        },
        {
          type: 'text',
          id: 'brand.descriptor',
          label: 'Line beside the name mark',
          help: 'What you are, in two or three words. Shown small beside the name.',
          default: 'Dog training',
          maxLength: 28,
        },
        {
          type: 'image',
          id: 'brand.logo',
          label: 'Logo',
          help: 'Optional. A wide logo on a transparent background, drawn for a light background. It replaces the name mark in the header.',
          default: null,
          aspectRatio: 4,
        },
        {
          type: 'color',
          id: 'brand.accent',
          label: 'Signal colour',
          help: 'The colour of a training cone: every main button, the cones that mark each section, the chosen answer and the chosen time. It carries dark text, so pick a BRIGHT colour — signal orange (the original), tennis-ball yellow, sky blue, coral. Dark colours are refused because dark text would not read on them.',
          default: '#ff6b2c',
          contrastWith: '#15140f',
          minContrast: 4.5,
        },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The headline, a short introduction and the main photograph.',
      fields: [
        { type: 'text', id: 'hero.kicker', label: 'What you are', default: 'Private dog training', maxLength: 40 },
        { type: 'text', id: 'hero.place', label: 'Where you are', help: 'A neighbourhood and city.', default: 'Bay View, Milwaukee', maxLength: 40 },
        {
          type: 'text',
          id: 'hero.title',
          label: 'Headline',
          help: `Short — it is set very large, in capitals. ${EMPHASIS}`,
          default: 'Training for *real life,* one dog at a time.',
          maxLength: 56,
          required: true,
        },
        {
          type: 'longText',
          id: 'hero.lede',
          label: 'Introduction',
          default:
            'Private, reward-based sessions for you and your dog — one trainer, one dog, no group class. We practise on the training ground first, then out where your walks really happen.',
          maxLength: 240,
          rows: 3,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', default: 'Book a session', maxLength: 28, required: true },
        { type: 'text', id: 'hero.secondary', label: 'Second link', help: 'Leads to “What would you like to work on?”.', default: 'Find the right session', maxLength: 32 },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Main photo (upright)',
          help: `Upright (4:5), shown tall beside the headline. A dog and a person working together reads best. ${SAMPLE_HELP}`,
          default: {
            src: '/photos/hero-focus-960.webp',
            alt: 'A beagle on a long lead sits on a dry field path and looks up at a woman crouching in front of it, her hand raised with a treat.',
            width: 960,
            height: 1200,
          },
          aspectRatio: 4 / 5,
        },
      ],
    },
    {
      id: 'cues',
      label: 'Cue words',
      description: 'The band of large words under the first screen.',
      fields: [
        {
          type: 'list',
          id: 'cues.words',
          label: 'Words',
          help: 'Four to ten short cues, set very large in a band that moves slowly (still for visitors who prefer less motion).',
          itemLabel: 'Word',
          maxItems: 10,
          fields: [{ type: 'text', id: 'word', label: 'Word', default: '', maxLength: 16, required: true }],
          default: [{ word: 'Sit' }, { word: 'Wait' }, { word: 'With me' }, { word: 'Leave it' }, { word: 'Come' }, { word: 'Settle' }, { word: 'Touch' }, { word: 'Hello' }],
        },
      ],
    },
    {
      id: 'match',
      label: 'What would you like to work on?',
      description:
        'Visitors pick what they would like to change and see the session for it, with its live length and price. Each answer names a session by its name (or a word from it) — its Book button opens that session with the answer written into the booking note.',
      fields: [
        { type: 'text', id: 'match.title', label: 'Heading', help: EMPHASIS, default: 'What would you like to *work on?*', maxLength: 48, required: true },
        {
          type: 'longText',
          id: 'match.intro',
          label: 'Introduction',
          default: 'Pick the one that sounds most like home. If it’s a bit of everything, start with the first session — that’s what it’s for.',
          maxLength: 220,
          rows: 2,
        },
        {
          type: 'list',
          id: 'match.items',
          label: 'Answers',
          help: 'Up to eight. “Session” is the name of one of your sessions, or a word from it (“Recall”). An answer whose session can’t be found shows no Book button.',
          itemLabel: 'Answer',
          maxItems: 8,
          fields: [
            { type: 'text', id: 'answer', label: 'In the visitor’s words', default: '', maxLength: 40, required: true },
            { type: 'text', id: 'cue', label: 'Cue word (very large)', default: '', maxLength: 12, required: true },
            { type: 'text', id: 'session', label: 'Session', default: '', maxLength: 48, required: true },
            { type: 'longText', id: 'text', label: 'What we work on', default: '', maxLength: 260, rows: 3 },
            { type: 'longText', id: 'points', label: 'Three things you’ll practise (one per line)', default: '', maxLength: 200, rows: 3 },
            { type: 'image', id: 'photo', label: 'Photo (square)', help: 'Leave empty to show the sample photo in this place (labelled “Sample photo”).', default: null },
          ],
          default: [
            {
              answer: 'We’re just getting started',
              cue: 'Start',
              session: 'Initial Training Consultation',
              text: 'A new dog, a new plan, or a bit of everything. The first session looks at daily life with your dog, tries the first exercises and ends with a short plan.',
              points: 'What a good day looks like for your dog\nThe first two or three exercises\nWhich session comes next',
            },
            {
              answer: 'We have a new puppy',
              cue: 'Hello',
              session: 'Puppy Foundations',
              text: 'Short, playful practice a young dog can manage: their name, being handled, settling, and the first steps on a lead.',
              points: 'Name and “touch”\nCalm handling of paws and ears\nA mat to settle on',
            },
            {
              answer: 'Pulling on the lead',
              cue: 'With me',
              session: 'Loose-Leash Walking',
              text: 'Walks you both enjoy. We start on the field, where pulling is easy to catch early, then take it out to the street.',
              points: 'Holding the lead, and where the reward goes\nWhat to do the moment the lead goes tight\nTurns, stops and corners',
            },
            {
              answer: 'Coming back when called',
              cue: 'Come',
              session: 'Recall & Focus',
              text: 'A recall cue built up step by step — a few metres, then across the field — always on a long line until it is ready.',
              points: 'A recall cue that means one thing\nChecking in, without being asked\nDistance, then distractions — one at a time',
            },
            {
              answer: 'Jumping up to say hello',
              cue: 'Off',
              session: 'Everyday Manners',
              text: 'Greetings with four paws on the floor — for visitors at home and people you meet out on a walk.',
              points: 'What to do instead of jumping\nHow guests can help\nDoors and doorbells',
            },
            {
              answer: 'Settling when we’re out',
              cue: 'Settle',
              session: 'Everyday Manners',
              text: 'Lying down and switching off while you sit — at a café table, at a friend’s house, on a bench in the park.',
              points: 'A mat that means “rest”\nWaiting, and being released\nLeave it, for dropped food',
            },
          ],
        },
        {
          type: 'longText',
          id: 'match.care',
          label: 'A note on fear and aggression',
          help: 'Shown under the answers. Keep a plain word about when a dog needs a vet or a behaviour professional first.',
          default:
            'If your dog is fearful, has bitten, or has suddenly started behaving differently, please see your vet first: pain and health can change behaviour. Some dogs need a veterinary behaviourist — the trainer will say so honestly.',
          maxLength: 320,
          rows: 3,
        },
      ],
    },
    {
      id: 'sessions',
      label: 'Sessions',
      description:
        'The words around your sessions. The sessions themselves — names, descriptions, lengths and prices — are edited in Services. A description can end with “Good for: dogs that pull”, shown as its own line.',
      fields: [
        { type: 'text', id: 'sessions.title', label: 'Heading', help: EMPHASIS, default: 'Sessions & *prices.*', maxLength: 44, required: true },
        {
          type: 'longText',
          id: 'sessions.intro',
          label: 'Introduction',
          default: 'Every session is private: one trainer, you, and your dog. Each is booked on its own — no packages, no contracts.',
          maxLength: 240,
          rows: 3,
        },
        {
          type: 'text',
          id: 'sessions.footnote',
          label: 'Small print under the sessions',
          default: 'Paid on the day, by card or cash, after the session. Nothing is paid online, and there are no deposits.',
          maxLength: 200,
        },
      ],
    },
    {
      id: 'method',
      label: 'Method',
      description: 'How training moves from easy to real life — five steps, each with a photo, shown along a line of cones.',
      fields: [
        { type: 'text', id: 'method.title', label: 'Heading', help: EMPHASIS, default: 'One step of *distraction* at a time.', maxLength: 56, required: true },
        {
          type: 'longText',
          id: 'method.intro',
          label: 'Introduction',
          default:
            'A dog that sits beautifully in the kitchen hasn’t learned to sit at the park — yet. We teach a skill where it’s easy, then move it, one cone at a time.',
          maxLength: 260,
          rows: 3,
        },
        {
          type: 'list',
          id: 'method.steps',
          label: 'Steps',
          help: 'Up to six steps, in order: a short title, a sentence or two and a photo.',
          itemLabel: 'Step',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 28, required: true },
            { type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 220, rows: 3 },
            { type: 'image', id: 'photo', label: 'Photo (wide)', help: 'Leave empty to show the sample photo in this place (labelled “Sample photo”).', default: null },
          ],
          default: [
            {
              title: 'Close and quiet',
              text: 'A new skill starts a step away from you, on a quiet part of the field, with a reward the dog really wants.',
            },
            {
              title: 'A little distance',
              text: 'You move away while your dog stays — a few steps, then a few more. The cue doesn’t change; the distance does.',
            },
            {
              title: 'On the move',
              text: 'The same skill while you walk: turns, stops and changes of pace, on a loose lead.',
            },
            {
              title: 'Other dogs nearby',
              text: 'Practice with something interesting going on — another dog at a distance, a smell, a noise — and lots of rewards.',
            },
            {
              title: 'Real life',
              text: 'Out on the paths and streets you walk every day — with you holding the lead and the trainer beside you.',
            },
          ],
        },
      ],
    },
    {
      id: 'approach',
      label: 'How I train',
      description: 'What the training is — and isn’t — in a few plain promises about method, beside a photograph.',
      fields: [
        { type: 'text', id: 'approach.title', label: 'Heading', help: EMPHASIS, default: 'Kind, clear, *and on your side.*', maxLength: 56, required: true },
        {
          type: 'list',
          id: 'approach.items',
          label: 'Principles',
          help: 'Up to five. Describe how you train — never promise what a dog will do.',
          itemLabel: 'Principle',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 48, required: true },
            { type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 240, rows: 3 },
          ],
          default: [
            { title: 'Rewards, not force', text: 'Food, toys, play and praise. No shock, prong or choke collars, no alpha rolls, no shouting — ever.' },
            { title: 'You hold the lead', text: 'You handle your own dog in every session and the trainer coaches you, so it works when the trainer isn’t there.' },
            { title: 'One dog, one hour', text: 'A private session is all about your dog — no class to keep up with, no other dogs unless we plan for them.' },
            { title: 'Five-minute homework', text: 'After each session you get a short note with two or three exercises that fit into a normal day.' },
          ],
        },
        {
          type: 'image',
          id: 'approach.photo',
          label: 'Photo (upright)',
          help: `Upright (4:5). ${SAMPLE_HELP}`,
          default: U('approach-reward', 'A smiling woman crouches and offers a treat to a border collie, who looks up with its mouth open.'),
          aspectRatio: 4 / 5,
        },
      ],
    },
    {
      id: 'ground',
      label: 'On the ground',
      description: 'Six photographs from training, in a strip with short captions.',
      fields: [
        { type: 'text', id: 'ground.title', label: 'Heading', help: EMPHASIS, default: 'On the *training ground.*', maxLength: 44, required: true },
        {
          type: 'longText',
          id: 'ground.intro',
          label: 'Introduction',
          default: 'A fenced field with a few cones, a tunnel and room to run — and the paths and streets around it.',
          maxLength: 200,
          rows: 2,
        },
        { type: 'image', id: 'ground.photo1', label: 'Photo 1 (tall)', help: SAMPLE_HELP, default: T('ground-weave', 'A woman walks a sheltie through a line of orange and black weave poles on a green lawn.'), aspectRatio: 2 / 3 },
        { type: 'text', id: 'ground.caption1', label: 'Caption 1', default: 'Weave poles, slowly', maxLength: 48 },
        { type: 'image', id: 'ground.photo2', label: 'Photo 2 (wide)', help: SAMPLE_HELP, default: L('ground-jump', 'A small fluffy dog hops over low yellow bars set between yellow cones on a lawn.'), aspectRatio: 3 / 2 },
        { type: 'text', id: 'ground.caption2', label: 'Caption 2', default: 'Low bars, for fun and footwork', maxLength: 48 },
        { type: 'image', id: 'ground.photo3', label: 'Photo 3 (tall)', help: SAMPLE_HELP, default: T('ground-paw', 'A dog’s brown paw meets an open human hand in a high five.'), aspectRatio: 2 / 3 },
        { type: 'text', id: 'ground.caption3', label: 'Caption 3', default: 'A paw, offered', maxLength: 48 },
        { type: 'image', id: 'ground.photo4', label: 'Photo 4 (wide)', help: SAMPLE_HELP, default: L('ground-treat', 'A chocolate labrador in an orange collar stretches its nose towards a treat held out by a hand, backlit by low sun.'), aspectRatio: 3 / 2 },
        { type: 'text', id: 'ground.caption4', label: 'Caption 4', default: 'Gently does it', maxLength: 48 },
        { type: 'image', id: 'ground.photo5', label: 'Photo 5 (tall)', help: SAMPLE_HELP, default: T('ground-sit', 'A border collie sits upright on dry ground, mouth open, looking off to the side.'), aspectRatio: 2 / 3 },
        { type: 'text', id: 'ground.caption5', label: 'Caption 5', default: 'Waiting for the release', maxLength: 48 },
        { type: 'image', id: 'ground.photo6', label: 'Photo 6 (wide)', help: SAMPLE_HELP, default: L('ground-tunnel', 'A woman stands beside an orange agility tunnel on a lawn as a dog looks out of its open end.'), aspectRatio: 3 / 2 },
        { type: 'text', id: 'ground.caption6', label: 'Caption 6', default: 'Through the tunnel', maxLength: 48 },
      ],
    },
    {
      id: 'faq',
      label: 'Before you book',
      description: 'Practical answers and policies. Until you edit them they are labelled “Sample policies”.',
      fields: [
        { type: 'text', id: 'faq.title', label: 'Heading', help: EMPHASIS, default: 'Before *you book.*', maxLength: 44, required: true },
        {
          type: 'list',
          id: 'faq.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 12,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 600, rows: 4 },
          ],
          default: [
            {
              question: 'Where do sessions happen?',
              answer:
                'Every session starts at the training ground — a fenced field behind the address below. When a skill is ready, we take it out onto the paths and streets nearby.',
            },
            {
              question: 'Which session should I book first?',
              answer:
                'New clients start with the initial consultation, puppies included: it’s where we agree what to work on. After that, book the skill session that fits — or a shorter follow-up.',
            },
            {
              question: 'Can you help with aggression, fear or anxiety?',
              answer:
                'Please talk to your vet first — pain and health can change behaviour, and some dogs need a veterinary behaviourist. If you’re unsure, call before you book. Please don’t write medical details in the booking form.',
            },
            {
              question: 'My puppy hasn’t finished their vaccinations. Can we still come?',
              answer:
                'Ask your vet when your puppy can safely meet other dogs and go out in public. Until then, tell the trainer when you book — the first session can be planned around it.',
            },
            {
              question: 'What should I bring?',
              answer:
                'Your dog on a flat collar or a harness and a normal lead, a pouch of small soft treats your dog loves, water, and shoes for a grassy field. Leave extending leads at home.',
            },
            {
              question: 'How many sessions will we need?',
              answer:
                'It depends on your dog, the skill and how much you practise between sessions — no trainer can honestly promise a number. Each session is booked on its own, and you decide when to book the next.',
            },
            {
              question: 'What if it rains?',
              answer: 'Light rain is fine — dogs don’t mind and real walks happen in it too. In storms or extreme heat the trainer will get in touch to move the time.',
            },
            {
              question: 'What if I need to cancel or move my time?',
              answer: 'Please let the trainer know at least 24 hours before, so the time can go to another dog. Arriving late may mean a shorter session.',
            },
            {
              question: 'How do I pay?',
              answer: 'On the day, after the session, by card or cash. Nothing is paid online and there are no deposits or packages.',
            },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The closing booking band and the top of the booking sheet.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Pick a time. *We’ll start where you are.*', maxLength: 56, required: true },
        {
          type: 'longText',
          id: 'book.intro',
          label: 'Introduction',
          default: 'Choose a session and a time. Every request is read by the trainer and confirmed by email, usually within a day.',
          maxLength: 240,
          rows: 3,
        },
        {
          type: 'image',
          id: 'book.photo',
          label: 'Photo (wide)',
          help: `Wide (3:2), shown in the closing booking band. Remove it for text only. ${SAMPLE_HELP}`,
          default: L('book-field', 'A border collie leaps up beside a woman on a wide dirt path under trees and an open sky.'),
          aspectRatio: 3 / 2,
        },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Hours, address, phone and email come from your Business settings. Add how to find the training ground.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Find the *training ground.*', maxLength: 44, required: true },
        {
          type: 'longText',
          id: 'visit.note',
          label: 'Finding us',
          default:
            'The training ground is the fenced field behind the address — follow the gravel drive to the green gate and wait in the car with your dog until we wave you in. Parking on the drive. By appointment only.',
          maxLength: 400,
          rows: 3,
        },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Photo (tall)',
          help: `Tall (2:3). The place itself reads best. ${SAMPLE_HELP}`,
          default: T('visit-path', 'A woman walks a beagle on a lead away along a dirt path towards a white fence and a hazy field.'),
          aspectRatio: 2 / 3,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line under the name', default: 'Private, reward-based dog training · by appointment · Milwaukee', maxLength: 80 }],
    },
    {
      id: 'seo',
      label: 'Search & sharing',
      description: 'Search engines and link previews show new text after the website is next deployed.',
      fields: [
        {
          type: 'text',
          id: 'seo.title',
          label: 'Page title',
          help: 'Search engines and link previews show new text after the website is next deployed.',
          default: 'Clear Cue Dog Training — private dog training in Milwaukee',
          maxLength: 80,
          required: true,
        },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Page description',
          help: 'One or two sentences for search results. Updated after the next deploy.',
          default:
            'Private, reward-based dog training in Bay View, Milwaukee: puppy foundations, loose-leash walking, recall and everyday manners. One trainer, one dog. Book online.',
          maxLength: 180,
          rows: 3,
          required: true,
        },
      ],
    },
  ],
});
