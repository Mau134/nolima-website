import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import useTitle from '../useTitle.js';

export default function NotFound() {
  useTitle('Page not found');
  return (
    <section className="section not-found">
      <div className="wrap">
        <Compass size={56} aria-hidden="true" />
        <h1>We couldn't find that page</h1>
        <p className="lead">It may have moved. Try the home page or our products.</p>
        <div className="hero-cta center">
          <Link to="/" className="btn">Go home</Link>
          <Link to="/products" className="btn btn-ghost">See products</Link>
        </div>
      </div>
    </section>
  );
}
