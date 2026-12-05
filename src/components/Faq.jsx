import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { faqs } from '../data/faqs.js';

/*
 * Structured data for search engines (schema.org FAQPage, in JSON-LD format).
 * It's a <script type="application/ld+json"> tag in the page <head>. Browsers
 * never run it as code (it's data), so the strict Content-Security-Policy is fine.
 */
function useFaqStructuredData() {
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-structured-data';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
    return () => script.remove(); // remove it when you leave the home page
  }, []);
}

export default function Faq() {
  useFaqStructuredData();

  return (
    <section id="faq" className="section section-tint faq-section">
      <div className="wrap faq-layout">
        <div className="faq-intro">
          <p className="eyebrow">FAQ</p>
          <h2>Frequently asked questions</h2>
          <p className="lead">Can't find your answer? We're happy to help.</p>
          <Link to="/contact" className="btn"><MessageCircleQuestion size={18} aria-hidden="true" />Ask us a question</Link>
        </div>

        <div className="faq-list">
          {/* <details>/<summary> is a built-in HTML accordion: it opens and closes with no JavaScript,
              works with the keyboard, and the answer text is always in the page for search engines. */}
          {faqs.map(({ q, a }, i) => (
            <details key={q} className="faq-item" open={i === 0}>
              <summary>
                <span>{q}</span>
                <ChevronDown size={20} className="faq-chevron" aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
