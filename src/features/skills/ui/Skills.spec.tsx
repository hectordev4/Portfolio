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
