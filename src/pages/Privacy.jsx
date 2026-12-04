import { CONTACT_EMAIL } from '../data/products.js';
import useTitle from '../useTitle.js';

export default function Privacy() {
  useTitle('Privacy and cookies');
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow eyebrow-light">Privacy</p>
          <h1>Privacy and cookies</h1>
          <p className="lead">A plain-language summary of what this website does and doesn't do with your information.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>Cookies</h2>
          <p>This website does not use advertising, analytics or tracking cookies, and it does not load anything from third-party services.</p>
          <p>The only thing it stores is your answer to the cookie notice, saved in your own browser so the notice doesn't keep appearing. You can remove it at any time by clearing your browser's site data.</p>

          <h2>The contact form</h2>
          <p>The contact form doesn't send anything to our website. It opens your own email app with your message filled in, and nothing is sent until you press send there. We use what you send us only to reply to your enquiry.</p>

          <h2>Our software products</h2>
          <p>Data held in our School, Accounting, POS and SACCO systems is covered by the service agreement with each client organisation, not by this page.</p>

          <h2>Questions</h2>
          <p>Email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        </div>
      </section>
    </>
  );
}
