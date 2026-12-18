/** Public contact data of the portfolio owner, used in hero, footer and contact section. */
export interface Profile {
  name: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

// The e-mail address is a placeholder until the real one exists.
export const PROFILE: Profile = {
  name: 'Denis Bode',
  email: 'name@example.com',
  githubUrl: 'https://github.com/DenisBode',
  linkedinUrl: 'https://www.linkedin.com/in/denis-sven-bode-981b4223b',
};
