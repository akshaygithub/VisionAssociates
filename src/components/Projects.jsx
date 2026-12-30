import { useState } from 'react';
import { PROJECTS } from '../data/site.js';
import { Icons } from './icons.js';
import HouseModal from './HouseModal.jsx';

export default function Projects({ onEnquireSimilar }) {
  const [active, setActive] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const project = PROJECTS[active];
  const Specs = Icons.specs;

  return (
    <section id="completed" className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-gutter-lg py-section-lg">
      <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
        <div className="flex max-w-2xl flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">Completed buildings &amp; technical case studies.</h2>
          <p className="text-pretty font-body text-body-md text-on-surface-variant">
            Select any completed residence below to inspect its structural system, built-up metrics, and interior execution details.
          </p>
        </div>
        <span className="font-mono text-mono-md text-primary">PORTFOLIO: {String(PROJECTS.length).padStart(2, '0')} FEATURED</span>
      </div>

      <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
        {/* Featured building */}
        <div className="flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-lowest p-gutter-md lg:col-span-7">
          <img
            key={project.image}
            src={project.image}
            alt={`${project.title} completed residence`}
            width="1280"
            height="720"
            className="aspect-video w-full rounded-md object-cover"
          />
          <div className="flex flex-col gap-gutter-md px-gutter-xs pb-gutter-xs">
            <div className="flex flex-wrap items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-primary">{project.code}</span>
                <h3 className="font-headline text-title-lg sm:text-headline-md">{project.title}</h3>
              </div>
              <button type="button" onClick={() => setModalOpen(true)} className="btn-primary w-full sm:w-auto">
                <Specs size={18} aria-hidden="true" />
                Inspect House Specs
              </button>
            </div>

            <p className="font-body text-body-md text-on-surface-variant">{project.summary}</p>

            <dl className="grid grid-cols-3 gap-gutter-md border-t border-outline-variant pt-gutter-md">
              {[
                ['Built-up Area', project.area],
                ['Structure', project.structure],
                ['Completion', project.duration],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse justify-end gap-gutter-xs">
                  <dt className="font-body text-label-sm text-on-surface-variant">{label}</dt>
                  <dd className="font-mono text-mono-md tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Selector list */}
        <div className="flex flex-col gap-gutter-md lg:col-span-5">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h3 className="font-headline text-title-lg">Select another completed home</h3>
            <span className="shrink-0 font-body text-label-sm text-on-surface-variant">Tap to preview</span>
          </div>

          <ul className="flex flex-col gap-gutter-sm">
            {PROJECTS.map((p, i) => {
              const selected = i === active;
              return (
                <li key={p.code}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={selected}
                    className={`flex w-full items-center gap-gutter-md rounded-md border p-gutter-md text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      selected
                        ? 'border-primary bg-surface-low'
                        : 'border-outline-variant bg-surface-lowest hover:border-primary hover:bg-surface-low'
                    }`}
                  >
                    <img src={p.image} alt="" loading="lazy" width="96" height="64" className="h-16 w-24 shrink-0 rounded-sm object-cover" />
                    <span className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
                      <span className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-body text-title-md">{p.shortTitle}</span>
                        <span className="shrink-0 font-mono text-mono-sm tabular-nums text-primary">{p.area}</span>
                      </span>
                      <span className="font-body text-label-sm text-on-surface-variant">{p.listMeta}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {modalOpen && (
        <HouseModal
          project={project}
          onClose={() => setModalOpen(false)}
          onEnquire={() => {
            setModalOpen(false);
            onEnquireSimilar(project);
          }}
        />
      )}
    </section>
  );
}
