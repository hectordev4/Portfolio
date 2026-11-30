import type { Localized } from '@/core/i18n';
import landingHifi from '../assets/landing-hifi.webp';
import landingWireframe from '../assets/landing-wireframe.webp';
import lavrelAi from '../assets/lavrel-mock-ai.webp';
import lavrelDesktop from '../assets/lavrel-mock-desktop.webp';
import lavrelPalette from '../assets/lavrel-palette.webp';
import lavrelWelcome from '../assets/lavrel-mock-welcome.webp';
import portfolioMockup from '../assets/portfolio-mockup.webp';
import portfolioRemote from '../assets/portfolio-remote.webp';

export type Shot = { src: string; width: number; height: number; step: string; caption: string; alt: string };
export type DesignCase = { id: string; name: string; summary: string; tools: string; shots: readonly Shot[] };

export type DesignContent = {
  kicker: string;
  title: string;
  intro: string;
  openLabel: string;
  cases: readonly DesignCase[];
};

const img = {
  palette: { src: lavrelPalette, width: 694, height: 900 },
  welcome: { src: lavrelWelcome, width: 324, height: 700 },
  ai: { src: lavrelAi, width: 299, height: 700 },
  lavrelDesktop: { src: lavrelDesktop, width: 1100, height: 775 },
  wireframe: { src: landingWireframe, width: 766, height: 1000 },
  hifi: { src: landingHifi, width: 667, height: 1000 },
  mockup: { src: portfolioMockup, width: 900, height: 640 },
  remote: { src: portfolioRemote, width: 277, height: 600 },
};

export const designContent: Localized<DesignContent> = {
  es: {
    kicker: 'diseño',
    title: 'De la idea a la pantalla',
    intro:
      'Diseño en Figma antes de escribir código: marca, wireframes, mockups en móvil y escritorio. Estos son tres casos, paso a paso.',
    openLabel: 'Ver en grande',
    cases: [
      {
        id: 'lavrel',
        name: 'Lavrel',
        summary:
          'Marca y diseño completo de la app: más de 30 pantallas en móvil y su versión de escritorio, aprobadas antes de programarlas.',
        tools: 'Figma · marca · mobile-first · escritorio',
        shots: [
          {
            ...img.palette,
            step: '01 · Marca',
            caption: 'Paleta, tipografía (Manrope e IBM Plex Mono) y forma de los botones.',
            alt: 'Hoja de marca de Lavrel con la paleta de colores, la tipografía y los botones',
          },
          {
            ...img.welcome,
            step: '02 · Móvil',
            caption: 'Bienvenida con el logo de la L de cubos.',
            alt: 'Mockup móvil de la pantalla de bienvenida de Lavrel',
          },
          {
            ...img.ai,
            step: '02 · Móvil',
            caption: 'Guía de la IA con sus fuentes citadas.',
            alt: 'Mockup móvil de la guía de logros con IA de Lavrel',
          },
          {
            ...img.lavrelDesktop,
            step: '03 · Escritorio',
            caption: 'Inicio en escritorio: barra lateral, búsqueda arriba y dos columnas.',
            alt: 'Mockup de escritorio del inicio de Lavrel',
          },
        ],
      },
      {
        id: 'landing',
        name: 'Landing page · MapPigall',
        summary:
          'Landing de una app de rutas accesibles: del wireframe a la alta fidelidad, con descarga, opiniones y formulario.',
        tools: 'Figma · wireframe · alta fidelidad',
        shots: [
          {
            ...img.wireframe,
            step: '01 · Wireframe',
            caption: 'Estructura: mensaje, llamada a la acción, opiniones, formulario y tiendas.',
            alt: 'Wireframe de escritorio de la landing de MapPigall',
          },
          {
            ...img.hifi,
            step: '02 · Alta fidelidad',
            caption: 'La misma estructura con marca, opiniones reales y código QR.',
            alt: 'Diseño en alta fidelidad de la landing de MapPigall',
          },
        ],
      },
      {
        id: 'portfolio',
        name: 'Este portfolio',
        summary:
          'El menú en árbol, la pantalla central y el mando de madera salen de este mockup; aquí ya son código.',
        tools: 'Figma · React · TypeScript',
        shots: [
          {
            ...img.mockup,
            step: '01 · Mockup',
            caption: 'Menú ".dev" en árbol y la pantalla en el centro.',
            alt: 'Mockup de escritorio del portfolio con el menú en árbol y una pantalla central',
          },
          {
            ...img.remote,
            step: '02 · Mando',
            caption: 'El panel de madera con tres botones, como el de una tele antigua.',
            alt: 'Mockup móvil con un panel de madera de tres botones redondos',
          },
        ],
      },
    ],
  },
  en: {
    kicker: 'design',
    title: 'From idea to screen',
    intro:
      'I design in Figma before I write code: branding, wireframes, phone and desktop mockups. Here are three cases, step by step.',
    openLabel: 'Open full size',
    cases: [
      {
        id: 'lavrel',
        name: 'Lavrel',
        summary:
          'Branding and the full app design: more than 30 phone screens and their desktop versions, approved before coding them.',
        tools: 'Figma · branding · mobile-first · desktop',
        shots: [
          {
            ...img.palette,
            step: '01 · Brand',
            caption: 'Palette, type (Manrope and IBM Plex Mono) and button shape.',
            alt: "Lavrel's brand sheet with the colour palette, type and buttons",
          },
          {
            ...img.welcome,
            step: '02 · Phone',
            caption: 'Welcome screen with the cube-L logo.',
            alt: "Phone mockup of Lavrel's welcome screen",
          },
          {
            ...img.ai,
            step: '02 · Phone',
            caption: 'The AI guide, citing its sources.',
            alt: "Phone mockup of Lavrel's AI achievement guide",
          },
          {
            ...img.lavrelDesktop,
            step: '03 · Desktop',
            caption: 'Desktop home: sidebar, search on top and two columns.',
            alt: "Desktop mockup of Lavrel's home",
          },
        ],
      },
      {
        id: 'landing',
        name: 'Landing page · MapPigall',
        summary:
          'A landing page for an accessible-routes app: from wireframe to high fidelity, with download, reviews and a form.',
        tools: 'Figma · wireframe · high fidelity',
        shots: [
          {
            ...img.wireframe,
            step: '01 · Wireframe',
            caption: 'Structure: message, call to action, reviews, form and stores.',
            alt: 'Desktop wireframe of the MapPigall landing page',
          },
          {
            ...img.hifi,
            step: '02 · High fidelity',
            caption: 'The same structure with branding, real reviews and a QR code.',
            alt: 'High-fidelity design of the MapPigall landing page',
          },
        ],
      },
      {
        id: 'portfolio',
        name: 'This portfolio',
        summary:
          'The tree menu, the central screen and the wooden remote come from this mockup; here they are code.',
        tools: 'Figma · React · TypeScript',
        shots: [
          {
            ...img.mockup,
            step: '01 · Mockup',
            caption: 'The ".dev" tree menu and the screen in the middle.',
            alt: 'Desktop mockup of the portfolio with a tree menu and a central screen',
          },
          {
            ...img.remote,
            step: '02 · Remote',
            caption: 'A wooden panel with three buttons, like an old TV set.',
            alt: 'Phone mockup with a wooden panel of three round buttons',
          },
        ],
      },
    ],
  },
};
