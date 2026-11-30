import { useLocalized } from '@/core/i18n';
import { navContent } from '../data/nav.content';
import { ChannelBar } from './ChannelBar';
import { ChannelOsd } from './ChannelOsd';
import { ChannelTree } from './ChannelTree';
import { useChannelControls } from './useChannelControls';

/** All the ways to change channel: tree (desktop), bar (phones), keys, swipes, and the on-screen display. */
export function SiteNav() {
  const t = useLocalized(navContent);
  useChannelControls();

  return (
    <>
      <ChannelTree t={t} />
      <ChannelBar t={t} />
      <ChannelOsd t={t} />
    </>
  );
}
