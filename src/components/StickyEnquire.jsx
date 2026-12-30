import { Icons } from './icons.js';

/** Always-visible enquiry button on phones. Hidden on tablet/desktop. */
export default function StickyEnquire() {
  const Chat = Icons.chat;
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-outline-variant bg-surface/95 p-gutter-md backdrop-blur md:hidden" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
      <a href="#enquiry" className="btn-whatsapp w-full">
        <Chat size={18} aria-hidden="true" />
        Enquire on WhatsApp
      </a>
    </div>
  );
}
