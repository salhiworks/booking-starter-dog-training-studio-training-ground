import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Big Shoulders Display (variable, 100–900): headings, cue words and the name mark — condensed capitals.
// Plus Jakarta Sans (variable): reading text, labels and every figure.
import '@fontsource-variable/big-shoulders-display';
import '@fontsource-variable/plus-jakarta-sans';
import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';
import './styles/booking.css';
import { App } from './App';
import { engine } from './lib/engine';
import type { DemoEngine } from './demo/engine';

if (__BOOKING_DEMO__) void import('./demo/engine/DemoBar').then((m) => m.mountDemoBar(engine as DemoEngine, 'site'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
