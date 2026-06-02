import { useState, useEffect } from 'react';
import { Leaf, X, Menu } from 'lucide-react';

const links = [
  { label: 'Program', href: '#learn' },
  { label: 'Instructors', href: '#instructors' },
  { label: 'Outcomes', href: '#outcomes' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeAndScroll = (href: string) => {
    setMobileOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[999] px-6 transition-all duration-300"
        style={scrolled ? {
          background: 'rgba(255,254,249,.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: '0 1px 0 #D8E8D9',
        } : {}}
      >
        <div className="max-w-[1120px] mx-auto flex items-center justify-between h-[68px]"
          style={{ borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent' }}
        >
          <a href="#" className="flex items-center gap-2.5" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--green-800)' }}>
            <div className="flex items-center justify-center w-9 h-9 rounded-[10px]" style={{ background: 'var(--green-800)' }}>
              <Leaf size={18} color="#fff" />
            </div>
            Agrinova
          </a>

          <ul className="hidden md:flex items-center gap-8 list-none">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="text-sm font-medium transition-colors duration-300"
                  style={{ color: 'var(--text-mid)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--green-800)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-mid)')}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <a href="#pricing" className="btn btn-secondary text-sm py-2.5 px-5">Sign In</a>
            <a href="#pricing" className="btn btn-primary text-sm py-2.5 px-5">Enroll Now</a>
          </div>

          <button
            className="flex md:hidden flex-col gap-[5px] cursor-pointer p-1 bg-transparent border-none"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} color="var(--text-dark)" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[998] flex flex-col items-center justify-center gap-8"
          style={{ background: 'var(--warm-white)' }}>
          <button
            className="absolute top-6 right-7 bg-transparent border-none cursor-pointer text-2xl"
            onClick={() => setMobileOpen(false)}
            style={{ color: 'var(--text-mid)' }}
          >
            <X size={28} />
          </button>
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => closeAndScroll(l.href)}
              className="transition-colors duration-300"
              style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--text-dark)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--green-800)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-dark)')}
            >
              {l.label}
            </a>
          ))}
          <a href="#pricing" className="btn btn-primary mt-4" onClick={() => setMobileOpen(false)}>
            Enroll Now
          </a>
        </div>
      )}
    </>
  );
}
