import { LanguageProvider } from '@/core/i18n';
import { Contact, Footer } from '@/features/contact';
import { Experience } from '@/features/experience';
import { Hero } from '@/features/hero';
import { SiteNav } from '@/features/nav';
import { Projects } from '@/features/projects';
import { Skills } from '@/features/skills';

export function App() {
  return (
    <LanguageProvider>
      <a
        href="#content"
        className="sr-only z-50 rounded-full bg-phosphor px-4 py-2 text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Hero />
      <SiteNav />
      <main id="content">
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
