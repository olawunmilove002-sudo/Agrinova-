import { LinkedinIcon } from 'lucide-react';

const instructors = [
  {
    name: 'Dr. Amara Diallo',
    title: 'Head of Sustainable Systems',
    bio: 'Former FAO advisor with 20 years in West African agricultural development. Pioneered community-based regenerative programs reaching 200,000 smallholders.',
    expertise: ['Soil Health', 'Regenerative Ag', 'Policy'],
    photo: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Prof. Chen Wei',
    title: 'Director of Precision Agriculture',
    bio: 'MIT AgTech Lab alumnus. Co-founder of two agri-tech startups with combined exits of $140M. Specialises in AI and remote sensing for crop management.',
    expertise: ['AI/ML', 'Drone Tech', 'IoT Sensing'],
    photo: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Dr. Helena Vargas',
    title: 'Agri-Business Strategy Lead',
    bio: 'Harvard Business School graduate, former managing director at Rabobank. Has structured over $2B in agricultural financing across Latin America.',
    expertise: ['Farm Finance', 'Cooperatives', 'Export Markets'],
    photo: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'James Ochieng',
    title: 'Climate Adaptation Specialist',
    bio: 'Lead researcher at the CGIAR Climate Change program. Published 40+ peer-reviewed papers on adaptive cropping systems for sub-Saharan Africa.',
    expertise: ['Climate Risk', 'Water Management', 'Crop Adaptation'],
    photo: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function Instructors() {
  return (
    <section id="instructors" style={{ padding: '96px 24px', background: 'var(--cream)' }}>
      <div className="max-w-[1120px] mx-auto">
        <div className="reveal text-center max-w-[580px] mx-auto mb-14">
          <span className="section-label">The Faculty</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 3vw, 42px)',
            fontWeight: 800,
            color: 'var(--text-dark)',
            lineHeight: 1.15,
            marginBottom: 16,
          }}>
            Learn from those who've <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--green-800)' }}>done it</em>
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', lineHeight: 1.7 }}>
            Every Agrinova instructor brings decades of field experience — not just academic credentials.
          </p>
        </div>

        <div className="stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {instructors.map(inst => (
            <div key={inst.name}
              style={{
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                transition: 'all var(--transition)',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.boxShadow = 'var(--shadow-lg)';
                el.style.transform = 'translateY(-6px)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.boxShadow = 'none';
                el.style.transform = 'translateY(0)';
              }}
            >
              <div className="relative" style={{ aspectRatio: '1/1', overflow: 'hidden' }}>
                <img src={inst.photo} alt={inst.name}
                  className="w-full h-full object-cover transition-transform duration-500"
                  style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1.06)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1)')}
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(27,94,32,.5) 0%, transparent 60%)' }} />
              </div>
              <div style={{ padding: '20px 22px 22px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-dark)', marginBottom: 2 }}>
                  {inst.name}
                </div>
                <div style={{ fontSize: 13, color: 'var(--green-800)', fontWeight: 600, marginBottom: 12 }}>
                  {inst.title}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 16 }}>
                  {inst.bio}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {inst.expertise.map(tag => (
                    <span key={tag} style={{
                      fontSize: 11, fontWeight: 600, padding: '3px 10px',
                      borderRadius: 100, background: 'var(--green-50)',
                      color: 'var(--green-800)', border: '1px solid var(--green-100)',
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
