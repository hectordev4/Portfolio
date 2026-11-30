import type { ChannelId } from '@/core/channels';
import type { Localized } from '@/core/i18n';

export type NavContent = {
  label: string;
  channels: Record<ChannelId, string>;
  previous: string;
  next: string;
  guide: string;
  close: string;
};

export const navContent: Localized<NavContent> = {
  es: {
    label: 'Canales',
    channels: {
      home: 'Inicio',
      about: 'Sobre mí',
      projects: 'Proyectos',
      design: 'Diseño',
      experience: 'Trayectoria',
      skills: 'Skills',
      contact: 'Contacto',
    },
    previous: 'Canal anterior',
    next: 'Canal siguiente',
    guide: 'Guía de canales',
    close: 'Cerrar la guía',
  },
  en: {
    label: 'Channels',
    channels: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      design: 'Design',
      experience: 'Background',
      skills: 'Skills',
      contact: 'Contact',
    },
    previous: 'Previous channel',
    next: 'Next channel',
    guide: 'Channel guide',
    close: 'Close the guide',
  },
};
