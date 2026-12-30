import { CONTACT } from '../data/site.js';

/** Builds the pre-filled WhatsApp message text from the enquiry form values. */
export function buildMessage({ name, location, service, area, notes }) {
  const firm = service.includes('Interior')
    ? 'Aira Interior and Contractors, Koteshwara'
    : 'Vision Associates, Koteshwara';

  return [
    `Hello ${CONTACT.owner} (${firm}),`,
    `Name: ${name.trim() || 'Client'}`,
    `Location: ${location.trim() || 'Not specified'}`,
    `Service: ${service}`,
    `Plot/Home Area: ${area.trim() ? `${area.trim()} sq.ft` : 'Not specified'}`,
    `Brief: ${notes.trim() || 'Looking for consultation.'}`,
  ].join('\n');
}

export function buildUrl(message) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
