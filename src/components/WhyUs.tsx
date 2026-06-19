import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const features = [
  {
    icon: '⚡',
    title: 'Fast Turnaround',
    desc: '48-72 hour delivery on most projects. Because your content schedule waits for no one.',
  },
  {
    icon: '🎬',
    title: 'Cinematic Quality',
    desc: 'Hollywood-grade editing techniques applied to every project, regardless of size.',
  },
  {
    icon: '🔄',
    title: 'Unlimited Revisions',
    desc: "We don't stop until it's perfect. Your satisfaction is guaranteed.",
  },
  {
    icon: '👤',
    title: 'Dedicated Editor',
    desc: 'A dedicated editor who understands your brand, style, and voice deeply.',
  },
  {
    icon: '📊',
    title: 'Creative Strategy',
    desc: 'We think beyond editing — we craft strategies that maximize views and conversions.',
  },
  {
    icon: '🔥',
    title: 'Viral Techniques',
    desc: 'Data-backed editing techniques proven to increase retention, shares, and growth.',
  },
];

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="why-us" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none blur-3xl opacity-5"
        style={{ background: 'radial-gradient(circle, #FF6B00, transparent)' }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs text-orange-400 tracking-[0.4em] uppercase mb-4 block">The Advantage</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              Why Top Creators
              <br />
              Choose{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Us
              </span>
            </h2>
            <p className="text-white/40 leading-relaxed mb-10 text-lg max-w-lg">
              We're not just editors. We're growth partners who live and breathe video, 
              storytelling, and creative excellence.
            </p>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,107,0,0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 rounded-full font-semibold text-white"
              style={{
                background: 'linear-gradient(135deg, #FF6B00, #FF8C42)',
                boxShadow: '0 0 30px rgba(255,107,0,0.3)',
              }}
              data-hover
            >
              Start Your Project →
            </motion.button>
          </motion.div>

          {/* Right: Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="relative group cursor-pointer"
                data-hover
              >
                <div
                  className="relative p-6 rounded-2xl transition-all duration-400 border"
                  style={{
                    background: hovered === i
                      ? 'linear-gradient(135deg, rgba(255,107,0,0.1), rgba(5,5,5,0.9))'
                      : 'rgba(255,255,255,0.02)',
                    borderColor: hovered === i ? 'rgba(255,107,0,0.3)' : 'rgba(255,255,255,0.05)',
                    transform: hovered === i ? 'translateY(-4px)' : 'translateY(0)',
                    boxShadow: hovered === i ? '0 20px 40px rgba(255,107,0,0.1)' : 'none',
                  }}
                >
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h3 className="text-sm font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>

                  {/* Active indicator */}
                  <motion.div
                    className="absolute bottom-0 left-6 right-6 h-[1px] rounded-full"
                    animate={{
                      background: hovered === i
                        ? 'linear-gradient(90deg, #FF6B00, #FFD700)'
                        : 'rgba(255,255,255,0)',
                      opacity: hovered === i ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
