import type { Localized } from '@/core/i18n';
import type { ChannelId } from '../channels';

/** Every channel's name, shared by the nav, the guide and the on-screen label. */
export const channelNames: Localized<Record<ChannelId, string>> = {
  es: {
    home: 'Inicio',
    about: 'Sobre mí',
    projects: 'Proyectos',
    design: 'Diseño',
    experience: 'Trayectoria',
    skills: 'Skills',
    contact: 'Contacto',
  },
  en: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    design: 'Design',
    experience: 'Background',
    skills: 'Skills',
    contact: 'Contact',
  },
};
