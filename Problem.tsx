const problems = [
  {
    icon: '📉',
    title: 'Outdated Agricultural Education',
    desc: 'Traditional farming curricula still teach 20th-century methods while the industry demands precision agriculture, drone tech, and data-driven decision making.',
  },
  {
    icon: '🌍',
    title: 'Climate Pressure Is Intensifying',
    desc: 'Unpredictable weather, soil degradation, and water scarcity are threatening yields worldwide. Farmers need modern tools and knowledge to adapt.',
  },
  {
    icon: '💸',
    title: 'Thin Margins & Market Volatility',
    desc: "Without business acumen, even skilled farmers struggle to remain profitable. Most agri-education ignores the economics side entirely.",
  },
  {
    icon: '🔗',
    title: 'Fragmented Supply Chains',
    desc: 'Understanding the journey from farm to fork — including logistics, food safety, and distribution — is now essential for every agri-professional.',
  },
];

export default function Problem() {
  return (
    <section className="problem relative overflow-hidden" style={{ background: 'var(--text-dark)', padding: '96px 24px' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: 'linear-gradient(90deg, var(--green-800), var(--green-400), var(--green-800))',
      }} />
      <div className="absolute inset-0" style={{
        opacity: .04,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        backgroundSize: '200px',
      }} />

      <div className="relative z-10 max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="reveal">
          <span className="section-label section-label-dark">The Problem</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(30px, 3.5vw, 46px)',
            fontWeight: 800,
            color: '#fff',
            lineHeight: 1.15,
            marginBottom: 24,
          }}>
            Agriculture is changing fast.<br />
            <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--green-400)' }}>Education hasn't kept up.</em>
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,.65)', lineHeight: 1.8 }}>
            The global food system is under pressure from climate change, population growth, and technological disruption. Yet most agri-education still relies on outdated textbooks and theory-heavy curricula. Agrinova bridges that gap with practical, industry-led learning built for the modern world.
          </p>
        </div>

        <div className="stagger flex flex-col gap-4">
          {problems.map(p => (
            <div key={p.title}
              className="problem-card group"
              style={{
                background: 'rgba(255,255,255,.05)',
                border: '1px solid rgba(255,255,255,.08)',
                borderRadius: 'var(--radius)',
                padding: 24,
                transition: 'all var(--transition)',
                cursor: 'default',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = 'rgba(255,255,255,.08)';
                el.style.borderColor = 'rgba(76,175,80,.3)';
                el.style.transform = 'translateX(6px)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = 'rgba(255,255,255,.05)';
                el.style.borderColor = 'rgba(255,255,255,.08)';
                el.style.transform = 'translateX(0)';
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{p.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 6 }}>
                {p.title}
              </div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,.5)', lineHeight: 1.6 }}>
                {p.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
