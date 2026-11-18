/**
 * The one ornament: a training cone, drawn flat — a tapered body with one paper-coloured band and a
 * square base plate. It marks every section label, the answers, the method's steps and the footer.
 * Decorative only (always aria-hidden); its colour is `currentColor` (the signal colour by default),
 * the band reads `--cone-band`.
 */
export function Cone({ className }: { className?: string }) {
  return (
    <svg className={`cone${className ? ` ${className}` : ''}`} viewBox="0 0 24 28" aria-hidden="true" focusable="false">
      <path className="cone__body" d="M9.4 1.5h5.2c.5 0 .9.3 1 .8L20 22H4L8.4 2.3c.1-.5.5-.8 1-.8Z" />
      <path className="cone__band" d="M7.55 10.5h8.9l1.05 4.6H6.5Z" />
      <rect className="cone__base" x="1" y="22" width="22" height="4.5" rx="1.2" />
    </svg>
  );
}
