const KEY = 'tv-powered-on';

/**
 * True only the first time the TV is shown in this visit, and never with reduced motion:
 * coming back to the home channel shouldn't switch the TV on again.
 */
export function shouldPowerOn(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    if (sessionStorage.getItem(KEY)) return false;
    sessionStorage.setItem(KEY, '1');
  } catch {
    /* no storage: play it, once per page load at worst */
  }
  return true;
}
