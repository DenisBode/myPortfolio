import { ProjectKey } from '../i18n/translations.model';

/** A project shown as a card in the portfolio section. */
export interface Project {
  key: ProjectKey;
  name: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
}

/** Projects of the portfolio. Links and technologies are placeholders for now. */
export const PROJECTS: Project[] = [
  {
    key: 'join',
    name: 'Join',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://join.denis-bode.de',
    githubUrl: 'https://github.com/DenisBode/join',
  },
  {
    key: 'elPolloLoco',
    name: 'El Pollo Loco',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://el-pollo-loco.denis-bode.de',
    githubUrl: 'https://github.com/DenisBode/el-pollo-loco',
  },
  {
    key: 'pokedex',
    name: 'Pokédex',
    technologies: ['HTML', 'CSS', 'JavaScript', 'REST-API'],
    liveUrl: 'https://pokedex.denis-bode.de',
    githubUrl: 'https://github.com/DenisBode/pokedex',
  },
  {
    key: 'pollApp',
    name: 'PollApp',
    technologies: ['Angular', 'TypeScript', 'Supabase'],
    liveUrl: 'https://pollapp.denis-bode.de',
    githubUrl: 'https://github.com/DenisBode/pollapp',
  },
];
