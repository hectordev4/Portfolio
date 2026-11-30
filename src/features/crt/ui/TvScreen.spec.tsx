import { render, screen } from '@testing-library/react';
import { TvScreen } from './TvScreen';

describe('TvScreen', () => {
  it('shows its content', () => {
    render(
      <TvScreen>
        <h1>Hello</h1>
      </TvScreen>,
    );
    expect(screen.getByRole('heading', { name: 'Hello' })).toBeInTheDocument();
  });

  it('hides the effect layers from screen readers', () => {
    render(
      <TvScreen>
        <p>x</p>
      </TvScreen>,
    );
    expect(screen.getByTestId('crt-layers')).toHaveAttribute('aria-hidden', 'true');
  });

  it('loads the noise from the bundle, not from a local path', () => {
    const { container } = render(
      <TvScreen>
        <p>x</p>
      </TvScreen>,
    );
    const value = (container.firstElementChild as HTMLElement).style.getPropertyValue('--crt-noise');
    expect(value).toMatch(/^url\(.+noise.*\.png\)$/);
    expect(value).not.toContain('/home/');
  });
});
