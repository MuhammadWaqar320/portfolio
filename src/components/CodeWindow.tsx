import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CodeWindowProps {
  /** Variable name used in the snippet. */
  name: string;
  /** Plain string properties, rendered in order before the array properties. */
  fields: { key: string; value: string }[];
  /** Array properties rendered as `key: ['a', 'b']`. */
  lists: { key: string; values: string[] }[];
  fileName?: string;
  /** 3D perspective tilt on wide screens that flattens on hover. Flat on small screens and with reduced motion. */
  tilt?: boolean;
  className?: string;
}

const WIDE_QUERY = '(min-width: 1024px)';
function useWideScreen() {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(WIDE_QUERY);
      mq.addEventListener('change', notify);
      return () => mq.removeEventListener('change', notify);
    },
    () => window.matchMedia(WIDE_QUERY).matches,
    () => false,
  );
}

const Kw = ({ children }: { children: ReactNode }) => <span className="text-primary">{children}</span>;
const Str = ({ children }: { children: ReactNode }) => <span className="text-warm">{children}</span>;
const Punc = ({ children }: { children: ReactNode }) => <span className="text-muted-foreground">{children}</span>;
const Prop = ({ children }: { children: ReactNode }) => <span className="text-secondary">{children}</span>;

/**
 * Code-editor style card (traffic lights, file tab, line numbers, syntax
 * highlighting from theme tokens). Lines reveal one after another when the card
 * scrolls into view and end with a blinking block cursor. With reduced motion
 * everything is rendered immediately.
 */
export default function CodeWindow({ name, fields, lists, fileName = 'developer.ts', tilt = false, className }: CodeWindowProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const wide = useWideScreen();
  const tilted = tilt && wide && !reduceMotion;

  const lines: ReactNode[] = [
    <>
      <Kw>const</Kw> {name}
      <Punc>:</Punc> <span className="text-secondary">Developer</span> <Punc>=</Punc> <Punc>{'{'}</Punc>
    </>,
    ...fields.map(({ key, value }) => (
      <span className="pl-4" key={key}>
        <Prop>{key}</Prop>
        <Punc>:</Punc> <Str>'{value}'</Str>
        <Punc>,</Punc>
      </span>
    )),
    ...lists.map(({ key, values }) => (
      <span className="pl-4" key={key}>
        <Prop>{key}</Prop>
        <Punc>: [</Punc>
        {values.map((v, i) => (
          <span key={v}>
            <Str>'{v}'</Str>
            {i < values.length - 1 && <Punc>, </Punc>}
          </span>
        ))}
        <Punc>],</Punc>
      </span>
    )),
    <Punc>{'};'}</Punc>,
    '',
    <>
      <Kw>export default</Kw> {name}
      <Punc>;</Punc>
    </>,
  ];

  const [visible, setVisible] = useState(0);
  const total = lines.length;
  const shown = reduceMotion ? total : visible;

  useEffect(() => {
    if (reduceMotion || !inView || visible >= total) return;
    const id = window.setTimeout(() => setVisible((v) => v + 1), visible === 0 ? 500 : 230);
    return () => window.clearTimeout(id);
  }, [reduceMotion, inView, visible, total]);

  return (
    <div ref={ref} className={cn('force-dark', className)} style={tilted ? { perspective: 1600 } : undefined}>
    <motion.div
      initial={false}
      animate={tilted ? { rotateY: -9, rotateX: 4, rotateZ: -1.2 } : { rotateY: 0, rotateX: 0, rotateZ: 0 }}
      whileHover={tilted ? { rotateY: -2, rotateX: 1, rotateZ: 0, scale: 1.015 } : undefined}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8),0_0_60px_-30px_hsl(var(--primary)/0.35)]"
    >
      <div className="flex items-center gap-4 border-b border-border bg-background/40 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="rounded-[4px] bg-[#3178c6] px-1 py-px text-[9px] font-bold leading-none text-foreground">TS</span>
          {fileName}
        </div>
      </div>

      <div className="px-4 py-5 font-mono text-[12.5px] leading-7 text-foreground/90 sm:px-5 sm:text-[13.5px]">
        {lines.map((content, i) => (
          <div
            key={i}
            className={cn(
              'flex gap-4',
              !reduceMotion && 'transition-all duration-300',
              i < shown ? 'translate-x-0 opacity-100' : '-translate-x-1.5 opacity-0',
            )}
          >
            <span className="w-4 shrink-0 select-none text-right text-muted-foreground/50" aria-hidden>
              {i + 1}
            </span>
            <span className="min-w-0 whitespace-pre-wrap break-words">
              {content}
              {i === total - 1 && (
                <>
                  {' '}
                  <span className="cursor-block" aria-hidden />
                </>
              )}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
    </div>
  );
}
