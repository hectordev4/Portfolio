import { LanguageProvider } from '@/core/i18n';
import { Hero } from '@/features/hero';

export function App() {
  return (
    <LanguageProvider>
      <Hero />
      <main id="content" />
    </LanguageProvider>
  );
}
