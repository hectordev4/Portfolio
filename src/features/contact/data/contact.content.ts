import type { Localized } from '@/core/i18n';

export type ContactContent = {
  kicker: string;
  title: string;
  intro: string;
  emailCta: string;
  copy: string;
  copied: string;
  footer: string;
  effectCredit: string;
  contactMe: string;
};

export const contactContent: Localized<ContactContent> = {
  es: {
    kicker: 'contacto',
    title: 'Hablemos',
    intro:
      'Busco mi primer puesto como desarrollador frontend o full-stack en Barcelona (presencial, híbrido o remoto). Si tienes una oferta o una pregunta, escríbeme.',
    emailCta: 'Escríbeme un email',
    copy: 'Copiar email',
    copied: 'Copiado',
    footer: 'Hecho con React, TypeScript y Tailwind.',
    effectCredit: 'Efecto CRT:',
    contactMe: 'Contáctame',
  },
  en: {
    kicker: 'contact',
    title: "Let's talk",
    intro:
      "I'm looking for my first role as a frontend or full-stack developer in Barcelona (on-site, hybrid or remote). If you have an opening or a question, drop me a line.",
    emailCta: 'Send me an email',
    copy: 'Copy email',
    copied: 'Copied',
    footer: 'Built with React, TypeScript and Tailwind.',
    effectCredit: 'CRT effect:',
    contactMe: 'Contact me',
  },
};
