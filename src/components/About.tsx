import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '100M+', label: 'Views Generated' },
  { value: '500+', label: 'Projects Done' },
  { value: '5+', label: 'Years Experience' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -12;
    const rotY = ((x - cx) / cx) * 12;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
  };

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* BG glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,107,0,0.04) 0%, transparent 70%)',
        }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              <span className="text-xs text-orange-400 tracking-[0.4em] uppercase mb-4 block">About Us</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
                We Don't Edit Videos.
                <br />
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  We Craft Experiences.
                </span>
              </h2>
              <p className="text-white/50 text-lg leading-relaxed mb-8 max-w-xl">
                Lantern Glow helps creators and businesses turn ordinary footage into
                extraordinary visual stories through cinematic editing, motion graphics,
                sound design, and creative storytelling.
              </p>
              <p className="text-white/40 leading-relaxed max-w-xl">
                We work with YouTubers, brands, startups, and agencies who understand
                that video isn't just content — it's the most powerful communication
                tool in the modern world.
              </p>

              {/* Mission statement */}
              <div
                className="mt-8 p-5 rounded-2xl"
                style={{
                  background: 'rgba(255,107,0,0.04)',
                  border: '1px solid rgba(255,107,0,0.1)',
                }}
              >
                <p className="text-orange-400/80 text-sm italic leading-relaxed">
                  "Every frame is an opportunity to tell a story that moves people. 
                  That's the Lantern Glow philosophy."
                </p>
                <p className="text-white/30 text-xs mt-2">— Anikate Chalana, Founder</p>
              </div>

              {/* Stats */}
              <div className="flex gap-12 mt-12">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
                  >
                    <div
                      className="text-3xl font-bold mb-1"
                      style={{
                        background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/40">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Founder Card */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="flex justify-center"
          >
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full max-w-sm transition-transform duration-200 cursor-pointer"
              style={{ transformStyle: 'preserve-3d' }}
              data-hover
            >
              {/* Glow */}
              <div
                className="absolute -inset-4 rounded-3xl blur-2xl opacity-30"
                style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.6), transparent 70%)' }}
              />

              {/* Card */}
              <div className="relative glass rounded-3xl p-8 border border-orange-400/10">
                {/* Avatar */}
                <div className="relative mb-6">
                  <div
                    className="w-24 h-24 rounded-2xl mx-auto flex items-center justify-center text-4xl font-bold"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,107,0,0.2), rgba(255,200,0,0.1))',
                      border: '1px solid rgba(255,107,0,0.3)',
                      boxShadow: '0 0 30px rgba(255,107,0,0.2)',
                    }}
                  >
                    <span
                      style={{
                        background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      AC
                    </span>
                  </div>
                  {/* Online indicator */}
                  <div className="absolute bottom-0 right-1/2 translate-x-8 translate-y-0 w-4 h-4 bg-green-400 rounded-full border-2 border-[#050505]" />
                </div>

                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-1">Anikate Chalana</h3>
                  <p className="text-orange-400/80 text-sm tracking-wider mb-6">Founder & Creative Director</p>

                  <div className="h-[1px] bg-white/5 mb-6" />

                  <p className="text-white/40 text-sm leading-relaxed mb-6">
                    Visionary editor with a passion for cinematic storytelling and
                    transforming brands through the power of video.
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {['Cinematic', 'Motion GFX', 'Color Grade', 'Sound'].map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs"
                        style={{
                          background: 'rgba(255,107,0,0.1)',
                          border: '1px solid rgba(255,107,0,0.2)',
                          color: '#FF8C42',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Floating badge */}
                <div
                  className="absolute -top-4 -right-4 glass-orange rounded-full px-3 py-1.5 flex items-center gap-1.5 float-anim"
                  style={{ border: '1px solid rgba(255,107,0,0.3)' }}
                >
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" />
                  <span className="text-xs text-orange-400 font-medium">Available</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
