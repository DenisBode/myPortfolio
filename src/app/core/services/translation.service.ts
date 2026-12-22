import { Injectable, computed, effect, signal } from '@angular/core';
import { DE } from '../i18n/de';
import { EN } from '../i18n/en';
import { Language, Translations } from '../i18n/translations.model';

const TRANSLATIONS: Record<Language, Translations> = { de: DE, en: EN };
const STORAGE_KEY = 'portfolio-language';

/** Holds the current language and provides the matching texts. */
@Injectable({ providedIn: 'root' })
export class TranslationService {
  readonly language = signal<Language>(this.readSavedLanguage() ?? this.detectLanguage());
  readonly texts = computed<Translations>(() => TRANSLATIONS[this.language()]);

  /** Keeps the lang attribute of the page in step with the chosen language. */
  constructor() {
    effect(() => {
      document.documentElement.lang = this.language();
    });
  }

  /**
   * Switches the language of the whole page and remembers the choice for the next visit.
   * @param language The language to show.
   */
  setLanguage(language: Language): void {
    this.language.set(language);
    this.saveLanguage(language);
  }

  /**
   * Reads the language the visitor chose on an earlier visit.
   * @returns The saved language, or null if there is none or the browser blocks storage.
   */
  private readSavedLanguage(): Language | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'de' || saved === 'en' ? saved : null;
    } catch {
      return null;
    }
  }

  /**
   * Remembers the chosen language in the browser.
   * @param language The language to save.
   */
  private saveLanguage(language: Language): void {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be blocked (private mode): the choice then only lasts until the next reload.
    }
  }

  /**
   * Picks the start language from the browser settings.
   * @returns German for German browsers, otherwise English.
   */
  private detectLanguage(): Language {
    return navigator.language.startsWith('de') ? 'de' : 'en';
  }
}
