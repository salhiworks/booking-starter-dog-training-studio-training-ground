/** The page's sections, in order — the header, the phone menu and the footer all list these. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#match', label: 'Find your session' },
  { href: '#sessions', label: 'Sessions & prices' },
  { href: '#method', label: 'How it works' },
  { href: '#approach', label: 'Approach', header: false },
  { href: '#ground', label: 'Training ground', header: false },
  { href: '#questions', label: 'Before you book', header: false },
  { href: '#visit', label: 'Visit' },
];
