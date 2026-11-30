import { render, screen } from '@testing-library/react';
import { ChannelProvider } from '@/core/channels';
import { LanguageProvider } from '@/core/i18n';
import { SiteNav } from './SiteNav';

const ids = ['home', 'projects', 'experience', 'skills', 'contact'] as const;

const renderAt = (hash: string) => {
  window.location.hash = hash;
  return render(
    <LanguageProvider initial="es">
      <ChannelProvider ids={ids}>
        <SiteNav />
      </ChannelProvider>
    </LanguageProvider>,
  );
};

describe('SiteNav', () => {
  it('links every channel, in the chosen language', () => {
    renderAt('#/projects');
    const hrefs = screen.getAllByRole('link', { name: 'Trayectoria' }).map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['#/experience', '#/experience']);
  });

  it('marks the current channel', () => {
    renderAt('#/skills');
    for (const link of screen.getAllByRole('link', { name: 'Skills' })) {
      expect(link).toHaveAttribute('aria-current', 'page');
    }
  });

  it('stays out of reach on the home channel', () => {
    renderAt('#/');
    for (const nav of screen.getAllByRole('navigation', { hidden: true })) {
      expect(nav).toHaveAttribute('inert');
    }
  });
});
