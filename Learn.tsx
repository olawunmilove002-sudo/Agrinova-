import { Sprout, BarChart3, Globe, Tractor, FlaskConical, ShoppingCart } from 'lucide-react';

const modules = [
  {
    num: '01',
    icon: <Sprout size={22} color="var(--green-800)" />,
    title: 'Sustainable Farming Systems',
    desc: 'Cover crops, soil health, regenerative practices, organic certification pathways, and water management techniques that work at scale.',
  },
  {
    num: '02',
    icon: <BarChart3 size={22} color="var(--green-800)" />,
    title: 'Agri-Business & Finance',
    desc: 'Farm financial modeling, subsidy navigation, cooperative structures, and investor-ready business planning for agricultural ventures.',
  },
  {
    num: '03',
    icon: <Globe size={22} color="var(--green-800)" />,
    title: 'Climate Adaptation Strategies',
    desc: 'Evidence-based frameworks for adapting crops, livestock, and infrastructure to shifting precipitation, temperature, and extreme weather events.',
  },
  {
    num: '04',
    icon: <Tractor size={22} color="var(--green-800)" />,
    title: 'Precision Agriculture & Tech',
    desc: 'GPS-guided machinery, drone scouting, IoT soil sensors, satellite imagery analysis, and AI-assisted yield prediction.',
  },
  {
    num: '05',
    icon: <FlaskConical size={22} color="var(--green-800)" />,
    title: 'Crop Science & Agronomy',
    desc: 'Plant physiology, integrated pest management, fertilisation programs, seed selection, and advanced cropping rotations.',
  },
  {
    num: '06',
    icon: <ShoppingCart size={22} color="var(--green-800)" />,
    title: 'Supply Chain & Food Systems',
    desc: 'Cold chain logistics, traceability technology, direct-to-consumer models, food safety compliance, and global commodity markets.',
  },
];

export default function Learn() {
  return (
    <section id="learn" style={{ padding: '96px 24px', background: 'var(--cream)' }}>
      <div className="max-w-[1120px] mx-auto">
        <div className="reveal text-center max-w-[640px] mx-auto mb-14">
          <span className="section-label">Curriculum</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 3vw, 42px)',
            fontWeight: 800,
            color: 'var(--text-dark)',
            lineHeight: 1.15,
            marginBottom: 16,
          }}>
            Six modules. <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--green-800)' }}>Limitless</em> outcomes.
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', lineHeight: 1.7 }}>
            Every module is built with working professionals in mind — practical, evidence-based, and immediately applicable to your operation.
          </p>
        </div>

        <div className="stagger grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {modules.map((m, i) => (
            <div key={m.num}
              className="learn-card group"
              style={{
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-xl)',
                padding: 32,
                transition: 'all var(--transition)',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = 'var(--green-400)';
                el.style.boxShadow = 'var(--shadow-md)';
                el.style.transform = 'translateY(-4px)';
                const iconEl = el.querySelector('.card-icon') as HTMLElement;
                if (iconEl) iconEl.style.background = 'var(--green-800)';
                const iconSvg = iconEl?.querySelector('svg') as SVGElement;
                if (iconSvg) iconSvg.style.color = '#fff';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = 'var(--border)';
                el.style.boxShadow = 'none';
                el.style.transform = 'translateY(0)';
                const iconEl = el.querySelector('.card-icon') as HTMLElement;
                if (iconEl) iconEl.style.background = 'var(--green-50)';
                const iconSvg = iconEl?.querySelector('svg') as SVGElement;
                if (iconSvg) iconSvg.style.color = 'var(--green-800)';
              }}
            >
              {/* Bottom accent bar */}
              <div className="module-accent" style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
                background: 'linear-gradient(90deg, var(--green-800), var(--green-400))',
                transform: 'scaleX(0)', transition: 'transform var(--transition)', transformOrigin: 'left',
              }} />

              <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'var(--green-500)', marginBottom: 16 }}>
                MODULE {m.num}
              </div>
              <div className="card-icon flex items-center justify-center mb-5 transition-all"
                style={{ width: 52, height: 52, borderRadius: 14, background: 'var(--green-50)', transition: 'all var(--transition)' }}>
                {m.icon}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-dark)', marginBottom: 10 }}>
                {m.title}
              </div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.65 }}>
                {m.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
