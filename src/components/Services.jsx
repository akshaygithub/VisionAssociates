import { SERVICES } from '../data/site.js';
import { Icons } from './icons.js';

function ServiceCard({ service, onEnquire }) {
  const Icon = Icons[service.icon];
  const { featured } = service;
  const Arrow = Icons.arrow;

  return (
    <article className="flex h-full flex-col justify-between gap-gutter-md rounded-md border border-outline-variant bg-surface-lowest p-gutter-lg">
      <div className={`flex flex-col ${featured ? 'gap-gutter-md' : 'gap-gutter-sm'}`}>
        <header className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h3 className={`font-headline ${featured ? 'text-headline-md' : 'text-title-lg'}`}>{service.title}</h3>
            <span className={`font-mono text-mono-sm ${featured ? 'text-primary' : 'text-on-surface-variant'}`}>{service.tag}</span>
          </div>
          <span
            className={`flex shrink-0 items-center justify-center text-primary ${
              featured ? 'h-11 w-11 rounded bg-surface-container' : ''
            }`}
          >
            <Icon size={featured ? 24 : 22} aria-hidden="true" />
          </span>
        </header>
        <p className="font-body text-body-md text-on-surface-variant">{service.text}</p>
      </div>

      <footer className="flex items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md">
        <span className={featured ? 'font-mono text-mono-sm text-on-surface-variant' : 'font-body text-label-sm text-on-surface-variant'}>
          {service.footnote}
        </span>
        <button
          type="button"
          onClick={() => onEnquire(service.id)}
          aria-label={`Enquire about ${service.title}`}
          className="inline-flex min-h-[44px] items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline"
        >
          Enquire <Arrow size={16} aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}

export default function Services({ onEnquire }) {
  const top = SERVICES.filter((s) => s.featured);
  const rest = SERVICES.filter((s) => !s.featured);

  return (
    <section id="services" className="border-y border-outline-variant bg-surface-low py-section-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-gutter-lg">
        <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">Five integrated engineering &amp; design disciplines.</h2>
            <p className="text-pretty font-body text-body-md text-on-surface-variant">
              Engage Vision Associates for building contracting, valuation, and BOQ estimation—or Aira Interior and Contractors,
              Koteshwara for turnkey interior designing contracts.
            </p>
          </div>
          <span className="font-mono text-mono-md text-primary">DISCIPLINES: {String(SERVICES.length).padStart(2, '0')}</span>
        </div>

        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
          {top.map((s) => <ServiceCard key={s.id} service={s} onEnquire={onEnquire} />)}
        </div>
        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
          {rest.map((s) => <ServiceCard key={s.id} service={s} onEnquire={onEnquire} />)}
        </div>
      </div>
    </section>
  );
}
