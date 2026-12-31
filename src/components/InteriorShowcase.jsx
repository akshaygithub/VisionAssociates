import { useCallback, useEffect, useRef, useState } from 'react';
import { SHOWCASE } from '../data/interiors.js';
import { Icons } from './icons.js';

function Lightbox({ items, index, onIndex, onClose }) {
  const closeRef = useRef(null);
  const { close: Close, arrow: Arrow } = Icons;
  const total = items.length;
  const go = useCallback((d) => onIndex((index + d + total) % total), [index, total, onIndex]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      previouslyFocused?.focus?.();
    };
  }, [go, onClose]);

  const btn =
    'inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white';
  const item = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-50 flex flex-col bg-black/90"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between p-gutter-md text-white">
        <span className="font-mono text-mono-sm tabular-nums">{index + 1} / {total}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close image viewer" className={btn}>
          <Close size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-gutter-md" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${btn} absolute left-gutter-md z-10 rotate-180`}>
          <Arrow size={20} aria-hidden="true" />
        </button>
        <img src={item.src} alt={item.alt} className="max-h-full max-w-full rounded object-contain" />
        <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${btn} absolute right-gutter-md z-10`}>
          <Arrow size={20} aria-hidden="true" />
        </button>
      </div>

      <p className="p-gutter-md text-center font-body text-label-lg text-white">
        <span className="font-mono text-mono-sm text-white/70">{item.kind.toUpperCase()} • </span>
        {item.label}
      </p>
    </div>
  );
}

export default function InteriorShowcase({ onEnquire }) {
  const [open, setOpen] = useState(null); // index of the image open in the viewer
  const { chat: Chat } = Icons;

  const tiles = [
    { ...SHOWCASE.exterior, layout: 'col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto' },
    ...SHOWCASE.interiors.map((t) => ({
      ...t,
      layout: t.wide ? 'col-span-2 aspect-[16/10] md:aspect-auto' : 'aspect-[4/3] md:aspect-auto',
    })),
  ];

  return (
    <section id="interiors" className="border-t border-outline-variant bg-surface-low py-section-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-gutter-lg">
        <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">From the building to the interiors.</h2>
            <p className="text-pretty font-body text-body-md text-on-surface-variant">
              A completed building alongside interior design proposals by Aira Interior and Contractors, Koteshwara. Tap any image to view it larger.
            </p>
          </div>
          <button type="button" onClick={() => onEnquire('Interior Designing')} className="btn-whatsapp w-full md:w-auto">
            <Chat size={18} aria-hidden="true" />
            Enquire About Interiors
          </button>
        </div>

        <ul className="grid grid-cols-2 gap-gutter-sm md:grid-cols-4 md:auto-rows-[190px] md:gap-gutter-md lg:auto-rows-[230px]">
          {tiles.map((t, i) => (
            <li key={t.src} className={t.layout}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View larger: ${t.label}`}
                className="group relative block h-full w-full overflow-hidden rounded-md border border-outline-variant bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <img
                  src={t.thumb}
                  alt={t.alt}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-black/70 to-transparent p-gutter-md pt-gutter-xl text-left text-white">
                  <span className="font-mono text-mono-sm text-white/80">{t.kind.toUpperCase()}</span>
                  <span className="font-body text-label-lg leading-tight">{t.label}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <p className="font-body text-label-sm text-on-surface-variant">
          Interior images are 3D design proposals prepared for a client residence. Final finishes follow the approved drawings and material selection.
        </p>
      </div>

      {open !== null && <Lightbox items={tiles} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
