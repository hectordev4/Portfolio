import { detectLang } from './lang';

describe('detectLang', () => {
  it('uses ?lang= first', () => {
    expect(detectLang('?lang=en', 'es', ['es-ES'])).toBe('en');
  });
  it('ignores an unknown ?lang= and falls back to the stored choice', () => {
    expect(detectLang('?lang=fr', 'en', ['es-ES'])).toBe('en');
  });
  it('picks Spanish for Spanish or Catalan browsers', () => {
    expect(detectLang('', null, ['ca-ES'])).toBe('es');
    expect(detectLang('', null, ['es'])).toBe('es');
  });
  it('defaults to English for anyone else', () => {
    expect(detectLang('', null, ['de-DE', 'fr'])).toBe('en');
  });
});
