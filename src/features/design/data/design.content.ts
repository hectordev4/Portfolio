import type { Localized } from '@/core/i18n';
import landingHifi from '../assets/landing-hifi.webp';
import landingWireframe from '../assets/landing-wireframe.webp';
import lavrelAi from '../assets/lavrel-mock-ai.webp';
import lavrelDesktop from '../assets/lavrel-mock-desktop.webp';
import lavrelPalette from '../assets/lavrel-palette.webp';
import lavrelWelcome from '../assets/lavrel-mock-welcome.webp';
import portfolioDesktopEn from '../assets/portfolio-desktop-en.webp';
import portfolioDesktopEs from '../assets/portfolio-desktop-es.webp';
import portfolioPhoneEn from '../assets/portfolio-phone-en.webp';
import portfolioPhoneEs from '../assets/portfolio-phone-es.webp';
import portfolioRemoteEn from '../assets/portfolio-remote-en.webp';
import portfolioRemoteEs from '../assets/portfolio-remote-es.webp';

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
  // Captures of the current build, one per language so the pictures match the page
  builtDesktop: {
    es: { src: portfolioDesktopEs },
    en: { src: portfolioDesktopEn },
    width: 1200,
    height: 750,
  },
  builtRemote: { es: { src: portfolioRemoteEs }, en: { src: portfolioRemoteEn }, width: 320, height: 739 },
  builtPhone: { es: { src: portfolioPhoneEs }, en: { src: portfolioPhoneEn }, width: 390, height: 844 },
};
const built = (shot: (typeof img)['builtDesktop'], lang: 'es' | 'en') => ({
  src: shot[lang].src,
  width: shot.width,
  height: shot.height,
});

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
          'Empezó como un mockup en Figma: un menú en árbol, una pantalla central y un panel de madera. Al construirlo se convirtió en una tele con canales y un mando de palisandro. Así queda hoy.',
        tools: 'Figma · React · TypeScript',
        shots: [
          {
            ...built(img.builtDesktop, 'es'),
            step: '01 · Escritorio',
            caption: 'La tele ocupa la ventana; a la izquierda, el mando con un interruptor por canal.',
            alt: 'El portfolio en escritorio: la portada como una tele verde y, a la izquierda, el mando de madera',
          },
          {
            ...built(img.builtRemote, 'es'),
            step: '02 · Mando',
            caption:
              'Palisandro con canto de aluminio: idioma analógico, pantalla de canal, un interruptor por canal y accesos a GitHub, LinkedIn y email.',
            alt: 'El mando de escritorio: interruptor ES/EN, pantalla con el canal y siete interruptores numerados',
          },
          {
            ...built(img.builtPhone, 'es'),
            step: '03 · Móvil',
            caption:
              'En el móvil el mando va arriba y dos flechas a los lados cambian de canal; la guía muestra todos los canales.',
            alt: 'El portfolio en el móvil: el mando de madera arriba, la portada como una tele y las flechas a los lados',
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
          'It began as a Figma mockup: a tree menu, a central screen and a wooden panel. Building it, it turned into a TV with channels and a rosewood remote. This is how it looks today.',
        tools: 'Figma · React · TypeScript',
        shots: [
          {
            ...built(img.builtDesktop, 'en'),
            step: '01 · Desktop',
            caption: 'The TV fills the window; on the left, the remote with one switch per channel.',
            alt: 'The portfolio on desktop: the home screen as a green TV and the wooden remote on the left',
          },
          {
            ...built(img.builtRemote, 'en'),
            step: '02 · Remote',
            caption:
              'Rosewood with an aluminium edge: an analog language switch, the channel display, one switch per channel and keys to GitHub, LinkedIn and email.',
            alt: 'The desktop remote: ES/EN switch, a display with the channel and seven numbered switches',
          },
          {
            ...built(img.builtPhone, 'en'),
            step: '03 · Phone',
            caption:
              'On a phone the remote sits at the top and two arrows on the sides change channel; the guide shows every channel.',
            alt: 'The portfolio on a phone: the wooden remote at the top, the home screen as a TV and the arrows on the sides',
          },
        ],
      },
    ],
  },
};
