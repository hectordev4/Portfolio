import { useEffect } from 'react';
import { useChannels } from '@/core/channels';
import { createWheelSwipe } from './wheelSwipe';

const SWIPE_MIN = 60;

function typingIn(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
  );
}

/**
 * Arrow keys and the TV-remote ChannelUp / ChannelDown keys change channel; so does a horizontal
 * swipe on a touch screen or with two fingers on a trackpad, unless it starts inside something that
 * scrolls sideways.
 */
export function useChannelControls() {
  const { step } = useChannels();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || typingIn(e.target)) return;
      if (e.key === 'ArrowRight' || e.key === 'ChannelUp') step(1);
      else if (e.key === 'ArrowLeft' || e.key === 'ChannelDown') step(-1);
    };

    let start: { x: number; y: number } | null = null;
    const onStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      const ignore = e.target instanceof Element && e.target.closest('[data-swipe-ignore], nav');
      start = touch && !ignore ? { x: touch.clientX, y: touch.clientY } : null;
    };
    const onEnd = (e: TouchEvent) => {
      const touch = e.changedTouches[0];
      if (!start || !touch) return;
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      start = null;
      if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    };

    const wheel = createWheelSwipe(step);

    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', wheel.onWheel, { passive: true });
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', wheel.onWheel);
      wheel.dispose();
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, [step]);
}
