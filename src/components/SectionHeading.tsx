import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  /** Terminal path shown in the prompt label, e.g. "about" renders `$ cd ~/about`. */
  prompt: string;
  /** Large serif title. A mint dot is appended automatically. */
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Shared section header: a mono terminal prompt with a blinking block cursor,
 * a large serif title ending in an accent dot and a muted subtitle.
 * Reveals on scroll (once); static with reduced motion.
 */
export default function SectionHeading({
  prompt,
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();
  const centered = align === 'center';

  const reveal = (delay: number) =>
    reduceMotion
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-80px' },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div className={cn('space-y-4', centered && 'text-center', className)}>
      <motion.p
        {...reveal(0)}
        className="font-mono text-sm text-primary/70 tracking-wide"
      >
        <span className="text-primary">$</span> cd ~/{prompt} <span className="cursor-block" aria-hidden />
      </motion.p>
      <motion.h2
        {...reveal(0.08)}
        className="font-display text-6xl md:text-8xl lg:text-[7rem] leading-[1] text-foreground"
      >
        {title}
        <span className="text-primary">.</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          {...reveal(0.16)}
          className={cn('text-lg md:text-xl text-muted-foreground max-w-3xl', centered && 'mx-auto')}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
