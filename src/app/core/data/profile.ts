/** Public contact data of the portfolio owner, used in hero, footer, contact section and legal pages. */
export interface Profile {
  name: string;
  street: string;
  postalCodeAndCity: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export const PROFILE: Profile = {
  name: 'Denis Bode',
  street: 'Buchenweg 2',
  postalCodeAndCity: '89179 Beimerstetten',
  email: 'info@denis-bode.de',
  githubUrl: 'https://github.com/DenisBode',
  linkedinUrl: 'https://www.linkedin.com/in/denis-sven-bode-981b4223b',
};
