import type { Localized } from '@/core/i18n';
import type { CaseStudy, Project, SideProject } from '../models/project';

export type ProjectsContent = {
  kicker: string;
  title: string;
  intro: string;
  featured: Project;
  portfolio: CaseStudy;
  highlightsTitle: string;
  stackTitle: string;
  decisionsTitle: string;
  decisionsIntro: string;
  whyLabel: string;
  droppedLabel: string;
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

const STACK_PORTFOLIO = [
  'React 19',
  'TypeScript',
  'Vite',
  'Tailwind CSS 4',
  'Vitest',
  'Testing Library',
  'GitHub Actions',
];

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
      media: {
        desktop:
          'Lavrel en escritorio: inicio con logros totales, juegos fijados con su progreso y desbloqueos recientes',
        phone: 'Lavrel en el móvil: inicio con los totales de logros y los juegos fijados',
      },
      decisions: [
        {
          title: 'Steam primero, el resto como adaptadores',
          why: 'Steam tiene una API oficial, gratuita y con clave. Xbox no tiene API oficial para terceros y PlayStation solo permite un token que da acceso total a la cuenta. Cada plataforma es un adaptador: añadir una no obliga a reescribir nada.',
          dropped: 'Sincronizar todas las plataformas desde el primer día.',
        },
        {
          title: 'Arquitectura hexagonal por funcionalidad',
          why: 'Cada funcionalidad es independiente y los proveedores (Steam, Firebase, Cloudflare) quedan detrás de puertos que se pueden cambiar. Flyway es el dueño del esquema y los tests de persistencia corren sobre PostgreSQL real con Testcontainers.',
          dropped:
            'Capas por tipo técnico, dejar que Hibernate cree las tablas y una base de datos en memoria (H2) para los tests.',
        },
        {
          title: 'Una IA que cita sus fuentes y cuesta 0 €',
          why: 'El asistente vive dentro del backend y usa el plan gratuito de Cloudflare Workers AI. Solo se apoya en wikis CC BY-SA, y el backend comprueba la licencia de cada wiki antes de aprobarla.',
          dropped: 'Un servicio aparte en Node.js, un modelo de pago y copiar guías de otras webs.',
        },
        {
          title: 'Privado por defecto',
          why: 'Los perfiles públicos son opcionales, cada dato tiene su propio interruptor y los jugadores nuevos reciben un nombre aleatorio, para no filtrar el de Google. Borrar la cuenta lo borra todo (RGPD).',
          dropped: 'Perfiles públicos por defecto y usar el nombre de la cuenta de Google.',
        },
        {
          title: 'Un solo código para móvil, escritorio y Play Store',
          why: 'Diseño responsive con su versión de escritorio a partir de 1024 px, y la misma web como PWA dentro de una Trusted Web Activity: cada despliegue en Vercel actualiza todas las versiones.',
          dropped: 'Una app de escritorio aparte y Capacitor, que obliga a actualizar desde la tienda.',
        },
      ],
      links: [
        { kind: 'live', label: 'Abrir la app', href: LINKS.live },
        { kind: 'code', label: 'Código frontend', href: LINKS.frontend },
        { kind: 'code', label: 'Código backend', href: LINKS.backend },
      ],
    },
    portfolio: {
      slug: 'portfolio',
      name: 'Este portfolio',
      meta: 'Proyecto personal · nov. – dic. 2026',
      summary:
        'Esta web, pensada como una tele antigua: cada sección es un canal, se cambia con un mando de palisandro y las skills son una mesa de mezclas. Diseñada primero en Figma y hecha mobile-first, con arquitectura por funcionalidades, TypeScript estricto y tests en cada commit.',
      stackLabel: 'Tecnologías del portfolio',
      stack: STACK_PORTFOLIO,
      link: { kind: 'code', label: 'Código del portfolio', href: LINKS.portfolio },
      media: {
        desktop:
          'El portfolio en escritorio: el mando de madera a la izquierda y el canal Skills con sus faders',
        phone: 'El portfolio en el móvil: la pantalla de inicio como una tele, con el mando abajo',
      },
    },
    highlightsTitle: 'Lo más destacado',
    decisionsTitle: 'Cómo lo construí',
    decisionsIntro: 'Cinco decisiones de la wiki del proyecto, con su porqué y lo que descarté.',
    whyLabel: 'Por qué →',
    droppedLabel: 'Descartado →',
    stackTitle: 'Tecnologías',
    alsoTitle: 'También',
    also: [
      {
        name: 'Movies-Hector-Albert',
        text: 'HAMD, app de cine en Angular con la API de TMDB y Firebase, hecha en equipo de dos. Yo hice la capa de servicios de la API y el login.',
        href: LINKS.movies,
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
      media: {
        desktop:
          'Lavrel on desktop: home with achievement totals, pinned games with their progress and recent unlocks',
        phone: 'Lavrel on a phone: home with achievement totals and pinned games',
      },
      decisions: [
        {
          title: 'Steam first, every other platform as an adapter',
          why: "Steam has an official, free, key-based API. Xbox has no official API for third parties, and PlayStation only allows a token with full access to the account. Each platform is an adapter, so adding one doesn't mean rewriting anything.",
          dropped: 'Syncing every platform from day one.',
        },
        {
          title: 'Hexagonal architecture, by feature',
          why: 'Each feature stands alone, and providers (Steam, Firebase, Cloudflare) sit behind ports that can be swapped. Flyway owns the schema, and persistence tests run on a real PostgreSQL with Testcontainers.',
          dropped:
            'Layers by technical type, letting Hibernate create the tables, and an in-memory database (H2) for tests.',
        },
        {
          title: 'An AI that cites its sources and costs €0',
          why: "The assistant lives inside the backend and runs on Cloudflare Workers AI's free plan. It only draws on CC BY-SA wikis, and the backend checks each wiki's license before approving it.",
          dropped: 'A separate Node.js service, a paid model, and copying guides from other sites.',
        },
        {
          title: 'Private by default',
          why: "Public profiles are opt-in, every detail has its own switch, and new players get a random name so their Google name doesn't leak. Deleting the account deletes everything (GDPR).",
          dropped: "Public profiles by default, and using the Google account's name.",
        },
        {
          title: 'One codebase for phone, desktop and the Play Store',
          why: 'A responsive design with its own desktop layout from 1024 px, and the same site as a PWA inside a Trusted Web Activity: every Vercel deploy updates every version.',
          dropped: 'A separate desktop app, and Capacitor, which needs store updates.',
        },
      ],
      links: [
        { kind: 'live', label: 'Open the app', href: LINKS.live },
        { kind: 'code', label: 'Frontend code', href: LINKS.frontend },
        { kind: 'code', label: 'Backend code', href: LINKS.backend },
      ],
    },
    portfolio: {
      slug: 'portfolio',
      name: 'This portfolio',
      meta: 'Personal project · Nov – Dec 2026',
      summary:
        'This site, built as an old TV: every section is a channel, you switch with a rosewood remote, and the skills are a mixing desk. Designed in Figma first and built mobile-first, with a feature-based architecture, strict TypeScript and tests on every commit.',
      stackLabel: 'Portfolio stack',
      stack: STACK_PORTFOLIO,
      link: { kind: 'code', label: 'Portfolio code', href: LINKS.portfolio },
      media: {
        desktop:
          'The portfolio on desktop: the wooden remote on the left and the Skills channel with its faders',
        phone: 'The portfolio on a phone: the home screen as a TV, with the remote at the bottom',
      },
    },
    highlightsTitle: 'Highlights',
    decisionsTitle: 'How I built it',
    decisionsIntro: 'Five decisions from the project wiki, with the reason and what I turned down.',
    whyLabel: 'Why →',
    droppedLabel: 'Turned down →',
    stackTitle: 'Stack',
    alsoTitle: 'Also',
    also: [
      {
        name: 'Movies-Hector-Albert',
        text: 'HAMD, a movie app in Angular with the TMDB API and Firebase, built by a team of two. I built the API service layer and the login.',
        href: LINKS.movies,
      },
    ],
  },
};
