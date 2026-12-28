import { playUrl, trackPlayClick } from '../utils/playLink';
import { PRICES, inr } from '../data/prices';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="sx-footer">
      <div className="ha-wrap sx-footer-inner">
        <div className="sx-footer-brand">
          <Link to="/" className="sx-logo sx-logo-light">
            <img src="/CredzoLogo1.png" alt="" className="sx-logo-img" />
            <span>Credzo</span>
          </Link>
          <p className="sx-footer-tag">Your card total, to the rupee.</p>
          <a
            className="ha-btn ha-btn-yellow"
            href={playUrl('footer')}
            onClick={() => trackPlayClick('footer')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get it on Google Play
          </a>
        </div>
        <div className="sx-footer-cols">
          <div className="sx-footer-col">
            <p className="sx-footer-label">Plans</p>
            <a href="/#pricing">Starter — Free</a>
            <a href="/#pricing">Pro — {inr(PRICES.pro.current)}/quarter</a>
            <a href="/#pricing">Elite — {inr(PRICES.elite.current)}/quarter</a>
          </div>
          <div className="sx-footer-col">
            <p className="sx-footer-label">Tools and legal</p>
            <a href="/tools/forex-markup/">Forex markup calculator</a>
            <Link to="/privacy-policy" onClick={() => window.scrollTo(0, 0)}>Privacy Policy</Link>
            <Link to="/account-deletion" onClick={() => window.scrollTo(0, 0)}>Account Deletion</Link>
            <a href="mailto:support@credzoapp.com">support@credzoapp.com</a>
          </div>
          <div className="sx-footer-col">
            <p className="sx-footer-label">Follow us</p>
            <a href="https://linkedin.com/company/credzoapp/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.instagram.com/credzoapp?igsh=MzZ4cnQ2a3NlMzlm" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://x.com/credzoapp" target="_blank" rel="noopener noreferrer">X</a>
          </div>
        </div>
      </div>
      <div className="ha-wrap sx-footer-base">© Credzo</div>
    </footer>
  );
}
