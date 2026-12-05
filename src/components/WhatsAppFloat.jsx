import { WHATSAPP_LINK } from '../data/products.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';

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
      <WhatsAppIcon size={28} />
      <span className="wa-float-label">Chat with us</span>
    </a>
  );
}
