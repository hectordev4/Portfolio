import { useLang } from '@/core/i18n';
import { PROFILE } from '@/shared/data/profile';
import { DownloadIcon } from './icons';

const LABEL = { es: 'Descargar CV', en: 'Download CV' } as const;
const FORMAT = { es: 'PDF, en español', en: 'PDF, in English' } as const;

/** The CV in the page's language, as a PDF download. */
export function CvLink({ className = '' }: { className?: string }) {
  const { lang } = useLang();
  return (
    <a
      href={PROFILE.cv[lang]}
      download
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-violet/70 px-6 font-medium text-violet-soft transition hover:bg-violet/10 hover:text-ink ${className}`}
    >
      <DownloadIcon size={18} />
      <span>{LABEL[lang]}</span> <span className="sr-only">({FORMAT[lang]})</span>
    </a>
  );
}
