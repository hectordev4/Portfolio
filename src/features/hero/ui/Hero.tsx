import { LanguageSwitch, useLocalized } from '@/core/i18n';
import { TvScreen } from '@/features/crt';
import { PROFILE } from '@/shared/data/profile';
import { CvLink } from '@/shared/ui/CvLink';
import { ArrowDownIcon, GithubIcon, LinkedinIcon, MailIcon, PinIcon } from '@/shared/ui/icons';
import { heroContent } from '../data/hero.content';
import { ChannelGuide } from './ChannelGuide';

const socials = [
  { href: PROFILE.github, label: 'GitHub', Icon: GithubIcon },
  { href: PROFILE.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  { href: `mailto:${PROFILE.email}`, label: 'Email', Icon: MailIcon },
] as const;

export function Hero() {
  const t = useLocalized(heroContent);

  return (
    <header
      id="home"
      className="p-3 [--home-h:calc(100svh-1.5rem-66px-env(safe-area-inset-bottom))] lg:p-6 lg:[--home-h:calc(100svh-3rem)]"
    >
      {/* The whole home fits the window: the TV is exactly the screen's height and everything inside shrinks with it */}
      <TvScreen powerOn className="h-(--home-h) min-h-(--home-h)">
        <div className="flex h-(--home-h) flex-col px-5 pt-4 pb-3 sm:px-8 lg:px-14 lg:py-[clamp(1rem,4vh,2.5rem)]">
          <div className="flex shrink-0 items-center justify-between gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              title="GitHub"
              className="crt-glow font-mono text-sm whitespace-nowrap text-phosphor hover:underline"
            >
              {PROFILE.handle}
              <span className="crt-caret" aria-hidden="true" />
            </a>
            <div className="flex items-center gap-1">
              <ul className="flex lg:hidden" aria-label="Links">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="grid size-9 lg:size-10 place-items-center rounded-full text-phosphor-soft transition hover:bg-phosphor/10 hover:text-phosphor"
                    >
                      <Icon size={18} />
                    </a>
                  </li>
                ))}
              </ul>
              <LanguageSwitch className="ml-1 lg:hidden" />
            </div>
          </div>

          <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-[clamp(0.75rem,2.2vh,1.5rem)] pt-[clamp(0.5rem,2.5vh,2rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:grid-rows-1 lg:items-center lg:gap-10 lg:py-[clamp(0.5rem,2vh,1.5rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
            <div className="max-w-3xl">
              <p className="font-mono text-xs text-phosphor-soft/80 lg:text-sm">
                <span aria-hidden="true">C:\&gt; </span>
                {t.prompt}
              </p>
              <h1 className="crt-glow mt-[clamp(0.25rem,1vh,0.75rem)] font-mono text-[clamp(1.6rem,4.6vh,2.5rem)] leading-[1.05] text-phosphor sm:text-[clamp(2rem,6vh,3.5rem)] lg:text-[clamp(2.25rem,6.4vh,4.5rem)]">
                {PROFILE.name}
              </h1>
              <p className="mt-[clamp(0.375rem,1.4vh,1rem)] text-[clamp(1.05rem,2.6vh,1.5rem)] font-medium text-ink">
                {t.role}
              </p>
              <p className="mt-0.5 font-mono text-xs text-phosphor-soft lg:text-sm">{t.stack}</p>
              <p className="mt-[clamp(0.5rem,2vh,1.5rem)] max-w-xl text-[clamp(0.8rem,1.9vh,1.125rem)] leading-snug text-ink/85 lg:leading-relaxed">
                {t.pitch}
              </p>

              <div className="mt-[clamp(0.5rem,2vh,1.5rem)] text-sm text-ink-muted">
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="size-2 rounded-full bg-phosphor shadow-[0_0_8px_var(--color-phosphor)]"
                      aria-hidden="true"
                    />
                    {t.status}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <PinIcon size={16} />
                    {PROFILE.city}
                  </span>
                </p>
              </div>

              <div className="mt-[clamp(0.5rem,2.2vh,2rem)] flex gap-2 lg:flex-wrap lg:gap-3">
                <a
                  href="#/projects"
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-phosphor px-3 whitespace-nowrap text-sm font-medium text-night transition hover:bg-phosphor-soft sm:flex-none lg:min-h-12 lg:px-6 lg:text-base"
                >
                  {t.primaryCta}
                </a>
                <a
                  href="#/contact"
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-phosphor/60 px-3 whitespace-nowrap text-sm font-medium text-phosphor transition hover:bg-phosphor/10 sm:flex-none lg:min-h-12 lg:px-6 lg:text-base"
                >
                  {t.secondaryCta}
                </a>
                <CvLink compact className="shrink-0 whitespace-nowrap" />
              </div>
            </div>

            <ChannelGuide className="min-h-[7.5rem] lg:max-h-full" />
          </div>

          <a
            href="#/about"
            className="mx-auto mt-2 hidden shrink-0 items-center gap-2 font-mono text-xs text-phosphor-soft/70 hover:text-phosphor lg:inline-flex"
          >
            <ArrowDownIcon size={16} className="crt-bob -rotate-90" />
            {t.scroll}
          </a>
        </div>
      </TvScreen>
    </header>
  );
}
