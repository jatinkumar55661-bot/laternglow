import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We dive deep into your brand, audience, and goals to understand exactly what your video needs to achieve.',
    icon: '🔍',
  },
  {
    num: '02',
    title: 'Strategy',
    desc: 'We craft a detailed creative strategy — from pacing and structure to visual style and sound design.',
    icon: '🎯',
  },
  {
    num: '03',
    title: 'Editing',
    desc: 'Our editors work their magic, combining technical precision with creative storytelling.',
    icon: '✂️',
  },
  {
    num: '04',
    title: 'Review',
    desc: "You receive a preview and provide feedback. We revise until it's exactly what you envisioned.",
    icon: '👁',
  },
  {
    num: '05',
    title: 'Delivery',
    desc: 'Final files delivered in all required formats, ready for publishing across every platform.',
    icon: '🚀',
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="process" className="relative py-32 overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,107,0,0.03) 0%, transparent 70%)',
        }}
      />

      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs text-orange-400 tracking-[0.4em] uppercase mb-4 block">How It Works</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Process
            </span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            A streamlined workflow designed to deliver exceptional results, every time.
          </p>
        </motion.div>

        {/* Timeline - Desktop: horizontal, Mobile: vertical */}
        <div className="hidden lg:block">
          {/* Horizontal connecting line */}
          <div className="relative flex items-start gap-0">
            {steps.map((step, i) => (
              <div key={step.num} className="flex-1 relative">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <motion.div
                    className="absolute top-8 left-1/2 w-full h-[1px] z-0"
                    style={{
                      background: 'linear-gradient(90deg, rgba(255,107,0,0.6), rgba(255,200,0,0.3))',
                    }}
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.2, duration: 0.6, ease: 'easeInOut' }}
                  />
                )}

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.15, duration: 0.7 }}
                  className="relative z-10 flex flex-col items-center text-center px-4"
                >
                  {/* Step number circle */}
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6 relative"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,107,0,0.2), rgba(255,200,0,0.1))',
                      border: '1px solid rgba(255,107,0,0.4)',
                      boxShadow: '0 0 30px rgba(255,107,0,0.2)',
                    }}
                  >
                    <span className="text-2xl">{step.icon}</span>
                    <div
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                      style={{ background: 'linear-gradient(135deg, #FF6B00, #FFD700)' }}
                    >
                      {step.num.replace('0', '')}
                    </div>
                  </div>

                  <div
                    className="text-xs font-bold mb-2 tracking-wider"
                    style={{
                      background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {step.num}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="lg:hidden space-y-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="flex gap-6 relative"
            >
              {/* Vertical line */}
              {i < steps.length - 1 && (
                <div
                  className="absolute left-7 top-16 bottom-0 w-[1px]"
                  style={{
                    background: 'linear-gradient(to bottom, rgba(255,107,0,0.5), rgba(255,107,0,0.1))',
                  }}
                />
              )}

              {/* Circle */}
              <div className="flex-shrink-0">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center relative"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,107,0,0.2), rgba(255,200,0,0.1))',
                    border: '1px solid rgba(255,107,0,0.4)',
                    boxShadow: '0 0 20px rgba(255,107,0,0.2)',
                  }}
                >
                  <span className="text-xl">{step.icon}</span>
                </div>
              </div>

              {/* Content */}
              <div className="pb-12">
                <div
                  className="text-xs font-bold mb-1 tracking-wider"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
