import { LanguageProvider } from '@/core/i18n';
import { Contact, Footer } from '@/features/contact';
import { Experience } from '@/features/experience';
import { Hero } from '@/features/hero';
import { Projects } from '@/features/projects';
import { Skills } from '@/features/skills';

export function App() {
  return (
    <LanguageProvider>
      <Hero />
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
