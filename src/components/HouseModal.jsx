import { useEffect, useRef } from 'react';
import { Icons } from './icons.js';

export default function HouseModal({ project, onClose, onEnquire }) {
  const closeRef = useRef(null);
  const { close: Close, chat: Chat } = Icons;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const specs = [
    ['Plot Size', project.plot],
    ['Built-up', project.area],
    ['Structure', project.structure],
    ['Duration', project.duration],
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-on-surface/60 p-0 sm:items-center sm:p-gutter-md"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="house-modal-title"
        className="flex max-h-[92vh] w-full max-w-2xl flex-col gap-gutter-lg overflow-y-auto rounded-t-lg border border-outline-variant bg-surface-lowest p-gutter-lg sm:rounded-lg sm:p-gutter-xl"
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-primary">{project.code}</span>
            <h3 id="house-modal-title" className="font-headline text-headline-md">{project.title}</h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close house specifications"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-outline-variant bg-surface-lowest hover:bg-surface-low"
          >
            <Close size={20} aria-hidden="true" />
          </button>
        </div>

        <img src={project.image} alt={`${project.title} completed residence`} className="aspect-video w-full rounded-md object-cover" />

        <dl className="grid grid-cols-2 gap-gutter-md rounded-md border border-outline-variant bg-surface-low p-gutter-md sm:grid-cols-4">
          {specs.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse gap-gutter-xs">
              <dt className="font-body text-label-sm text-on-surface-variant">{label}</dt>
              <dd className="font-mono text-mono-md tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-gutter-sm">
          <h4 className="font-body text-title-md">Engineering &amp; Interior Highlights</h4>
          <p className="font-body text-body-md text-on-surface-variant">{project.notes}</p>
        </div>

        <div className="flex justify-end border-t border-outline-variant pt-gutter-md">
          <button type="button" onClick={onEnquire} className="btn-whatsapp w-full sm:w-auto">
            <Chat size={18} aria-hidden="true" />
            Ask About Similar Build
          </button>
        </div>
      </div>
    </div>
  );
}
