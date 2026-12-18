/** Public contact data of the portfolio owner, used in hero, footer and contact section. */
export interface Profile {
  name: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

// E-mail address and LinkedIn URL are placeholders until the real ones exist.
export const PROFILE: Profile = {
  name: 'Denis Bode',
  email: 'name@example.com',
  githubUrl: 'https://github.com/DenisBode',
  linkedinUrl: 'https://www.linkedin.com/in/your-profile',
};
