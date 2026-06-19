import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const clients = [
  'CreatorX', 'BrandVault', 'NovaTech', 'PulseMedia', 'Vertex Studio',
  'Skyline Co', 'Reel Labs', 'VisualFirst', 'Storyframe', 'LumoCraft',
  'WaveForm', 'NextLevel', 'PixelRush', 'BlazeBrand', 'CineCore',
  'FluxAgency', 'PrimeVid', 'Momentiq', 'DepthFirst', 'CloudFrame',
];

// Duplicate for seamless loop
const allClients = [...clients, ...clients];

export default function ClientLogos() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, #050505, rgba(255,60,0,0.02) 50%, #050505)',
        }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-xs text-white/30 tracking-[0.4em] uppercase">Trusted By Creators & Brands Worldwide</span>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #050505, transparent)' }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #050505, transparent)' }}
        />

        <div className="marquee-track flex gap-8 w-max">
          {allClients.map((client, i) => (
            <motion.div
              key={`${client}-${i}`}
              className="flex-shrink-0 group cursor-pointer"
              whileHover={{ scale: 1.05 }}
              data-hover
            >
              <div
                className="px-8 py-4 rounded-full transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <span
                  className="text-sm font-semibold tracking-wider text-white/20 group-hover:text-orange-400 transition-colors duration-300"
                >
                  {client}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Second row reversed */}
      <div className="relative overflow-hidden mt-4">
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #050505, transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #050505, transparent)' }}
        />

        <div
          className="flex gap-8 w-max"
          style={{ animation: 'marquee 35s linear infinite reverse' }}
        >
          {allClients.map((client, i) => (
            <div
              key={`rev-${client}-${i}`}
              className="flex-shrink-0 group cursor-pointer"
            >
              <div
                className="px-8 py-4 rounded-full transition-all duration-300 group-hover:border-orange-400/30"
                style={{
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid rgba(255,255,255,0.03)',
                }}
              >
                <span className="text-xs font-medium tracking-widest text-white/10 group-hover:text-orange-400/50 transition-colors duration-300">
                  {client}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
