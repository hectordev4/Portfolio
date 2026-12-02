# hectordev4 — portfolio

Personal portfolio of **Hector Valverde Cana**, full-stack developer (Angular · React · TypeScript · Spring Boot) in Barcelona.

The whole site is an old TV: the home screen uses the CRT effect from [tvScreenFX](https://github.com/hectordev4/tvScreenFX), every section is a channel, changing channel slides the page sideways, and leaving or coming back to home adds a burst of static while the TV switches on again. The design follows Hector's Mockup-Portfolio file in Figma.

**Channels:** 00 Home · 01 About · 02 Projects · 03 Design · 04 Background · 05 Skills · 06 Contact

## Features
- **Channels**: every section is a TV channel with its own address (`#/projects`, `#/contact`...). Changing channel slides the page left or right, by channel order, in about the time of a finger swipe (320 ms); both pages share one curve so they move as one strip, and the old page leaves from where you had scrolled; leaving or coming back to the home channel adds a short burst of static; Back and Forward work, and focus moves to the new channel's heading. With `prefers-reduced-motion` the change is instant
- **CRT first screen**: the [tvScreenFX](https://github.com/hectordev4/tvScreenFX) effect (glow, scanlines, rolling bar, static) as a React component; it stops with `prefers-reduced-motion`
- **The TV turns on**: every time the home channel appears (on arrival and when coming back), the screen switches on like an old CRT (a dot, a line, then the picture with a flash); never with `prefers-reduced-motion`
- **Spanish and English**: `?lang=es|en` in the address, then the last choice, then the browser language (Spanish or Catalan → es). The ES / EN switch is one button: a click anywhere on it flips the language
- **Hero**: on desktop it fits the window with nothing to scroll (the TV is exactly the window's height and the type and spacing shrink with it); on phones the TV grows as tall as it needs so the whole channel guide shows. Name, role, short pitch, links to GitHub, LinkedIn and email (on desktop they're on the remote), the three buttons in one row, and the **channel guide**: a terminal that lists the channels as rows to tap, each with a `›`, under a pulsing point and "Tap a channel to see more!" (no typing)
- **Mobile-first**: designed at 390 px, adapted for desktop from 1024 px
- **About**: the career told as a signal chain (sound, customers, teaching, design, code), each stage with what it gives me today, and the three soft skills backed by something real
- **Featured project**: Lavrel, with real captures of the live app (desktop and phone), the live app and both repositories, highlights, stack, and **How I built it**: five decisions from the project wiki, each with why and what was turned down; then **this portfolio** as a project of its own, with captures of the current build in each language (desktop remote on Skills, phone home screen), its stack and a link to the code; and HAMD (Movies-Hector-Albert, a team movie app in Angular)
- **Design**: the Figma process in three cases (Lavrel: brand, phone and desktop mockups; the MapPigall landing page: wireframe to high fidelity; this portfolio, from the first Figma mockup to how it looks today, with captures of the build in each language: desktop, the remote and the phone), each image described and linked at full size; the steps scroll sideways on phones
- **Experience and education**: two timelines, with the same wording as the CVs
- **Skills as a mixing desk**: every skill is a horizontal fader set to Daily, Solid or Learning, with its name and level written on top so they read left to right (no sideways scrolling on phones), grouped in three buses side by side on desktop; every language is an analog VU meter (native at 0 VU); the three soft skills. Faders slide in and needles swing in, except with `prefers-reduced-motion`; levels are written out for screen readers. Levels live in `skills.content.ts`
- **Contact**: email (contact@hectorvalverde.dev) with mailto and copy-to-clipboard, LinkedIn, GitHub
- **Footer**: "Contact me: contact@hectorvalverde.dev", the copyright and the credits; on desktop at the foot of the sidebar under the remote, with a line above; on phones, at the end of every channel, home included
- **CV download**: the Full-Stack CV as a PDF in the page's language (Spanish or English), from the hero and the Contact channel. The PDFs are exported from the Figma CVs with a text layer, so their text can be searched and copied
- **Channel controls**: on desktop, a tall version of the wooden remote (IR window and `.hectordev4` mark, an analog ES / EN slide switch, channel display, one charcoal push switch per channel with the one on air pressed and lit green, and small black keys with the white GitHub, LinkedIn and email logos; no back / forward arrows, every channel has its own switch); on phones, a slim remote across the top in dark Indian rosewood with a 2 px brushed-aluminium edge: the guide (a square with three carved lines, the channel list opens below) and a display with the current channel; two discreet white arrows on the side edges (50 px wide to tap, at mid-height) change channel with the same slide; phones that can buzz on each press. Arrow keys, the TV-remote ChannelUp / ChannelDown keys, a sideways swipe on a touch screen and a two-finger sideways swipe on a trackpad also change channel (one channel per swipe, momentum included; anything that scrolls sideways, like the Design steps, keeps its own scroll, and the browser's swipe-to-go-back is turned off so it doesn't fight it; visited channels stay in the page, hidden, so a second swipe works without moving the pointer); an on-screen label shows "CH 01 PROJECTS" for a moment after each switch
- **Accessible**: one h1, labelled sections, skip link, visible focus, 44–56 px touch targets, the new channel announced and focused, every animation off with `prefers-reduced-motion`
- **hectordev4 once per screen**: the handle links to GitHub, inside the TV on home and top right on desktop everywhere else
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
| `npm run deploy` | Build, then deploy `dist/` to Cloudflare with Wrangler (`npx wrangler login` first) |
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
  features/       one folder per channel, plus the CRT screen and the nav
    crt/          TvScreen: the tvScreenFX layers as a React component
    hero/         first screen and the channel guide terminal
    about/        the career as a signal chain
    projects/     Lavrel, this portfolio and other repositories
    design/       Figma process: Lavrel, MapPigall landing page, this portfolio
    experience/   education and work timelines
    skills/       mixing desk: faders, VU meters, soft skills
    contact/      contact card and footer
    nav/          wooden remotes (desktop sidebar, phone top bar), side arrows, keys, swipes, on-screen label
  shared/         pieces used by several features (profile data, icons, Section, Tag, CvLink)
  styles/         global CSS and theme tokens
```

## Editing content
The channel line-up (order and numbers) is in `src/app/channels.tsx`.

Text lives in `src/features/*/data/*.content.ts`, written once in Spanish (`es`) and once in English (`en`). TypeScript checks that both languages have every field.

Lavrel captures live in `src/features/projects/assets/` (WebP); replace the files to update them. Their descriptions (alt text) are in `projects.content.ts`.

## Deploy
Static site on **Cloudflare Workers** (static assets, no Worker script). `wrangler.jsonc` points Cloudflare at `dist/` and answers any unknown path with `index.html`; channels live in the hash (`#/projects`), so every page is served from `/`.

**From GitHub (Workers Builds):** in the Cloudflare dashboard, Workers & Pages → Create → Import a repository → `hectordev4/portfolio`, production branch `main`.
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (the default)
- Build variable: `VITE_SITE_URL` = the site's public address, for example `https://hectordev4-portfolio.<your-subdomain>.workers.dev` (no trailing slash)

**From your machine:** `npx wrangler login` once, then `VITE_SITE_URL=https://… npm run deploy`.

`VITE_SITE_URL` is read when the site is built, so it goes in the build variables, not in the Worker's runtime variables: LinkedIn and other sites need an absolute address for the share image. Without it the image path stays relative.

To update a CV, replace `public/cv/hector-valverde-cv-es.pdf` or `-en.pdf`.

## Changelog
### 0.2.0
- Deployed on Cloudflare Workers (static assets, `wrangler.jsonc`, `npm run deploy`)
- Phones: the remote moves to the top (guide and channel display only); two discreet side arrows change channel
- The channel guide only lists the channels, as rows to tap with a pulsing hint; no more typing or commands. On phones, Home grows so the whole guide shows
- Footer with "Contact me" on every channel (and under the desktop remote); the site's email is now contact@hectorvalverde.dev
- The CV PDFs carry the new email
- The portfolio captures (Projects, Design) and the share image are retaken from this build

### 0.1.0
- Rebuilt in React + TypeScript with feature folders, Tailwind 4 and Vitest
- The site as a TV: every section a channel with its own address; every switch slides the page in about the time of a swipe, leaving or returning to home adds a burst of static, and the screen switches on every time home appears
- Channel controls: a wooden remote on desktop (one switch per channel, an analog language switch, GitHub, LinkedIn and email keys) and on phones (guide, < and >); arrow keys, touch swipes, two-finger trackpad swipes and an on-screen channel label
- Home fits the window on any screen: tvScreenFX, an interactive channel guide, CV download
- Channels: About (a signal chain from sound to code), Projects (real Lavrel captures and five decisions from its wiki, this portfolio with captures of the build, HAMD), Design (Figma process, and this portfolio from its first mockup to today), Background, Skills (a mixing desk with horizontal faders and VU meters), Contact
- Spanish and English throughout, with a one-click language switch and the Full-Stack CV in each language
- The copyright and credits at the foot of the desktop sidebar
- CI on GitHub Actions; meta tags and a share image
