import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '@/core/i18n';
import { Contact } from './Contact';

describe('Contact', () => {
  it('copies the email and says so', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider initial="en">
        <Contact />
      </LanguageProvider>,
    );

    await user.click(screen.getByRole('button', { name: /copy email/i }));

    expect(await navigator.clipboard.readText()).toBe('hectordev4.services@gmail.com');
    expect(screen.getByRole('button', { name: /copied/i })).toBeInTheDocument();
  });

  it('offers a mailto link', () => {
    render(
      <LanguageProvider initial="es">
        <Contact />
      </LanguageProvider>,
    );
    expect(screen.getByRole('link', { name: /escríbeme un email/i })).toHaveAttribute(
      'href',
      'mailto:hectordev4.services@gmail.com',
    );
  });
});
