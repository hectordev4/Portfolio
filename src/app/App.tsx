import { LanguageProvider } from '@/core/i18n';
import { Hero } from '@/features/hero';
import { Projects } from '@/features/projects';

export function App() {
  return (
    <LanguageProvider>
      <Hero />
      <main id="content">
        <Projects />
      </main>
    </LanguageProvider>
  );
}
