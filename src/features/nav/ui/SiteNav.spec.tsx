import { render, screen } from '@testing-library/react';
import { LanguageProvider } from '@/core/i18n';
import { SiteNav } from './SiteNav';

describe('SiteNav', () => {
  it('links every section, in the chosen language', () => {
    render(
      <LanguageProvider initial="es">
        <SiteNav />
      </LanguageProvider>,
    );
    const [desktop] = screen.getAllByRole('navigation', { name: 'Secciones', hidden: true });
    expect(desktop).toBeDefined();
    const hrefs = screen
      .getAllByRole('link', { name: 'Trayectoria', hidden: true })
      .map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['#experience', '#experience']);
  });

  it('stays out of reach until the hero is scrolled away', () => {
    render(
      <LanguageProvider initial="en">
        <SiteNav />
      </LanguageProvider>,
    );
    for (const nav of screen.getAllByRole('navigation', { hidden: true })) {
      expect(nav).toHaveAttribute('inert');
    }
  });
});
