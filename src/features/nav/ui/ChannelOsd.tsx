import { channelNumber, useChannels } from '@/core/channels';
import { PROFILE } from '@/shared/data/profile';
import type { NavContent } from '../data/nav.content';

/**
 * Like a TV's on-screen display: the channel number and name light up for a moment on every
 * switch (and when the TV turns on). "./hectordev4" stays top right on desktop. Screen readers
 * hear the new channel.
 */
export function ChannelOsd({ t }: { t: NavContent }) {
  const { ids, current } = useChannels();
  const label = `CH ${channelNumber(current, ids)} ${t.channels[current]}`;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-6 right-6 z-50 hidden text-right font-mono lg:block"
      >
        <p className="crt-glow text-sm text-phosphor">./{PROFILE.handle}</p>
        <p key={current} className="crt-osd crt-glow mt-2 text-3xl text-phosphor">
          {label.toUpperCase()}
        </p>
      </div>
      <p
        key={current}
        aria-hidden="true"
        className="crt-osd crt-glow pointer-events-none fixed top-4 left-4 z-50 font-mono text-2xl text-phosphor lg:hidden"
      >
        CH {channelNumber(current, ids)}
      </p>
      <p className="sr-only" aria-live="polite">
        {label}
      </p>
    </>
  );
}
