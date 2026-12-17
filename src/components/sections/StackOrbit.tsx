import { useRef } from 'react';
import { motion, useAnimationFrame, useReducedMotion } from 'framer-motion';
import { MonogramMark } from '@/components/Monogram';
import SectionBackground from '@/components/SectionBackground';
import { useIsMobile } from '@/hooks/use-mobile';
import { ICON_COLORS, ICON_COLORS_OFFICIAL, ICON_MAP } from '@/data/skillIcons';
import { cn } from '@/lib/utils';
import '@/styles/sections.css';

/**
 * "Whole stack" showcase: two rows of technology icons feed glowing lines into a
 * central orb (the monogram) while smaller icons orbit it on elliptical rings.
 *
 * All geometry lives in one normalised coordinate system (width = 100 units) so
 * the SVG, the HTML icon tiles and the orbit maths stay aligned at any size.
 * Icons are the ones already used in the skills data (see `data/skillIcons.ts`).
 */

const TOP_ROW = ['SiReact', 'SiNextdotjs', 'SiTypescript', 'SiAngular', 'SiNodedotjs', 'SiNestjs', 'SiTailwindcss'];
const BOTTOM_ROW = ['SiPostgresql', 'SiMongodb', 'SiDocker', 'SiFirebase', 'SiRedux', 'SiGraphql'];
const ORBIT_ICONS = ['SiPython', 'SiJavascript', 'SiGit', 'SiGithub', 'SiJira', 'SiCypress', 'SiSass', 'SiPrisma', 'SiRedis'];

/** Brand colour per theme: official colour on light surfaces, the dark-surface variant (light replacements for near-black brands) on dark ones. */
const COLOR_CLASS = '[color:var(--icon-light)] dark:[color:var(--icon-dark)]';
function iconColorVars(id: string): React.CSSProperties {
  return {
    '--icon-light': ICON_COLORS_OFFICIAL[id] ?? 'currentColor',
    '--icon-dark': ICON_COLORS[id] ?? 'currentColor',
  } as React.CSSProperties;
}

interface Layout {
  h: number;
  row1: { y: number; size: number; gap: number; count: number };
  row2: { y: number; size: number; gap: number; count: number };
  orb: { y: number; size: number };
  ring: { cy: number; rx: number[]; ry: number[]; iconSize: number };
}

const DESKTOP: Layout = {
  h: 64,
  row1: { y: 7, size: 6, gap: 8.4, count: 7 },
  row2: { y: 17, size: 5, gap: 8.4, count: 6 },
  orb: { y: 46, size: 16 },
  ring: { cy: 51, rx: [26, 32, 38], ry: [10, 12, 14], iconSize: 3.4 },
};

const MOBILE: Layout = {
  h: 104,
  row1: { y: 9, size: 13, gap: 18, count: 5 },
  row2: { y: 28, size: 11, gap: 18, count: 4 },
  orb: { y: 70, size: 28 },
  ring: { cy: 76, rx: [34, 41, 48], ry: [10, 12, 14], iconSize: 8 },
};

interface Pt {
  x: number;
  y: number;
}

function rowPoints(count: number, gap: number, y: number): Pt[] {
  return Array.from({ length: count }, (_, i) => ({ x: 50 + (i - (count - 1) / 2) * gap, y }));
}

function IconTile({
  id,
  x,
  y,
  size,
  h,
  className,
  delay = 0,
  float = true,
}: {
  id: string;
  x: number;
  y: number;
  size: number;
  h: number;
  className?: string;
  delay?: number;
  float?: boolean;
}) {
  const Icon = ICON_MAP[id];
  if (!Icon) return null;
  return (
    <div
      className="absolute"
      style={{ left: `${x}%`, top: `${(y / h) * 100}%`, width: `${size}%`, transform: 'translate(-50%, -50%)' }}
    >
      <motion.div
        animate={float ? { y: [0, -4, 0] } : undefined}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
        className={cn(
          'flex aspect-square w-full items-center justify-center rounded-full border border-border bg-card/90 shadow-[0_4px_18px_-6px_hsl(var(--shadow,0_0%_0%)/0.5)] backdrop-blur-sm',
          COLOR_CLASS,
          className,
        )}
        style={{ ...iconColorVars(id), fontSize: 'clamp(11px, 2.1vw, 22px)' }}
        title={id.replace(/^Si/, '')}
      >
        <Icon aria-hidden />
      </motion.div>
    </div>
  );
}

