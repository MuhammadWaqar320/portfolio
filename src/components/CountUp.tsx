import { useEffect, useRef } from 'react';
import { animate, useInView, useMotionValue, useReducedMotion } from 'framer-motion';

interface CountUpProps {
  /** Display value such as "5+", "15k+" or "100%". The leading integer is animated, the rest is kept as suffix. */
  value: string;
  duration?: number;
  className?: string;
}

const VALUE_PATTERN = /^(\d+)(.*)$/;

/**
 * Counts the leading integer of `value` from 0 to its target when scrolled into view.
 * The text node is updated directly (no React re-render per frame).
 * With reduced motion, or a value without a leading integer, the final text is rendered as-is.
 */
export default function CountUp({ value, duration = 1.6, className }: CountUpProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const progress = useMotionValue(0);

  const match = VALUE_PATTERN.exec(value);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const shouldAnimate = match !== null && !reduceMotion;

  useEffect(() => {
    if (!shouldAnimate) return;
    const unsubscribe = progress.on('change', (latest) => {
      if (ref.current) ref.current.textContent = `${Math.round(latest)}${suffix}`;
    });
    return unsubscribe;
  }, [progress, suffix, shouldAnimate]);

  useEffect(() => {
    if (!shouldAnimate || !inView) return;
    const controls = animate(progress, target, { duration, ease: 'easeOut' });
    return () => controls.stop();
  }, [inView, shouldAnimate, progress, target, duration]);

  return (
    <span className={className} aria-label={value}>
      <span ref={ref} aria-hidden="true">
        {shouldAnimate ? `0${suffix}` : value}
      </span>
    </span>
  );
}
