import type { DemoConfig } from './engine';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes name the dog and what to work on — never medical details.
 */
export const demoConfig: DemoConfig = {
  id: 'dog-training-studio-training-ground',
  preset: sitePreset,
  business: {
    name: 'Clear Cue Dog Training',
    timezone: 'America/Chicago',
    email: 'hello@clearcue.example',
    phone: '+1 414-555-0142',
    address: '2617 S Howell Ave (training ground at the rear), Milwaukee, WI 53207',
  },
  ownerEmail: 'owner@clearcue.example',
  referencePrefix: 'CC',
  sampleNotes: [
    'Working on: Pulling on the lead — Biscuit, 2-year-old beagle.',
    'Maple is 11 weeks old, a lab mix. First puppy for us!',
    'Working on: Coming back when called — Juniper, collie, great at home, not at the park.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Hannah Kowalski', email: 'hannah.kowalski@example.com', phone: '+1 414 555 0112' },
    { name: 'Marcus Bell', email: 'marcus.bell@example.com', phone: '+1 414 555 0126' },
    { name: 'Priya Natarajan', email: 'priya.natarajan@example.com', phone: '+1 414 555 0133' },
    { name: 'Tom Lindqvist', email: 'tom.lindqvist@example.com', phone: '+1 414 555 0148' },
    { name: 'Rosa Delgado', email: 'rosa.delgado@example.com', phone: '+1 414 555 0150' },
    { name: 'Daniel Okafor', email: 'daniel.okafor@example.com', phone: '+1 414 555 0161' },
    { name: 'Greta Schultz', email: 'greta.schultz@example.com', phone: '+1 414 555 0174' },
    { name: 'Ben Whitaker', email: 'ben.whitaker@example.com', phone: '+1 414 555 0187' },
    { name: 'Aiko Tanaka', email: 'aiko.tanaka@example.com', phone: '+1 414 555 0195' },
    { name: 'Leah Brennan', email: 'leah.brennan@example.com', phone: '+1 414 555 0109' },
  ],
};
