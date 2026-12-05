import { Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials.js';
import { getProduct } from '../data/products.js';

// "What our clients say" section. The cards come from src/data/testimonials.js.
export default function Testimonials() {
  if (testimonials.length === 0) return null; // no testimonials yet → hide the whole section

  return (
    <section id="testimonials" className="section section-tint">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Testimonials</p>
          <h2>What our clients say</h2>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((t, i) => {
            const product = getProduct(t.product);
            const ProductIcon = product?.icon;
            // Initials for the round avatar, e.g. "Grace Phiri" → "GP"
            const initials = t.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

            return (
              <figure key={i} className={`testimonial-card accent-${product?.accent ?? 'green'}`}>
                {t.sample && <span className="sample-badge">Sample</span>}
                <Quote size={32} className="testimonial-quote-icon" aria-hidden="true" />
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className="avatar" aria-hidden="true">{initials}</span>
                  <span className="who">
                    <strong>{t.name}</strong>
                    <small>{t.role}, {t.organisation}</small>
                  </span>
                  {ProductIcon && (
                    <span className="testimonial-product" title={product.name}>
                      <ProductIcon size={16} aria-hidden="true" />
                      {product.short}
                    </span>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
