import type { ChannelId } from '@/core/channels';
import type { Localized } from '@/core/i18n';

export type GuideContent = {
  title: string;
  hint: string;
  descriptions: Partial<Record<ChannelId, string>>;
};

export const guideContent: Localized<GuideContent> = {
  es: {
    title: 'guía de canales',
    hint: '¡Pulsa un canal para ver más!',
    descriptions: {
      about: 'de técnico de sonido a full-stack',
      projects: 'Lavrel, HAMD y cómo los construí',
      design: 'Figma: wireframes, mockups y marca',
      experience: 'experiencia y formación',
      skills: 'mesa de mezclas: skills e idiomas',
      contact: 'email, LinkedIn y CV',
    },
  },
  en: {
    title: 'channel guide',
    hint: 'Tap a channel to see more!',
    descriptions: {
      about: 'from sound engineer to full-stack',
      projects: 'Lavrel, HAMD and how I built them',
      design: 'Figma: wireframes, mockups and branding',
      experience: 'work and education',
      skills: 'mixing desk: skills and languages',
      contact: 'email, LinkedIn and CV',
    },
  },
};
