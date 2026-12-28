import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { PRICES, inr } from '../data/prices';

const DISMISS_KEY = 'credzo-promo-2026-08-dismissed';

export default function PromoBanner() {
  const [visible, setVisible] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    if (localStorage.getItem(DISMISS_KEY) !== '1') {
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    setVisible(false);
    localStorage.setItem(DISMISS_KEY, '1');
  };

  if (!visible) return null;

  return (
    <div className="promo-banner">
      <div className="promo-banner-inner container">
        <p className="promo-banner-text">
          <span className="promo-banner-emoji" aria-hidden="true">🎉</span>
          Limited-time offer: Pro now <strong>{inr(PRICES.pro.current)}</strong><span className="promo-banner-strike">{inr(PRICES.pro.list)}</span>/quarter
          &nbsp;&middot;&nbsp;
          Elite now <strong>{inr(PRICES.elite.current)}</strong><span className="promo-banner-strike">{inr(PRICES.elite.list)}</span>/quarter
        </p>
        <a href={isHome ? '#pricing' : '/#pricing'} className="promo-banner-cta">View Plans</a>
        <button className="promo-banner-close" aria-label="Dismiss offer banner" onClick={dismiss}>
          <X size={16} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
