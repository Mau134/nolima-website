import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';

const KEY = 'nolima-cookie-choice';

const readChoice = () => {
  try { return window.localStorage.getItem(KEY); } catch { return null; }
};

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Short delay so the banner doesn't flash in before the page has painted.
    const t = setTimeout(() => setVisible(!readChoice()), 600);
    return () => clearTimeout(t);
  }, []);

  const choose = (value) => {
    try { window.localStorage.setItem(KEY, value); } catch { /* private mode: just hide it */ }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-notice" role="dialog" aria-live="polite" aria-label="Cookie notice">
      <span className="cookie-icon" aria-hidden="true"><Cookie size={22} /></span>
      <div className="cookie-text">
        <strong>We respect your privacy</strong>
        <p>
          This site uses no advertising or tracking cookies. We only keep the essentials needed for the site to work,
          such as remembering this choice. <Link to="/privacy">Read more</Link>
        </p>
      </div>
      <div className="cookie-actions">
        <button type="button" className="btn btn-small btn-ghost" onClick={() => choose('declined')}>Decline</button>
        <button type="button" className="btn btn-small" onClick={() => choose('accepted')}>Accept</button>
      </div>
      <button type="button" className="icon-btn cookie-close" aria-label="Close cookie notice" onClick={() => choose('dismissed')}>
        <X size={18} />
      </button>
    </div>
  );
}
