import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '../LanguageProvider';
import { LanguageSwitch } from './LanguageSwitch';

describe('LanguageSwitch', () => {
  it('is one button that flips the language wherever it is clicked', async () => {
    render(
      <LanguageProvider initial="es">
        <LanguageSwitch />
      </LanguageProvider>,
    );
    const toggle = screen.getByRole('button', { name: 'Idioma: español. Cambiar a English' });
    expect(toggle).toHaveAttribute('data-lang', 'es');

    await userEvent.click(screen.getByText('ES'));

    expect(toggle).toHaveAttribute('data-lang', 'en');
    expect(toggle).toHaveAccessibleName('Language: English. Switch to español');
    expect(document.documentElement.lang).toBe('en');
    expect(window.location.search).toContain('lang=en');
    expect(localStorage.getItem('lang')).toBe('en');

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('data-lang', 'es');
  });

  it('has an analog version for the remote that works the same way', async () => {
    render(
      <LanguageProvider initial="en">
        <LanguageSwitch variant="analog" />
      </LanguageProvider>,
    );
    const toggle = screen.getByRole('button', { name: 'Language: English. Switch to español' });
    await userEvent.click(screen.getByText('EN'));
    expect(toggle).toHaveAttribute('data-lang', 'es');
    expect(document.documentElement.lang).toBe('es');
  });
});
