import type { Localized } from '@/core/i18n';
import type { Project, SideProject } from '../models/project';

export type ProjectsContent = {
  kicker: string;
  title: string;
  intro: string;
  featured: Project;
  highlightsTitle: string;
  stackTitle: string;
  alsoTitle: string;
  also: readonly SideProject[];
};

const LINKS = {
  live: 'https://lavrel.vercel.app',
  frontend: 'https://github.com/hectordev4/lavrel-frontend',
  backend: 'https://github.com/hectordev4/lavrel-backend',
  movies: 'https://github.com/hectordev4/Movies-Hector-Albert',
  portfolio: 'https://github.com/hectordev4/portfolio',
} as const;

const STACK_FRONT = ['Angular 22', 'TypeScript', 'Signals', 'RxJS', 'SCSS', 'PWA', 'Firebase Auth', 'Vitest'];
const STACK_BACK = [
  'Java 21',
  'Spring Boot 4',
  'Spring Security',
  'PostgreSQL',
  'Flyway',
  'JUnit 5',
  'Testcontainers',
];
const STACK_OPS = ['Docker', 'GitHub Actions', 'Vercel', 'Render', 'Supabase'];

export const projectsContent: Localized<ProjectsContent> = {
  es: {
    kicker: 'proyectos',
    title: 'Proyecto destacado',
    intro:
      'Una aplicación real, en producción, hecha de principio a fin: diseño, frontend, backend, tests y despliegue.',
    featured: {
      slug: 'lavrel',
      name: 'Lavrel',
      tagline: 'Sigue tus logros de videojuegos de todas las plataformas en un solo perfil.',
      meta: 'Proyecto personal · sep. – nov. 2026',
      summary:
        'App full-stack para jugadores: inicias sesión, vinculas tu cuenta de Steam, sincronizas tu biblioteca y ves cada logro con su porcentaje de desbloqueo mundial y por país. Incluye perfiles públicos, búsqueda con filtros, colecciones y una guía de logros con IA.',
      highlights: [
        {
          title: 'Arquitectura hexagonal',
          text: 'Backend en Spring Boot organizado por funcionalidades con puertos y adaptadores: Xbox o PSN se añaden como adaptadores sin tocar los servicios.',
        },
        {
          title: 'Integración con Steam',
          text: 'Vinculación de cuenta con OpenID, sincronización de biblioteca y logros, e importación del catálogo cada 6 horas.',
        },
        {
          title: 'Guía de logros con IA',
          text: 'Respuestas basadas en wikis con licencia CC BY-SA, citando sus fuentes, con límites diarios de uso.',
        },
        {
          title: 'Calidad y CI',
          text: 'Más de 400 tests en el frontend (Vitest) y tests de persistencia con Testcontainers; GitHub Actions en cada push y PR.',
        },
      ],
      stack: [
        { label: 'Frontend', items: STACK_FRONT },
        { label: 'Backend', items: STACK_BACK },
        { label: 'Infra', items: STACK_OPS },
      ],
      stats: [
        { value: '447', label: 'commits' },
        { value: '2', label: 'repositorios' },
        { value: '1', label: 'desarrollador' },
      ],
      links: [
        { kind: 'live', label: 'Abrir la app', href: LINKS.live },
        { kind: 'code', label: 'Código frontend', href: LINKS.frontend },
        { kind: 'code', label: 'Código backend', href: LINKS.backend },
      ],
    },
    highlightsTitle: 'Lo más destacado',
    stackTitle: 'Tecnologías',
    alsoTitle: 'También',
    also: [
      {
        name: 'Movies-Hector-Albert',
        text: 'HAMD, app de cine en Angular con la API de TMDB y Firebase, hecha en equipo de dos. Yo hice la capa de servicios de la API y el login.',
        href: LINKS.movies,
      },
      {
        name: 'portfolio',
        text: 'Esta web: React, TypeScript y Tailwind, mobile-first.',
        href: LINKS.portfolio,
      },
    ],
  },
  en: {
    kicker: 'projects',
    title: 'Featured project',
    intro: 'A real app in production, built end to end: design, frontend, backend, tests and deployment.',
    featured: {
      slug: 'lavrel',
      name: 'Lavrel',
      tagline: 'Track your game achievements across every platform in one profile.',
      meta: 'Personal project · Sep – Nov 2026',
      summary:
        'A full-stack app for players: sign in, link your Steam account, sync your library and see every achievement with its unlock rate worldwide and per country. It has public profiles, search with filters, collections and an AI achievement guide.',
      highlights: [
        {
          title: 'Hexagonal architecture',
          text: 'Spring Boot backend organised by feature with ports and adapters: Xbox or PSN can be added as adapters without touching the services.',
        },
        {
          title: 'Steam integration',
          text: 'Account linking with OpenID, library and achievement sync, and a catalog import every 6 hours.',
        },
        {
          title: 'AI achievement guide',
          text: 'Answers grounded on CC BY-SA wikis that credit their sources, with daily usage limits.',
        },
        {
          title: 'Quality and CI',
          text: '400+ frontend tests (Vitest) and persistence tests with Testcontainers; GitHub Actions on every push and PR.',
        },
      ],
      stack: [
        { label: 'Frontend', items: STACK_FRONT },
        { label: 'Backend', items: STACK_BACK },
        { label: 'Infra', items: STACK_OPS },
      ],
      stats: [
        { value: '447', label: 'commits' },
        { value: '2', label: 'repositories' },
        { value: '1', label: 'developer' },
      ],
      links: [
        { kind: 'live', label: 'Open the app', href: LINKS.live },
        { kind: 'code', label: 'Frontend code', href: LINKS.frontend },
        { kind: 'code', label: 'Backend code', href: LINKS.backend },
      ],
    },
    highlightsTitle: 'Highlights',
    stackTitle: 'Stack',
    alsoTitle: 'Also',
    also: [
      {
        name: 'Movies-Hector-Albert',
        text: 'HAMD, a movie app in Angular with the TMDB API and Firebase, built by a team of two. I built the API service layer and the login.',
        href: LINKS.movies,
      },
      {
        name: 'portfolio',
        text: 'This site: React, TypeScript and Tailwind, mobile-first.',
        href: LINKS.portfolio,
      },
    ],
  },
};
