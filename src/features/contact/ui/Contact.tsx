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

export function Footer() {
  const t = useLocalized(contactContent);
  return (
    <footer className="border-t border-slate-line/60 px-5 pt-8 pb-40 font-mono text-xs text-ink-muted sm:px-8 lg:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <p>
          {t.footer} {t.effectCredit}{' '}
          <a
            href="https://github.com/hectordev4/tvScreenFX"
            target="_blank"
            rel="noreferrer"
            className="text-phosphor-soft hover:text-phosphor"
          >
            tvScreenFX
          </a>
        </p>
      </div>
    </footer>
  );
}
