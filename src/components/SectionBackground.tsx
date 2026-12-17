import { useReducedMotion } from 'framer-motion';
import { Blob, ParticleNetwork } from '@/components/HeroBackground';

export type BackgroundVariant = 'orbits' | 'grid' | 'beams' | 'aurora' | 'dots' | 'ripples' | 'network' | 'band';

const PRIMARY = 'hsl(var(--primary) / 0.09)';
const PRIMARY_STRONG = 'hsl(var(--primary) / 0.08)';

/** About: rings slowly orbiting the right side, each carrying a glowing dot. */
function Orbits() {
  const rings = [
    { size: 360, spin: 'bg-spin-slow', dot: 'bg-secondary' },
    { size: 560, spin: 'bg-spin-slow-reverse', dot: 'bg-primary' },
    { size: 780, spin: 'bg-spin-slow', dot: 'bg-warm' },
  ];
  return (
    <div className="absolute top-1/2 right-[-12%] -translate-y-1/2">
      {rings.map(({ size, spin, dot }) => (
        <div
          key={size}
          className="absolute top-1/2 left-1/2"
          style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
        >
          <div className={`relative w-full h-full rounded-full border border-primary/20 ${spin}`}>
            <span className={`absolute -top-1.5 left-1/2 w-3 h-3 rounded-full ${dot} shadow-[0_0_14px_3px_hsl(var(--primary)/0.4)]`} />
          </div>
        </div>
      ))}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-primary/12 blur-[100px]" />
    </div>
  );
}

/** Skills: a scrolling grid that fades out toward the edges. */
function Grid() {
  return (
    <>
      <div
        className="absolute inset-0 bg-grid-scroll"
        style={{
          backgroundImage: `linear-gradient(${PRIMARY} 1px, transparent 1px), linear-gradient(90deg, ${PRIMARY} 1px, transparent 1px)`,
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 100%)',
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-secondary/10 rounded-full blur-[120px]" />
    </>
  );
}

/** Experience: soft diagonal light beams sweeping across. */
function Beams() {
  const beams = [
    { left: '-20%', delay: '0s', width: '22%' },
    { left: '-20%', delay: '3s', width: '14%' },
    { left: '-20%', delay: '6s', width: '18%' },
  ];
  return (
    <div className="absolute inset-0">
      {beams.map((b, i) => (
        <div
          key={i}
          className="absolute -top-1/2 h-[200%] rotate-[22deg] blur-2xl bg-beam"
          style={{
            left: b.left,
            width: b.width,
            animationDelay: b.delay,
            background: `linear-gradient(90deg, transparent, ${PRIMARY_STRONG}, transparent)`,
          }}
        />
      ))}
    </div>
  );
}

/** Testimonials: a dot matrix that pulses and drifts. */
function Dots() {
  return (
    <>
      <div
        className="absolute inset-0 bg-dots-wave"
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--primary) / 0.35) 1.4px, transparent 1.4px)',
          backgroundSize: '30px 30px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)',
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/6 rounded-full blur-[120px]" />
    </>
  );
}

/** CTA: ripples expanding from the centre. */
function Ripples() {
  return (
    <div className="absolute top-1/2 left-1/2">
      {[0, 2, 4].map((delay) => (
        <span
          key={delay}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-primary/20 bg-ripple"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
      <span className="absolute -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-primary/12 blur-[100px]" />
    </div>
  );
}

/** Projects: drifting gradient blobs, positioned differently from the hero. */
function Aurora({ animated }: { animated: boolean }) {
  return (
    <>
      <Blob
        className="top-[-10%] right-[5%] w-[520px] h-[520px] bg-secondary/10 blur-[130px]"
        x={[0, -160, 60, 0]}
        y={[0, 90, 40, 0]}
        duration={14}
        animated={animated}
      />
      <Blob
        className="bottom-[-10%] left-[5%] w-[560px] h-[560px] bg-primary/10 blur-[130px]"
        x={[0, 180, -50, 0]}
        y={[0, -80, -120, 0]}
        duration={17}
        animated={animated}
      />
    </>
  );
}

interface SectionBackgroundProps {
  variant: BackgroundVariant;
}

/**
 * Animated backdrop for a page section. The parent section must have the
 * `isolate` class so this sits behind the content but above the section's own
 * background. Every variant sits on the shared top glow (the banded look); `band` is just that glow. Every variant uses the theme colours, and all of them are static
 * for users who prefer reduced motion.
 */
export default function SectionBackground({ variant }: SectionBackgroundProps) {
  const reduceMotion = useReducedMotion();
  const animated = !reduceMotion;

  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]"
      aria-hidden
    >
      {variant === 'orbits' && <Orbits />}
      {variant === 'grid' && <Grid />}
      {variant === 'beams' && <Beams />}
      {variant === 'dots' && <Dots />}
      {variant === 'ripples' && <Ripples />}
      {variant === 'aurora' && <Aurora animated={animated} />}
      {variant === 'network' && (
        <>
          <Aurora animated={animated} />
          {animated && <ParticleNetwork density={16000} intensity={0.35} />}
        </>
      )}
    </div>
  );
}
