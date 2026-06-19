import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';

function ScrambleText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let frame = 0;
    const totalFrames = text.length * 4;

    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (frame >= totalFrames) {
          setDisplayed(text);
          setDone(true);
          clearInterval(interval);
          return;
        }
        const revealedCount = Math.floor(frame / 4);
        let result = text.slice(0, revealedCount);
        for (let i = revealedCount; i < text.length; i++) {
          result += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        setDisplayed(result);
        frame++;
      }, 40);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <span className="scramble-text">
      {done ? text : (displayed || text.replace(/./g, '█'))}
    </span>
  );
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const lanternRef = useRef({ rotX: 0, rotY: 0, targetRotX: 0, targetRotY: 0 });
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener('resize', setSize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Particles
    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; alpha: number; maxLife: number; life: number;
      hue: number;
    }[] = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.1 + Math.random() * 0.5),
        size: 0.5 + Math.random() * 2,
        alpha: Math.random(),
        maxLife: 200 + Math.random() * 300,
        life: Math.random() * 400,
        hue: 20 + Math.random() * 40,
      });
    }

    let time = 0;

    function drawLantern(cx: number, cy: number, rotX: number, rotY: number, t: number) {
      if (!ctx) return;

      const scale = 1 + Math.sin(t * 0.02) * 0.02;
      const offsetX = rotY * 15;
      const offsetY = rotX * 8;
      const lx = cx + offsetX;
      const ly = cy + offsetY;

      // Glow halo
      const glowR = 200 * scale;
      const glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, glowR);
      glow.addColorStop(0, `rgba(255, 140, 0, 0.25)`);
      glow.addColorStop(0.4, `rgba(255, 80, 0, 0.08)`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(lx, ly, glowR, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      // Light beam downward
      const beamGrad = ctx.createLinearGradient(lx, ly + 40, lx, ly + 300);
      beamGrad.addColorStop(0, `rgba(255, 150, 0, 0.12)`);
      beamGrad.addColorStop(1, 'rgba(255, 100, 0, 0)');
      ctx.beginPath();
      ctx.moveTo(lx - 30, ly + 40);
      ctx.lineTo(lx - 80, ly + 300);
      ctx.lineTo(lx + 80, ly + 300);
      ctx.lineTo(lx + 30, ly + 40);
      ctx.fillStyle = beamGrad;
      ctx.fill();

      // Lantern body dimensions
      const bw = 52 * scale;
      const bh = 80 * scale;
      const bx = lx - bw / 2;
      const by = ly - bh / 2;

      // Glass body with perspective skew based on mouse
      const skewX = rotY * 5;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(Math.sin(t * 0.015) * 0.04);
      ctx.translate(-lx, -ly);

      // Shadow/depth
      ctx.shadowBlur = 40;
      ctx.shadowColor = 'rgba(255, 100, 0, 0.8)';

      // Body gradient
      const bodyGrad = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
      bodyGrad.addColorStop(0, `rgba(255, 220, 80, 0.9)`);
      bodyGrad.addColorStop(0.3, `rgba(255, 140, 20, 0.95)`);
      bodyGrad.addColorStop(0.7, `rgba(255, 80, 0, 0.9)`);
      bodyGrad.addColorStop(1, `rgba(200, 50, 0, 0.85)`);

      ctx.beginPath();
      ctx.roundRect(bx + skewX * 0.3, by, bw - skewX * 0.6, bh, 8);
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      ctx.shadowBlur = 0;

      // Glass reflection
      const reflGrad = ctx.createLinearGradient(bx, by, bx + bw * 0.4, by + bh);
      reflGrad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
      reflGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.beginPath();
      ctx.roundRect(bx + skewX * 0.3, by, bw * 0.4, bh, [8, 0, 0, 8]);
      ctx.fillStyle = reflGrad;
      ctx.fill();

      // Frame lines
      ctx.strokeStyle = `rgba(255, 200, 60, 0.6)`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx + skewX * 0.3, by, bw - skewX * 0.6, bh, 8);
      ctx.stroke();

      // Vertical bars
      const segments = 4;
      for (let i = 1; i < segments; i++) {
        const bxi = bx + (bw / segments) * i + skewX * 0.3;
        ctx.beginPath();
        ctx.moveTo(bxi, by + 6);
        ctx.lineTo(bxi, by + bh - 6);
        ctx.strokeStyle = `rgba(255, 180, 40, 0.3)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Middle bar
      ctx.beginPath();
      ctx.moveTo(bx + skewX * 0.3 + 4, ly);
      ctx.lineTo(bx + bw - skewX * 0.6 - 4, ly);
      ctx.strokeStyle = `rgba(255, 180, 40, 0.4)`;
      ctx.stroke();

      // Top cap
      ctx.beginPath();
      ctx.moveTo(bx + skewX * 0.3 - 5, by);
      ctx.lineTo(lx, by - 16);
      ctx.lineTo(bx + bw - skewX * 0.6 + 5, by);
      ctx.strokeStyle = `rgba(255, 200, 60, 0.8)`;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = `rgba(255, 180, 40, 0.3)`;
      ctx.fill();

      // Bottom cap
      ctx.beginPath();
      ctx.moveTo(bx + skewX * 0.3 - 5, by + bh);
      ctx.lineTo(lx, by + bh + 16);
      ctx.lineTo(bx + bw - skewX * 0.6 + 5, by + bh);
      ctx.strokeStyle = `rgba(255, 200, 60, 0.8)`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Chain/hook
      ctx.beginPath();
      ctx.moveTo(lx, by - 16);
      ctx.lineTo(lx, by - 50);
      ctx.strokeStyle = `rgba(200, 160, 80, 0.7)`;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Flame inner glow
      const flicker = 0.8 + Math.sin(t * 0.3) * 0.2;
      const flameGrad = ctx.createRadialGradient(lx, ly, 0, lx, ly, 20 * flicker);
      flameGrad.addColorStop(0, `rgba(255, 255, 200, ${0.9 * flicker})`);
      flameGrad.addColorStop(0.4, `rgba(255, 200, 0, ${0.7 * flicker})`);
      flameGrad.addColorStop(1, 'rgba(255, 100, 0, 0)');
      ctx.beginPath();
      ctx.arc(lx, ly, 20 * flicker, 0, Math.PI * 2);
      ctx.fillStyle = flameGrad;
      ctx.fill();

      ctx.restore();
    }

    function draw() {
      if (!ctx || !canvas) return;

      // Clear
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Vignette background
      const vignette = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width * 0.8
      );
      vignette.addColorStop(0, 'rgba(10, 5, 0, 0)');
      vignette.addColorStop(1, 'rgba(5, 5, 5, 0.7)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update lantern rotation
      const lr = lanternRef.current;
      lr.targetRotX = mouseRef.current.y * 0.3;
      lr.targetRotY = mouseRef.current.x * 0.3;
      lr.rotX += (lr.targetRotX - lr.rotX) * 0.05;
      lr.rotY += (lr.targetRotY - lr.rotY) * 0.05;

      // Particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        if (p.y < -10 || p.life > p.maxLife) {
          p.x = Math.random() * canvas.width;
          p.y = canvas.height + 10;
          p.life = 0;
          p.vy = -(0.1 + Math.random() * 0.5);
          p.vx = (Math.random() - 0.5) * 0.3;
        }

        const progress = p.life / p.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.6;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${alpha})`;
        ctx.fill();
      });

      // Draw lantern
      drawLantern(
        canvas.width / 2,
        canvas.height * 0.38,
        lr.rotX,
        lr.rotY,
        time
      );

      // Fog at bottom
      const fog = ctx.createLinearGradient(0, canvas.height * 0.6, 0, canvas.height);
      fog.addColorStop(0, 'rgba(5, 5, 5, 0)');
      fog.addColorStop(1, 'rgba(5, 5, 5, 0.95)');
      ctx.fillStyle = fog;
      ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);

      time++;
      animRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', setSize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* 3D Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Overlay gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgba(5,5,5,0.3) 0%, transparent 30%, transparent 60%, rgba(5,5,5,1) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-32">
        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-3 glass px-5 py-2.5 rounded-full"
        >
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
          <span className="text-sm text-orange-400/80 tracking-[0.2em] uppercase">
            Premium Video Editing Agency
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-6 leading-none"
        >
          <div
            className="block"
            style={{
              background: 'linear-gradient(135deg, #FF6B00 0%, #FF8C42 40%, #FFD700 70%, #FF6B00 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 40px rgba(255,107,0,0.5))',
            }}
          >
            <ScrambleText text="LANTERN" delay={800} />
          </div>
          <div
            className="block text-white"
            style={{ textShadow: '0 0 60px rgba(255,107,0,0.2)' }}
          >
            <ScrambleText text="GLOW" delay={1200} />
          </div>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Transforming Raw Footage Into{' '}
          <span className="text-orange-400">Cinematic Stories</span>
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,107,0,0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 rounded-full font-semibold text-white relative overflow-hidden group magnetic-btn"
            style={{
              background: 'linear-gradient(135deg, #FF6B00, #FF8C42)',
              boxShadow: '0 0 30px rgba(255,107,0,0.4)',
            }}
            data-hover
          >
            <span className="relative z-10 flex items-center gap-2">
              Book A Call
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>

          <motion.button
            onClick={scrollToPortfolio}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 rounded-full font-semibold glass border border-white/10 hover:border-orange-400/50 text-white transition-all duration-300 group magnetic-btn flex items-center gap-2"
            data-hover
          >
            <span className="w-5 h-5 rounded-full border border-orange-400 flex items-center justify-center">
              <svg className="w-3 h-3 text-orange-400 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </span>
            View Portfolio
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 scroll-indicator"
      >
        <span className="text-xs text-white/30 tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-orange-400/60 to-transparent" />
      </motion.div>
    </section>
  );
}
