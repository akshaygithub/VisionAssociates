import { CONTACT } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface py-gutter-xl pb-24 md:pb-gutter-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-gutter-md px-gutter-lg sm:flex-row sm:items-center">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md">Vision Associates &amp; Aira Interior and Contractors</span>
          <span className="font-body text-label-sm text-on-surface-variant">
            {CONTACT.owner} • Engineer &amp; Contractor, Koteshwara • {CONTACT.phoneDisplay}
          </span>
        </div>
        <span className="font-mono text-mono-sm text-on-surface-variant">
          Construction • Consulting • Valuation • Estimation • Interiors
        </span>
      </div>
    </footer>
  );
}
