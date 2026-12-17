import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const LINK_DISTANCE = 150;
const MAX_PARTICLES = 110;

/** Reads an HSL triplet theme variable (e.g. "150 45% 72%") from :root. */
function themeColor(variable: string, fallback: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}

interface ParticleNetworkProps {
  /** Pixels of area per particle: lower = denser. */
  density?: number;
  /** Multiplier for line and dot opacity. */
  intensity?: number;
}

export function ParticleNetwork({ density = 12000, intensity = 1 }: ParticleNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !parent || !ctx) return;

    // Colours follow the active theme; re-read when next-themes flips the class on <html>.
    let primary = themeColor('--primary', '150 45% 72%');
    let secondary = themeColor('--secondary', '165 38% 60%');
    const readColors = () => {
      primary = themeColor('--primary', '150 45% 72%');
      secondary = themeColor('--secondary', '165 38% 60%');
    };
    const themeObserver = new MutationObserver(readColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let running = false;
    let inView = true;

    const spawn = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 1.8 + 1,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(MAX_PARTICLES, Math.round((width * height) / density));
      particles = Array.from({ length: count }, spawn);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DISTANCE) {
            ctx.strokeStyle = `hsl(${primary} / ${(1 - dist / LINK_DISTANCE) * 0.6 * intensity})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.fillStyle = `hsl(${secondary} / ${Math.min(1, 0.95 * intensity)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    // Only animate while the hero is on screen and the tab is visible.
    const sync = () => {
      const shouldRun = inView && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        frame = requestAnimationFrame(draw);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    intersectionObserver.observe(parent);
    document.addEventListener('visibilitychange', sync);
    sync();

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [density, intensity]);

  return <canvas ref={canvasRef} className="absolute inset-0" aria-hidden />;
}

interface BlobProps {
  className: string;
  x: number[];
  y: number[];
  duration: number;
  animated: boolean;
}

export function Blob({ className, x, y, duration, animated }: BlobProps) {
  return (
    <motion.div
      className={`absolute rounded-full dark:mix-blend-screen ${className}`}
      animate={animated ? { x, y, scale: [1, 1.25, 0.9, 1] } : undefined}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

/**
 * Editorial hero backdrop built from the theme colours: faint mint aurora
 * glows, a fine masked grid, slow drifting horizontal bands (like a soft green
 * horizon) and a very light particle network. Static (no motion, no canvas)
 * with reduced motion.
 */
export default function HeroBackground() {
  const reduceMotion = useReducedMotion();
  const animated = !reduceMotion;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
      aria-hidden
    >
      {/* Fine grid fading out toward the edges. */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--foreground) / 0.035) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground) / 0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 25%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 25%, black 20%, transparent 100%)',
        }}
      />

      <Blob
        className="top-[-10%] left-[-5%] w-[620px] h-[620px] bg-primary/15 blur-[140px]"
        x={[0, 120, -60, 0]}
        y={[0, 70, 110, 0]}
        duration={20}
        animated={animated}
      />
      <Blob
        className="top-[20%] right-[-8%] w-[520px] h-[520px] bg-secondary/10 blur-[130px]"
        x={[0, -110, 50, 0]}
        y={[0, -80, -30, 0]}
        duration={24}
        animated={animated}
      />

      {/* Slow drifting horizontal bands: the soft green horizon. */}
      <div className="absolute inset-x-[-20%] top-[58%] h-40 bg-band-drift-slow">
        <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.14),transparent_70%)] blur-2xl" />
      </div>
      <div className="absolute inset-x-[-20%] top-[78%] h-52 bg-band-drift">
        <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.10),transparent_70%)] blur-3xl" />
      </div>

      {animated && <ParticleNetwork density={26000} intensity={0.3} />}

      {/* Fade into the next section. */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
