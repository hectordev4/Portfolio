import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('puts every section in the page, in order', () => {
    render(<App />);
    const ids = [...screen.getByRole('main').querySelectorAll('section')].map((s) => s.id);
    expect(ids).toEqual(['projects', 'experience', 'skills', 'contact']);
  });

  it('has exactly one h1', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});
