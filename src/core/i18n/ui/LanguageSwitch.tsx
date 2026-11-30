import { useLang } from '../hooks';
import type { Lang } from '../lang';

const OTHER: Record<Lang, Lang> = { es: 'en', en: 'es' };
const LABEL: Record<Lang, (other: string) => string> = {
  es: (other) => `Idioma: español. Cambiar a ${other}`,
  en: (other) => `Language: English. Switch to ${other}`,
};
const NAME: Record<Lang, string> = { es: 'español', en: 'English' };

/**
 * One switch for both languages: a click anywhere on it flips ES ⇄ EN, and the green thumb slides
 * to the language in use.
 */
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  const next = OTHER[lang];

  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={LABEL[lang](NAME[next])}
      data-lang={lang}
      className={`group relative inline-grid min-h-9 grid-cols-2 items-center rounded-full border border-phosphor/40 bg-night/60 p-0.5 font-mono text-xs backdrop-blur transition hover:border-phosphor/80 ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-phosphor shadow-[0_0_10px_rgb(51_231_39/0.5)] transition-transform duration-200 motion-reduce:transition-none ${
          lang === 'en' ? 'translate-x-full' : ''
        }`}
      />
      {(['es', 'en'] as const).map((l) => (
        <span
          key={l}
          aria-hidden="true"
          className={`relative min-w-11 px-3 text-center transition-colors ${lang === l ? 'text-night' : 'text-phosphor-soft'}`}
        >
          {l.toUpperCase()}
        </span>
      ))}
    </button>
  );
}
