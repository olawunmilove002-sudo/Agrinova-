import { ArrowRight, Play, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ padding: '120px 24px 80px' }}>
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse 80% 60% at 60% -10%, rgba(76,175,80,.12) 0%, transparent 70%),
            radial-gradient(ellipse 50% 50% at 90% 50%, rgba(46,125,50,.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 10% 90%, rgba(200,230,201,.3) 0%, transparent 60%)`
        }} />
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(46,125,50,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(46,125,50,.04) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }} />
        <div className="blob animate-blob-1" style={{
          position: 'absolute', borderRadius: '50%', filter: 'blur(60px)',
          width: 340, height: 340, background: 'rgba(76,175,80,.14)', top: '5%', right: '8%',
        }} />
        <div className="blob animate-blob-2" style={{
          position: 'absolute', borderRadius: '50%', filter: 'blur(60px)',
          width: 220, height: 220, background: 'rgba(46,125,50,.10)', bottom: '15%', left: '5%',
        }} />
      </div>

      <div className="relative z-10 max-w-[1120px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div>
          <div className="animate-fade-down inline-flex items-center gap-2 rounded-full mb-7 px-4 py-2 text-sm font-semibold"
            style={{
              background: 'linear-gradient(135deg, var(--green-50) 0%, #fff 100%)',
              border: '1px solid var(--green-100)',
              color: 'var(--green-800)',
              boxShadow: 'var(--shadow-sm)',
            }}>
            <span className="animate-pulse-dot inline-block w-[7px] h-[7px] rounded-full" style={{ background: 'var(--green-500)' }} />
            Now enrolling — Spring 2026 Cohort
          </div>

          <h1 className="animate-fade-up-1"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(42px, 5.5vw, 70px)',
              fontWeight: 800,
              lineHeight: 1.05,
              color: 'var(--text-dark)',
              marginBottom: 24,
            }}>
            Build Your <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--green-800)' }}>Future</em><br />
            in Agriculture
          </h1>

          <p className="animate-fade-up-2"
            style={{ fontSize: 18, fontWeight: 300, color: 'var(--text-mid)', lineHeight: 1.7, maxWidth: 480, marginBottom: 40 }}>
            The premier online education platform for modern agriculture professionals. Learn sustainable farming, agri-business strategy, and food systems from world-class instructors.
          </p>

          <div className="animate-fade-up-3 flex flex-wrap gap-3.5">
            <a href="#pricing" className="btn btn-primary">
              Start Learning <ArrowRight size={16} />
            </a>
            <a href="#learn" className="btn btn-secondary">
              <Play size={15} fill="currentColor" /> Watch Preview
            </a>
          </div>

          <div className="animate-fade-up-4 flex gap-8 mt-12 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
            {[
              { num: '12,400+', label: 'Active Students' },
              { num: '94%', label: 'Job Placement Rate' },
              { num: '48', label: 'Expert Instructors' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--green-800)', lineHeight: 1 }}>
                  {s.num}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="animate-fade-left relative">
          <div className="animate-float-card absolute z-10"
            style={{ top: 32, left: -28, background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '14px 18px', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>Avg. Salary Increase</div>
            <div className="flex items-center gap-1.5" style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: 'var(--green-800)' }}>
              <TrendingUp size={16} /> +38%
            </div>
          </div>

          <div className="relative overflow-hidden" style={{ borderRadius: 'var(--radius-xl)', aspectRatio: '4/5', boxShadow: 'var(--shadow-lg)' }}>
            <img
              src="https://images.pexels.com/photos/1483880/pexels-photo-1483880.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Farmer in a lush green field at golden hour"
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 6s ease' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(27,94,32,.7) 100%)' }} />

            <div className="absolute flex items-center gap-3" style={{ bottom: 24, left: 24, right: 24, background: 'rgba(255,255,255,.95)', backdropFilter: 'blur(12px)', borderRadius: 'var(--radius)', padding: '16px 20px', boxShadow: 'var(--shadow-md)' }}>
              <div className="flex-shrink-0 flex items-center justify-center text-xl" style={{ width: 40, height: 40, background: 'var(--green-50)', borderRadius: 10 }}>
                🌱
              </div>
              <div>
                <strong style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, color: 'var(--text-dark)' }}>
                  Spring Cohort Open
                </strong>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Limited seats remaining — enroll today</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
