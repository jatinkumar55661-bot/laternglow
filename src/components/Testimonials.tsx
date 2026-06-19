import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Marcus Chen',
    role: 'YouTube Creator — 2M Subscribers',
    avatar: 'MC',
    text: "Lantern Glow completely transformed my channel. My watch time increased by 340% and I gained 800K subscribers in 6 months after switching to their editing team.",
    rating: 5,
    views: '4.2M views on latest video',
  },
  {
    name: 'Priya Sharma',
    role: 'CEO, TechBrand Startup',
    avatar: 'PS',
    text: "The commercial they edited for us went viral with 8 million organic views. Our conversion rate tripled. Best investment we made this year.",
    rating: 5,
    views: '8M+ organic views',
  },
  {
    name: 'James Wilson',
    role: 'Business Coach & Speaker',
    avatar: 'JW',
    text: "Working with Anikate and the Lantern Glow team is like having a Hollywood post-production studio on speed dial. Absolutely cinematic results.",
    rating: 5,
    views: '200K new subscribers',
  },
  {
    name: 'Sofia Martinez',
    role: 'E-Commerce Brand Founder',
    avatar: 'SM',
    text: "Our product ads have never looked so premium. The color grading, the pacing — it's exactly the luxury feel we were going for. Sales up 180%.",
    rating: 5,
    views: '3.6M reach on ads',
  },
  {
    name: 'David Kim',
    role: 'Digital Agency Owner',
    avatar: 'DK',
    text: "We send all our client video work to Lantern Glow. Consistent quality, fast turnaround, and they actually understand creative strategy. 10/10.",
    rating: 5,
    views: '500K+ across campaigns',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [paused]);

  const active = testimonials[activeIndex];

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs text-orange-400 tracking-[0.4em] uppercase mb-4 block">Client Love</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Clients{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Say
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Main featured testimonial */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="relative mb-12"
            >
              {/* Glow */}
              <div
                className="absolute -inset-4 rounded-3xl blur-2xl opacity-20"
                style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.5), transparent 70%)' }}
              />

              <div
                className="relative glass rounded-3xl p-10 md:p-14 border"
                style={{
                  borderColor: 'rgba(255,107,0,0.1)',
                  background: 'linear-gradient(135deg, rgba(255,107,0,0.04), rgba(5,5,5,0.9))',
                }}
              >
                {/* Quote mark */}
                <div
                  className="text-8xl font-serif leading-none mb-6 absolute top-6 left-10 opacity-20"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  "
                </div>

                <div className="relative z-10">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: active.rating }).map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>

                  <p className="text-xl md:text-2xl text-white/80 leading-relaxed mb-8 max-w-3xl">
                    "{active.text}"
                  </p>

                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-sm"
                        style={{
                          background: 'linear-gradient(135deg, rgba(255,107,0,0.3), rgba(255,200,0,0.2))',
                          border: '1px solid rgba(255,107,0,0.4)',
                          color: '#FF8C42',
                        }}
                      >
                        {active.avatar}
                      </div>
                      <div>
                        <div className="font-bold text-white">{active.name}</div>
                        <div className="text-sm text-white/40">{active.role}</div>
                      </div>
                    </div>
                    <div
                      className="px-4 py-2 rounded-full text-sm"
                      style={{
                        background: 'rgba(255,107,0,0.1)',
                        border: '1px solid rgba(255,107,0,0.2)',
                        color: '#FF8C42',
                      }}
                    >
                      📈 {active.views}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Thumbnails */}
          <div className="flex justify-center gap-4 flex-wrap">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
                  i === activeIndex
                    ? 'border-orange-400/50'
                    : 'border-white/5 hover:border-white/10'
                }`}
                style={{
                  background: i === activeIndex ? 'rgba(255,107,0,0.1)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${i === activeIndex ? 'rgba(255,107,0,0.4)' : 'rgba(255,255,255,0.05)'}`,
                }}
                data-hover
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: i === activeIndex
                      ? 'linear-gradient(135deg, #FF6B00, #FFD700)'
                      : 'rgba(255,255,255,0.1)',
                    color: i === activeIndex ? '#fff' : 'rgba(255,255,255,0.4)',
                  }}
                >
                  {t.avatar}
                </div>
                <span className={`text-sm hidden md:block ${i === activeIndex ? 'text-white' : 'text-white/30'}`}>
                  {t.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <motion.div
                key={i}
                className="h-1 rounded-full cursor-pointer"
                animate={{
                  width: i === activeIndex ? 24 : 6,
                  background: i === activeIndex ? '#FF6B00' : 'rgba(255,255,255,0.2)',
                }}
                transition={{ duration: 0.3 }}
                onClick={() => setActiveIndex(i)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
