import { Injectable, computed, effect, signal } from '@angular/core';
import { DE } from '../i18n/de';
import { EN } from '../i18n/en';
import { Language, Translations } from '../i18n/translations.model';

const TRANSLATIONS: Record<Language, Translations> = { de: DE, en: EN };

/** Holds the current language and provides the matching texts. */
@Injectable({ providedIn: 'root' })
export class TranslationService {
  readonly language = signal<Language>(this.detectLanguage());
  readonly texts = computed<Translations>(() => TRANSLATIONS[this.language()]);

  /** Keeps the lang attribute of the page in step with the chosen language. */
  constructor() {
    effect(() => {
      document.documentElement.lang = this.language();
    });
  }

  /**
   * Switches the language of the whole page.
   * @param language The language to show.
   */
  setLanguage(language: Language): void {
    this.language.set(language);
  }

  /**
   * Picks the start language from the browser settings.
   * @returns German for German browsers, otherwise English.
   */
  private detectLanguage(): Language {
    return navigator.language.startsWith('de') ? 'de' : 'en';
  }
}
