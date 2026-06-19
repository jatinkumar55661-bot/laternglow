import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 100, suffix: 'M+', label: 'Views Generated', icon: '👁️' },
  { value: 500, suffix: '+', label: 'Projects Delivered', icon: '🎬' },
  { value: 98, suffix: '%', label: 'Client Satisfaction', icon: '⭐' },
  { value: 50, suffix: '+', label: 'Global Clients', icon: '🌍' },
];

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.floor(eased * target);
      setCount(start);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [active, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="stats" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, #050505, rgba(255,80,0,0.03) 50%, #050505)',
        }}
      />

      {/* Decorative lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, rgba(255,107,0,0.5) 0px, rgba(255,107,0,0.5) 1px, transparent 1px, transparent 80px)`,
        }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs text-orange-400 tracking-[0.4em] uppercase mb-4 block">The Numbers</span>
          <h2 className="text-4xl md:text-5xl font-bold">
            Impact That{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Speaks
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.15, duration: 0.8, type: 'spring', stiffness: 100 }}
              className="relative group"
            >
              {/* Glow on hover */}
              <div
                className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(135deg, rgba(255,107,0,0.3), transparent)' }}
              />

              <div
                className="relative glass rounded-2xl p-8 text-center border border-white/5 group-hover:border-orange-400/20 transition-all duration-500"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,107,0,0.05), rgba(5,5,5,0.8))',
                }}
              >
                <div className="text-3xl mb-4">{stat.icon}</div>

                <div
                  className="text-4xl md:text-5xl font-bold mb-2"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B00 0%, #FFD700 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 0 20px rgba(255,107,0,0.4))',
                  }}
                >
                  <CountUp target={stat.value} suffix={stat.suffix} active={isInView} />
                </div>

                <p className="text-white/40 text-sm">{stat.label}</p>

                {/* Decorative bar */}
                <motion.div
                  className="mt-4 h-[1px] mx-auto rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,107,0,0.6), transparent)',
                  }}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: '60%' } : {}}
                  transition={{ delay: 0.5 + i * 0.15, duration: 1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
