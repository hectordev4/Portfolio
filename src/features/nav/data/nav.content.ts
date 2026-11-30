import { channelNames, type ChannelId } from '@/core/channels';
import type { Localized } from '@/core/i18n';

export type NavContent = {
  label: string;
  channels: Record<ChannelId, string>;
  previous: string;
  next: string;
  guide: string;
  guideShort: string;
  close: string;
};

export const navContent: Localized<NavContent> = {
  es: {
    label: 'Canales',
    channels: channelNames.es,
    previous: 'Canal anterior',
    next: 'Canal siguiente',
    guide: 'Guía de canales',
    guideShort: 'Guía',
    close: 'Cerrar la guía',
  },
  en: {
    label: 'Channels',
    channels: channelNames.en,
    previous: 'Previous channel',
    next: 'Next channel',
    guide: 'Channel guide',
    guideShort: 'Guide',
    close: 'Close the guide',
  },
};
