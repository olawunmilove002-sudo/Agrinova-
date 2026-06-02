import { Quote } from 'lucide-react';

const caseStudies = [
  {
    name: 'Priya Nair',
    role: 'Precision Ag Consultant, Maharashtra',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: 'After completing the Precision Agriculture module I integrated drone scouting into 14 farms. Pesticide costs dropped by 41% in the first season. The ROI was immediate.',
    metric: '41%',
    metricLabel: 'Pesticide cost reduction',
    bg: 'https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Kwame Asante',
    role: 'Farm Director, Greater Accra Region',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: "The Agri-Business module completely changed how I run my operation. I restructured as a cooperative, secured grant funding, and increased my net margin from 8% to 31%.",
    metric: '31%',
    metricLabel: 'Net margin after restructuring',
    bg: 'https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Sarah Lindqvist',
    role: 'Regenerative Farm Owner, Sweden',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: "I transitioned my family dairy farm to regenerative practices using the Sustainable Farming module. Soil organic matter doubled in two years and I secured premium market access.",
    metric: '2×',
    metricLabel: 'Soil organic matter in 2 years',
    bg: 'https://images.pexels.com/photos/248459/pexels-photo-248459.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function CaseStudies() {
  return (
    <section id="outcomes" style={{ padding: '96px 24px', background: 'var(--warm-white)' }}>
      <div className="max-w-[1120px] mx-auto">
        <div className="reveal text-center max-w-[600px] mx-auto mb-14">
          <span className="section-label">Student Outcomes</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 3vw, 42px)',
            fontWeight: 800,
            color: 'var(--text-dark)',
            lineHeight: 1.15,
            marginBottom: 16,
          }}>
            Real results from <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--green-800)' }}>real farms</em>
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', lineHeight: 1.7 }}>
            Our students don't just learn — they transform their operations. Here's proof.
          </p>
        </div>

        <div className="stagger grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map(cs => (
            <div key={cs.name} className="relative overflow-hidden group"
              style={{ borderRadius: 'var(--radius-xl)', minHeight: 440, cursor: 'default', boxShadow: 'var(--shadow-md)' }}
            >
              {/* Background image */}
              <div className="absolute inset-0 transition-transform duration-700"
                style={{ transform: 'scale(1)' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1.05)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1)')}
              >
                <img src={cs.bg} alt="" className="w-full h-full object-cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(17,20,16,.9) 40%, rgba(17,20,16,.3) 100%)' }} />

              {/* Metric badge */}
              <div className="absolute top-5 right-5 text-center rounded-xl"
                style={{ background: 'rgba(76,175,80,.9)', backdropFilter: 'blur(8px)', padding: '10px 16px', minWidth: 80 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, color: '#fff', lineHeight: 1 }}>
                  {cs.metric}
                </div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,.8)', marginTop: 4, lineHeight: 1.3 }}>
                  {cs.metricLabel}
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="mb-4" style={{ color: 'var(--green-400)', opacity: .7 }}>
                  <Quote size={28} />
                </div>
                <p style={{ fontSize: 15, color: 'rgba(255,255,255,.88)', lineHeight: 1.65, marginBottom: 20, fontWeight: 300 }}>
                  {cs.quote}
                </p>
                <div className="flex items-center gap-3">
                  <img src={cs.avatar} alt={cs.name}
                    style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,.3)' }} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, color: '#fff' }}>{cs.name}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,.6)' }}>{cs.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
