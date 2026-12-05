import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../data/products.js';

// Round WhatsApp button fixed to the bottom-right corner of every page.
export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={28} aria-hidden="true" />
      <span className="wa-float-label">Chat with us</span>
    </a>
  );
}