/** Small icon travelling around an elliptical ring; position is written straight to the DOM each frame. */
function OrbitIcon({
  id,
  cx,
  cy,
  rx,
  ry,
  size,
  h,
  phase,
  speed,
  animated,
}: {
  id: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  size: number;
  h: number;
  phase: number;
  speed: number;
  animated: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = ICON_MAP[id];

  const place = (angle: number) => {
    const el = ref.current;
    if (!el) return;
    const x = cx + rx * Math.cos(angle);
    const y = cy + ry * Math.sin(angle);
    const depth = (Math.sin(angle) + 1) / 2; // 0 = far side, 1 = near side
    el.style.left = `${x}%`;
    el.style.top = `${(y / h) * 100}%`;
    el.style.opacity = String(0.3 + depth * 0.6);
    el.style.transform = `translate(-50%, -50%) scale(${0.75 + depth * 0.4})`;
  };

  useAnimationFrame((t) => {
    if (animated) place(phase + (t / 1000) * speed);
  });

  if (!Icon) return null;
  return (
    <div
      ref={(node) => {
        (ref as { current: HTMLDivElement | null }).current = node;
        if (node && !animated) place(phase);
      }}
      className={cn(
        'absolute flex aspect-square items-center justify-center rounded-full border border-border/70 bg-card/80',
        COLOR_CLASS,
      )}
      style={{ ...iconColorVars(id), width: `${size}%`, fontSize: 'clamp(8px, 1.3vw, 14px)' }}
      aria-hidden
    >
      <Icon />
    </div>
  );
}

export default function StackOrbit() {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const animated = !reduceMotion;
  const L = isMobile ? MOBILE : DESKTOP;

  const top = rowPoints(L.row1.count, L.row1.gap, L.row1.y);
  const bottom = rowPoints(L.row2.count, L.row2.gap, L.row2.y);
  const orbTop = L.orb.y - L.orb.size / 2;
  const topIds = TOP_ROW.slice(0, L.row1.count);
  const bottomIds = BOTTOM_ROW.slice(0, L.row2.count);

  const linePath = (p: Pt, size: number) => {
    const sy = p.y + size / 2;
    const dy = orbTop - sy;
    return `M ${p.x} ${sy} C ${p.x} ${sy + dy * 0.55}, ${50 + (p.x - 50) * 0.18} ${orbTop - dy * 0.3}, 50 ${orbTop}`;
  };

  const lines = [
    ...top.map((p) => ({ d: linePath(p, L.row1.size), x: p.x })),
    ...bottom.map((p) => ({ d: linePath(p, L.row2.size), x: p.x })),
  ];

  return (
    <section id="stack" className="relative isolate py-10 md:py-14">
      <SectionBackground variant="band" />
      <div className="mx-auto w-full max-w-[1740px] px-6 md:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-display text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
            One engineer across the <span className="italic text-primary">whole stack</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground md:text-lg">
            Web, mobile and GenAI products, from the interface to the infrastructure behind it.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="relative mx-auto mt-10 w-full max-w-[980px] md:mt-14"
          style={{ aspectRatio: `100 / ${L.h}` }}
        >
          {/* Lines, orbit rings and orb glow */}
          <svg viewBox={`0 0 100 ${L.h}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <defs>
              <linearGradient id="stack-ring" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="hsl(var(--primary))" stopOpacity="0.05" />
                <stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0.7" />
              </linearGradient>
              <radialGradient id="stack-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="hsl(var(--primary))" stopOpacity="0.55" />
                <stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="50" cy={L.orb.y} r={L.orb.size * 1.5} fill="url(#stack-glow)" className={animated ? 'stack-glow' : undefined} />

            {L.ring.rx.map((rx, i) => (
              <ellipse
                key={rx}
                cx="50"
                cy={L.ring.cy}
                rx={rx}
                ry={L.ring.ry[i]}
                fill="none"
                stroke="url(#stack-ring)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {lines.map((line, i) => (
              <g key={i}>
                <path d={line.d} fill="none" className="stroke-foreground/15" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                {animated && (
                  <path
                    d={line.d}
                    pathLength={100}
                    fill="none"
                    className="stack-pulse stroke-primary"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    style={{ animationDelay: `${(i % 7) * 0.45}s` }}
                  />
                )}
              </g>
            ))}
          </svg>

          {/* Technology icons feeding the orb */}
          {top.map((p, i) => (
            <IconTile key={topIds[i]} id={topIds[i]} x={p.x} y={p.y} size={L.row1.size} h={L.h} delay={i * 0.25} float={animated} />
          ))}
          {bottom.map((p, i) => (
            <IconTile
              key={bottomIds[i]}
              id={bottomIds[i]}
              x={p.x}
              y={p.y}
              size={L.row2.size}
              h={L.h}
              delay={i * 0.3 + 0.4}
              float={animated}
              className="opacity-80"
            />
          ))}

          {/* Orbiting icons */}
          {L.ring.rx.flatMap((rx, ringIndex) =>
            [0, 1, 2].map((n) => (
              <OrbitIcon
                key={`${ringIndex}-${n}`}
                id={ORBIT_ICONS[ringIndex * 3 + n]}
                cx={50}
                cy={L.ring.cy}
                rx={rx}
                ry={L.ring.ry[ringIndex]}
                size={L.ring.iconSize}
                h={L.h}
                phase={(n / 3) * Math.PI * 2 + ringIndex * 0.9}
                speed={(ringIndex % 2 === 0 ? 1 : -1) * (0.22 + ringIndex * 0.05)}
                animated={animated}
              />
            )),
          )}

          {/* Central orb: always dark, like the navbar logo tile */}
          <div
            className="force-dark absolute"
            style={{
              left: '50%',
              top: `${(L.orb.y / L.h) * 100}%`,
              width: `${L.orb.size}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div className="relative aspect-square w-full">
              {animated && <span className="stack-ping absolute inset-0 rounded-full border border-primary/50" />}
              <div className="absolute inset-0 flex items-center justify-center rounded-full border border-primary/40 bg-card p-[18%] shadow-[0_0_60px_-4px_hsl(var(--primary)/0.55)]">
                <MonogramMark />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
