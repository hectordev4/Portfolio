import type { Localized } from '@/core/i18n';

export type Stage = { id: string; label: string; period: string; what: string; today: string };

export type AboutContent = {
  kicker: string;
  title: string;
  intro: string;
  chainLabel: string;
  todayLabel: string;
  stages: readonly Stage[];
  bringTitle: string;
  bring: readonly { skill: string; proof: string }[];
};

export const aboutContent: Localized<AboutContent> = {
  es: {
    kicker: 'sobre mí',
    title: 'De mezclar sonido a construir apps',
    intro:
      'Mi camino no es recto, y es lo que mejor explica cómo trabajo. Cada etapa me dejó algo que hoy uso al programar. Míralo como una cadena de señal: entra por la izquierda y sale convertido en código.',
    chainLabel: 'Cadena de señal de mi trayectoria',
    todayLabel: 'Hoy',
    stages: [
      {
        id: 'sound',
        label: 'Sonido',
        period: '2009 – 2010 · máster y posgrado',
        what: 'Técnico de sonido en directo: montar, configurar y mezclar en conferencias, sesiones de DJ y conciertos.',
        today:
          'Resolver problemas en directo sin parar el show, y pensar en sistemas: una señal que fluye es como un dato que viaja.',
      },
      {
        id: 'sales',
        label: 'Clientes',
        period: '2016',
        what: 'Ventas y atención al cliente: escuchar qué necesita cada persona y resolverlo en el momento.',
        today: 'Empezar por la necesidad del usuario, no por la tecnología.',
      },
      {
        id: 'teaching',
        label: 'Enseñar',
        period: '2017 – 2020',
        what: 'Profesor de robótica y Scratch en Explorium y Barcelona Activa, con grupos de hasta 25 alumnos de 3 a 14 años.',
        today: 'Liderar un grupo y explicar lo técnico con claridad, a cualquiera.',
      },
      {
        id: 'design',
        label: 'Diseño',
        period: '2025',
        what: 'Certificado en UX/UI y prácticas en Fest2Fun: diseñé la app interna del equipo de un festival en Figma.',
        today: 'Diseñar antes de programar y pensar en quién usará la pantalla.',
      },
      {
        id: 'code',
        label: 'Código',
        period: '2026 – hoy',
        what: 'Certificado en desarrollo web, especialización en Angular en IT Academy y Lavrel, una app full-stack en producción hecha por mí.',
        today: 'Construir de principio a fin: Angular y React delante, Java y Spring Boot detrás.',
      },
    ],
    bringTitle: 'Lo que traigo a un equipo',
    bring: [
      {
        skill: 'Liderazgo de equipos',
        proof: 'Años al frente de grupos de hasta 25 alumnos.',
      },
      { skill: 'Trabajo en equipo', proof: 'Las prácticas en Fest2Fun y HAMD, una app hecha a dos manos.' },
      {
        skill: 'Resolución de problemas',
        proof: 'Del directo de un concierto a sincronizar Steam en Lavrel.',
      },
    ],
  },
  en: {
    kicker: 'about',
    title: 'From mixing sound to building apps',
    intro:
      "My path isn't straight, and that's what best explains how I work. Every stage left me something I use when I code today. Read it as a signal chain: it comes in on the left and comes out as code.",
    chainLabel: 'Signal chain of my career',
    todayLabel: 'Today',
    stages: [
      {
        id: 'sound',
        label: 'Sound',
        period: "2009 – 2010 · master's and postgraduate",
        what: 'Live sound engineer: setting up, configuring and mixing for conferences, DJ sets and concerts.',
        today:
          'Solving problems live without stopping the show, and thinking in systems: a signal flowing is like data travelling.',
      },
      {
        id: 'sales',
        label: 'Customers',
        period: '2016',
        what: 'Sales and customer service: listening to what each person needs and solving it on the spot.',
        today: "Starting from the user's need, not from the technology.",
      },
      {
        id: 'teaching',
        label: 'Teaching',
        period: '2017 – 2020',
        what: 'Robotics and Scratch teacher at Explorium and Barcelona Activa, with groups of up to 25 kids aged 3 to 14.',
        today: 'Leading a group and explaining technical things clearly, to anyone.',
      },
      {
        id: 'design',
        label: 'Design',
        period: '2025',
        what: "UX/UI certificate and an internship at Fest2Fun: I designed a festival team's internal app in Figma.",
        today: 'Designing before coding, and thinking about who will use the screen.',
      },
      {
        id: 'code',
        label: 'Code',
        period: '2026 – now',
        what: 'Web development certificate, the Angular specialization at IT Academy, and Lavrel, a full-stack app in production that I built.',
        today: 'Building end to end: Angular and React in front, Java and Spring Boot behind.',
      },
    ],
    bringTitle: 'What I bring to a team',
    bring: [
      { skill: 'Team leadership', proof: 'Years in charge of groups of up to 25 students.' },
      { skill: 'Teamwork', proof: 'My Fest2Fun internship, and HAMD, an app built by two.' },
      { skill: 'Problem-solving', proof: 'From a live concert to syncing Steam in Lavrel.' },
    ],
  },
};
