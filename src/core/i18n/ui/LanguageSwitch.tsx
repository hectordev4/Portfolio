import { useLang } from '../hooks';
import type { Lang } from '../lang';

const OTHER: Record<Lang, Lang> = { es: 'en', en: 'es' };
const LABEL: Record<Lang, (other: string) => string> = {
  es: (other) => `Idioma: español. Cambiar a ${other}`,
  en: (other) => `Language: English. Switch to ${other}`,
};
const NAME: Record<Lang, string> = { es: 'español', en: 'English' };

type Props = {
  className?: string;
  /** `pill`: green screen-style pill. `analog`: black slide switch with white lettering, for the remote. */
  variant?: 'pill' | 'analog';
};

/**
 * One switch for both languages: a click anywhere on it flips ES ⇄ EN, and the thumb (or the lever
 * of the analog switch) slides to the language in use.
 */
export function LanguageSwitch({ className = '', variant = 'pill' }: Props) {
  const { lang, setLang } = useLang();
  const next = OTHER[lang];

  if (variant === 'analog') {
    return (
      <button
        type="button"
        onClick={() => setLang(next)}
        aria-label={LABEL[lang](NAME[next])}
        data-lang={lang}
        className={`inline-flex items-center gap-2 rounded-full bg-[radial-gradient(circle_at_40%_30%,#2c2c30,#141416_60%,#0a0a0b)] px-3 py-1.5 font-mono text-[11px] text-white shadow-[inset_0_-2px_3px_rgb(0_0_0/0.5),0_2px_3px_rgb(0_0_0/0.55),0_0_0_1px_rgb(0_0_0/0.6)] transition active:translate-y-px ${className}`}
      >
        <span
          aria-hidden="true"
          className={`transition-opacity duration-300 ease-in-out ${lang === 'es' ? '' : 'opacity-45'}`}
        >
          ES
        </span>
        <span
          aria-hidden="true"
          className="relative h-4 w-11 rounded-[3px] bg-[#050506] shadow-[inset_0_1px_3px_rgb(0_0_0/0.95),0_1px_0_rgb(255_255_255/0.08)]"
        >
          <span
            className={`absolute top-0.5 left-0.5 h-3 w-5 rounded-[2px] bg-[repeating-linear-gradient(90deg,#4a4a50_0_1px,#1e1e22_1px_3px)] shadow-[0_1px_2px_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.2)] transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
              lang === 'en' ? 'translate-x-5' : ''
            }`}
          />
        </span>
        <span
          aria-hidden="true"
          className={`transition-opacity duration-300 ease-in-out ${lang === 'en' ? '' : 'opacity-45'}`}
        >
          EN
        </span>
      </button>
    );
  }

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
        className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-phosphor shadow-[0_0_10px_rgb(51_231_39/0.5)] transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
          lang === 'en' ? 'translate-x-full' : ''
        }`}
      />
      {(['es', 'en'] as const).map((l) => (
        <span
          key={l}
          aria-hidden="true"
          className={`relative min-w-11 px-3 text-center transition-colors duration-300 ease-in-out ${lang === l ? 'text-night' : 'text-phosphor-soft'}`}
        >
          {l.toUpperCase()}
        </span>
      ))}
    </button>
  );
}
