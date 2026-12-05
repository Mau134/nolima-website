import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { products, CONTACT_EMAIL, CONTACT_PHONE, PHONE_LINK, WHATSAPP_LINK } from '../data/products.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Link to="/" className="brand brand-light" aria-label="Nolima Tech Consultants home">
            <Logo size={32} />
            <span>Nolima <em>Tech Consultants</em></span>
          </Link>
          <p className="footer-blurb">Secure, practical software for growing organisations. Proudly built in Malawi.</p>
        </div>
        <div>
          <h2 className="footer-title">Products</h2>
          <ul>
            {products.map((p) => (
              <li key={p.slug}><Link to={`/products/${p.slug}`}>{p.short}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer-title">Company</h2>
          <ul>
            <li><Link to="/#services">Services</Link></li>
            <li><Link to="/#why">Why Nolima</Link></li>
            <li><Link to="/#security">Security</Link></li>
            <li><Link to="/#faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-title">Get in touch</h2>
          <ul className="footer-contact">
            <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            <li><Phone size={16} aria-hidden="true" /><a href={PHONE_LINK}>{CONTACT_PHONE}</a></li>
            <li><WhatsAppIcon size={16} /><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
            <li><MapPin size={16} aria-hidden="true" />Malawi</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} Nolima Tech Consultants. All rights reserved.</p>
        <p><Link to="/privacy">Privacy and cookies</Link></p>
      </div>
    </footer>
  );
}
