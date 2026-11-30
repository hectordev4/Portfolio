import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '../LanguageProvider';
import { LanguageSwitch } from './LanguageSwitch';

describe('LanguageSwitch', () => {
  it('marks the current language and switches on click', async () => {
    render(
      <LanguageProvider initial="es">
        <LanguageSwitch />
      </LanguageProvider>,
    );
    const es = screen.getByRole('button', { name: 'Español' });
    const en = screen.getByRole('button', { name: 'English' });
    expect(es).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(en);

    expect(en).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.lang).toBe('en');
    expect(window.location.search).toContain('lang=en');
    expect(localStorage.getItem('lang')).toBe('en');
  });
});
