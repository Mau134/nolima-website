import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

export default function ProductCard({ product }) {
  const { slug, name, tagline, highlights, icon: Icon, accent } = product;
  return (
    <article className={`product-card accent-${accent}`}>
      <span className="product-icon"><Icon size={28} aria-hidden="true" /></span>
      <h3>{name}</h3>
      <p>{tagline}</p>
      <ul className="mini-ticks">
        {highlights.map((h) => (
          <li key={h}><Check size={16} aria-hidden="true" />{h}</li>
        ))}
      </ul>
      <Link to={`/products/${slug}`} className="card-link">
        Explore {product.short} <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
