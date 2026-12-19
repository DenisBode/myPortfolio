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
    intro:
      'Ich arbeite in Projekten mit Frontend-Technologien wie HTML, CSS, JavaScript und TypeScript. Dabei bin ich offen dafür, Neues zu lernen und mich auf neue Technologien einzustellen.',
    ctaBefore: 'Suchst du einen ',
    ctaHighlight: 'anderen Skill',
    ctaAfter: '?',
    ctaText: 'Ich lerne gerne neue Technologien und Frameworks kennen.',
    ctaButton: 'Kontakt aufnehmen',
  },
  portfolio: {
    heading: 'Portfolio',
    subtitle:
      'Eine Auswahl meiner Arbeiten. Probiere die Projekte aus und sieh meine Skills in Aktion.',
    filterLabel: 'Projekte filtern',
    previewAlt: 'Vorschau von',
    filters: { all: 'Alle', games: 'Spiele', webApps: 'Web-Apps' },
    liveLabel: 'Live-Test',
    githubLabel: 'GitHub',
    privateCodeNote: 'Code nicht öffentlich',
    descriptions: {
      goldenBasar: 'Eigenentwicklung: Web-App mit Angular und Firebase.',
      join: 'Teamprojekt: Aufgabenverwaltung im Kanban-Stil mit Subtasks, Kontakten und Drag and Drop. Mein Anteil: Firebase-Anbindung, Login und Kontakte.',
      elPolloLoco: 'Jump-and-Run im Browser: Pepe holt seine Hacienda von den verrückten Hühnern zurück. Er sammelt Münzen und Flaschen und besiegt am Ende den Endboss. In drei Sprachen spielbar.',
      pokedex: 'Pokédex mit Live-Daten aus der PokéAPI: Namenssuche, kombinierbare Typ-Filter und eine Detailansicht mit Werten, Attacken und Entwicklungen.',
      pollApp: 'Umfragen erstellen, teilen und auswerten. Die Daten liegen in Supabase.',
    },
  },
  testimonials: {
    heading: 'Empfehlungen',
    previous: 'Vorherige Empfehlung',
    next: 'Nächste Empfehlung',
    showItem: 'Empfehlung anzeigen:',
    items: {
      first: { quote: 'Platzhalter: Hier steht bald das Feedback aus einem gemeinsamen Projekt.', author: 'Vorname Nachname', role: 'Team Partner' },
      second: { quote: 'Platzhalter: Hier steht bald das Feedback aus einem gemeinsamen Projekt.', author: 'Vorname Nachname', role: 'Team Partner' },
      third: { quote: 'Platzhalter: Hier steht bald das Feedback aus einem gemeinsamen Projekt.', author: 'Vorname Nachname', role: 'Team Partner' },
      fourth: { quote: 'Platzhalter: Hier steht bald das Feedback aus einem gemeinsamen Projekt.', author: 'Vorname Nachname', role: 'Team Partner' },
    },
  },
  contact: {
    heading: 'Kontakt',
    question: 'Du hast ein Problem zu lösen?',
    needHelp: 'Du suchst einen Frontend-Entwickler?',
    needHelpAction: 'Schreib mir!',
    intro:
      'Du hast ein Projekt, eine Frage oder möchtest dich einfach austauschen? Schreib mir eine Nachricht, ich melde mich bei dir.',
    labels: { name: 'Dein Name', email: 'Deine E-Mail', message: 'Deine Nachricht' },
    privacyBefore: 'Ich habe die ',
    privacyLink: 'Datenschutzerklärung',
    privacyAfter: ' gelesen und bin mit der Verarbeitung meiner Angaben einverstanden.',
    submit: 'Nachricht senden',
    errors: {
      nameRequired: 'Bitte gib deinen Namen ein.',
      nameShort: 'Der Name braucht mindestens 2 Zeichen.',
      emailRequired: 'Bitte gib deine E-Mail-Adresse ein.',
      emailInvalid: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      messageRequired: 'Bitte schreib eine Nachricht.',
      messageShort: 'Die Nachricht braucht mindestens 10 Zeichen.',
      privacyRequired: 'Bitte stimme der Datenschutzerklärung zu.',
    },
    status: {
      sending: 'Deine Nachricht wird gesendet …',
      success: 'Danke! Deine Nachricht ist angekommen, ich melde mich bei dir.',
      error:
        'Das hat leider nicht geklappt. Bitte versuche es später noch einmal oder schreib mir direkt per E-Mail.',
    },
  },
  footer: {
    legalNavigation: 'Rechtliches',
    legalNotice: 'Impressum',
    privacy: 'Datenschutz',
    scrollToTop: 'Nach oben',
  },
};
