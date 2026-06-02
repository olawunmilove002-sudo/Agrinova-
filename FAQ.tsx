import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'How much time do I need to commit each week?',
    a: 'Most students spend 5–8 hours per week on coursework. All content is on-demand, so you can study at any time. Live workshops are recorded if you miss them.',
  },
  {
    q: 'Do I need prior farming or agricultural experience?',
    a: 'No prior experience is required for the Foundation tier. For the Professional and Enterprise tiers, some basic familiarity with farming operations is helpful, though not mandatory.',
  },
  {
    q: 'Are the certificates recognised by industry?',
    a: 'Yes. Agrinova certificates are recognised by over 180 agri-businesses, NGOs, and government bodies worldwide, including FAO, Rabobank, Syngenta, and John Deere.',
  },
  {
    q: 'Can I pay with local currency?',
    a: 'Absolutely. We support payments in 40+ currencies including USD, EUR, GBP, KES, INR, BRL, and more. Your currency will be detected automatically at checkout.',
  },
  {
    q: 'What is your refund policy?',
    a: 'We offer a 14-day full refund, no questions asked. If you are not satisfied with the programme within the first two weeks, contact us and we will process your refund within 3 business days.',
  },
  {
    q: 'Is there a team or group discount?',
    a: 'Yes. Groups of 5 or more receive 20% off Enterprise pricing. For large organisations (50+), we offer custom pricing and dedicated onboarding. Contact our sales team for details.',
  },
  {
    q: 'How long do I have access to course materials?',
    a: 'Foundation and Professional subscribers retain access as long as their subscription is active. Enterprise subscribers receive lifetime access to all materials covered during their subscription period.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" style={{ padding: '96px 24px', background: 'var(--cream)' }}>
      <div className="max-w-[800px] mx-auto">
        <div className="reveal text-center mb-14">
          <span className="section-label">FAQ</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 3vw, 42px)',
            fontWeight: 800,
            color: 'var(--text-dark)',
            lineHeight: 1.15,
          }}>
            Questions? We've got <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--green-800)' }}>answers.</em>
          </h2>
        </div>

        <div className="stagger flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div key={i}
              style={{
                background: '#fff',
                border: open === i ? '1px solid var(--green-400)' : '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                transition: 'border-color var(--transition)',
                overflow: 'hidden',
              }}
            >
              <button
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer bg-transparent border-none"
                style={{ padding: '20px 24px' }}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, color: 'var(--text-dark)', lineHeight: 1.4 }}>
                  {faq.q}
                </span>
                <span className="flex-shrink-0 flex items-center justify-center rounded-lg transition-colors"
                  style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: open === i ? 'var(--green-800)' : 'var(--green-50)',
                    color: open === i ? '#fff' : 'var(--green-800)',
                    transition: 'all var(--transition)',
                  }}>
                  {open === i ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>

              <div className={`accordion-content${open === i ? ' open' : ''}`}>
                <div style={{ padding: '0 24px 20px', fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
