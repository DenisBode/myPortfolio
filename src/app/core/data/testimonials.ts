import { TestimonialKey } from '../i18n/translations.model';

/** A recommendation shown in the testimonials section. */
export interface Testimonial {
  key: TestimonialKey;
  /** Initials shown in the round placeholder until a real photo exists. */
  initials: string;
}

/** Placeholder recommendations, to be replaced once the real feedback arrives. */
export const TESTIMONIALS: Testimonial[] = [
  { key: 'first', initials: 'AB' },
  { key: 'second', initials: 'CD' },
  { key: 'third', initials: 'EF' },
  { key: 'fourth', initials: 'GH' },
];
