import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import Loader from './components/Loader';
import Cursor from './components/Cursor';
import ParticleField from './components/ParticleField';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import BeforeAfter from './components/BeforeAfter';
import Process from './components/Process';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import ClientLogos from './components/ClientLogos';
import WhyUs from './components/WhyUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SectionDivider from './components/SectionDivider';
import FloatingCTA from './components/FloatingCTA';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Prevent scroll during loading
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <div className="relative bg-[#050505] min-h-screen">
      {/* Custom cursor - desktop only */}
      <Cursor />

      {/* Loader */}
      <AnimatePresence>
        {loading && (
          <Loader onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main site */}
      {!loading && (
        <>
          <ParticleField />
          <Navbar />
          <FloatingCTA />
          <main>
            <Hero />
            <SectionDivider />
            <About />
            <SectionDivider />
            <Services />
            <SectionDivider />
            <Portfolio />
            <SectionDivider />
            <BeforeAfter />
            <SectionDivider />
            <Stats />
            <SectionDivider />
            <Process />
            <SectionDivider />
            <Testimonials />
            <SectionDivider />
            <ClientLogos />
            <SectionDivider />
            <WhyUs />
            <SectionDivider />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
