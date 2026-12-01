import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChannelProvider } from '@/core/channels';
import { LanguageProvider } from '@/core/i18n';
import { SiteNav } from './SiteNav';

const ids = ['home', 'projects', 'experience', 'skills', 'contact'] as const;

const renderAt = (hash: string, lang: 'es' | 'en' = 'es') => {
  window.location.hash = hash;
  return render(
    <LanguageProvider initial={lang}>
      <ChannelProvider ids={ids}>
        <SiteNav />
      </ChannelProvider>
    </LanguageProvider>,
  );
};

describe('SiteNav', () => {
  it('puts every channel on the desktop remote, numbered, in the chosen language', () => {
    renderAt('#/projects');
    const remote = screen.getByTestId('desktop-remote');
    const links = within(remote).getAllByRole('link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '#/',
      '#/',
      '#/projects',
      '#/experience',
      '#/skills',
      '#/contact',
      'https://github.com/hectordev4',
      'https://www.linkedin.com/in/hector-valverde',
      'mailto:hectordev4.services@gmail.com',
    ]);
    expect(within(remote).getByRole('link', { name: '01 Proyectos' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(remote).toHaveTextContent('CH 01 · Proyectos');
  });

  it('has GitHub, LinkedIn and email keys and no CH knobs on the desktop remote', () => {
    renderAt('#/projects', 'en');
    const remote = screen.getByTestId('desktop-remote');
    expect(within(remote).getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank');
    expect(within(remote).getByRole('link', { name: 'Send me an email' })).not.toHaveAttribute('target');
    expect(
      within(remote)
        .getAllByRole('button')
        .map((b) => b.getAttribute('aria-label')),
    ).toEqual(['Language: English. Switch to español']);
  });

  it('changes channel with the wooden remote and opens the guide', async () => {
    renderAt('#/projects', 'en');
    const remote = screen.getByTestId('remote');
    await userEvent.click(within(remote).getByRole('button', { name: 'Next channel' }));
    expect(window.location.hash).toBe('#/experience');

    await userEvent.click(within(remote).getByRole('button', { name: /channel guide/i }));
    const guide = screen.getByRole('list', { name: 'Channel guide' });
    expect(within(guide).getAllByRole('link')).toHaveLength(ids.length);
  });

  it('changes channel with the arrow keys, but not while typing', () => {
    renderAt('#/');
    act(() => {
      fireEvent.keyDown(window, { key: 'ArrowRight' });
    });
    expect(window.location.hash).toBe('#/projects');

    const input = document.createElement('input');
    document.body.appendChild(input);
    act(() => {
      fireEvent.keyDown(input, { key: 'ArrowLeft' });
    });
    expect(window.location.hash).toBe('#/projects');
    input.remove();
  });

  it('changes channel with a sideways swipe', () => {
    renderAt('#/skills');
    act(() => {
      fireEvent.touchStart(document.body, { touches: [{ clientX: 300, clientY: 400 }] });
      fireEvent.touchEnd(document.body, { changedTouches: [{ clientX: 120, clientY: 410 }] });
    });
    expect(window.location.hash).toBe('#/contact');
  });
});

describe('RemoteControl', () => {
  it('puts the guide first, then channel back (<) and channel forward (>)', () => {
    renderAt('#/projects', 'en');
    const remote = screen.getByTestId('remote');
    const names = within(remote)
      .getAllByRole('button')
      .map((b) => b.getAttribute('aria-label'));
    expect(names).toEqual(['Channel guide: CH 01 Projects', 'Previous channel', 'Next channel']);
  });

  it('shows the current channel on its display', () => {
    renderAt('#/contact', 'en');
    expect(screen.getByTestId('remote')).toHaveTextContent('CH 04 · Contact');
  });

  it('buzzes on phones that can', async () => {
    const vibrate = vi.fn();
    Object.defineProperty(navigator, 'vibrate', { value: vibrate, configurable: true });
    renderAt('#/projects', 'en');
    await userEvent.click(
      within(screen.getByTestId('remote')).getByRole('button', { name: 'Previous channel' }),
    );
    expect(vibrate).toHaveBeenCalled();
    expect(window.location.hash).toBe('#/');
  });
});
