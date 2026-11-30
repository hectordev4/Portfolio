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

describe('TvScreen power-on', () => {
  beforeEach(() => sessionStorage.clear());

  it('switches on the first time in a visit, not when shown again', () => {
    const first = render(
      <TvScreen powerOn>
        <p>x</p>
      </TvScreen>,
    );
    expect(screen.getByTestId('crt-tube').className).toMatch(/powerOn/);
    first.unmount();

    render(
      <TvScreen powerOn>
        <p>x</p>
      </TvScreen>,
    );
    expect(screen.getByTestId('crt-tube').className).not.toMatch(/powerOn/);
  });

  it('never plays with reduced motion', () => {
    const original = window.matchMedia;
    window.matchMedia = ((q: string) => ({
      matches: q.includes('reduce'),
    })) as unknown as typeof window.matchMedia;
    render(
      <TvScreen powerOn>
        <p>x</p>
      </TvScreen>,
    );
    expect(screen.getByTestId('crt-tube').className).not.toMatch(/powerOn/);
    window.matchMedia = original;
  });

  it('is off unless asked for', () => {
    render(
      <TvScreen>
        <p>x</p>
      </TvScreen>,
    );
    expect(screen.getByTestId('crt-tube').className).not.toMatch(/powerOn/);
  });
});
