import { act, render, screen, within } from '@testing-library/react';
import { App } from './App';
import { CHANNEL_IDS } from './channels';

describe('App', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('opens on the home channel with a single h1', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('has a channel for every section, in order', () => {
    expect(CHANNEL_IDS).toEqual(['home', 'about', 'projects', 'design', 'experience', 'skills', 'contact']);
  });

  it('tunes in to the channel in the address', () => {
    render(<App />);
    act(() => {
      window.location.hash = '#/skills';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(screen.getByRole('region', { name: /mesa de mezclas|mixing desk/i })).toHaveAttribute(
      'id',
      'skills',
    );
  });

  it('closes every channel with the footer (phones) and keeps one in the sidebar (desktop)', () => {
    render(<App />);
    const footers = screen.getAllByRole('contentinfo');
    expect(footers).toHaveLength(2);
    expect(footers[0]?.parentElement).toHaveClass('lg:hidden');
    expect(footers[1]?.parentElement).toHaveClass('lg:block');
    act(() => {
      window.location.hash = '#/about';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(screen.getAllByRole('contentinfo')).toHaveLength(2);
  });

  it('puts a contact line, the copyright and the credits in both footers', () => {
    render(<App />);
    for (const footer of screen.getAllByRole('contentinfo')) {
      expect(within(footer).getByRole('link', { name: 'contact@hectorvalverde.dev' })).toHaveAttribute(
        'href',
        'mailto:contact@hectorvalverde.dev',
      );
      expect(footer).toHaveTextContent(/© \d{4} Hector Valverde Cana/);
      expect(within(footer).getByRole('link', { name: 'tvScreenFX' })).toBeInTheDocument();
    }
  });
});
