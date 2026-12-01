import { render, screen, within } from '@testing-library/react';
import { LanguageProvider, type Lang } from '@/core/i18n';
import { Projects } from './Projects';

const renderIn = (lang: Lang) =>
  render(
    <LanguageProvider initial={lang}>
      <Projects />
    </LanguageProvider>,
  );

describe('Projects', () => {
  it('is a section named by its heading, reachable at #projects', () => {
    renderIn('en');
    const section = screen.getByRole('region', { name: 'Featured project' });
    expect(section).toHaveAttribute('id', 'projects');
  });

  it('features Lavrel with the live app and both repositories', () => {
    renderIn('en');
    const lavrel = screen.getByRole('article', { name: 'Lavrel' });
    expect(within(lavrel).getByRole('link', { name: /open the app/i })).toHaveAttribute(
      'href',
      'https://lavrel.vercel.app',
    );
    expect(within(lavrel).getByRole('link', { name: /frontend code/i })).toHaveAttribute(
      'href',
      'https://github.com/hectordev4/lavrel-frontend',
    );
    expect(within(lavrel).getByRole('link', { name: /backend code/i })).toHaveAttribute(
      'href',
      'https://github.com/hectordev4/lavrel-backend',
    );
  });

  it('lists the stack by group', () => {
    renderIn('es');
    expect(
      within(screen.getByRole('list', { name: 'Backend' })).getByText('Spring Boot 4'),
    ).toBeInTheDocument();
  });

  it('links the HAMD movie app and says it was a team project', () => {
    renderIn('en');
    const link = screen.getByRole('link', { name: /Movies-Hector-Albert/ });
    expect(link).toHaveAttribute('href', 'https://github.com/hectordev4/Movies-Hector-Albert');
    expect(link).toHaveTextContent('team of two');
  });
});

describe('Projects · Lavrel case study', () => {
  it('shows real captures of the app on desktop and phone, described', () => {
    render(
      <LanguageProvider initial="en">
        <Projects />
      </LanguageProvider>,
    );
    expect(screen.getByRole('img', { name: /Lavrel on desktop/ })).toHaveAttribute(
      'src',
      expect.stringContaining('lavrel-desktop'),
    );
    expect(screen.getByRole('img', { name: /Lavrel on a phone/ })).toHaveAttribute(
      'src',
      expect.stringContaining('lavrel-phone'),
    );
  });

  it('explains five decisions with why and what was turned down', () => {
    render(
      <LanguageProvider initial="es">
        <Projects />
      </LanguageProvider>,
    );
    expect(screen.getByText('Cómo lo construí')).toBeInTheDocument();
    expect(screen.getAllByText('Por qué →')).toHaveLength(5);
    expect(screen.getAllByText('Descartado →')).toHaveLength(5);
    expect(screen.getByText('Steam primero, el resto como adaptadores')).toBeInTheDocument();
  });
});

describe('Projects · this portfolio', () => {
  it('shows the portfolio with captures of the current build and a link to its code', () => {
    renderIn('en');
    const portfolio = screen.getByRole('article', { name: 'This portfolio' });
    expect(within(portfolio).getByRole('img', { name: /portfolio on desktop/ })).toHaveAttribute(
      'src',
      expect.stringContaining('portfolio-desktop-en'),
    );
    expect(within(portfolio).getByRole('img', { name: /portfolio on a phone/ })).toHaveAttribute(
      'src',
      expect.stringContaining('portfolio-phone-en'),
    );
    expect(within(portfolio).getByRole('link', { name: /portfolio code/i })).toHaveAttribute(
      'href',
      'https://github.com/hectordev4/portfolio',
    );
    expect(within(portfolio).getByRole('list', { name: 'Portfolio stack' })).toHaveTextContent('React 19');
  });

  it('uses the Spanish captures on the Spanish page', () => {
    renderIn('es');
    const portfolio = screen.getByRole('article', { name: 'Este portfolio' });
    expect(within(portfolio).getByRole('img', { name: /portfolio en escritorio/ })).toHaveAttribute(
      'src',
      expect.stringContaining('portfolio-desktop-es'),
    );
  });
});
