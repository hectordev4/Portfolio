import type { Localized } from '@/core/i18n';

export type SkillGroup = { title: string; prompt: string; items: readonly string[] };
export type Language = { name: string; level: string; value: number };

export type SkillsContent = {
  kicker: string;
  title: string;
  intro: string;
  groups: readonly SkillGroup[];
  softTitle: string;
  soft: readonly string[];
  languagesTitle: string;
  languages: readonly Language[];
};

const FRONTEND = [
  'Angular',
  'React',
  'TypeScript',
  'JavaScript',
  'HTML5',
  'CSS3',
  'SCSS/Sass',
  'RxJS',
  'Tailwind CSS',
  'Responsive design',
  'PWA',
];
const BACKEND = [
  'Java',
  'Spring Boot',
  'Spring Security',
  'Node.js',
  'NestJS',
  'REST APIs',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'Firebase',
];
const TOOLS = [
  'Git/GitHub',
  'GitHub Actions (CI/CD)',
  'Docker',
  'Vitest',
  'JUnit 5',
  'Testcontainers',
  'Figma',
  'Agile/Scrum',
];

export const skillsContent: Localized<SkillsContent> = {
  es: {
    kicker: 'skills',
    title: 'Con qué trabajo',
    intro: 'Todo lo que aparece aquí lo he usado en Lavrel, en mi formación o en un trabajo.',
    groups: [
      { title: 'Frontend', prompt: 'ls ./frontend', items: FRONTEND },
      { title: 'Backend y datos', prompt: 'ls ./backend', items: BACKEND },
      { title: 'Calidad, diseño y herramientas', prompt: 'ls ./tools', items: TOOLS },
    ],
    softTitle: 'Habilidades personales',
    soft: [
      'Comunicación clara',
      'Trabajo en equipo',
      'Enseñar y explicar',
      'Resolución de problemas en directo',
      'Autonomía',
    ],
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Catalán', level: 'Nativo', value: 100 },
      { name: 'Castellano', level: 'Nativo', value: 100 },
      { name: 'Inglés', level: 'B2–C1', value: 80 },
      { name: 'Alemán', level: 'B1', value: 50 },
    ],
  },
  en: {
    kicker: 'skills',
    title: 'What I work with',
    intro: "Everything here I've used in Lavrel, in my training or on the job.",
    groups: [
      { title: 'Frontend', prompt: 'ls ./frontend', items: FRONTEND },
      { title: 'Backend & data', prompt: 'ls ./backend', items: BACKEND },
      { title: 'Quality, design & tools', prompt: 'ls ./tools', items: TOOLS },
    ],
    softTitle: 'Soft skills',
    soft: [
      'Clear communication',
      'Teamwork',
      'Teaching and explaining',
      'Problem-solving under pressure',
      'Self-driven',
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Catalan', level: 'Native', value: 100 },
      { name: 'Spanish', level: 'Native', value: 100 },
      { name: 'English', level: 'B2–C1', value: 80 },
      { name: 'German', level: 'B1', value: 50 },
    ],
  },
};
