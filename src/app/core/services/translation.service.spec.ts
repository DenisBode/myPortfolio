import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { TranslationService } from './translation.service';

describe('TranslationService', () => {
  beforeEach(() => localStorage.clear());

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('should start with the language of the browser when nothing is saved', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('de-DE');
    expect(TestBed.inject(TranslationService).language()).toBe('de');
  });

  it('should fall back to English for other browser languages', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('fr-FR');
    expect(TestBed.inject(TranslationService).language()).toBe('en');
  });

  it('should remember the chosen language for the next visit', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-US');
    TestBed.inject(TranslationService).setLanguage('de');
    expect(localStorage.getItem('portfolio-language')).toBe('de');
  });

  it('should prefer the saved language over the browser language', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-US');
    localStorage.setItem('portfolio-language', 'de');
    expect(TestBed.inject(TranslationService).language()).toBe('de');
  });

  it('should ignore a saved value that is not a language', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-US');
    localStorage.setItem('portfolio-language', 'fr');
    expect(TestBed.inject(TranslationService).language()).toBe('en');
  });

  it('should keep working when the browser blocks storage', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    const service = TestBed.inject(TranslationService);
    service.setLanguage('de');
    expect(service.language()).toBe('de');
  });
});
