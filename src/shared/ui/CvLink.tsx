import { useLang } from '@/core/i18n';
import { PROFILE } from '@/shared/data/profile';
import { DownloadIcon } from './icons';

const LABEL = { es: 'Descargar CV', en: 'Download CV' } as const;
const FORMAT = { es: 'PDF, en español', en: 'PDF, in English' } as const;

/** The CV in the page's language, as a PDF download. */
export function CvLink({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const { lang } = useLang();
  return (
    <a
      href={PROFILE.cv[lang]}
      download
      className={`inline-flex ${compact ? 'min-h-11 px-3 text-sm lg:min-h-12 lg:px-6 lg:text-base' : 'min-h-12 px-6'} items-center justify-center gap-2 rounded-full border border-violet/70 font-medium text-violet-soft transition hover:bg-violet/10 hover:text-ink ${className}`}
    >
      <DownloadIcon size={18} />
      {compact ? (
        <>
          <span className="sm:hidden">CV</span>
          <span className="hidden sm:inline">{LABEL[lang]}</span>
        </>
      ) : (
        <span>{LABEL[lang]}</span>
      )}{' '}
      <span className="sr-only">({FORMAT[lang]})</span>
    </a>
  );
}
