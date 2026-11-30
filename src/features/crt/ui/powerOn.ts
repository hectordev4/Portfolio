/**
 * The TV switches on every time it is shown (on arrival and whenever the visitor comes back to the
 * home channel), except with reduced motion.
 */
export function shouldPowerOn(): boolean {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}
