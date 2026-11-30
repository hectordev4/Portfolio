import { useLocalized } from '@/core/i18n';
import { navContent } from '../data/nav.content';
import { ChannelOsd } from './ChannelOsd';
import { ChannelTree } from './ChannelTree';
import { RemoteControl } from './RemoteControl';
import { useChannelControls } from './useChannelControls';

/** All the ways to change channel: tree (desktop), the wooden remote (phones), keys, swipes, and the on-screen display. */
export function SiteNav() {
  const t = useLocalized(navContent);
  useChannelControls();

  return (
    <>
      <ChannelTree t={t} />
      <RemoteControl t={t} />
      <ChannelOsd t={t} />
    </>
  );
}
