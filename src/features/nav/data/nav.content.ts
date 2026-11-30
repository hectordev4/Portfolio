import { channelNames, type ChannelId } from '@/core/channels';
import type { Localized } from '@/core/i18n';

export type NavContent = {
  label: string;
  channels: Record<ChannelId, string>;
  previous: string;
  next: string;
  guide: string;
  close: string;
  github: string;
  linkedin: string;
  mail: string;
};

export const navContent: Localized<NavContent> = {
  es: {
    label: 'Canales',
    channels: channelNames.es,
    previous: 'Canal anterior',
    next: 'Canal siguiente',
    guide: 'Guía de canales',
    close: 'Cerrar la guía',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    mail: 'Escríbeme un email',
  },
  en: {
    label: 'Channels',
    channels: channelNames.en,
    previous: 'Previous channel',
    next: 'Next channel',
    guide: 'Channel guide',
    close: 'Close the guide',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    mail: 'Send me an email',
  },
};
