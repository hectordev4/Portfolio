import { useContext } from 'react';
import { LanguageContext } from './context';
import type { Localized } from './lang';

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
}

/** Picks the current language's version of some content. */
export function useLocalized<T>(content: Localized<T>): T {
  return content[useLang().lang];
}
