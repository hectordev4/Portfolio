/** How far (px) two fingers must travel sideways on a trackpad to change channel. */
export const WHEEL_SWIPE_MIN = 110;
/** A gesture ends after this long (ms) with no wheel events; trackpads keep sending momentum until then. */
export const WHEEL_QUIET_MS = 220;

const LINE_PX = 16;
/** Momentum has nearly faded below this (px per event)... */
const FADED_PX = 6;
/** ...so a jump of this much means the fingers started a new swipe. */
const RISE_PX = 2;

/** True when the event starts inside something that scrolls sideways, or asks swipes to leave it alone. */
function insideSideScroller(target: EventTarget | null): boolean {
  let el = target instanceof Element ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    if (el.hasAttribute('data-swipe-ignore')) return true;
    if (el instanceof HTMLElement) {
      const { overflowX } = getComputedStyle(el);
      if ((overflowX === 'auto' || overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 1)
        return true;
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Turns a sideways two-finger swipe on a trackpad into one channel change. Vertical scrolling,
 * pinch-zoom and anything that starts inside a sideways scroller (the Design steps, for example)
 * are left alone, and one gesture, momentum included, changes channel only once; a new swipe
 * that starts while the last one's momentum is still fading counts as new.
 */
export function createWheelSwipe(step: (delta: 1 | -1) => void) {
  let travel = 0;
  // 'free' until the gesture is decided; then it belongs to a channel change or to a scroller
  let owner: 'free' | 'done' | 'scroller' = 'free';
  let quiet: ReturnType<typeof setTimeout> | undefined;
  // Momentum only fades; fingers back on the trackpad make the deltas grow again
  let lastAbs = 0;

  const onWheel = (e: WheelEvent) => {
    clearTimeout(quiet);
    quiet = setTimeout(() => {
      travel = 0;
      owner = 'free';
    }, WHEEL_QUIET_MS);

    if (e.ctrlKey) return;
    const scale = e.deltaMode === 1 ? LINE_PX : 1;
    const dx = e.deltaX * scale;
    const dy = e.deltaY * scale;

    const abs = Math.abs(dx);
    const newSwipe = owner === 'done' && lastAbs < FADED_PX && abs > lastAbs + RISE_PX;
    lastAbs = abs;
    if (newSwipe) {
      owner = 'free';
      travel = 0;
    }
    if (owner !== 'free') return;

    if (Math.abs(dx) <= Math.abs(dy)) {
      travel = 0;
      return;
    }
    if (insideSideScroller(e.target)) {
      owner = 'scroller';
      return;
    }
    travel += dx;
    if (Math.abs(travel) >= WHEEL_SWIPE_MIN) {
      owner = 'done';
      // Fingers moving left push the page left: the next channel comes in from the right
      step(travel > 0 ? 1 : -1);
    }
  };

  return { onWheel, dispose: () => clearTimeout(quiet) };
}
