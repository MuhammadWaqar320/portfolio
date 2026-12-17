import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TypewriterProps {
  items: string[];
  /** Delay between typed characters, in milliseconds. */
  typeSpeed?: number;
  /** Delay between deleted characters, in milliseconds. */
  deleteSpeed?: number;
  /** How long a fully typed item stays visible, in milliseconds. */
  pause?: number;
  className?: string;
}

/**
 * Types each item out character by character, holds it, deletes it, then moves
 * on to the next one. With reduced motion enabled it shows the first item as
 * plain static text.
 */
export default function Typewriter({
  items,
  typeSpeed = 70,
  deleteSpeed = 35,
  pause = 1600,
  className,
}: TypewriterProps) {
  const reduceMotion = useReducedMotion();
  const [itemIndex, setItemIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const current = items[itemIndex] ?? '';
  const animate = !reduceMotion && items.length > 0;

  useEffect(() => {
    if (!animate) return;

    let delay: number;
    let next: () => void;

    if (!isDeleting && charCount < current.length) {
      delay = typeSpeed;
      next = () => setCharCount((c) => c + 1);
    } else if (!isDeleting) {
      // Fully typed: hold, then start deleting.
      delay = pause;
      next = () => setIsDeleting(true);
    } else if (charCount > 0) {
      delay = deleteSpeed;
      next = () => setCharCount((c) => c - 1);
    } else {
      // Fully deleted: move to the next item.
      delay = 350;
      next = () => {
        setIsDeleting(false);
        setItemIndex((i) => (i + 1) % items.length);
      };
    }

    const id = window.setTimeout(next, delay);
    return () => window.clearTimeout(id);
  }, [animate, charCount, isDeleting, current, items.length, typeSpeed, deleteSpeed, pause]);

  if (!animate) {
    return <span className={className}>{items[0]}</span>;
  }

  return (
    <span className={className}>
      {/* Screen readers get the full list once instead of every keystroke. */}
      <span className="sr-only">{items.join(', ')}</span>
      <span aria-hidden>
        {current.slice(0, charCount)}
        <span className="cursor-block ml-1" />
      </span>
    </span>
  );
}
