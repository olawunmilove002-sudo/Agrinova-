const logos = [
  { name: 'FAO', abbr: 'FAO' },
  { name: 'Rabobank', abbr: 'Rabobank' },
  { name: 'Syngenta', abbr: 'Syngenta' },
  { name: 'John Deere', abbr: 'John Deere' },
  { name: 'CGIAR', abbr: 'CGIAR' },
  { name: 'World Bank', abbr: 'World Bank' },
];

export default function TrustBar() {
  return (
    <section style={{ padding: '40px 24px', background: '#fff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="max-w-[1120px] mx-auto">
        <div className="text-center mb-6" style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          Recognised & trusted by industry leaders
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {logos.map(l => (
            <div key={l.name}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                fontWeight: 800,
                color: 'var(--text-dark)',
                opacity: .35,
                letterSpacing: '.02em',
                transition: 'opacity var(--transition)',
                cursor: 'default',
                userSelect: 'none',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.opacity = '.7')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.opacity = '.35')}
            >
              {l.abbr}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
