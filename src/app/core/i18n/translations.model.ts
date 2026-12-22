/** Languages the portfolio is available in. */
export type Language = 'de' | 'en';

/** Keys of the links shown in the main navigation. */
export type NavigationLinkKey = 'aboutMe' | 'skills' | 'portfolio' | 'contact';

/** Texts used by the header and the main navigation. */
export interface NavigationTexts {
  aboutMe: string;
  skills: string;
  portfolio: string;
  contact: string;
  mainNavigation: string;
  languageSwitch: string;
  openMenu: string;
  closeMenu: string;
}

/** Keys of the social links shown in the hero. */
export type SocialLinkKey = 'github' | 'mail' | 'linkedin';

/** Texts used by the hero section. */
export interface HeroTexts {
  greeting: string;
  role: string;
  button: string;
  scrollDown: string;
  portraitAlt: string;
  socialLabels: Record<SocialLinkKey, string>;
}

/** Keys of the short statements shown below the about me intro. */
export type AboutPointKey = 'location' | 'openness' | 'problemSolving';

/** Texts used by the about me section. */
export interface AboutMeTexts {
  heading: string;
  intro: string;
  points: Record<AboutPointKey, string>;
}

/** Texts used by the skills section. */
export interface SkillsTexts {
  heading: string;
  intro: string;
  learning: string;
  learningBubble: string;
  ctaBefore: string;
  ctaHighlight: string;
  ctaAfter: string;
  ctaText: string;
  ctaButton: string;
}

/** Keys of the projects shown in the portfolio section. */
export type ProjectKey = 'join' | 'elPolloLoco' | 'pokedex' | 'pollApp' | 'goldenBasar';

/** Topics the projects are grouped by. */
export type ProjectCategory = 'games' | 'webApps';

/** Filter options of the portfolio section: every project or one topic. */
export type ProjectFilter = 'all' | ProjectCategory;

/** Texts used by the portfolio section. */
export interface PortfolioTexts {
  heading: string;
  subtitle: string;
  filterLabel: string;
  previewAlt: string;
  filters: Record<ProjectFilter, string>;
  liveLabel: string;
  githubLabel: string;
  privateCodeNote: string;
  descriptions: Record<ProjectKey, string>;
}

/** Keys of the recommendations shown in the testimonials section. */
export type TestimonialKey = 'first' | 'second' | 'third' | 'fourth';

/** One recommendation: the quote, who said it and in which role. */
export interface TestimonialText {
  quote: string;
  author: string;
  role: string;
}

/** Texts used by the testimonials section. */
export interface TestimonialsTexts {
  heading: string;
  previous: string;
  next: string;
  showItem: string;
  items: Record<TestimonialKey, TestimonialText>;
}

/** Fields of the contact form. */

export type ContactField = 'name' | 'email' | 'message' | 'privacy';

/** Keys of the validation errors of the contact form. */
export type ContactErrorKey =
  | 'nameRequired'
  | 'nameShort'
  | 'emailRequired'
  | 'emailInvalid'
  | 'messageRequired'
  | 'messageShort'
  | 'privacyRequired';

/** Texts used by the contact section. */
export interface ContactTexts {
  heading: string;
  question: string;
  intro: string;
  needHelp: string;
  needHelpAction: string;
  labels: Record<Exclude<ContactField, 'privacy'>, string>;
  privacyBefore: string;
  privacyLink: string;
  privacyAfter: string;
  submit: string;
  errors: Record<ContactErrorKey, string>;
  status: Record<'sending' | 'success' | 'error', string>;
}

/** Texts used by the footer. */
export interface FooterTexts {
  legalNavigation: string;
  legalNotice: string;
  scrollToTop: string;
}

/** Texts of the hidden menu that switches projects on and off. */
export interface ProjectSwitchTexts {
  title: string;
  hint: string;
  password: string;
  save: string;
  close: string;
  status: Record<'saving' | 'saved' | 'error', string>;
}

/** All translatable texts of the portfolio. */
export interface Translations {
  navigation: NavigationTexts;
  hero: HeroTexts;
  aboutMe: AboutMeTexts;
  skills: SkillsTexts;
  portfolio: PortfolioTexts;
  testimonials: TestimonialsTexts;
  contact: ContactTexts;
  footer: FooterTexts;
  projectSwitch: ProjectSwitchTexts;
}
