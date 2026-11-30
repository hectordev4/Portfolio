import { render, screen, within } from '@testing-library/react';
import { LanguageProvider } from '@/core/i18n';
import { About } from './About';

const renderIn = (lang: 'es' | 'en') =>
  render(
    <LanguageProvider initial={lang}>
      <About />
    </LanguageProvider>,
  );

describe('About', () => {
  it('tells the career as a chain from sound to code, in order', () => {
    renderIn('en');
    const chain = screen.getByRole('list', { name: 'Signal chain of my career' });
    const stages = within(chain)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent);
    expect(stages).toEqual(['Sound', 'Customers', 'Teaching', 'Design', 'Code']);
  });

  it('backs the three soft skills with something real', () => {
    renderIn('es');
    for (const skill of ['Liderazgo de equipos', 'Trabajo en equipo', 'Resolución de problemas']) {
      expect(screen.getByText(skill)).toBeInTheDocument();
    }
  });
});
