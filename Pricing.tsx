import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Foundation',
    price: 49,
    period: '/month',
    tagline: 'Perfect for individual learners',
    features: [
      'Access to 4 core modules',
      'Self-paced video lessons',
      'Downloadable resources',
      'Community forum access',
      'Monthly live Q&A',
    ],
    excluded: ['1-on-1 mentorship', 'Certificate of completion', 'Career placement support'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Professional',
    price: 129,
    period: '/month',
    tagline: 'Best for working professionals',
    features: [
      'Full 6-module curriculum',
      'Live weekly workshops',
      'Downloadable resources',
      'Community forum access',
      'Weekly live Q&A',
      '1-on-1 mentorship sessions',
      'Certificate of completion',
    ],
    excluded: ['Career placement support'],
    cta: 'Enroll Now',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    price: 299,
    period: '/month',
    tagline: 'For teams & organisations',
    features: [
      'Full 6-module curriculum',
      'Live weekly workshops',
      'Downloadable resources',
      'Priority community access',
      'Daily live Q&A',
      'Unlimited mentorship',
      'Certificate of completion',
      'Career placement support',
    ],
    excluded: [],
    cta: 'Contact Sales',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" style={{ padding: '96px 24px', background: 'var(--warm-white)' }}>
      <div className="max-w-[1120px] mx-auto">
        <div className="reveal text-center max-w-[580px] mx-auto mb-14">
          <span className="section-label">Pricing</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 3vw, 42px)',
            fontWeight: 800,
            color: 'var(--text-dark)',
            lineHeight: 1.15,
            marginBottom: 16,
          }}>
            Invest in your <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--green-800)' }}>harvest</em>
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', lineHeight: 1.7 }}>
            Flexible plans built for every stage of your agricultural career. Cancel or upgrade anytime.
          </p>
        </div>

        <div className="stagger grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map(plan => (
            <div key={plan.name}
              style={{
                background: plan.highlight ? 'var(--green-800)' : '#fff',
                border: plan.highlight ? 'none' : '1px solid var(--border)',
                borderRadius: 'var(--radius-xl)',
                padding: '36px 32px',
                position: 'relative',
                boxShadow: plan.highlight ? 'var(--shadow-lg)' : 'none',
                transition: 'all var(--transition)',
              }}
              onMouseEnter={e => {
                if (!plan.highlight) {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = 'var(--shadow-md)';
                  el.style.transform = 'translateY(-4px)';
                }
              }}
              onMouseLeave={e => {
                if (!plan.highlight) {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = 'none';
                  el.style.transform = 'translateY(0)';
                }
              }}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5"
                  style={{
                    background: 'var(--green-500)',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                    padding: '5px 14px',
                    borderRadius: 100,
                    fontFamily: 'var(--font-display)',
                    whiteSpace: 'nowrap',
                  }}>
                  <Zap size={12} fill="currentColor" /> {plan.badge}
                </div>
              )}

              <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: plan.highlight ? 'var(--green-100)' : 'var(--text-muted)', marginBottom: 8 }}>
                {plan.name}
              </div>
              <div className="flex items-end gap-1" style={{ marginBottom: 6 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 800, lineHeight: 1, color: plan.highlight ? '#fff' : 'var(--text-dark)' }}>
                  ${plan.price}
                </span>
                <span style={{ fontSize: 14, color: plan.highlight ? 'var(--green-100)' : 'var(--text-muted)', paddingBottom: 8 }}>
                  {plan.period}
                </span>
              </div>
              <div style={{ fontSize: 14, color: plan.highlight ? 'rgba(255,255,255,.7)' : 'var(--text-muted)', marginBottom: 28 }}>
                {plan.tagline}
              </div>

              <div style={{ height: 1, background: plan.highlight ? 'rgba(255,255,255,.15)' : 'var(--border)', marginBottom: 24 }} />

              <ul className="flex flex-col gap-3 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check size={15} style={{ color: plan.highlight ? 'var(--green-400)' : 'var(--green-800)', flexShrink: 0, marginTop: 3 }} />
                    <span style={{ fontSize: 14, color: plan.highlight ? 'rgba(255,255,255,.85)' : 'var(--text-mid)' }}>{f}</span>
                  </li>
                ))}
                {plan.excluded.map(f => (
                  <li key={f} className="flex items-start gap-2.5 opacity-40">
                    <span style={{ width: 15, height: 15, flexShrink: 0, marginTop: 3, textAlign: 'center', fontSize: 12, color: plan.highlight ? '#fff' : 'var(--text-muted)' }}>—</span>
                    <span style={{ fontSize: 14, color: plan.highlight ? 'rgba(255,255,255,.5)' : 'var(--text-muted)', textDecoration: 'line-through' }}>{f}</span>
                  </li>
                ))}
              </ul>

              <a href="#"
                className={`btn w-full justify-center ${plan.highlight ? 'btn-white' : 'btn-primary'}`}
                style={{ display: 'flex' }}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="reveal text-center mt-10" style={{ fontSize: 14, color: 'var(--text-muted)' }}>
          All plans include a <strong>14-day free trial</strong>. No credit card required to start.
        </div>
      </div>
    </section>
  );
}
