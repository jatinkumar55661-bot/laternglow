import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    icon: '🎬',
    title: 'YouTube Video Editing',
    desc: 'Retention-optimized editing that keeps viewers glued to the screen from first second to last.',
    features: ['Retention Editing', 'Storytelling', 'Viral Pacing', 'B-Roll Integration'],
    color: '#FF6B00',
  },
  {
    icon: '📺',
    title: 'Commercial Ads',
    desc: 'High-converting ads that captivate audiences and drive real business results.',
    features: ['Product Ads', 'Brand Films', 'Performance Creatives', 'Social Ads'],
    color: '#FF4500',
  },
  {
    icon: '✨',
    title: 'Motion Graphics',
    desc: 'Stunning animated visuals that elevate your brand and communicate complex ideas instantly.',
    features: ['Logo Animations', 'Explainer Videos', 'Social Content', 'Kinetic Typography'],
    color: '#FFA500',
  },
  {
    icon: '📱',
    title: 'Short Form Content',
    desc: 'Scroll-stopping short-form content designed for maximum reach and engagement.',
    features: ['Instagram Reels', 'YouTube Shorts', 'TikTok Videos', 'Viral Hooks'],
    color: '#FF6B00',
  },
  {
    icon: '🎙️',
    title: 'Podcast Editing',
    desc: 'Professional multi-camera podcast edits with pristine audio and engaging visuals.',
    features: ['Multi-Camera Edits', 'Audio Cleanup', 'Social Clips', 'Captions'],
    color: '#FF4500',
  },
  {
    icon: '🎨',
    title: 'Color Grading',
    desc: 'Cinematic color treatment that creates a distinct, unforgettable visual identity.',
    features: ['Cinematic Looks', 'Brand Consistency', 'LUT Creation', 'Skin Tones'],
    color: '#FFA500',
  },
];

interface ServiceCardProps {
  service: typeof services[0];
  index: number;
  isInView: boolean;
}

function ServiceCard({ service, index, isInView }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setTilt({
      x: ((y - rect.height / 2) / rect.height) * -15,
      y: ((x - rect.width / 2) / rect.width) * 15,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${hovered ? 'translateY(-8px)' : ''}`,
        transition: hovered ? 'transform 0.1s ease' : 'transform 0.5s ease',
        transformStyle: 'preserve-3d',
      }}
      className="relative group cursor-pointer"
      data-hover
    >
      {/* Glow on hover */}
      <div
        className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg, ${service.color}40, transparent)` }}
      />

      <div
        className="relative h-full glass rounded-2xl p-8 border border-white/5 group-hover:border-orange-400/20 transition-all duration-500"
        style={{
          background: hovered
            ? `linear-gradient(135deg, rgba(255,107,0,0.08), rgba(5,5,5,0.8))`
            : 'rgba(255,255,255,0.03)',
          boxShadow: hovered ? `0 20px 60px rgba(255,107,0,0.15)` : 'none',
        }}
      >
        {/* Icon */}
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-6 transition-all duration-300"
          style={{
            background: hovered ? `linear-gradient(135deg, ${service.color}30, ${service.color}10)` : 'rgba(255,255,255,0.05)',
            border: `1px solid ${hovered ? service.color + '40' : 'rgba(255,255,255,0.08)'}`,
            boxShadow: hovered ? `0 0 20px ${service.color}30` : 'none',
          }}
        >
          {service.icon}
        </div>

        <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
        <p className="text-white/40 text-sm leading-relaxed mb-6">{service.desc}</p>

        {/* Features */}
        <ul className="space-y-2">
          {service.features.map(feature => (
            <li key={feature} className="flex items-center gap-2.5 text-sm text-white/50">
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-300"
                style={{ background: hovered ? service.color : 'rgba(255,255,255,0.3)' }}
              />
              {feature}
            </li>
          ))}
        </ul>

        {/* Arrow */}
        <div
          className={`mt-6 flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
            hovered ? 'text-orange-400' : 'text-white/20'
          }`}
        >
          <span>Explore</span>
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${hovered ? 'translate-x-1' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,107,0,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,0,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs text-orange-400 tracking-[0.4em] uppercase mb-4 block">What We Do</span>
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
              Services
            </span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Everything you need to dominate the digital landscape with premium video content.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
