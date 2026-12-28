import { Helmet } from 'react-helmet-async';
import Pricing from '../components/Pricing';
import ScreenshotGallery from '../components/ScreenshotGallery';
import Contact from '../components/Contact';
import { PRICES } from '../data/prices';
import { FOREX_EXAMPLE, formatInr } from '../data/forexExample';
import { playUrl, trackPlayClick } from '../utils/playLink';

const EX = FOREX_EXAMPLE;

export default function Home() {
  return (
    <div className="ha">
      <Helmet>
        <title>Credzo — Credit Card Expense Tracker for India</title>
        <meta name="description" content="Credzo auto-tracks your credit card spends from bank SMS, converts foreign-currency charges to rupees, and keeps bills and limits in check. Free on Android." />
        <meta name="robots" content="index, follow" />
        <meta name="keywords" content="expense tracker, credit card tracker, budget app, personal finance app, spending tracker, SMS auto-import, Android finance app, budget manager India" />
        <link rel="canonical" href="https://credzoapp.com/" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://credzoapp.com/" />
        <meta property="og:title" content="Credzo — Credit Card Expense Tracker for India" />
        <meta property="og:description" content="Credzo auto-tracks your credit card spends from bank SMS, converts foreign-currency charges to rupees, and keeps bills and limits in check. Free on Android." />
        <meta property="og:image" content="https://credzoapp.com/og-image.png" />
        <meta property="og:site_name" content="Credzo" />
        <meta property="og:locale" content="en_US" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Credzo — Credit Card Expense Tracker for India" />
        <meta name="twitter:description" content="Credzo auto-tracks your credit card spends from bank SMS, converts foreign-currency charges to rupees, and keeps bills and limits in check. Free on Android." />
        <meta name="twitter:image" content="https://credzoapp.com/og-image.png" />

        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://credzoapp.com/#organization",
              "name": "Credzo",
              "url": "https://credzoapp.com/",
              "logo": "https://credzoapp.com/CredzoLogo1.png",
              "sameAs": [
                "https://linkedin.com/company/credzoapp/",
                "https://www.instagram.com/credzoapp",
                "https://x.com/credzoapp"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "support@credzoapp.com",
                "contactType": "customer support",
                "areaServed": "IN"
              }
            },
            {
              "@type": "WebSite",
              "@id": "https://credzoapp.com/#website",
              "url": "https://credzoapp.com/",
              "name": "Credzo",
              "publisher": { "@id": "https://credzoapp.com/#organization" }
            },
            {
              "@type": "MobileApplication",
              "name": "Credzo",
              "description": "Credzo auto-tracks your credit card spends from bank SMS, converts foreign-currency charges to rupees, and keeps bills and limits in check. Free on Android.",
              "applicationCategory": "FinanceApplication",
              "operatingSystem": "Android",
              "publisher": { "@id": "https://credzoapp.com/#organization" },
              "offers": [
                { "@type": "Offer", "name": "Starter", "price": "0", "priceCurrency": "INR" },
                { "@type": "Offer", "name": "Pro", "price": String(PRICES.pro.current), "priceCurrency": "INR" },
                { "@type": "Offer", "name": "Elite", "price": String(PRICES.elite.current), "priceCurrency": "INR" }
              ]
            }
          ]
        })}</script>
      </Helmet>

      <header className="ha-hero" id="top">
        <div className="ha-wrap ha-hero-grid">
          <div className="ha-hero-copy">
            <p className="ha-eyebrow">CREDIT CARD TRACKER FOR INDIA</p>
            <h1 className="ha-h1">
              Your card total, <span className="ha-mark">to the rupee.</span> Even the dollar charges.
            </h1>
            <p className="ha-lede">
              Credzo reads your bank&apos;s card SMS and tracks only credit card spends. A charge in dollars becomes the
              exact rupee amount your card was billed.
            </p>
            <div className="ha-actions">
              <a className="ha-btn ha-btn-dark" href={playUrl('hero_button')} onClick={() => trackPlayClick('hero_button')} target="_blank" rel="noopener noreferrer">
                Get it on Google Play
              </a>
              <a className="ha-btn ha-btn-line" href="/tools/forex-markup/">Try the forex calculator</a>
            </div>
            <p className="ha-small">Android. Free to start.</p>
          </div>

          <div className="ha-demo" aria-label="Example of how a dollar charge becomes a rupee amount">
            <p className="ha-eyebrow ha-eyebrow-sm">EXAMPLE MESSAGES, NOT A REAL TRANSACTION</p>
            <div className="ha-sms">
              <span className="ha-sms-meta">BANK-ALERT · {EX.before.time}</span>
              Spent Rs {formatInr(EX.before.amount)} on card XX2004 at {EX.before.merchant}. Avl limit Rs {formatInr(EX.before.availableLimit)}
            </div>
            <div className="ha-sms">
              <span className="ha-sms-meta">BANK-ALERT · {EX.foreign.time}</span>
              Spent {EX.foreign.amount} on card XX2004 at {EX.foreign.merchant}. Avl limit Rs {formatInr(EX.foreign.availableLimit)}
            </div>
            <div className="ha-drop">
              <span className="ha-drop-line" aria-hidden="true"></span>
              <span>Available limit fell by <strong>₹{formatInr(EX.billedInr)}</strong></span>
            </div>
            <div className="ha-entry">
              <div className="ha-entry-top">
                <span className="ha-entry-name">{EX.foreign.merchant}</span>
                <span className="ha-chip">EXACT</span>
              </div>
              <div className="ha-entry-amounts">
                <span className="ha-entry-foreign">{EX.foreign.amount}</span>
                <span className="ha-entry-inr">₹{formatInr(EX.billedInr)}</span>
              </div>
              <p className="ha-small">Worked out from your limit, so it matches what the bank billed.</p>
            </div>
          </div>
        </div>
      </header>

      <section className="ha-section" id="how">
        <div className="ha-wrap">
          <h2 className="ha-h2">How the exact rupees are found</h2>
          <div className="ha-steps">
            <div className="ha-step">
              <p className="ha-step-tag">TWO MESSAGES</p>
              <p className="ha-step-title">Your bank texts each charge and your remaining limit.</p>
              <p className="ha-step-text">Credzo reads only the card alerts it recognises.</p>
            </div>
            <div className="ha-step">
              <p className="ha-step-tag">ONE DIFFERENCE</p>
              <p className="ha-step-title">The drop in your limit is what the card was billed.</p>
              <p className="ha-step-text">That figure is in rupees, so there is no exchange rate to guess.</p>
            </div>
            <div className="ha-step">
              <p className="ha-step-tag">CHECKED FIRST</p>
              <p className="ha-step-title">If the numbers do not add up, you see an estimate marked ≈</p>
              <p className="ha-step-text">It comes from your recent exact charges, and you can correct it from your statement.</p>
            </div>
          </div>
        </div>
      </section>

      <ScreenshotGallery />

      <section className="ha-section" id="cards">
        <div className="ha-wrap ha-split">
          <div className="ha-split-copy">
            <h2 className="ha-h2">Only your credit card. Nothing else sneaks into the total.</h2>
            <p className="ha-lede">
              UPI payments and bank debits live in other apps. Here they stay out, so your card total matches your card.
            </p>
          </div>
          <div className="ha-chips">
            <span className="ha-pill ha-pill-on">Credit card spends</span>
            <span className="ha-pill ha-pill-on">Foreign charges in ₹</span>
            <span className="ha-pill ha-pill-off">UPI payments</span>
            <span className="ha-pill ha-pill-off">Bank debits</span>
            <span className="ha-pill ha-pill-off">Rejected-payment alerts</span>
          </div>
        </div>
      </section>

      <Pricing />

      <section className="ha-section" id="privacy">
        <div className="ha-wrap">
          <div className="ha-panel ha-privacy">
            <div className="ha-privacy-head">
              <h2 className="ha-h3">What we receive, plainly</h2>
              <p className="ha-step-text">SMS access is optional. You can turn it off in Android settings at any time.</p>
            </div>
            <div className="ha-privacy-body">
              <p>The text of matched bank card alerts is sent over HTTPS to our servers to read the amount and merchant and to avoid duplicates.</p>
              <p>We do not sell it, share it with third parties or use it for advertising.</p>
              <p>Delete your account and the data is deleted too. <a href="/privacy-policy">Read the privacy policy</a></p>
            </div>
          </div>
        </div>
      </section>

      <section className="ha-section ha-contact-wrap">
        <Contact />
      </section>

      <section className="ha-section">
        <div className="ha-wrap">
          <div className="ha-cta">
            <h2 className="ha-h2 ha-h2-light">See what your cards really cost you.</h2>
            <a className="ha-btn ha-btn-yellow" href={playUrl('home_cta')} onClick={() => trackPlayClick('home_cta')} target="_blank" rel="noopener noreferrer">
              Get it on Google Play
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
