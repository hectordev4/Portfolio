import { channelNumber, useChannels } from '@/core/channels';
import { PROFILE } from '@/shared/data/profile';
import type { NavContent } from '../data/nav.content';

/**
 * Like a TV's on-screen display: the channel number and name light up for a moment on every
 * switch (and when the TV turns on). On every channel but home (where the TV shows it), desktop
 * keeps "./hectordev4" top right as a link to GitHub. Screen readers hear the new channel.
 */
export function ChannelOsd({ t }: { t: NavContent }) {
  const { ids, current } = useChannels();
  const label = `CH ${channelNumber(current, ids)} ${t.channels[current]}`;

  return (
    <>
      <div className="pointer-events-none fixed top-6 right-6 z-50 hidden text-right font-mono lg:block">
        {current !== 'home' && (
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            title="GitHub"
            className="crt-glow pointer-events-auto text-sm text-phosphor hover:underline"
          >
            ./{PROFILE.handle}
          </a>
        )}
        <p key={current} aria-hidden="true" className="crt-osd crt-glow mt-2 text-3xl text-phosphor">
          {label.toUpperCase()}
        </p>
      </div>
      <p
        key={current}
        aria-hidden="true"
        className="crt-osd crt-glow pointer-events-none fixed top-[calc(4.5rem+env(safe-area-inset-top))] left-4 z-50 font-mono text-2xl text-phosphor lg:hidden"
      >
        CH {channelNumber(current, ids)}
      </p>
      <p className="sr-only" aria-live="polite">
        {label}
      </p>
    </>
  );
}
