import { useReducedMotion } from 'framer-motion';

interface RevealOptions {
  /** Stagger delay in seconds. */
  delay?: number;
  /** Initial vertical offset in px. */
  y?: number;
}

/**
 * Scroll-reveal props for a `motion.*` element: fades and rises once when it enters the
 * viewport. With reduced motion it renders the final state immediately (no animation).
 */
export function useReveal() {
  const reduceMotion = useReducedMotion();

  return ({ delay = 0, y = 24 }: RevealOptions = {}) =>
    reduceMotion
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-80px' },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };
}
