import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section style={{ padding: '80px 24px', background: 'var(--warm-white)' }}>
      <div className="max-w-[1120px] mx-auto">
        <div className="reveal relative overflow-hidden rounded-3xl"
          style={{
            background: 'var(--green-800)',
            padding: 'clamp(48px, 6vw, 80px) clamp(32px, 5vw, 80px)',
            boxShadow: 'var(--shadow-lg)',
          }}>
          {/* Decorative bg */}
          <div style={{
            position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0,
          }}>
            <div style={{
              position: 'absolute', top: '-30%', right: '-10%',
              width: 500, height: 500, borderRadius: '50%',
              background: 'rgba(76,175,80,.2)', filter: 'blur(80px)',
            }} />
            <div style={{
              position: 'absolute', bottom: '-40%', left: '-5%',
              width: 400, height: 400, borderRadius: '50%',
              background: 'rgba(102,187,106,.15)', filter: 'blur(60px)',
            }} />
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }} />
          </div>

          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-6 rounded-full px-4 py-2 text-xs font-bold tracking-widest uppercase"
              style={{ background: 'rgba(255,255,255,.12)', color: 'var(--green-100)', border: '1px solid rgba(255,255,255,.15)' }}>
              Spring 2026 Cohort — Limited Seats
            </div>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(30px, 4vw, 52px)',
              fontWeight: 800,
              color: '#fff',
              lineHeight: 1.1,
              marginBottom: 20,
            }}>
              The future of farming starts <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--green-400)' }}>today.</em>
            </h2>
            <p style={{ fontSize: 18, color: 'rgba(255,255,255,.72)', lineHeight: 1.7, marginBottom: 40 }}>
              Join 12,400+ students transforming agriculture. Start your 14-day free trial — no credit card required.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#pricing" className="btn btn-white">
                Start Free Trial <ArrowRight size={16} />
              </a>
              <a href="#learn" className="btn"
                style={{ background: 'transparent', color: '#fff', border: '1.5px solid rgba(255,255,255,.4)' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,.1)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                Explore Curriculum
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-8 mt-10 pt-10"
              style={{ borderTop: '1px solid rgba(255,255,255,.15)' }}>
              {[
                { val: '14-day', label: 'Free Trial' },
                { val: '100%', label: 'Online & Flexible' },
                { val: '180+', label: 'Recognized By' },
              ].map(t => (
                <div key={t.label} className="text-center">
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: '#fff' }}>{t.val}</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,.6)', marginTop: 2 }}>{t.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
