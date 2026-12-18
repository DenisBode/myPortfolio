import { Translations } from './translations.model';

/** German texts. */
export const DE: Translations = {
  navigation: {
    aboutMe: 'Über mich',
    skills: 'Skills',
    portfolio: 'Portfolio',
    mainNavigation: 'Hauptnavigation',
    languageSwitch: 'Sprache wählen',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
  },
  hero: {
    greeting: 'Ich bin',
    role: 'Frontend Developer',
    button: 'Lass uns reden!',
    scrollDown: 'Nach unten',
    portraitAlt: 'Porträt von Denis Bode',
    socialLabels: {
      github: 'GitHub-Profil',
      mail: 'E-Mail senden',
      linkedin: 'LinkedIn-Profil',
    },
  },
  aboutMe: {
    heading: 'Über mich',
    intro:
      'Ich bin Denis Bode, Frontend Developer mit Praxis aus Betrieb, Projekten und IT. Angefangen habe ich als Kfz-Mechaniker, später kamen Projekte, IT und Informationssicherheit dazu. Mich begeistern digitale Projekte, Logistik, Prozessoptimierung und Automatisierung. Mit Angular und TypeScript baue ich Anwendungen, die Abläufe im Alltag einfacher machen.',
    points: {
      location:
        'Ich lebe in der Nähe von Ulm. Ein Umzug kommt für mich nicht infrage, remote arbeite ich dafür sehr gern.',
      openness:
        'Ich bin absolut offen für Neues, ob Technologien, Werkzeuge oder Arbeitsweisen.',
      problemSolving:
        'Ich analysiere und strukturiere ein Problem, verstehe den Prozess dahinter und optimiere ihn Schritt für Schritt.',
    },
  },
  skills: {
    heading: 'Skills',
  },
  portfolio: {
    heading: 'Portfolio',
    filterLabel: 'Projekte filtern',
    filters: { all: 'Alle', games: 'Spiele', webApps: 'Web-Apps' },
    liveLabel: 'Live-Demo',
    githubLabel: 'GitHub',
    descriptions: {
      join: 'Aufgabenverwaltung im Kanban-Stil. Aufgaben anlegen, zuweisen und per Drag and Drop durch das Board bewegen.',
      elPolloLoco: 'Jump-and-Run-Spiel im Browser. Hilf dem Huhn-Jäger, Flaschen zu sammeln und den Endboss zu besiegen.',
      pokedex: 'Pokémon-Datenbank mit Suche und Detailansicht, die ihre Daten live aus der PokéAPI lädt.',
      pollApp: 'Umfragen erstellen, teilen und auswerten. Die Daten liegen in Supabase.',
    },
  },
  footer: {
    legalNavigation: 'Rechtliches',
    legalNotice: 'Impressum',
    privacy: 'Datenschutz',
  },
};
