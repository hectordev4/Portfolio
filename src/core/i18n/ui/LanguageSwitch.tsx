import { useLang } from '../hooks';
import { LANGS, type Lang } from '../lang';

const LABELS: Record<Lang, { short: string; name: string }> = {
  es: { short: 'ES', name: 'Español' },
  en: { short: 'EN', name: 'English' },
};

export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label={lang === 'es' ? 'Idioma' : 'Language'}
      className={`inline-flex rounded-full border border-phosphor/40 bg-night/60 p-0.5 font-mono text-xs backdrop-blur ${className}`}
    >
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          aria-label={LABELS[l].name}
          onClick={() => setLang(l)}
          className="min-h-9 min-w-11 rounded-full px-3 text-phosphor-soft transition-colors aria-pressed:bg-phosphor aria-pressed:text-night"
        >
          {LABELS[l].short}
        </button>
      ))}
    </div>
  );
}
