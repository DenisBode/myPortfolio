# Portfolio – Denis Bode

My personal portfolio website as a frontend developer, built with Angular.

**Live:** https://denis-bode.de

## Features

- Single-page layout with the sections Hero, About me, Skills, Portfolio, Testimonials and Contact
- German / English language switch (starts with the browser language), including the legal pages
- Responsive design down to 320 px with a slide-in menu on small screens and a widescreen layout from 1440 px
- Portfolio with topic filter, live links and GitHub links
- Contact form with its own validation on blur, sent by a small PHP script on the server
- Elements fade in on scroll (own directive, respects `prefers-reduced-motion`)
- Legal notice and privacy policy

## Tech stack

- Angular 22 (standalone components, signals, new control flow)
- TypeScript
- SCSS in the 7-1 pattern, BEM class names
- PHP (mail delivery of the contact form)
- Vitest (unit tests)

## Projects shown

| Project | Tech | Live |
| --- | --- | --- |
| Join | HTML, CSS, JavaScript, Firebase | https://join.denis-bode.de |
| El Pollo Loco | HTML, CSS, JavaScript, Canvas | https://elpolloloco.denis-bode.de |
| Pokédex | HTML, CSS, JavaScript, REST API | https://pokedex.denis-bode.de |
| PollApp | Angular, TypeScript, Supabase | https://pollapp.denis-bode.de |
| Golden Basar | Angular, TypeScript, Firebase | https://golden-basar.denis-bode.de |

## Getting started

```bash
npm install
npm start
```

Then open http://localhost:4200. The contact form needs PHP and therefore only works on the server.

## Tests

```bash
npm test
```

## Build and deployment

```bash
npm run build
```

The output is in `dist/portfolio/browser`. [DEPLOY.md](DEPLOY.md) describes the upload to the web server,
the mail configuration and the checks after the upload.

## Project structure

```
src/app/
  core/       data, texts (de.ts, en.ts), services, directives, validation
  layout/     header, footer, logo
  pages/      home, legal notice, privacy policy
  sections/   hero, about-me, skills, portfolio, testimonials, contact
src/styles/   global SCSS in the 7-1 pattern
public/       images, icons, .htaccess, send-mail.php
```

## Contact

- Website: https://denis-bode.de
- LinkedIn: https://www.linkedin.com/in/denis-sven-bode-981b4223b
- GitHub: https://github.com/DenisBode
