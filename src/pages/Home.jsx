import { Link } from 'react-router-dom';
import {
  ArrowRight, MapPin, Coins, Headset, ShieldCheck, CodeXml, Globe, Lightbulb, GraduationCap as Training,
  Presentation, Settings2, Users, Rocket, Smartphone, Cloud, TrendingUp,
} from 'lucide-react';
import { products, securityPoints } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Faq from '../components/Faq.jsx';
import useTitle from '../useTitle.js';

const trust = [
  { icon: Cloud, label: 'Cloud-based, nothing to install' },
  { icon: Coins, label: 'Simple, transparent pricing' },
  { icon: Headset, label: 'Responsive, personal support' },
  { icon: ShieldCheck, label: 'Secure by design' },
];

const services = [
  { icon: CodeXml, title: 'Custom software', text: 'Web systems built around your processes, replacing paper and scattered spreadsheets.' },
  { icon: Globe, title: 'Websites', text: 'Fast, secure, mobile-friendly websites that present your organisation clearly.' },
  { icon: Lightbulb, title: 'IT consulting', text: 'Advice on going digital, data protection and choosing tools that pay off.' },
  { icon: Training, title: 'Training and support', text: 'Hands-on training for your staff and a support team you can call when you need help.' },
];

const why = [
  { icon: Smartphone, title: 'Works on any device', text: 'Every system runs in a web browser on a computer, tablet or phone. Nothing to install.' },
  { icon: Cloud, title: 'Hosted and maintained for you', text: 'Secure hosting, backups and updates are included, so you never manage a server.' },
  { icon: TrendingUp, title: 'Grows with you', text: 'Start with what you need today and add modules or branches when you are ready.' },
];

const steps = [
  { icon: Presentation, title: 'Demonstration', text: 'We show you the system working with your organisation in mind.' },
  { icon: Settings2, title: 'Set up', text: 'We import your records and configure the system the way you work.' },
  { icon: Users, title: 'Train', text: 'Hands-on sessions for every member of staff who will use it.' },
  { icon: Rocket, title: 'Go live with support', text: 'Close support from our team, then a review together.' },
];

export default function Home() {
  useTitle();
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">Nolima Tech Consultants</p>
            <h1>Software that runs your organisation, <span className="hl">simply and securely.</span></h1>
            <p className="lead">Secure, cloud-based systems for school management, accounting, point of sale and SACCOs, designed around the way organisations really work, wherever they are.</p>
            <div className="hero-cta">
              <Link to="/contact" className="btn btn-lg">Book a free demo <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link to="/products" className="btn btn-lg btn-ghost-light">Explore products</Link>
            </div>
          </div>
          <div className="hero-visual">
            <figure className="hero-photo">
              <img src="/images/Hero.jpeg" alt="Software developers working together at their computers" width="547" height="365" fetchPriority="high" />
            </figure>
            <nav className="hero-tiles" aria-label="Nolima products">
              {products.map(({ slug, short, icon: Icon, accent }) => (
                <Link key={slug} to={`/products/${slug}`} className={`hero-tile accent-${accent}`}>
                  <span className="product-icon"><Icon size={22} aria-hidden="true" /></span>
                  <span className="hero-tile-name">{short}</span>
                  <ArrowRight size={16} className="hero-tile-arrow" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="wrap">
          <ul className="trust-strip">
            {trust.map(({ icon: Icon, label }) => (
              <li key={label}><Icon size={20} aria-hidden="true" />{label}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="products" className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Our products</p>
            <h2>One partner for the systems you depend on</h2>
            <p className="lead">Each product works on its own, and they are built the same way: simple screens, secure logins and reports you can trust.</p>
          </div>
          <div className="product-grid">
            {products.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap showcase">
          <div>
            <p className="eyebrow">See it in action</p>
            <h2>Designed for busy people, not IT experts</h2>
            <p className="lead">Clear dashboards show what matters today: money in, money owed and what needs attention, with the next action one click away.</p>
            <Link to="/products/school" className="card-link">Take a look at the School Management System <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <figure className="framed">
            <img src="/images/dashboard.jpg" alt="Nolima School Management System staff dashboard" width="1400" height="875" loading="lazy" />
          </figure>
        </div>
      </section>

      <section id="services" className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2>Beyond our products</h2>
          </div>
          <div className="feature-grid four">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="feature-card">
                <span className="feature-icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="section section-dark">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow eyebrow-light">Why Nolima</p>
            <h2>Built for the real world, supported by real people</h2>
            <p className="lead">We design for the way organisations actually operate: local currencies, bank transfers, mobile money and connections that are not always perfect.</p>
          </div>
          <div className="feature-grid three">
            {why.map(({ icon: Icon, title, text }) => (
              <div key={title} className="feature-card dark">
                <span className="feature-icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>

          <h3 className="sub-head">How we get you started</h3>
          <ol className="steps">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <span className="step-num">{i + 1}</span>
                <Icon size={22} aria-hidden="true" className="step-icon" />
                <h4>{title}</h4>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="security" className="section">
        <div className="wrap security">
          <div className="security-badge" aria-hidden="true"><ShieldCheck size={64} /></div>
          <div>
            <p className="eyebrow">Security</p>
            <h2>Your data, protected</h2>
            <p className="lead">Your records include money, personal details and sometimes children's information. Our systems were built with that in mind from the start.</p>
            <div className="feature-grid three compact">
              {securityPoints.map(({ icon: Icon, title, text }) => (
                <div key={title} className="feature-card plain">
                  <span className="feature-icon"><Icon size={22} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Faq />


      <CtaBand />
    </>
  );
}
