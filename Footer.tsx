import { Leaf, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const footerLinks = [
  {
    heading: 'Program',
    links: ['Curriculum', 'Instructors', 'Live Workshops', 'Certifications'],
  },
  {
    heading: 'Company',
    links: ['About Us', 'Careers', 'Press & Media', 'Partners'],
  },
  {
    heading: 'Resources',
    links: ['Blog', 'Podcast', 'Research Library', 'Case Studies'],
  },
  {
    heading: 'Support',
    links: ['Help Centre', 'Community Forum', 'Contact Us', 'Privacy Policy'],
  },
];

const socials = [
  { icon: <Twitter size={18} />, label: 'Twitter' },
  { icon: <Linkedin size={18} />, label: 'LinkedIn' },
  { icon: <Instagram size={18} />, label: 'Instagram' },
  { icon: <Youtube size={18} />, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--text-dark)', padding: '64px 24px 32px', borderTop: '1px solid rgba(255,255,255,.06)' }}>
      <div className="max-w-[1120px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12" style={{ borderBottom: '1px solid rgba(255,255,255,.08)' }}>
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-4" style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: '#fff' }}>
              <div className="flex items-center justify-center w-9 h-9 rounded-[10px]" style={{ background: 'var(--green-800)' }}>
                <Leaf size={18} color="#fff" />
              </div>
              Agrinova
            </a>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,.45)', lineHeight: 1.7, maxWidth: 200, marginBottom: 20 }}>
              Building the next generation of agricultural leaders worldwide.
            </p>
            <div className="flex gap-3">
              {socials.map(s => (
                <a key={s.label} href="#" aria-label={s.label}
                  className="flex items-center justify-center rounded-lg transition-all"
                  style={{ width: 36, height: 36, background: 'rgba(255,255,255,.07)', color: 'rgba(255,255,255,.5)', borderRadius: 8 }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'var(--green-800)';
                    el.style.color = '#fff';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'rgba(255,255,255,.07)';
                    el.style.color = 'rgba(255,255,255,.5)';
                  }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map(group => (
            <div key={group.heading}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,.35)', marginBottom: 16 }}>
                {group.heading}
              </div>
              <ul className="flex flex-col gap-2.5 list-none">
                {group.links.map(l => (
                  <li key={l}>
                    <a href="#" style={{ fontSize: 14, color: 'rgba(255,255,255,.55)', transition: 'color var(--transition)' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,.55)')}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,.3)' }}>
            © 2026 Agrinova Education Ltd. All rights reserved.
          </div>
          <div className="flex gap-6">
            {['Terms of Service', 'Privacy Policy', 'Cookie Policy'].map(l => (
              <a key={l} href="#" style={{ fontSize: 13, color: 'rgba(255,255,255,.3)', transition: 'color var(--transition)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,.7)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,.3)')}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
