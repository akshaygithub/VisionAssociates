import { HERO } from '../data/site.js';
import { Icons } from './icons.js';

export default function Hero() {
  const { verified: Verified, chat: Chat } = Icons;
  return (
    <section id="top" className="mx-auto max-w-7xl px-gutter-lg py-section">
      <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-lg lg:col-span-5">
          <span className="inline-flex w-fit items-center gap-gutter-sm rounded-sm border border-outline-variant bg-surface-variant px-3 py-1 font-body text-label-sm">
            <Verified size={16} className="text-primary" aria-hidden="true" />
            Chartered Structural Engineer &amp; Interior Contractor
          </span>

          <h1 className="text-balance font-headline text-display-lg-mobile md:text-display-lg">
            Future-ready homes engineered from foundation to finish.
          </h1>

          <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
            Led by Ranjith Acharya in Koteshwara, Vision Associates (building contracting) and Aira Interior and Contractors
            (interior designing) unite structural precision, transparent BOQ estimation, and futuristic interiors under one
            accountable practice.
          </p>

          <div className="flex flex-col gap-gutter-md sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#enquiry" className="btn-primary py-3">
              <Chat size={18} aria-hidden="true" />
              Start Project Enquiry
            </a>
            <a href="#completed" className="btn-secondary py-3">Explore Built Homes</a>
          </div>

          <dl className="grid grid-cols-3 gap-gutter-md border-t border-outline-variant pt-gutter-lg">
            {HERO.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-gutter-xs">
                <dt className="font-body text-label-sm text-on-surface-variant">{s.label}</dt>
                <dd className="font-headline text-title-lg tabular-nums text-primary sm:text-headline-md">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7">
          <figure className="rounded-lg border border-outline-variant bg-surface-lowest p-gutter-sm">
            <img
              src={HERO.image}
              alt={HERO.alt}
              width="1280"
              height="720"
              fetchpriority="high"
              className="aspect-video w-full rounded-md object-cover"
            />
            <figcaption className="flex flex-col gap-gutter-xs px-gutter-sm pb-gutter-xs pt-gutter-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <span className="font-mono text-mono-sm text-on-surface-variant">{HERO.captionLeft}</span>
              <span className="font-mono text-mono-sm tabular-nums text-primary">{HERO.captionRight}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
