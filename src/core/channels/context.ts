import { createContext } from 'react';
import type { ChannelId, Direction } from './channels';

export type ChannelState = {
  ids: readonly ChannelId[];
  current: ChannelId;
  /** The channel being switched away from, while the transition runs. */
  previous: ChannelId | null;
  /** How far down the old channel was scrolled, so it slides out from where the visitor left it. */
  previousScroll: number;
  direction: Direction;
  /** True when the switch leaves or returns to home: the static burst plays over the slide. */
  withStatic: boolean;
  goTo: (id: ChannelId) => void;
  step: (delta: Direction) => void;
};

export const ChannelContext = createContext<ChannelState | null>(null);
