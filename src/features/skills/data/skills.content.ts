import type { Localized } from '@/core/i18n';

/** Where a fader sits. A self-assessment: change it here. */
export type Level = 'daily' | 'solid' | 'learning';
export type Skill = { name: string; level: Level };
export type SkillGroup = { title: string; items: readonly Skill[] };
/** vu: where the needle rests, in VU (0 = native). */
export type Language = { name: string; level: string; vu: number };

export type SkillsContent = {
  kicker: string;
  title: string;
  intro: string;
  consoleLabel: string;
  levels: Record<Level, string>;
  groups: readonly SkillGroup[];
  softTitle: string;
  soft: readonly string[];
  languagesTitle: string;
  languages: readonly Language[];
};

const d = (name: string): Skill => ({ name, level: 'daily' });
const s = (name: string): Skill => ({ name, level: 'solid' });
const l = (name: string): Skill => ({ name, level: 'learning' });

const FRONTEND = [
  d('Angular'),
  d('TypeScript'),
  d('HTML5'),
  d('CSS3'),
  d('SCSS/Sass'),
  d('RxJS'),
  d('Responsive'),
  s('JavaScript'),
  s('React'),
  s('Tailwind CSS'),
  s('PWA'),
];
const BACKEND = [
  d('Java'),
  d('Spring Boot'),
  d('REST APIs'),
  d('PostgreSQL'),
  s('Spring Security'),
  s('Flyway'),
  s('Firebase'),
  l('Node.js'),
  l('NestJS'),
  l('MySQL'),
  l('MongoDB'),
];
const TOOLS = [
  d('Git/GitHub'),
  d('Figma'),
  d('Vitest'),
  s('JUnit 5'),
  s('Testcontainers'),
  s('GitHub Actions'),
  s('Docker'),
  s('Postman'),
  l('Agile/Scrum'),
];

export const skillsContent: Localized<SkillsContent> = {
  es: {
    kicker: 'skills',
    title: 'Mi mesa de mezclas',
    intro:
      'Vengo del sonido, así que aquí cada skill es un fader y cada idioma un vúmetro. Todo lo que aparece lo he usado en Lavrel, en mi formación o en un trabajo.',
    consoleLabel: 'Mesa de mezclas de skills',
    levels: { daily: 'Uso diario', solid: 'Sólido', learning: 'Aprendiendo' },
    groups: [
      { title: 'Frontend', items: FRONTEND },
      { title: 'Backend y datos', items: BACKEND },
      { title: 'Calidad, diseño y herramientas', items: TOOLS },
    ],
    softTitle: 'Habilidades personales',
    soft: ['Liderazgo de equipos', 'Trabajo en equipo', 'Resolución de problemas'],
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Catalán', level: 'Nativo', vu: 0 },
      { name: 'Castellano', level: 'Nativo', vu: 0 },
      { name: 'Inglés', level: 'B2–C1', vu: -3 },
      { name: 'Alemán', level: 'B1', vu: -7 },
    ],
  },
  en: {
    kicker: 'skills',
    title: 'My mixing desk',
    intro:
      "I come from sound, so here every skill is a fader and every language a VU meter. Everything here I've used in Lavrel, in my training or on the job.",
    consoleLabel: 'Skills mixing desk',
    levels: { daily: 'Daily', solid: 'Solid', learning: 'Learning' },
    groups: [
      { title: 'Frontend', items: FRONTEND },
      { title: 'Backend & data', items: BACKEND },
      { title: 'Quality, design & tools', items: TOOLS },
    ],
    softTitle: 'Soft skills',
    soft: ['Team leadership', 'Teamwork', 'Problem-solving'],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Catalan', level: 'Native', vu: 0 },
      { name: 'Spanish', level: 'Native', vu: 0 },
      { name: 'English', level: 'B2–C1', vu: -3 },
      { name: 'German', level: 'B1', vu: -7 },
    ],
  },
};
