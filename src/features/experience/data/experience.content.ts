import type { Localized } from '@/core/i18n';
import type { TimelineEntry } from '../models/timeline';

export type ExperienceContent = {
  kicker: string;
  title: string;
  workTitle: string;
  educationTitle: string;
  currentLabel: string;
  work: readonly TimelineEntry[];
  education: readonly TimelineEntry[];
};

export const experienceContent: Localized<ExperienceContent> = {
  es: {
    kicker: 'trayectoria',
    title: 'Experiencia y formación',
    workTitle: 'Experiencia',
    educationTitle: 'Formación',
    currentLabel: 'En curso',
    work: [
      {
        title: 'Diseñador UX/UI · Prácticas',
        place: 'Fest2Fun',
        period: 'jun. – jul. 2025',
        text: 'Diseño UX/UI de una app móvil interna para el equipo de operaciones de un festival de música: control de accesos, registro de pulseras NFC y aforo en tiempo real. Wireframes, flujos de usuario e interfaces en Figma listos para desarrollar.',
      },
      {
        title: 'Profesor de robótica',
        place: 'Explorium',
        period: '2017 – 2020',
        text: 'Formación en robótica y programación por bloques (Scratch) para grupos de hasta 25 alumnos de 3 a 14 años, con actividades adaptadas a cada edad y nivel.',
      },
      {
        title: 'Formador de Scratch y robótica',
        place: 'Barcelona Activa',
        period: '2017',
      },
      {
        title: 'Ventas y atención al cliente',
        place: 'Unicor',
        period: '2016',
        text: 'Venta y atención al cliente; gestión de inventario, caja, pedidos y albaranes con software de ventas.',
      },
      {
        title: 'Técnico de sonido',
        place: 'Focus',
        period: '2009 – 2010',
        text: 'Montaje, configuración y mezcla de sonido en directo para conferencias, sesiones de DJ y conciertos, resolviendo incidencias en tiempo real.',
      },
    ],
    education: [
      {
        title: 'Especialización Frontend en Angular',
        place: 'IT Academy · Barcelona Activa',
        period: 'ene. 2026 – actualidad',
        current: true,
        text: 'JavaScript, Angular y TypeScript, componentes reutilizables, APIs REST, gestión de estado, testing, Node.js + NestJS, MySQL/MongoDB, Docker y Git. Fase de especialización (420 h) completada.',
      },
      {
        title: 'Certificado de Profesionalidad IFCD0210 · Nivel 3',
        place: 'Desarrollo de aplicaciones con tecnología web',
        period: '',
      },
      {
        title: 'Certificado de Profesionalidad IFCD34-1',
        place: 'Interfaces y experiencia de usuario (UX/UI)',
        period: '',
      },
      { title: 'Máster en sonido multicanal para cine y TV', place: 'Sonido', period: '' },
      { title: 'Posgrado en sistemas de sonido digital', place: 'Sonido', period: '' },
      { title: 'CFGS · Técnico en ingeniería de audio', place: 'Sonido', period: '' },
    ],
  },
  en: {
    kicker: 'background',
    title: 'Experience and education',
    workTitle: 'Experience',
    educationTitle: 'Education',
    currentLabel: 'Ongoing',
    work: [
      {
        title: 'UX/UI Designer · Internship',
        place: 'Fest2Fun',
        period: 'Jun – Jul 2025',
        text: "Designed the UX/UI of an internal mobile app for a music festival's operations team: access control, NFC wristband registration and live capacity monitoring. Delivered flows and screens in Figma ready for frontend build.",
      },
      {
        title: 'Robotics Teacher',
        place: 'Explorium',
        period: '2017 – 2020',
        text: 'Taught robotics and block-based programming (Scratch) to groups of up to 25 kids aged 3–14, with activities adapted to each age and level.',
      },
      {
        title: 'Scratch & Robotics Trainer',
        place: 'Barcelona Activa',
        period: '2017',
      },
      {
        title: 'Sales & Customer Service',
        place: 'Unicor',
        period: '2016',
        text: 'Retail sales and customer service. Managed inventory, cash and orders, and recorded delivery notes using sales software.',
      },
      {
        title: 'Audio Engineer',
        place: 'Focus',
        period: '2009 – 2010',
        text: 'Set up, configured and mixed live sound systems for conferences, DJ sets and concerts, solving technical issues in real time.',
      },
    ],
    education: [
      {
        title: 'Frontend Development specialization in Angular',
        place: 'IT Academy · Barcelona Activa',
        period: 'Jan 2026 – present',
        current: true,
        text: 'JavaScript, Angular and TypeScript, reusable components, REST APIs, state management, testing, Node.js + NestJS, MySQL/MongoDB, Docker and Git. Specialization phase (420 h) completed.',
      },
      {
        title: 'Professional Certificate IFCD0210 · Level 3',
        place: 'Web application development',
        period: '',
      },
      {
        title: 'Professional Certificate IFCD34-1',
        place: 'User interfaces and user experience (UX/UI)',
        period: '',
      },
      { title: "Master's Degree, Multichannel Sound for Film and TV", place: 'Sound', period: '' },
      { title: 'Postgraduate Certificate, Digital Sound Systems', place: 'Sound', period: '' },
      { title: 'HND, Audio Engineering Technician', place: 'Sound', period: '' },
    ],
  },
};
