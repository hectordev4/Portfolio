import { GithubIcon } from '@/shared/ui/icons';
import { Tag } from '@/shared/ui/Tag';
import { useLang } from '@/core/i18n';
import desktopEn from '../assets/portfolio-desktop-en.webp';
import desktopEs from '../assets/portfolio-desktop-es.webp';
import phoneEn from '../assets/portfolio-phone-en.webp';
import phoneEs from '../assets/portfolio-phone-es.webp';
import type { CaseStudy } from '../models/project';
import { ProjectMedia } from './ProjectMedia';

/** Captures of the current build, taken in each language so the page and the pictures match. */
const SHOTS = {
  es: { desktop: desktopEs, phone: phoneEs },
  en: { desktop: desktopEn, phone: phoneEn },
} as const;

/** This portfolio as a project of its own: what it is, how it's built, and captures of the current build. */
export function PortfolioCase({ study }: { study: CaseStudy }) {
  const shots = SHOTS[useLang().lang];

  return (
    <article
      aria-labelledby={`${study.slug}-name`}
      className="mt-12 rounded-3xl border border-slate-line bg-rich-black/80 p-5 sm:p-8 lg:p-10"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
        <ProjectMedia
          name={study.name}
          url="github.com/hectordev4/portfolio"
          desktop={{ src: shots.desktop, alt: study.media.desktop }}
          phone={{ src: shots.phone, alt: study.media.phone }}
        />

        <div>
          <p className="font-mono text-xs text-ink-muted">{study.meta}</p>
          <h3 id={`${study.slug}-name`} className="mt-2 text-3xl font-bold text-ink">
            {study.name}
          </h3>
          <p className="mt-4 leading-relaxed text-ink/85">{study.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={study.stackLabel}>
            {study.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </ul>
          <a
            href={study.link.href}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-phosphor/40 px-5 text-sm text-phosphor-soft transition hover:border-phosphor hover:text-phosphor"
          >
            <GithubIcon size={18} />
            {study.link.label}
          </a>
        </div>
      </div>
    </article>
  );
}
