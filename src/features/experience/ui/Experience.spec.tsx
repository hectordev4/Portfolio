import { render, screen, within } from '@testing-library/react';
import { LanguageProvider, type Lang } from '@/core/i18n';
import { Experience } from './Experience';

const renderIn = (lang: Lang) =>
  render(
    <LanguageProvider initial={lang}>
      <Experience />
    </LanguageProvider>,
  );

describe('Experience', () => {
  it('lists education first, starting with the ongoing IT Academy specialization', () => {
    renderIn('en');
    const [first] = within(screen.getByRole('list', { name: 'Education' })).getAllByRole('listitem');
    expect(first).toHaveTextContent('Frontend Development specialization in Angular');
    expect(first).toHaveTextContent('Ongoing');
  });

  it('lists work from the most recent role', () => {
    renderIn('es');
    const [first] = within(screen.getByRole('list', { name: 'Experiencia' })).getAllByRole('listitem');
    expect(first).toHaveTextContent('Fest2Fun');
  });
});
