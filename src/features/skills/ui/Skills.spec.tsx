import { render, screen, within } from '@testing-library/react';
import { LanguageProvider } from '@/core/i18n';
import { Skills } from './Skills';

describe('Skills', () => {
  it('groups the ATS keywords by area', () => {
    render(
      <LanguageProvider initial="en">
        <Skills />
      </LanguageProvider>,
    );
    expect(within(screen.getByRole('list', { name: 'Frontend' })).getByText('Angular')).toBeInTheDocument();
    expect(
      within(screen.getByRole('list', { name: 'Backend & data' })).getByText('Spring Boot'),
    ).toBeInTheDocument();
  });

  it('gives each language its level as text, not only a bar', () => {
    render(
      <LanguageProvider initial="es">
        <Skills />
      </LanguageProvider>,
    );
    const english = within(screen.getByRole('list', { name: 'Idiomas' }))
      .getByText('Inglés')
      .closest('li')!;
    expect(english).toHaveTextContent('B2–C1');
  });

  it('lists the three soft skills used on the CV and LinkedIn too', () => {
    render(
      <LanguageProvider initial="en">
        <Skills />
      </LanguageProvider>,
    );
    const soft = within(screen.getByRole('list', { name: 'Soft skills' }));
    expect(soft.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Team leadership',
      'Teamwork',
      'Problem-solving',
    ]);
  });
});

describe('Skills · mixing desk', () => {
  it('says each fader level in words, for screen readers', () => {
    render(
      <LanguageProvider initial="en">
        <Skills />
      </LanguageProvider>,
    );
    const frontend = within(screen.getByRole('list', { name: 'Frontend' }));
    expect(frontend.getByTitle('Angular: Daily')).toHaveTextContent('Angular: Daily');
    const backend = within(screen.getByRole('list', { name: 'Backend & data' }));
    expect(backend.getByTitle('NestJS: Learning')).toBeInTheDocument();
  });

  it('shows every language as a VU meter', () => {
    render(
      <LanguageProvider initial="es">
        <Skills />
      </LanguageProvider>,
    );
    expect(screen.getByRole('img', { name: 'Alemán: B1' })).toBeInTheDocument();
    expect(screen.getAllByRole('img')).toHaveLength(4);
  });
});
