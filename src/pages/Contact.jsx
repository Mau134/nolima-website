import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Clock, Send, Phone } from 'lucide-react';
import { products, CONTACT_EMAIL, CONTACT_PHONE } from '../data/products.js';
import useTitle from '../useTitle.js';

const LIMITS = { name: 80, org: 120, phone: 30, message: 2000 };

// Removes control characters so nothing odd ends up in the email.
const clean = (s, max) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, max).trim();

export default function Contact() {
  useTitle('Contact');
  const [params] = useSearchParams();
  const requested = params.get('product');
  const initialProduct = products.some((p) => p.slug === requested) ? requested : '';

  const [form, setForm] = useState({ name: '', org: '', phone: '', product: initialProduct, message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const name = clean(form.name, LIMITS.name);
    const message = clean(form.message, LIMITS.message);
    if (!name || !message) { setError('Please add your name and a short message.'); return; }
    setError('');

    const productName = products.find((p) => p.slug === form.product)?.name ?? 'General enquiry';
    const subject = `${productName}: enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Organisation: ${clean(form.org, LIMITS.org) || '-'}`,
      `Phone: ${clean(form.phone, LIMITS.phone) || '-'}`,
      `Interested in: ${productName}`,
      '',
      message,
    ].join('\n');

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <section className="page-hero contact-hero">
        <div className="wrap">
          <p className="eyebrow eyebrow-light">Contact</p>
          <h1>Book a free demo or ask us anything</h1>
          <p className="lead">Tell us a little about your organisation and what you are looking for. We will get back to you quickly.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          <form className="contact-form" onSubmit={submit} noValidate>
            <div className="field-row">
              <label>
                <span>Your name *</span>
                <input type="text" autoComplete="name" required maxLength={LIMITS.name} value={form.name} onChange={update('name')} />
              </label>
              <label>
                <span>Organisation</span>
                <input type="text" autoComplete="organization" maxLength={LIMITS.org} value={form.org} onChange={update('org')} />
              </label>
            </div>
            <div className="field-row">
              <label>
                <span>Phone</span>
                <input type="tel" autoComplete="tel" inputMode="tel" maxLength={LIMITS.phone} value={form.phone} onChange={update('phone')} />
              </label>
              <label>
                <span>Interested in</span>
                <select value={form.product} onChange={update('product')}>
                  <option value="">General enquiry</option>
                  {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
                </select>
              </label>
            </div>
            <label>
              <span>Message *</span>
              <textarea rows={6} required maxLength={LIMITS.message} value={form.message} onChange={update('message')} placeholder="For example: we are a secondary school of 400 students and would like a demo of the fees system." />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            {sent && !error && (
              <p className="form-note" role="status">Your email app should have opened with your message ready to send. If it didn't, email us directly at {CONTACT_EMAIL}.</p>
            )}
            <button type="submit" className="btn btn-lg"><Send size={18} aria-hidden="true" />Send message</button>
            <p className="form-small">This opens your own email app with the message filled in. Nothing is stored on this website.</p>
          </form>

          <aside className="contact-side">
            <div className="contact-item">
              <span className="feature-icon"><Mail size={22} aria-hidden="true" /></span>
              <div><h2>Email</h2><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
            </div>
            <div className="contact-item">
              <span className="feature-icon"><Phone size={22} aria-hidden="true" /></span>
              <div><h2>Phone</h2><a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}>{CONTACT_PHONE}</a></div>
            </div>
            <div className="contact-item">
              <span className="feature-icon"><MapPin size={22} aria-hidden="true" /></span>
              <div><h2>Where we work</h2><p>Based in Malawi, working with clients on site and online.</p></div>
            </div>
            <div className="contact-item">
              <span className="feature-icon"><Clock size={22} aria-hidden="true" /></span>
              <div><h2>Response time</h2><p>We aim to reply within one working day.</p></div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
