/** Height of the floating navbar plus breathing room, used as scroll offset. */
const SCROLL_OFFSET = 96;

/** Smooth-scrolls to the element matching `hash` (e.g. "#about"), leaving room for the navbar. */
export function scrollToHash(hash: string) {
  const target = document.querySelector(hash);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}
