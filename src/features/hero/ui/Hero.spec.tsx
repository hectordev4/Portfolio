import { render, screen } from '@testing-library/react';
import { ChannelProvider } from '@/core/channels';
import { LanguageProvider, type Lang } from '@/core/i18n';
import { Hero } from './Hero';

const renderIn = (lang: Lang) =>
  render(
    <LanguageProvider initial={lang}>
      <ChannelProvider ids={['home', 'projects', 'contact']}>
        <Hero />
      </ChannelProvider>
    </LanguageProvider>,
  );

describe('Hero', () => {
  it('shows the name as the page heading', () => {
    renderIn('en');
    expect(screen.getByRole('heading', { level: 1, name: 'Hector Valverde Cana' })).toBeInTheDocument();
  });

  it('speaks the chosen language', () => {
    renderIn('es');
    expect(screen.getByText('Desarrollador Full-Stack')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contacto' })).toHaveAttribute('href', '#/contact');
  });

  it('opens GitHub and LinkedIn in a new tab and mails directly', () => {
    renderIn('en');
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('rel', 'noreferrer');
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:hectordev4.services@gmail.com',
    );
  });

  it('links the handle on the TV to GitHub', () => {
    renderIn('en');
    expect(screen.getByRole('link', { name: 'hectordev4' })).toHaveAttribute(
      'href',
      'https://github.com/hectordev4',
    );
  });
});
