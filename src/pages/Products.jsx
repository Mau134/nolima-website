import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import useTitle from '../useTitle.js';

export default function Products() {
  useTitle('Products');
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow eyebrow-light">Products</p>
          <h1>Systems for schools, businesses and SACCOs</h1>
          <p className="lead">Each product is hosted for you, works on any device, and comes with setup, training and ongoing support.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap product-grid">
          {products.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
      <CtaBand title="Not sure which product fits?" text="Tell us how you work today and we will recommend the right setup, with no obligation." />
    </>
  );
}
