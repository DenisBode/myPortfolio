/** Languages the portfolio is available in. */
export type Language = 'de' | 'en';

/** Keys of the links shown in the main navigation. */
export type NavigationLinkKey = 'aboutMe' | 'skills' | 'portfolio';

/** Texts used by the header and the main navigation. */
export interface NavigationTexts {
  aboutMe: string;
  skills: string;
  portfolio: string;
  mainNavigation: string;
  languageSwitch: string;
  openMenu: string;
  closeMenu: string;
}

/** All translatable texts of the portfolio. */
export interface Translations {
  navigation: NavigationTexts;
}
