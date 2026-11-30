export const LANGS = ['es', 'en'] as const;
export type Lang = (typeof LANGS)[number];

/** Content written once per language. */
export type Localized<T> = Record<Lang, T>;

const STORAGE_KEY = 'lang';

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}

/** ?lang= first (shareable links), then the last choice, then the browser: Spanish or Catalan → es. */
export function detectLang(
  search: string = window.location.search,
  stored: string | null = readStored(),
  browser: readonly string[] = navigator.languages ?? [navigator.language],
): Lang {
  const fromUrl = new URLSearchParams(search).get('lang');
  if (isLang(fromUrl)) return fromUrl;
  if (isLang(stored)) return stored;
  const spanishSpeaking = browser.some((l) => /^(es|ca)\b/i.test(l));
  return spanishSpeaking ? 'es' : 'en';
}

export function persistLang(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* private mode: the URL still keeps it */
  }
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.replaceState(window.history.state, '', url);
  document.documentElement.lang = lang;
}

function readStored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}
