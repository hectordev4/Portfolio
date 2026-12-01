import { useContext } from 'react';
import { channelNumber, type ChannelId } from './channels';
import { ChannelContext } from './context';

export function useChannels() {
  const ctx = useContext(ChannelContext);
  if (!ctx) throw new Error('useChannels must be used inside <ChannelProvider>');
  return ctx;
}

/** "01", "02"... for a channel; empty outside a ChannelProvider (component specs). */
export function useChannelNumber(id: ChannelId): string {
  const ctx = useContext(ChannelContext);
  return ctx ? channelNumber(id, ctx.ids) : '';
}
