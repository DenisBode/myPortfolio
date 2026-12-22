import { TestimonialKey } from '../i18n/translations.model';

/** A recommendation shown in the testimonials section. */
export interface Testimonial {
  key: TestimonialKey;
  /** Initials shown in the round placeholder when there is no photo. */
  initials: string;
  /** Path of the portrait shown in the circle, if there is one. */
  photo?: string;
}

/** Recommendations of people the author worked with. Add an entry and its texts to show more. */
export const TESTIMONIALS: Testimonial[] = [
  { key: 'first', initials: 'RL', photo: 'assets/img/testimonial-richard-loesener.webp' },
  { key: 'second', initials: 'SD', photo: 'assets/img/testimonial-sebastian-dymarz.webp' },
  { key: 'third', initials: 'SW', photo: 'assets/img/testimonial-simon-wilmink.webp' },
  { key: 'fourth', initials: 'NB' },
];
