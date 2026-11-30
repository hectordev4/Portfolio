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
    expect(screen.getByRole('region', { name: /skills|con qué trabajo|what i work with/i })).toHaveAttribute(
      'id',
      'skills',
    );
  });
});
