import { Translations } from './translations.model';

/** English texts. */
export const EN: Translations = {
  navigation: {
    aboutMe: 'About me',
    skills: 'Skills',
    portfolio: 'Portfolio',
    contact: 'Contact',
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
      "I'm Denis Bode, a frontend developer with hands-on experience in operations, projects and IT. I started out as a car mechanic, and projects, IT and information security followed later. I'm passionate about digital projects, logistics, process optimization and automation. With Angular and TypeScript, I build applications that make everyday workflows easier.",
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
    intro:
      'I work on projects with frontend technologies such as HTML, CSS, JavaScript and TypeScript. I am open to learning new things and adapting to new technologies.',
    learning: 'Continually learning',
    learningBubble: 'I keep expanding my skills',
    ctaBefore: 'Looking for ',
    ctaHighlight: 'another skill',
    ctaAfter: '?',
    ctaText: 'I enjoy learning new technologies and frameworks.',
    ctaButton: 'Get in touch',
  },
  portfolio: {
    heading: 'Portfolio',
    subtitle: 'A selection of my work. Try out the projects and see my skills in action.',
    filterLabel: 'Filter projects',
    previewAlt: 'Preview of',
    filters: { all: 'All', games: 'Games', webApps: 'Web apps' },
    liveLabel: 'Live test',
    githubLabel: 'GitHub',
    privateCodeNote: 'Code is not public',
    descriptions: {
      goldenBasar: 'Self-developed web app built with Angular and Firebase.',
      join: 'Team project: Kanban-style task manager with subtasks, contacts and drag and drop. My part: Firebase connection, login and contacts.',
      elPolloLoco:
        'Jump-and-run game in the browser: Pepe takes his hacienda back from the crazy chickens. He collects coins and bottles and defeats the final boss at the end. Playable in three languages.',
      pokedex:
        'Pokédex with live data from the PokéAPI: name search, combinable type filters and a detail view with stats, moves and evolutions.',
      pollApp: 'Create, share and evaluate polls. The data is stored in Supabase.',
    },
  },
  testimonials: {
    heading: 'Testimonials',
    previous: 'Previous testimonial',
    next: 'Next testimonial',
    showItem: 'Show testimonial:',
    items: {
      first: {
        quote:
          'I had the pleasure of working with Denis Bode on a group project at the Developer Akademie. He impressed me with a very structured way of working, a high pace and clean, well-thought-out implementations. When additional tasks came up in the team at short notice, he immediately took responsibility and was a great support for the entire project. I am happy to recommend him and would work with him again at any time.',
        author: 'Richard Loesener',
        role: 'Team partner',
      },
      second: {
        quote:
          'Denis was very committed in the group project and gladly took on tasks. In our exchange he was always there with ideas and expertise. When it came to appointments and agreements, you could always count on him to be reliable. It is a pleasure to work with him.',
        author: 'Sebastian Dymarz',
        role: 'Team partner',
      },
      third: {
        quote:
          'I worked with Denis on the Join project. From the very beginning he contributed very well to the team, took on a lot of responsibility and helped shape a large part of the planning. He often guided the team and repeatedly came up with good approaches to solutions. His helpful nature deserves special mention. He supported other team members and made sure that we worked well together as a team and could make progress together. I got to know Denis as a committed, reliable and solution-oriented team player and would gladly work with him again at any time.',
        author: 'Simon Wilmink',
        role: 'Team partner',
      },
      fourth: {
        quote:
          "Working with Denis on our joint project at the Developer Akademie was intense and a lot of fun! Whether we were planning a clean structure together, dividing up tasks or reviewing each other's code, Denis could always be counted on. He has a real talent for planning and made sure that we had a clear structure from the start. He was always very interested in other people's code, asked questions and thought along. The whole team benefited from that. He always implemented his own part cleanly and quickly. A committed, reliable developer whom I can warmly recommend to any team.",
        author: 'Nick Balzer',
        role: 'Team partner',
      },
    },
  },
  contact: {
    heading: 'Contact',
    question: 'Got a problem to solve?',
    needHelp: 'Need a frontend developer?',
    needHelpAction: 'Contact me!',
    intro:
      'Have a project, a question, or just want to get in touch? Send me a message and I will get back to you.',
    labels: { name: 'Your name', email: 'Your e-mail', message: 'Your message' },
    privacyBefore: "I've read the ",
    privacyLink: 'privacy policy',
    privacyAfter: ' and agree to the processing of my data.',
    submit: 'Send message',
    errors: {
      nameRequired: 'Please enter your name.',
      nameShort: 'The name needs at least 2 characters.',
      emailRequired: 'Please enter your e-mail address.',
      emailInvalid: 'Please enter a valid e-mail address.',
      messageRequired: 'Please write a message.',
      messageShort: 'The message needs at least 10 characters.',
      privacyRequired: 'Please agree to the privacy policy.',
    },
    status: {
      sending: 'Sending your message …',
      success: 'Thank you! Your message has arrived and I will get back to you.',
      error: 'Sorry, that did not work. Please try again later or write to me directly by e-mail:',
    },
  },
  footer: {
    legalNavigation: 'Legal',
    legalNotice: 'Legal notice',
    scrollToTop: 'Back to top',
  },
  projectSwitch: {
    title: 'Show and hide projects',
    hint: 'Unticked projects are missing in the portfolio, for every visitor. Saving needs your password.',
    password: 'Password',
    save: 'Save',
    close: 'Close',
    status: {
      saving: 'Saving …',
      saved: 'Saved. The choice now applies to every visitor.',
      error: 'Not saved. Check the password and try again.',
    },
  },
};
