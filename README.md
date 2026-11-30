# hectordev4 — portfolio

Personal portfolio of **Hector Valverde Cana**, full-stack developer (Angular · React · TypeScript · Spring Boot) in Barcelona.

The first screen sits inside an old TV, using the CRT effect from [tvScreenFX](https://github.com/hectordev4/tvScreenFX). The rest of the page is a readable dark layout in the same palette.

## Features
- **Channels**: every section is a TV channel with its own address (`#/projects`, `#/contact`...). Changing channel slides the page left or right, by channel order, under a short burst of static; Back and Forward work, and focus moves to the new channel's heading. With `prefers-reduced-motion` the change is instant
- **CRT first screen**: the [tvScreenFX](https://github.com/hectordev4/tvScreenFX) effect (glow, scanlines, rolling bar, static) as a React component; it stops with `prefers-reduced-motion`
- **The TV turns on**: on the first visit the screen switches on like an old CRT (a dot, a line, then the picture with a flash). It plays once per visit and never with `prefers-reduced-motion`
- **Spanish and English**: `?lang=es|en` in the address, then the last choice, then the browser language (Spanish or Catalan → es)
- **Hero**: name, role, short pitch, links to GitHub, LinkedIn and email, and an interactive **channel guide**: a terminal that lists the channels (click one) and takes commands (a number such as `2` or `ch 02`, a channel name in Spanish or English, `help` / `ayuda`, `clear`)
- **Mobile-first**: designed at 390 px, adapted for desktop from 1024 px
- **About**: the career told as a signal chain (sound, customers, teaching, design, code), each stage with what it gives me today, and the three soft skills backed by something real
- **Featured project**: Lavrel, with real captures of the live app (desktop and phone), the live app and both repositories, highlights, stack, and **How I built it**: five decisions from the project wiki, each with why and what was turned down; below it, HAMD (Movies-Hector-Albert, a team movie app in Angular) and this repo
- **Design**: the Figma process in three cases (Lavrel: brand, phone and desktop mockups; the MapPigall landing page: wireframe to high fidelity; this portfolio's own mockup), each image described and linked at full size; the steps scroll sideways on phones
- **Experience and education**: two timelines, with the same wording as the CVs
- **Skills as a mixing desk**: every skill is a fader set to Daily, Solid or Learning, grouped in three buses; every language is an analog VU meter (native at 0 VU); the three soft skills. Faders rise and needles swing in, except with `prefers-reduced-motion`; levels are written out for screen readers. Levels live in `skills.content.ts`
- **Contact**: email with mailto and copy-to-clipboard, LinkedIn, GitHub; footer
- **CV download**: the Full-Stack CV as a PDF in the page's language (Spanish or English), from the hero, the Contact channel and the guide's `cv` command. The PDFs are exported from the Figma CVs with a text layer, so their text can be searched and copied
- **Channel controls**: on desktop, the `.dev |` tree from the Mockup-Portfolio design (purple branches, numbered channels, language switch); on phones, a bar with channel down, the channel guide and channel up. Arrow keys, the TV-remote ChannelUp / ChannelDown keys and a sideways swipe also change channel; an on-screen label shows "CH 01 PROJECTS" for a moment after each switch
- **Accessible**: one h1, labelled sections, skip link, visible focus, 44–56 px touch targets
- **No third-party requests**: fonts self-hosted with Fontsource, icons as inline SVG
- **Share previews**: meta description, Open Graph tags and a 1200×630 image of the TV home screen (`public/og.jpg`)

## Stack
- React 19 + TypeScript (strict, `noUncheckedIndexedAccess`), Vite
- Tailwind CSS 4 (theme tokens in `src/styles/global.css`)
- Vitest + Testing Library (jsdom), ESLint (typescript-eslint), Prettier
- GitHub Actions: lint, tests, type-check and build on every push to `main` and `dev` and on every pull request

## Scripts
| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type-check, then production build in `dist/` |
| `npm run typecheck` | Type-check only |
| `npm test` | Unit tests (Vitest) |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

## Structure
Feature folders, imported one way only: `app` → `features` → `shared` / `core`. Each feature keeps its content per language in `data/`, its types in `models/` and its components (with their specs) in `ui/`, and exposes only an `index.ts`.

```
src/
  app/            App: providers and the channel line-up (app/channels.tsx)
  core/channels/  channel line-up, hash routing, the slide and static transition
  core/i18n/      language detection, provider, hooks, ES/EN switch
  features/       one folder per section of the page
    crt/          TvScreen: the tvScreenFX layers as a React component
    hero/         first screen and the channel guide terminal
    about/        the career as a signal chain
    projects/     Lavrel and other repositories
    design/       Figma process: Lavrel, MapPigall landing page, this portfolio
    experience/   education and work timelines
    skills/       mixing desk: faders, VU meters, soft skills
    contact/      contact card and footer
    nav/          channel tree (desktop), channel bar (phones), keys, swipe, on-screen label
  shared/         pieces used by several features (profile data, icons, Section, Tag)
  styles/         global CSS and theme tokens
```

## Editing content
Text lives in `src/features/*/data/*.content.ts`, written once in Spanish (`es`) and once in English (`en`). TypeScript checks that both languages have every field.

Lavrel captures live in `src/features/projects/assets/` (WebP); replace the files to update them. Their descriptions (alt text) are in `projects.content.ts`.

## Deploy
Static site: `npm run build` and serve `dist/`. On Vercel, import the repository; the Vite preset needs no settings.

Set `VITE_SITE_URL` to the site's public address (for example `https://hectordev4.vercel.app`, no trailing slash) in Vercel's environment variables: LinkedIn and other sites need an absolute address for the share image. Without it the image path stays relative.

To update a CV, replace `public/cv/hector-valverde-cv-es.pdf` or `-en.pdf`.

## Changelog
### 0.1.0
- Rebuilt in React + TypeScript with feature folders, Tailwind 4 and Vitest
- tvScreenFX as the first screen; Spanish and English
- Hero, Lavrel (plus HAMD and this repo), experience and education, skills, contact
- Scroll-aware navigation (tab bar on phones, top bar on desktop)
- CI on GitHub Actions; meta and share tags
