import { useChannels } from '@/core/channels';
import type { NavContent } from '../data/nav.content';
import { tap } from './remoteFinish';

const CHEVRON = { back: 'M15 5l-7 7 7 7', forward: 'M9 5l7 7-7 7' } as const;

/**
 * Phones: two discreet white arrows on the edges, 50 px wide to tap, that change channel (the page
 * slides as with a swipe). They sit at mid-height and leave the rest of the edges to the page.
 */
export function SideArrows({ t }: { t: NavContent }) {
  const { step } = useChannels();
  const arrow = (way: 'back' | 'forward') => (
    <button
      type="button"
      aria-label={way === 'back' ? t.previous : t.next}
      onClick={() => {
        tap();
        step(way === 'back' ? -1 : 1);
      }}
      className={`pointer-events-auto grid h-28 w-[50px] place-items-center text-white/45 transition active:text-white/90 ${
        way === 'back' ? 'bg-gradient-to-r' : 'bg-gradient-to-l'
      } from-night/40 to-transparent`}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
        <path
          d={CHEVRON[way]}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );

  return (
    <div
      data-testid="side-arrows"
      className="pointer-events-none fixed inset-x-0 top-1/2 z-30 flex -translate-y-1/2 justify-between lg:hidden"
    >
      {arrow('back')}
      {arrow('forward')}
    </div>
  );
}
