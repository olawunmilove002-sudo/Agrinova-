import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Problem from './components/Problem';
import Learn from './components/Learn';
import CaseStudies from './components/CaseStudies';
import Instructors from './components/Instructors';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );

    const targets = document.querySelectorAll('.reveal, .stagger');
    targets.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useScrollReveal();

  return (
    <div style={{ fontFamily: 'var(--font-body)', background: 'var(--warm-white)', color: 'var(--text-dark)', overflowX: 'hidden' }}>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Problem />
        <Learn />
        <CaseStudies />
        <Instructors />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
