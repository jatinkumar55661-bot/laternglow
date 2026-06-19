import { useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';

export default function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateSlider = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    updateSlider(e.clientX);
  }, [isDragging, updateSlider]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    updateSlider(e.touches[0].clientX);
  }, [updateSlider]);

  return (
    <section id="before-after" className="relative py-32 overflow-hidden">
      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs text-orange-400 tracking-[0.4em] uppercase mb-4 block">Transformation</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            See The{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Difference
            </span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Drag the slider to see the dramatic transformation from raw footage to cinematic masterpiece.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.9 }}
        >
          {/* Comparison Container */}
          <div
            ref={containerRef}
            className="relative aspect-video rounded-3xl overflow-hidden cursor-col-resize select-none"
            style={{
              boxShadow: '0 0 80px rgba(255,107,0,0.15)',
              border: '1px solid rgba(255,107,0,0.1)',
            }}
            onMouseMove={handleMouseMove}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
          >
            {/* After (right - full width) */}
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=90"
                alt="After editing"
                className="w-full h-full object-cover"
                style={{ filter: 'saturate(1.4) contrast(1.1)' }}
              />
              {/* Cinematic color grading overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to bottom, rgba(255,100,0,0.05), rgba(0,20,40,0.15))',
                  mixBlendMode: 'color',
                }}
              />
              {/* After label */}
              <div
                className="absolute bottom-6 right-6 px-4 py-2 rounded-xl text-sm font-bold"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,107,0,0.3), rgba(255,200,0,0.2))',
                  border: '1px solid rgba(255,107,0,0.5)',
                  backdropFilter: 'blur(10px)',
                  color: '#FF8C42',
                }}
              >
                ✨ After Editing
              </div>
            </div>

            {/* Before (left - clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=90"
                alt="Before editing"
                className="w-full h-full object-cover"
                style={{ filter: 'saturate(0.3) contrast(0.85) brightness(0.8)' }}
              />
              {/* Before label */}
              <div
                className="absolute bottom-6 left-6 px-4 py-2 rounded-xl text-sm font-bold glass border border-white/10 text-white/60"
              >
                📷 Before Editing
              </div>
            </div>

            {/* Slider line */}
            <div
              className="absolute top-0 bottom-0 w-[2px] z-10"
              style={{
                left: `${sliderPos}%`,
                background: 'linear-gradient(to bottom, transparent, #FF6B00, #FFD700, #FF6B00, transparent)',
                boxShadow: '0 0 20px rgba(255,107,0,0.8), 0 0 40px rgba(255,107,0,0.4)',
              }}
            />

            {/* Slider handle */}
            <div
              className="absolute top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full flex items-center justify-center -translate-x-1/2"
              style={{
                left: `${sliderPos}%`,
                background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                boxShadow: '0 0 30px rgba(255,107,0,0.8)',
                cursor: 'col-resize',
              }}
            >
              <div className="flex items-center gap-0.5">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15 18l-6-6 6-6"/>
                </svg>
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Labels below */}
          <div className="flex justify-between mt-4 px-2">
            <div className="text-sm text-white/30">Raw footage • Flat colors • No grading</div>
            <div className="text-sm text-orange-400/80">Cinematic grade • Enhanced • Storytelling</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
