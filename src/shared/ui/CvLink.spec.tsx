import { render, screen } from '@testing-library/react';
import { LanguageProvider } from '@/core/i18n';
import { CvLink } from './CvLink';

describe('CvLink', () => {
  it('downloads the Spanish CV in Spanish', () => {
    render(
      <LanguageProvider initial="es">
        <CvLink />
      </LanguageProvider>,
    );
    const link = screen.getByRole('link', { name: /descargar cv/i });
    expect(link).toHaveAttribute('href', '/cv/hector-valverde-cv-es.pdf');
    expect(link).toHaveAttribute('download');
  });

  it('downloads the English CV in English', () => {
    render(
      <LanguageProvider initial="en">
        <CvLink />
      </LanguageProvider>,
    );
    expect(screen.getByRole('link', { name: /download cv \(pdf, in english\)/i })).toHaveAttribute(
      'href',
      '/cv/hector-valverde-cv-en.pdf',
    );
  });
});
