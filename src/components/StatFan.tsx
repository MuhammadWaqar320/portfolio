import { useState, useSyncExternalStore } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import CountUp from '@/components/CountUp';
import { cn } from '@/lib/utils';

import type { Stat } from '@/data/stats';

export type { Stat };

interface StatFanProps {
  stats: Stat[];
}

interface CardStyle {
  gradient: string;
  glow: string;
  rotate: number;
  arcY: number;
}

// Vivid colour per card (crimson, magenta, teal, violet), fading to near-black at the bottom. Cards stay dark in both themes (see `force-dark` below). Classes are static so Tailwind can see them.
// Rotation and arc offset: outer cards tilt more and sit lower.
const CARD_STYLES: CardStyle[] = [
  { gradient: 'from-[#d4213f] to-[#6e0c20]', glow: 'shadow-[#e11d48]/40 hover:shadow-[#e11d48]/70', rotate: -10, arcY: 26 },
  { gradient: 'from-[#b8187f] to-[#560c40]', glow: 'shadow-[#d11fa0]/40 hover:shadow-[#d11fa0]/70', rotate: -3, arcY: 4 },
  { gradient: 'from-[#0f93a6] to-[#08414c]', glow: 'shadow-[#14b8cc]/40 hover:shadow-[#14b8cc]/70', rotate: 3, arcY: 4 },
  { gradient: 'from-[#7d2fd6] to-[#37117a]', glow: 'shadow-[#8b3df0]/40 hover:shadow-[#8b3df0]/70', rotate: 10, arcY: 26 },
];

// Half-hidden ghost cards at each end of the fan (decorative, behind the first and last card).
const GHOSTS = [
  { rotate: -13, arcY: 40, side: 'left' },
  { rotate: 13, arcY: 40, side: 'right' },
] as const;

// Cards are ~64.3% of their own width apart (see width / overlap classes below), used to collapse them to the centre.
const STEP_PERCENT = 64.3;

const GRID_TEXTURE = {
  backgroundImage:
    'linear-gradient(hsl(var(--foreground) / 0.07) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground) / 0.07) 1px, transparent 1px)',
  backgroundSize: '14px 14px',
  maskImage: 'linear-gradient(to top, black, transparent)',
  WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
} as const;

const FAN_QUERY = '(min-width: 640px)';

function subscribeFan(callback: () => void) {
  const query = window.matchMedia(FAN_QUERY);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}

/** True from the `sm` breakpoint up, where the full fan fits. Below that the cards fall back to an untilted 2x2 grid. */
function useFanLayout() {
  return useSyncExternalStore(
    subscribeFan,
    () => window.matchMedia(FAN_QUERY).matches,
    () => true,
  );
}

export default function StatFan({ stats }: StatFanProps) {
  const reduceMotion = useReducedMotion();
  const isFan = useFanLayout();
  const [hovered, setHovered] = useState<number | null>(null);

  const variants: Variants = {
    hidden: (index: number) => ({
      opacity: 0,
      rotate: 0,
      scale: 0.92,
      x: isFan ? `${-(index - (stats.length - 1) / 2) * STEP_PERCENT}%` : 0,
      y: 40,
    }),
    show: (index: number) => {
      const style = CARD_STYLES[index % CARD_STYLES.length];
      return {
        opacity: 1,
        rotate: isFan ? style.rotate : 0,
        scale: 1,
        x: 0,
        y: isFan ? style.arcY : 0,
        transition: { type: 'spring', stiffness: 120, damping: 15, delay: 0.15 + index * 0.1 },
      };
    },
  };

  return (
    // The list owns the scroll trigger and the cards inherit its variant, so all four animate together. A trigger per card made the second row of the phone's 2x2 grid wait until it was scrolled into view.
    <motion.ul
      initial={reduceMotion ? false : 'hidden'}
      whileInView="show"
      animate={reduceMotion ? 'show' : undefined}
      viewport={{ once: true, margin: '-100px' }}
      className={cn(
        'mx-auto w-full max-w-[720px] list-none p-0',
        'grid grid-cols-2 gap-3 sm:flex sm:items-start sm:justify-center sm:gap-0 sm:pt-6 sm:pb-10',
      )}
    >
      <Ghost spec={GHOSTS[0]} reduceMotion={!!reduceMotion} />
      {stats.map((stat, index) => {
        const style = CARD_STYLES[index % CARD_STYLES.length];
        const isHovered = hovered === index;
        return (
          <motion.li
            key={stat.label}
            custom={index}
            variants={variants}
            whileHover={{
              rotate: 0,
              scale: 1.07,
              y: isFan ? style.arcY - 18 : -6,
              transition: { type: 'spring', stiffness: 300, damping: 20 },
            }}
            onHoverStart={() => setHovered(index)}
            onHoverEnd={() => setHovered(null)}
            style={{ zIndex: isHovered ? 30 : index + 1 }}
            className={cn('relative sm:w-[28%] sm:shrink-0', index === 0 ? 'sm:-ml-[20%]' : 'sm:-ml-[10%]')}
          >
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 4 + index * 0.6, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
              className={cn(
                'force-dark relative flex aspect-[5/4] flex-col overflow-hidden rounded-3xl border border-foreground/20 p-2 sm:aspect-[3/4.4]',
                'bg-gradient-to-b shadow-[0_0_28px_-6px] transition-shadow duration-300',
                style.gradient,
                style.glow,
              )}
            >
              {/* Fade to near-black toward the bottom */}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background/90" />
              {/* Faint grid texture in the lower part */}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2" style={GRID_TEXTURE} />

              <div className="relative flex flex-col items-center justify-center gap-1 rounded-2xl bg-background/60 px-3 py-4 text-center ring-1 ring-foreground/10 sm:py-6">
                <CountUp value={stat.value} className="font-display text-4xl text-foreground sm:text-3xl xl:text-4xl" />
                <span className="max-w-full text-xs font-medium leading-tight text-foreground/70">{stat.label}</span>
              </div>
            </motion.div>
          </motion.li>
        );
      })}
      <Ghost spec={GHOSTS[1]} reduceMotion={!!reduceMotion} />
    </motion.ul>
  );
}

/** Dim, tilted card peeking out from behind the first / last card (about half visible). Fan layout only. */
function Ghost({ spec, reduceMotion }: { spec: (typeof GHOSTS)[number]; reduceMotion: boolean }) {
  return (
    <motion.li
      aria-hidden="true"
      initial={reduceMotion ? false : { opacity: 0, rotate: 0, y: 60 }}
      whileInView={{ opacity: 1, rotate: spec.rotate, y: spec.arcY }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ type: 'spring', stiffness: 100, damping: 16, delay: 0.05 }}
      style={reduceMotion ? { zIndex: 0, rotate: spec.rotate, y: spec.arcY } : { zIndex: 0 }}
      className={cn(
        'pointer-events-none relative hidden w-[28%] shrink-0 sm:block',
        spec.side === 'right' && '-ml-[20%]',
      )}
    >
      <div className="relative aspect-[3/4.4] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#454d50] to-[#1b2124] p-2 opacity-30 dark:opacity-60">
        <div className="h-[42%] rounded-2xl bg-black/30 ring-1 ring-white/5" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2" style={GRID_TEXTURE} />
      </div>
    </motion.li>
  );
}
