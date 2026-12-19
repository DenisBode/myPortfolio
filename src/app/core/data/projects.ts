import { ProjectCategory, ProjectKey } from '../i18n/translations.model';

/** A project shown as a card in the portfolio section. */
export interface Project {
  key: ProjectKey;
  name: string;
  category: ProjectCategory;
  technologies: string[];
  /** Preview image, projects without one show a colored placeholder. */
  image?: string;
  liveUrl: string;
  /** Missing for projects whose code is not public, the card then shows a note instead of the button. */
  githubUrl?: string;
}

/** Projects of the portfolio. Links and technologies are placeholders for now. */
export const PROJECTS: Project[] = [
  {
    key: 'join',
    name: 'Join',
    category: 'webApps',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    image: 'assets/img/join.webp',
    liveUrl: 'https://join.denis-bode.de',
    githubUrl: 'https://github.com/DenisBode/Join',
  },
  {
    key: 'elPolloLoco',
    name: 'El Pollo Loco',
    category: 'games',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
    image: 'assets/img/el-pollo-loco.webp',
    liveUrl: 'https://elpolloloco.denis-bode.de',
    githubUrl: 'https://github.com/DenisBode/El-pollo-loco',
  },
  {
    key: 'pokedex',
    name: 'Pokédex',
    category: 'webApps',
    technologies: ['HTML', 'CSS', 'JavaScript', 'REST-API'],
    image: 'assets/img/pokedex.webp',
    liveUrl: 'https://pokedex.denis-bode.de',
    githubUrl: 'https://github.com/DenisBode/Pokedex',
  },
  {
    key: 'pollApp',
    name: 'PollApp',
    category: 'webApps',
    technologies: ['Angular', 'TypeScript', 'Supabase'],
    image: 'assets/img/pollapp.webp',
    liveUrl: 'https://pollapp.denis-bode.de',
    githubUrl: 'https://github.com/DenisBode/pollapp',
  },
  {
    key: 'goldenBasar',
    name: 'Golden Basar',
    category: 'webApps',
    technologies: ['Angular', 'TypeScript', 'Firebase'],
    image: 'assets/img/golden-basar.webp',
    liveUrl: 'https://golden-basar.denis-bode.de',
  },
];
