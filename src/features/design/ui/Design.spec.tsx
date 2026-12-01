import { render, screen, within } from '@testing-library/react';
import { LanguageProvider } from '@/core/i18n';
import { Design } from './Design';

const renderIn = (lang: 'es' | 'en') =>
  render(
    <LanguageProvider initial={lang}>
      <Design />
    </LanguageProvider>,
  );

describe('Design', () => {
  it('shows three cases: Lavrel, the landing page and this portfolio', () => {
    renderIn('en');
    const names = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(names).toEqual(['Lavrel', 'Landing page · MapPigall', 'This portfolio']);
  });

  it('describes every image and links it at full size', () => {
    renderIn('es');
    const lavrel = screen.getByRole('article', { name: 'Lavrel' });
    const images = within(lavrel).getAllByRole('img');
    expect(images).toHaveLength(4);
    for (const image of images) expect(image).toHaveAccessibleName();
    expect(within(lavrel).getAllByRole('link', { name: /ver en grande/i })).toHaveLength(4);
  });

  it('lets the steps scroll sideways without changing channel', () => {
    renderIn('en');
    for (const list of screen.getAllByRole('list')) expect(list).toHaveAttribute('data-swipe-ignore');
  });

  it('shows this portfolio as it is built today, in the page language', () => {
    render(
      <LanguageProvider initial="es">
        <Design />
      </LanguageProvider>,
    );
    const desktop = screen.getByRole('img', { name: /portfolio en escritorio/ });
    expect(desktop).toHaveAttribute('src', expect.stringContaining('portfolio-desktop-es'));
    expect(screen.getByRole('img', { name: /mando de escritorio/ })).toHaveAttribute(
      'src',
      expect.stringContaining('portfolio-remote-es'),
    );
    expect(screen.getByText('03 · Móvil')).toBeInTheDocument();
  });
});
