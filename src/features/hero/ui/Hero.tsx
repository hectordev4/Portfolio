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
    <header id="home" className="p-3 lg:p-6">
      <TvScreen powerOn className="min-h-[calc(100svh-1.5rem)] lg:min-h-[calc(100svh-3rem)]">
        <div className="flex min-h-[inherit] flex-col px-5 pt-5 pb-6 sm:px-8 lg:px-16 lg:pt-10 lg:pb-10">
          <div className="flex items-center justify-between gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              title="GitHub"
              className="crt-glow font-mono text-sm text-phosphor hover:underline"
            >
              {PROFILE.handle}
              <span className="crt-caret" aria-hidden="true" />
            </a>
            <LanguageSwitch className="lg:hidden" />
          </div>

          <div className="my-auto grid items-center gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]">
            <div className="max-w-3xl">
              <p className="font-mono text-sm text-phosphor-soft/80">
                <span aria-hidden="true">C:\&gt; </span>
                {t.prompt}
              </p>
              <h1 className="crt-glow mt-3 font-mono text-[2.5rem] leading-[1.05] text-phosphor sm:text-6xl lg:text-7xl">
                {PROFILE.name}
              </h1>
              <p className="mt-4 text-xl font-medium text-ink sm:text-2xl">{t.role}</p>
              <p className="mt-1 font-mono text-sm text-phosphor-soft">{t.stack}</p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/85 lg:text-lg">{t.pitch}</p>

              <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-muted">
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

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#/projects"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-phosphor px-6 font-medium text-night transition hover:bg-phosphor-soft"
                >
                  {t.primaryCta}
                </a>
                <a
                  href="#/contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-phosphor/60 px-6 font-medium text-phosphor transition hover:bg-phosphor/10"
                >
                  {t.secondaryCta}
                </a>
                <CvLink />
              </div>

              <ul className="mt-8 flex gap-2" aria-label="Links">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="grid size-12 place-items-center rounded-full text-phosphor-soft transition hover:bg-phosphor/10 hover:text-phosphor"
                    >
                      <Icon size={22} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ChannelGuide />
          </div>

          <a
            href="#/about"
            className="mx-auto inline-flex items-center gap-2 font-mono text-xs text-phosphor-soft/70 hover:text-phosphor"
          >
            <ArrowDownIcon size={16} className="crt-bob -rotate-90" />
            {t.scroll}
          </a>
        </div>
      </TvScreen>
    </header>
  );
}
