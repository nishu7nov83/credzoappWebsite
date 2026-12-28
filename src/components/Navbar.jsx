import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { playUrl, trackPlayClick } from '../utils/playLink';

const ITEMS = [
  { label: 'How it works', hash: 'how' },
  { label: 'Card spend only', hash: 'cards' },
  { label: 'Pricing', hash: 'pricing' },
  { label: 'Your data', hash: 'privacy' },
  { label: 'Contact', hash: 'contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const isHome = useLocation().pathname === '/';
  const close = () => setOpen(false);

  return (
    <nav className="sx-nav" id="navbar">
      <div className="ha-wrap sx-nav-inner">
        <Link to="/" className="sx-logo" onClick={close}>
          <img src="/CredzoLogo1.png" alt="" className="sx-logo-img" />
          <span>Credzo</span>
        </Link>
        <button
          type="button"
          className="sx-toggle"
          aria-expanded={open}
          aria-controls="sx-links"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <ul id="sx-links" className={`sx-links${open ? ' sx-links-open' : ''}`}>
          {ITEMS.map((item) => (
            <li key={item.hash}>
              <a href={isHome ? `#${item.hash}` : `/#${item.hash}`} onClick={close}>{item.label}</a>
            </li>
          ))}
          <li>
            <a
              className="ha-btn ha-btn-dark sx-nav-cta"
              href={playUrl('nav_desktop')}
              onClick={() => trackPlayClick('nav_desktop')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get it on Google Play
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
