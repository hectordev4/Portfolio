import type { Localized } from '@/core/i18n';

export type HeroContent = {
  prompt: string;
  role: string;
  stack: string;
  pitch: string;
  status: string;
  primaryCta: string;
  secondaryCta: string;
  scroll: string;
};

export const heroContent: Localized<HeroContent> = {
  es: {
    prompt: 'whoami',
    role: 'Desarrollador Full-Stack',
    stack: 'Angular · React · TypeScript · Spring Boot',
    pitch:
      'Construyo aplicaciones web de principio a fin: interfaces mobile-first con Angular y React, y APIs REST con Java y Spring Boot. Vengo del diseño UX/UI, así que cuido tanto el código como a quien lo usa.',
    status: 'Disponible para trabajar',
    primaryCta: 'Ver proyecto',
    secondaryCta: 'Contacto',
    scroll: 'Siguiente canal',
  },
  en: {
    prompt: 'whoami',
    role: 'Full-Stack Developer',
    stack: 'Angular · React · TypeScript · Spring Boot',
    pitch:
      'I build web apps end to end: mobile-first interfaces in Angular and React, and REST APIs in Java and Spring Boot. I come from UX/UI design, so I care about the code and about the people using it.',
    status: 'Open to work',
    primaryCta: 'See project',
    secondaryCta: 'Contact',
    scroll: 'Next channel',
  },
};
