import { useEffect, useState } from 'react';
import { useChannelNumber } from '@/core/channels';
import { useLocalized } from '@/core/i18n';
import { PROFILE } from '@/shared/data/profile';
import { CvLink } from '@/shared/ui/CvLink';
import { Section } from '@/shared/ui/Section';
import { CheckIcon, CopyIcon, GithubIcon, LinkedinIcon, MailIcon } from '@/shared/ui/icons';
import { contactContent } from '../data/contact.content';

export function Contact() {
  const t = useLocalized(contactContent);
  const index = useChannelNumber('contact');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <Section id="contact" index={index} kicker={t.kicker} title={t.title} intro={t.intro}>
      <div className="rounded-3xl border border-phosphor/30 bg-rich-black/80 p-5 shadow-[0_0_60px_-20px_rgb(51_231_39/0.35)] sm:p-8">
        <p className="font-mono text-sm break-all text-phosphor sm:text-lg">{PROFILE.email}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-phosphor px-6 font-medium text-night transition hover:bg-phosphor-soft"
          >
            <MailIcon size={18} />
            {t.emailCta}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-line px-6 text-ink transition hover:border-phosphor/60 hover:text-phosphor"
          >
            {copied ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
            <span aria-live="polite">{copied ? t.copied : t.copy}</span>
          </button>
          <CvLink />
        </div>
        <ul className="mt-6 flex flex-wrap gap-3">
          <li>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-ink-muted hover:text-phosphor"
            >
              <LinkedinIcon size={18} /> linkedin.com/in/hector-valverde
            </a>
          </li>
          <li>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-ink-muted hover:text-phosphor"
            >
              <GithubIcon size={18} /> github.com/{PROFILE.handle}
            </a>
          </li>
        </ul>
      </div>
    </Section>
  );
}

/** Copyright and credits. `page`: under the channel (phones). `sidebar`: at the foot of the desktop sidebar. */
export function Footer({ variant = 'page' }: { variant?: 'page' | 'sidebar' }) {
  const t = useLocalized(contactContent);
  const credit = (
    <>
      {t.footer} {t.effectCredit}{' '}
      <a
        href="https://github.com/hectordev4/tvScreenFX"
        target="_blank"
        rel="noreferrer"
        className="text-phosphor-soft hover:text-phosphor"
      >
        tvScreenFX
      </a>
    </>
  );

  if (variant === 'sidebar') {
    return (
      <footer className="mx-5 border-t border-slate-line/70 pt-3 pb-4 font-mono text-[10px] leading-relaxed text-ink-muted">
        <p>
          {t.contactMe}:{' '}
          <a href={`mailto:${PROFILE.email}`} className="text-phosphor hover:underline">
            {PROFILE.email}
          </a>
        </p>
        <p className="mt-1">
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <p className="mt-1">{credit}</p>
      </footer>
    );
  }

  return (
    <footer className="mt-6 border-t border-slate-line/60 px-5 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] font-mono text-xs text-ink-muted sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3">
        <p>
          {t.contactMe}:{' '}
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex min-h-11 items-center text-phosphor hover:underline"
          >
            {PROFILE.email}
          </a>
        </p>
        <p>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <p>{credit}</p>
      </div>
    </footer>
  );
}
