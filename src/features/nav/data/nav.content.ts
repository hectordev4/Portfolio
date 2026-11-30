import type { Localized } from '@/core/i18n';

export type NavItem = { id: 'projects' | 'experience' | 'skills' | 'contact'; label: string };

export const navContent: Localized<{ label: string; items: readonly NavItem[] }> = {
  es: {
    label: 'Secciones',
    items: [
      { id: 'projects', label: 'Proyectos' },
      { id: 'experience', label: 'Trayectoria' },
      { id: 'skills', label: 'Skills' },
      { id: 'contact', label: 'Contacto' },
    ],
  },
  en: {
    label: 'Sections',
    items: [
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Background' },
      { id: 'skills', label: 'Skills' },
      { id: 'contact', label: 'Contact' },
    ],
  },
};
