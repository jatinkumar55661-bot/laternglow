import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'The Brand Story',
    category: 'Commercial Ad',
    client: 'TechStartup Co.',
    desc: 'A cinematic brand film that increased conversions by 340% and drove massive social engagement.',
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    views: '2.4M',
    duration: '2:30',
    tags: ['Brand Film', 'Cinematic', 'Color Grade'],
  },
  {
    id: 2,
    title: 'Creator Vlog Series',
    category: 'YouTube Editing',
    client: 'LifestyleCreator',
    desc: 'A 12-episode YouTube series that took the channel from 10K to 500K subscribers in 6 months.',
    thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80',
    views: '8.2M',
    duration: '18:45',
    tags: ['YouTube', 'Vlog', 'Retention Edit'],
  },
  {
    id: 3,
    title: 'Product Launch Reel',
    category: 'Short Form',
    client: 'E-Commerce Brand',
    desc: 'A 45-second product reel that went viral with 4M organic views across platforms.',
    thumbnail: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80',
    views: '4.1M',
    duration: '0:45',
    tags: ['Reels', 'Product', 'Viral'],
  },
  {
    id: 4,
    title: 'Documentary Short',
    category: 'Motion Graphics',
    client: 'NonProfit Org',
    desc: 'Award-winning documentary short with stunning motion graphics and color narrative.',
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80',
    views: '1.8M',
    duration: '12:00',
    tags: ['Documentary', 'Motion GFX', 'Award'],
  },
  {
    id: 5,
    title: 'Podcast Masterclass',
    category: 'Podcast Editing',
    client: 'BusinessCoach Pro',
    desc: 'Full podcast editing suite with viral short clips that drove 200K new subscribers.',
    thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&q=80',
    views: '3.6M',
    duration: '45:20',
    tags: ['Podcast', 'Multi-Cam', 'Audio'],
  },
  {
    id: 6,
    title: 'Cinematic Brand Film',
    category: 'Color Grading',
    client: 'Luxury Fashion Brand',
    desc: 'Ultra-premium brand identity film with Hollywood-level color treatment and sound design.',
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    views: '920K',
    duration: '3:15',
    tags: ['Color Grade', 'Luxury', 'Fashion'],
  },
];

interface ProjectModalProps {
  project: typeof projects[0] | null;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 modal-backdrop"
      style={{ background: 'rgba(5,5,5,0.92)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="glass rounded-3xl overflow-hidden max-w-3xl w-full border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Thumbnail */}
        <div className="relative aspect-video">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

          {/* Play button */}
          <button
            className="absolute inset-0 flex items-center justify-center"
            data-hover
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(255,107,0,0.2)',
                border: '2px solid rgba(255,107,0,0.6)',
                boxShadow: '0 0 40px rgba(255,107,0,0.4)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <svg className="w-8 h-8 text-orange-400 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </button>

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white transition-colors"
            data-hover
          >
            ✕
          </button>

          {/* Duration badge */}
          <div className="absolute bottom-4 right-4 glass px-3 py-1 rounded-full text-xs text-white/70">
            {project.duration}
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-xs text-orange-400 tracking-wider uppercase mb-2 block">{project.category}</span>
              <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              <p className="text-white/40 text-sm mt-1">Client: {project.client}</p>
            </div>
            <div className="text-right">
              <div
                className="text-2xl font-bold"
                style={{
                  background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {project.views}
              </div>
              <div className="text-xs text-white/30">views generated</div>
            </div>
          </div>

          <p className="text-white/50 leading-relaxed mb-6">{project.desc}</p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map(tag => (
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
      </motion.div>
    </motion.div>
  );
}

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="portfolio" className="relative py-32 overflow-hidden">
      {/* Orange line separator */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-orange-400/30 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs text-orange-400 tracking-[0.4em] uppercase mb-4 block">Our Work</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Featured{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Projects
            </span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Stories we've crafted. Results we've delivered. Impact we've made.
          </p>
        </motion.div>

        {/* Netflix-style grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="video-card group cursor-pointer rounded-2xl overflow-hidden relative"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedProject(project)}
              data-hover
              style={{
                boxShadow: hoveredId === project.id ? '0 30px 60px rgba(255,107,0,0.2)' : '0 10px 30px rgba(0,0,0,0.3)',
              }}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0 transition-all duration-500"
                  style={{
                    background: hoveredId === project.id
                      ? 'linear-gradient(to top, rgba(5,5,5,1) 0%, rgba(5,5,5,0.4) 60%, transparent 100%)'
                      : 'linear-gradient(to top, rgba(5,5,5,0.8) 0%, rgba(5,5,5,0.2) 70%, transparent 100%)',
                  }}
                />

                {/* Category badge */}
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: 'rgba(255,107,0,0.2)',
                    border: '1px solid rgba(255,107,0,0.4)',
                    color: '#FF8C42',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  {project.category}
                </div>

                {/* Duration */}
                <div className="absolute top-4 right-4 glass px-2 py-1 rounded text-xs text-white/60">
                  {project.duration}
                </div>

                {/* Play button on hover */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: hoveredId === project.id ? 1 : 0,
                    scale: hoveredId === project.id ? 1 : 0.8,
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{
                      background: 'rgba(255,107,0,0.2)',
                      border: '2px solid rgba(255,107,0,0.6)',
                      boxShadow: '0 0 30px rgba(255,107,0,0.4)',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    <svg className="w-6 h-6 text-orange-400 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </motion.div>
              </div>

              {/* Info */}
              <div
                className="p-5"
                style={{
                  background: 'linear-gradient(135deg, rgba(20,10,0,0.95), rgba(10,5,0,0.98))',
                  borderTop: '1px solid rgba(255,107,0,0.1)',
                }}
              >
                <h3 className="font-bold text-white mb-1">{project.title}</h3>
                <p className="text-sm text-white/40 mb-3">{project.client}</p>

                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {project.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-sm font-bold text-orange-400">{project.views} views</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center mt-16"
        >
          <button
            className="px-10 py-4 rounded-full glass border border-orange-400/30 text-orange-400 hover:bg-orange-400/10 transition-all duration-300 font-medium"
            data-hover
          >
            View All Projects →
          </button>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
