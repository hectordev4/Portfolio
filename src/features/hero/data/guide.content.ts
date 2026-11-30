import type { ChannelId } from '@/core/channels';
import type { Localized } from '@/core/i18n';

export type GuideContent = {
  title: string;
  hint: string;
  inputLabel: string;
  placeholder: string;
  descriptions: Partial<Record<ChannelId, string>>;
  tuning: (channel: string) => string;
  unknown: (command: string) => string;
  help: readonly string[];
};

export const guideContent: Localized<GuideContent> = {
  es: {
    title: 'guía de canales',
    hint: 'Pulsa un canal o escribe su número o nombre.',
    inputLabel: 'Escribe un canal o un comando',
    placeholder: 'ayuda',
    descriptions: {
      about: 'de técnico de sonido a full-stack',
      projects: 'Lavrel, HAMD y cómo los construí',
      design: 'Figma: wireframes, mockups y marca',
      experience: 'experiencia y formación',
      skills: 'mesa de mezclas: skills e idiomas',
      contact: 'email, LinkedIn y CV',
    },
    tuning: (c) => `sintonizando ${c}…`,
    unknown: (c) => `comando no encontrado: ${c} · prueba "ayuda"`,
    help: [
      'número (2, 02, ch 2) o nombre → cambia de canal',
      'flechas ← → o deslizar → canal anterior / siguiente',
      'clear → limpia la pantalla',
    ],
  },
  en: {
    title: 'channel guide',
    hint: 'Tap a channel, or type its number or name.',
    inputLabel: 'Type a channel or a command',
    placeholder: 'help',
    descriptions: {
      about: 'from sound engineer to full-stack',
      projects: 'Lavrel, HAMD and how I built them',
      design: 'Figma: wireframes, mockups and branding',
      experience: 'work and education',
      skills: 'mixing desk: skills and languages',
      contact: 'email, LinkedIn and CV',
    },
    tuning: (c) => `tuning to ${c}…`,
    unknown: (c) => `command not found: ${c} · try "help"`,
    help: [
      'number (2, 02, ch 2) or name → change channel',
      'arrows ← → or swipe → previous / next channel',
      'clear → clear the screen',
    ],
  },
};
