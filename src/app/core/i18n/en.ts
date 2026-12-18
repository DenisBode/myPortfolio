import { Translations } from './translations.model';

/** English texts. */
export const EN: Translations = {
  navigation: {
    aboutMe: 'About me',
    skills: 'Skills',
    portfolio: 'Portfolio',
    mainNavigation: 'Main navigation',
    languageSwitch: 'Choose language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    greeting: 'I am',
    role: 'Frontend Developer',
    button: "Let's talk!",
    scrollDown: 'Scroll down',
    portraitAlt: 'Portrait of Denis Bode',
    socialLabels: {
      github: 'GitHub profile',
      mail: 'Send an e-mail',
      linkedin: 'LinkedIn profile',
    },
  },
  aboutMe: {
    heading: 'About me',
    intro:
      "I'm Denis Bode, a frontend developer with practical experience from operations, projects and IT. I started out as a car mechanic, and projects, IT and information security followed later. I'm passionate about digital projects, logistics, process optimization and automation. With Angular and TypeScript, I build applications that make everyday workflows easier.",
    points: {
      location:
        "I live near Ulm, Germany. Relocating is not an option for me, but I'm very happy to work remotely.",
      openness:
        "I'm absolutely open to new things, whether technologies, tools or ways of working.",
      problemSolving:
        'I analyze and structure a problem, understand the process behind it and optimize it step by step.',
    },
  },
  skills: {
    heading: 'Skills',
  },
  portfolio: {
    heading: 'Portfolio',
    filterLabel: 'Filter projects',
    filters: { all: 'All', games: 'Games', webApps: 'Web apps' },
    liveLabel: 'Live demo',
    githubLabel: 'GitHub',
    descriptions: {
      join: 'Kanban-style task manager. Create and assign tasks and move them across the board with drag and drop.',
      elPolloLoco: 'Jump-and-run game in the browser. Help the chicken hunter collect bottles and defeat the final boss.',
      pokedex: 'Pokémon database with search and detail view that loads its data live from the PokéAPI.',
      pollApp: 'Create, share and evaluate polls. The data is stored in Supabase.',
    },
  },
  footer: {
    legalNavigation: 'Legal',
    legalNotice: 'Legal notice',
    privacy: 'Privacy policy',
  },
};
