import { useLocalized } from '@/core/i18n';
import { navContent } from '../data/nav.content';
import { ChannelOsd } from './ChannelOsd';
import { DesktopRemote } from './DesktopRemote';
import { RemoteControl } from './RemoteControl';
import { SideArrows } from './SideArrows';
import { useChannelControls } from './useChannelControls';

/** All the ways to change channel: the wooden remote (a tall one on desktop, a slim one on phones), keys, swipes, and the on-screen display. */
export function SiteNav() {
  const t = useLocalized(navContent);
  useChannelControls();

  return (
    <>
      <DesktopRemote t={t} />
      <RemoteControl t={t} />
      <SideArrows t={t} />
      <ChannelOsd t={t} />
    </>
  );
}
