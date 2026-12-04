import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { products } from '../data/products.js';
import Logo from './Logo.jsx';

// Hover-to-open only on devices with a mouse; on phones a tap would open then instantly close it.
const canHover = () => window.matchMedia('(hover: hover) and (min-width: 861px)').matches;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => { setOpen(false); setProductsOpen(false); }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); setProductsOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap nav">
        <Link to="/" className="brand" aria-label="Nolima Tech Consultants home">
          <Logo size={36} />
          <span>Nolima <em>Tech Consultants</em></span>
        </Link>

        <button
          className="icon-btn menu-btn"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav id="site-menu" className={open ? 'open' : ''} aria-label="Main">
          <div
            className={`dropdown${productsOpen ? ' show' : ''}`}
            onMouseEnter={() => { if (canHover()) setProductsOpen(true); }}
            onMouseLeave={() => { if (canHover()) setProductsOpen(false); }}
          >
            <button
              className="nav-link dropdown-toggle"
              aria-expanded={productsOpen}
              aria-controls="products-menu"
              onClick={() => setProductsOpen((o) => !o)}
            >
              Products <ChevronDown size={16} aria-hidden="true" />
            </button>
            <div id="products-menu" className="dropdown-menu">
              {products.map(({ slug, short, tagline, icon: Icon, accent }) => (
                <Link key={slug} to={`/products/${slug}`} className="dropdown-item">
                  <span className={`chip-icon accent-${accent}`}><Icon size={20} aria-hidden="true" /></span>
                  <span>
                    <strong>{short}</strong>
                    <small>{tagline}</small>
                  </span>
                </Link>
              ))}
              <Link to="/products" className="dropdown-all">See all products →</Link>
            </div>
          </div>
          <NavLink to="/#services" className="nav-link">Services</NavLink>
          <NavLink to="/#why" className="nav-link">Why Nolima</NavLink>
          <Link to="/contact" className="btn btn-small">Book a demo</Link>
        </nav>
      </div>
    </header>
  );
}
