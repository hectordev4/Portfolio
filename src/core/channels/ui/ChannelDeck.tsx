import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import noise from '@/features/crt/assets/noise.png';
import type { ChannelId } from '../channels';
import { SWITCH_MS } from '../ChannelProvider';
import { useChannels } from '../hooks';
import styles from './ChannelDeck.module.css';

type Props = { render: (id: ChannelId) => ReactNode };

/**
 * Shows the current channel. While switching, the old one slides out and the new one slides in
 * (left or right, by channel order), side by side on the same curve like one strip; the old one
 * leaves from where the visitor had scrolled. Leaving or returning to home adds a burst of static.
 */
export function ChannelDeck({ render }: Props) {
  const { current, previous, previousScroll, direction, withStatic } = useChannels();
  const live = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const heading = live.current?.querySelector<HTMLElement>('h1, h2');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }, [current]);

  const vars = { '--switch-ms': `${SWITCH_MS}ms`, '--crt-noise': `url(${noise})` } as CSSProperties;
  const enter = previous ? (direction === 1 ? styles['enter-next'] : styles['enter-prev']) : '';
  const leave = direction === 1 ? styles['leave-next'] : styles['leave-prev'];

  return (
    <div className={styles.deck} style={vars} data-testid="channel-deck">
      {previous && (
        <div
          className={`${styles.leaving} ${leave}`}
          style={{ '--from-y': `${-previousScroll}px` } as CSSProperties}
          aria-hidden="true"
          inert
        >
          {render(previous)}
        </div>
      )}
      <div key={current} ref={live} className={enter} data-channel={current}>
        {render(current)}
      </div>
      {previous && withStatic && (
        <div className={styles.static} aria-hidden="true" data-testid="channel-static" />
      )}
    </div>
  );
}
