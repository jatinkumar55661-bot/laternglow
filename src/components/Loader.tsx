import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let time = 0;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number; life: number }[] = [];

    function spawnParticle() {
      const cx = canvas!.width / 2;
      const cy = canvas!.height / 2;
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.5 + Math.random() * 2;
      particles.push({
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        size: 1 + Math.random() * 2,
        alpha: 1,
        life: 60 + Math.random() * 60,
      });
    }

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Background
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const glowIntensity = Math.min(time / 60, 1);

      // Volumetric light cone
      if (glowIntensity > 0.2) {
        const gradient = ctx.createRadialGradient(cx, cy - 20, 0, cx, cy, 300);
        gradient.addColorStop(0, `rgba(255, 107, 0, ${0.15 * glowIntensity})`);
        gradient.addColorStop(0.5, `rgba(255, 107, 0, ${0.05 * glowIntensity})`);
        gradient.addColorStop(1, 'rgba(255, 107, 0, 0)');
        ctx.beginPath();
        ctx.arc(cx, cy, 300, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      // Lantern body
      const lanternH = 80;
      const lanternW = 50;
      const lx = cx - lanternW / 2;
      const ly = cy - lanternH / 2;

      // Top chain/hook
      ctx.beginPath();
      ctx.moveTo(cx, ly - 30);
      ctx.lineTo(cx, ly);
      ctx.strokeStyle = `rgba(200, 160, 80, ${glowIntensity})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Lantern frame
      const frameGrad = ctx.createLinearGradient(lx, ly, lx + lanternW, ly + lanternH);
      frameGrad.addColorStop(0, `rgba(255, 180, 60, ${0.8 * glowIntensity})`);
      frameGrad.addColorStop(0.5, `rgba(255, 120, 20, ${0.9 * glowIntensity})`);
      frameGrad.addColorStop(1, `rgba(200, 80, 0, ${0.8 * glowIntensity})`);

      // Glass panels
      ctx.beginPath();
      ctx.roundRect(lx, ly, lanternW, lanternH, 6);
      const innerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, lanternW);
      innerGlow.addColorStop(0, `rgba(255, 200, 80, ${0.9 * glowIntensity})`);
      innerGlow.addColorStop(0.5, `rgba(255, 120, 0, ${0.6 * glowIntensity})`);
      innerGlow.addColorStop(1, `rgba(255, 60, 0, ${0.3 * glowIntensity})`);
      ctx.fillStyle = innerGlow;
      ctx.fill();

      // Frame outline
      ctx.strokeStyle = frameGrad;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Vertical bars
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(lx + (lanternW / 4) * i, ly);
        ctx.lineTo(lx + (lanternW / 4) * i, ly + lanternH);
        ctx.strokeStyle = `rgba(255, 160, 40, ${0.4 * glowIntensity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Horizontal bar
      ctx.beginPath();
      ctx.moveTo(lx, cy);
      ctx.lineTo(lx + lanternW, cy);
      ctx.strokeStyle = `rgba(255, 160, 40, ${0.4 * glowIntensity})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Bottom cap
      ctx.beginPath();
      ctx.moveTo(cx - 15, ly + lanternH);
      ctx.lineTo(cx, ly + lanternH + 15);
      ctx.lineTo(cx + 15, ly + lanternH);
      ctx.strokeStyle = `rgba(200, 140, 40, ${glowIntensity})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Top cap
      ctx.beginPath();
      ctx.moveTo(cx - 20, ly);
      ctx.lineTo(cx, ly - 10);
      ctx.lineTo(cx + 20, ly);
      ctx.strokeStyle = `rgba(200, 140, 40, ${glowIntensity})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Particles
      if (time > 30 && time % 3 === 0) spawnParticle();
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        p.alpha = p.life / 120;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, ${140 + Math.random() * 60}, 0, ${p.alpha * glowIntensity})`;
        ctx.fill();
      }

      // Flicker effect
      if (time > 40) {
        const flicker = 0.95 + Math.sin(time * 0.3) * 0.05;
        ctx.globalAlpha = flicker;
      }

      ctx.globalAlpha = 1;
      time++;
    }

    function loop() {
      draw();
      animFrameRef.current = requestAnimationFrame(loop);
    }
    loop();

    // Progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    // Phase transitions
    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 1500);
    const t3 = setTimeout(() => setPhase(3), 2500);
    const t4 = setTimeout(() => {
      cancelAnimationFrame(animFrameRef.current);
      onComplete();
    }, 3500);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      clearInterval(interval);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#050505]"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 text-center">
        {/* Logo reveal */}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="mb-8"
            >
              <motion.h1
                className="text-4xl md:text-6xl font-bold tracking-[0.3em] uppercase"
                style={{
                  background: 'linear-gradient(135deg, #FF6B00 0%, #FF8C42 50%, #FFD700 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: 'none',
                  filter: 'drop-shadow(0 0 30px rgba(255,107,0,0.6))',
                }}
              >
                LANTERN GLOW
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-sm tracking-[0.5em] text-orange-400/60 mt-3 uppercase"
              >
                Premium Video Editing
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress bar */}
        <div className="w-48 md:w-64 mx-auto">
          <div className="h-[1px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #FF6B00, #FFD700)',
                width: `${progress}%`,
                boxShadow: '0 0 10px rgba(255,107,0,0.8)',
              }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <p className="text-white/20 text-xs mt-3 tracking-widest">
            {progress < 100 ? 'IGNITING...' : 'READY'}
          </p>
        </div>
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, #050505 100%)',
        }}
      />
    </motion.div>
  );
}
