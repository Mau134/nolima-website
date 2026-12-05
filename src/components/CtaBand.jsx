import { Link } from 'react-router-dom';
import { CalendarCheck, Mail, Phone } from 'lucide-react';
import { CONTACT_EMAIL, PHONE_LINK, WHATSAPP_LINK } from '../data/products.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function CtaBand({ title = "Let's talk about what you need", text = 'Book a free demonstration, or tell us about a project. We reply quickly.', product }) {
  const to = product ? `/contact?product=${encodeURIComponent(product)}` : '/contact';
  return (
    <section className="cta-band">
      <div className="wrap cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link to={to} className="btn btn-light"><CalendarCheck size={18} aria-hidden="true" />Book a free demo</Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-outline-light"><Mail size={18} aria-hidden="true" />Email us</a>
          <a href={PHONE_LINK} className="btn btn-outline-light"><Phone size={18} aria-hidden="true" />Call us</a>
          {/* rel="noopener noreferrer": the new tab can't control this page or see where it came from */}
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <WhatsAppIcon size={18} />WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
