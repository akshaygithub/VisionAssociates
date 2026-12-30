import { useState } from 'react';
import { CONTACT, SERVICE_OPTIONS } from '../data/site.js';
import { buildMessage, buildUrl } from '../lib/whatsapp.js';
import { Icons } from './icons.js';

const NEXT_STEPS = [
  'Instant WhatsApp message with your service & plot specs',
  'Preliminary cost-per-sq.ft or valuation fee range within 24 hrs',
  'Optional on-site soil & structural inspection slot',
];

export default function Enquiry({ form, setForm }) {
  const [sent, setSent] = useState(null); // { message, url }
  const { engineer: Engineer, check: Check, pin: Pin, chat: Chat } = Icons;

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = buildMessage(form);
    const url = buildUrl(message);
    setSent({ message, url });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="enquiry" className="border-t border-outline-variant bg-surface-low py-section-lg">
      <div className="mx-auto max-w-7xl px-gutter-lg">
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-lg lg:col-span-5">
            <div className="flex items-center gap-gutter-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-whatsapp" aria-hidden="true" />
              <span className="font-mono text-mono-sm text-on-surface-variant">
                DIRECT ENGINEER DESK • {CONTACT.deskHours.toUpperCase()}
              </span>
            </div>

            <h2 className="text-balance font-headline text-headline-lg-mobile md:text-headline-lg">
              Send your project enquiry directly to WhatsApp.
            </h2>

            <p className="text-pretty font-body text-body-md text-on-surface-variant">
              Select the service you need and share your plot or interior details. Your enquiry opens pre-formatted in WhatsApp
              directly with {CONTACT.owner}—no call-center queues.
            </p>

            <div className="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-lowest p-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <Engineer size={22} className="text-primary" aria-hidden="true" />
                <h3 className="font-body text-title-md">What happens next</h3>
              </div>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
                {NEXT_STEPS.map((t) => (
                  <li key={t} className="flex items-start gap-gutter-sm">
                    <Check size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg rounded-lg border border-outline-variant bg-surface-lowest p-gutter-lg sm:p-gutter-xl">
              <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg">Your name</span>
                  <input type="text" required autoComplete="name" value={form.name} onChange={update('name')} placeholder="e.g., Arjun Mehta" className="field" />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg">Site location</span>
                  <span className="relative flex items-center">
                    <Pin size={18} aria-hidden="true" className="pointer-events-none absolute left-3 text-on-surface-variant" />
                    <input type="text" required value={form.location} onChange={update('location')} placeholder="e.g., Koteshwara, Kundapura" className="field pl-10" />
                  </span>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg">Service required</span>
                  <select value={form.service} onChange={update('service')} className="field">
                    {SERVICE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg">Plot / Home area (sq.ft)</span>
                  <input type="text" inputMode="numeric" value={form.area} onChange={update('area')} placeholder="e.g., 2400" className="field font-mono text-mono-md" />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg">Project brief or questions</span>
                <textarea rows="3" value={form.notes} onChange={update('notes')} placeholder="Share number of floors, timeline, or specific interior/valuation needs..." className="field" />
              </label>

              <div className="flex flex-col gap-gutter-md pt-gutter-sm sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-mono-sm text-on-surface-variant">WhatsApp: {CONTACT.phoneDisplay}</span>
                <button type="submit" className="btn-whatsapp w-full sm:w-auto">
                  <Chat size={18} aria-hidden="true" />
                  Send Enquiry via WhatsApp
                </button>
              </div>

              {sent && (
                <div role="status" className="flex flex-col gap-gutter-sm rounded border border-outline-variant bg-surface-low p-gutter-md">
                  <span className="font-body text-label-sm text-whatsapp">WhatsApp message prepared</span>
                  <p className="whitespace-pre-wrap break-words font-mono text-mono-sm">{sent.message}</p>
                  <a href={sent.url} target="_blank" rel="noopener noreferrer" className="w-fit font-body text-label-lg text-primary underline">
                    WhatsApp didn’t open? Tap here to open it
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
