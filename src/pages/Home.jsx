import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Categories from '../components/Categories';
import Pricing from '../components/Pricing';
import Trust from '../components/Trust';
import Contact from '../components/Contact';
import { PRICES } from '../data/prices';

export default function Home() {
  return (
    <>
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

      <Hero />
      <Features />
      <HowItWorks />
      <Categories />
      <Pricing />
      <Trust />
      <Contact />
    </>
  );
}
