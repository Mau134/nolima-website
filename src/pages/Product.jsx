import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Users } from 'lucide-react';
import { getProduct, products, securityPoints } from '../data/products.js';
import CtaBand from '../components/CtaBand.jsx';
import NotFound from './NotFound.jsx';
import useTitle from '../useTitle.js';

export default function Product() {
  const { slug } = useParams();
  const product = getProduct(slug);
  useTitle(product?.name ?? 'Page not found');
  if (!product) return <NotFound />;

  const { name, tagline, summary, audience, features, screenshots, phoneShot, plans, plansNote, icon: Icon, accent } = product;
  const others = products.filter((p) => p.slug !== slug);

  return (
    <>
      <section className={`page-hero product-hero accent-${accent}`}>
        <div className="wrap">
          <Link to="/products" className="back-link"><ArrowLeft size={16} aria-hidden="true" />All products</Link>
          <div className="product-hero-grid">
            <div>
              <span className="product-icon big"><Icon size={36} aria-hidden="true" /></span>
              <h1>{name}</h1>
              <p className="lead">{tagline}</p>
              <div className="hero-cta">
                <Link to={`/contact?product=${slug}`} className="btn btn-lg">Book a free demo <ArrowRight size={18} aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="product-summary">
              <p>{summary}</p>
              <p className="audience"><Users size={18} aria-hidden="true" /><span><strong>Made for:</strong> {audience}</span></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Features</p>
            <h2>What {product.short} does for you</h2>
          </div>
          <div className={`feature-grid three accent-${accent}`}>
            {features.map(({ icon: FIcon, title, text }) => (
              <div key={title} className="feature-card">
                <span className="feature-icon"><FIcon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {screenshots && (
        <section className="section section-tint">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Screens</p>
              <h2>See it in action</h2>
            </div>
            <div className="shots">
              {screenshots.map((s) => (
                <figure key={s.src} className="framed">
                  <img src={s.src} alt={s.alt} loading="lazy" width="1400" height="875" />
                  <figcaption>{s.caption}</figcaption>
                </figure>
              ))}
            </div>
            {phoneShot && (
              <div className="phone-row">
                <img src={phoneShot.src} alt={phoneShot.alt} loading="lazy" className="phone-shot" width="600" height="1300" />
                <div>
                  <h3>The school, in every parent's pocket</h3>
                  <p>Each student gets a portal login that works on any phone with a browser. Fees, receipts, results, the timetable and notices are all in one place, which means fewer trips to the office.</p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {plans && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Plans</p>
              <h2>Start with what you need</h2>
            </div>
            <div className="plans">
              {plans.map((p) => (
                <div key={p.name} className={`plan${p.featured ? ' featured' : ''}`}>
                  {p.featured && <span className="badge">Most popular</span>}
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
            <p className="plans-note">{plansNote} <Link to={`/contact?product=${slug}`}>Ask us for a quote.</Link></p>
          </div>
        </section>
      )}

      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Security</p>
            <h2>Built to protect your records</h2>
          </div>
          <div className="feature-grid three compact">
            {securityPoints.map(({ icon: SIcon, title, text }) => (
              <div key={title} className="feature-card plain">
                <span className="feature-icon"><SIcon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="sub-head center">Other Nolima products</h2>
          <div className="other-products">
            {others.map(({ slug: s, short, tagline: t, icon: OIcon, accent: a }) => (
              <Link key={s} to={`/products/${s}`} className={`other-card accent-${a}`}>
                <span className="product-icon"><OIcon size={22} aria-hidden="true" /></span>
                <span><strong>{short}</strong><small>{t}</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`See ${product.short} working`} text="A free, no-obligation demonstration for your team, in person or online." product={slug} />
    </>
  );
}
