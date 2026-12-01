import { act, render, screen } from '@testing-library/react';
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

  it('keeps home free of the page footer; the copyright lives in the sidebar', () => {
    render(<App />);
    const footers = screen.getAllByRole('contentinfo');
    expect(footers).toHaveLength(1);
    expect(footers[0]?.parentElement).toHaveClass('lg:block');
    expect(footers[0]).toHaveTextContent(/© \d{4} Hector Valverde Cana/);
  });

  it('adds the page footer under the other channels, for phones', () => {
    render(<App />);
    act(() => {
      window.location.hash = '#/about';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(screen.getAllByRole('contentinfo')).toHaveLength(2);
  });
});
