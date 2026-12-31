import { useState } from 'react';
import { Icons } from './icons.js';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#completed', label: 'Completed Homes' },
  { href: '#interiors', label: 'Interiors' },
  { href: '#enquiry', label: 'Enquiry' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const Menu = open ? Icons.close : Icons.menu;

  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-gutter-lg px-gutter-lg py-gutter-md">
        <a href="#top" className="flex min-w-0 items-center gap-gutter-sm rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-primary font-headline text-title-md text-on-primary">VA</span>
          <span className="flex min-w-0 flex-col">
            <span className="font-headline text-title-md leading-tight">Vision Associates</span>
            <span className="hidden truncate font-mono text-mono-sm text-on-surface-variant sm:block">
              Aira Interior &amp; Contractors • Ranjith Acharya, Koteshwara
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-gutter-xl md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="font-body text-label-lg text-on-surface-variant transition-colors hover:text-primary">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a href="#enquiry" className="btn-primary hidden sm:inline-flex">Consult Engineer</a>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-outline-variant bg-surface-lowest md:hidden"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-outline-variant bg-surface-low px-gutter-lg py-gutter-md md:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex min-h-[44px] items-center font-body text-label-lg text-on-surface">
                {l.label}
              </a>
            ))}
            <a href="#enquiry" onClick={() => setOpen(false)} className="btn-primary mt-gutter-sm">Consult Engineer</a>
          </nav>
        </div>
      )}
    </header>
  );
}
