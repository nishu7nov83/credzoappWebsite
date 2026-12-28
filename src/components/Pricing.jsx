import { PRICES, inr } from '../data/prices';
import { playUrl, trackPlayClick } from '../utils/playLink';

const plans = [
  {
    name: 'Starter', tagline: 'Get started for free',
    price: 'Free', period: 'forever',
    features: [
      'Expense tracking & categories',
      'Credit card management',
      'SMS auto-import',
      'Fixed expenses & recurring',
      'Monthly budget limits',
      'Basic reports & notifications',
    ],
    cta: 'Get Started Free',
  },
  {
    name: 'Pro', tagline: 'For serious budgeters',
    price: inr(PRICES.pro.current), oldPrice: inr(PRICES.pro.list), period: '/quarter', isPro: true, badge: 'Popular',
    features: [
      'Everything in Starter',
      'Advanced analytics & trends',
      'Planned vs. Actual charts',
      'Per-card category limits',
      'Spending limit alerts',
      'Sync reminders',
    ],
    cta: 'Upgrade to Pro',
  },
  {
    name: 'Elite', tagline: 'The complete package',
    price: inr(PRICES.elite.current), oldPrice: inr(PRICES.elite.list), period: '/quarter', isElite: true, badge: 'Free 30 Days',
    features: [
      'Everything in Pro',
      'AI Rebalance & Goal Planner',
      'Spending forecasts',
      'Custom categories',
      '3 AI suggestions per period',
      'Priority support · 30-day free trial',
    ],
    cta: 'Get Elite',
  },
];

export default function Pricing() {
  return (
    <section className="ha-section" id="pricing">
      <div className="ha-wrap">
        <h2 className="ha-h2">Start free. Upgrade when it earns its place.</h2>
        <div className="ha-plans">
          {plans.map((plan) => {
            const placement = `pricing_${plan.name.toLowerCase()}`;
            return (
              <div key={plan.name} className={`ha-plan${plan.isPro ? ' ha-plan-pro' : ''}${plan.isElite ? ' ha-plan-elite' : ''}`}>
                {plan.badge && <span className="ha-plan-badge">{plan.badge}</span>}
                <p className="ha-plan-name">{plan.name}</p>
                <p className="ha-step-text">{plan.tagline}</p>
                <p className="ha-plan-price">
                  {plan.oldPrice && <span className="ha-plan-old">{plan.oldPrice}</span>}
                  <span className="ha-plan-val">{plan.price}</span>
                  <span className="ha-plan-per">{plan.period}</span>
                </p>
                <ul className="ha-plan-list">
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a className="ha-btn ha-btn-dark ha-plan-cta" href={playUrl(placement)} onClick={() => trackPlayClick(placement)} target="_blank" rel="noopener noreferrer">
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>
        <p className="ha-small ha-plans-note">Pricing in INR &middot; Quarterly billing &middot; Cancel anytime</p>
      </div>
    </section>
  );
}
