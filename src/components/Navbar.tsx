import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = ['About', 'Services', 'Portfolio', 'Process', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (section: string) => {
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div
        className={`mx-auto px-6 md:px-12 transition-all duration-500 ${
          scrolled
            ? 'glass rounded-2xl max-w-6xl mx-4 md:mx-auto'
            : 'max-w-7xl'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.02 }}
          >
            {/* Lantern icon */}
            <div className="relative">
              <svg width="28" height="36" viewBox="0 0 28 36" fill="none">
                <rect x="8" y="8" width="12" height="20" rx="3" fill="rgba(255,107,0,0.15)" stroke="#FF6B00" strokeWidth="1.5"/>
                <line x1="14" y1="0" x2="14" y2="8" stroke="#FF8C42" strokeWidth="1.5"/>
                <line x1="8" y1="18" x2="20" y2="18" stroke="#FF6B00" strokeWidth="1" opacity="0.5"/>
                <path d="M10 28 L14 34 L18 28" stroke="#FF8C42" strokeWidth="1.5" fill="none"/>
                <circle cx="14" cy="18" r="4" fill="rgba(255,180,0,0.6)"/>
                <path d="M7 10 L9 8 M21 10 L19 8" stroke="#FF8C42" strokeWidth="1"/>
              </svg>
              <div
                className="absolute inset-0 blur-md opacity-60"
                style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.8), transparent 70%)' }}
              />
            </div>
            <div>
              <span
                className="font-bold text-lg tracking-wider"
                style={{
                  background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                LANTERN GLOW
              </span>
            </div>
          </motion.div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-sm text-white/60 hover:text-orange-400 transition-colors duration-300 tracking-wide relative group"
                data-hover
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-orange-400 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollTo('contact')}
              className="px-6 py-2.5 rounded-full text-sm font-medium text-white relative overflow-hidden group"
              style={{
                background: 'linear-gradient(135deg, #FF6B00, #FF8C42)',
                boxShadow: '0 0 20px rgba(255,107,0,0.4)',
              }}
              data-hover
            >
              <span className="relative z-10">Book A Call</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            data-hover
          >
            <span className={`w-6 h-[1.5px] bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-4 h-[1.5px] bg-orange-400 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-[1.5px] bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mx-4 mt-2 glass rounded-2xl overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-left text-white/80 hover:text-orange-400 transition-colors text-lg font-medium"
                >
                  {link}
                </button>
              ))}
              <button
                onClick={() => scrollTo('contact')}
                className="mt-2 px-6 py-3 rounded-full text-sm font-medium text-white text-center"
                style={{ background: 'linear-gradient(135deg, #FF6B00, #FF8C42)' }}
              >
                Book A Call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
