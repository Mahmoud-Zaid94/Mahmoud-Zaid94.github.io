# Mahmoud Ali Zaid – Portfolio

My personal site, in English and Arabic (right-to-left). Built with React, TypeScript and Vite, with no UI or i18n library.

![Mahmoud Ali Zaid, Senior Full Stack Engineer](public/og-image.png)

## What's on it

- **Hero**, **About**, **Skills**, **Projects**, **Experience** and **Contact** sections.
- Projects: [CineScope](https://github.com/Mahmoud-Zaid94/cinescope) (an AI search agent on the Claude API) and [TaskFlow](https://github.com/Mahmoud-Zaid94/taskflow) (a full stack task manager with an Express API on PostgreSQL), each with a screenshot, highlights and its stack. TaskFlow also has a small architecture diagram, drawn in HTML so it translates.
- Contact: email with a copy button, LinkedIn, GitHub, and a CV download.

## How it's built

**Two languages, one layout**

- All text lives in two typed dictionaries, [`src/i18n/en.ts`](src/i18n/en.ts) and [`src/i18n/ar.ts`](src/i18n/ar.ts). `ar` is typed as `Messages` (the shape of `en`), so a missing or extra key in the Arabic file is a compile error.
- A small React context (`LanguageProvider`) holds the language and sets `<html lang dir>`, the tab title and the meta description.
- The language is chosen before React loads, by an inline script in `index.html`: `?lang=ar` or `?lang=en` in the link first, then the visitor's saved choice, then English. Arabic visits never flash left-to-right first.
- Styles use CSS logical properties only (`margin-inline-start`, `inset-inline-end`, `border-block-end`...), so the whole layout mirrors in Arabic without a second stylesheet. Only arrows and decorative glows need an explicit flip.
- Fonts are self-hosted with Fontsource: Space Grotesk and Inter for English, IBM Plex Sans Arabic for Arabic. Each file covers a set of characters (`unicode-range`), so a visitor downloads only the fonts the page's text needs.

**Accessibility**

- A skip link, landmarks, one `h1`, and every section labelled by its heading.
- A visible focus ring for keyboard users; the mobile menu closes with Escape and returns focus to its button.
- Links that open a new tab say so to screen readers; the copy button announces "copied" through a live region.
- Text contrast is at least 6:1 against its background (WCAG AA asks for 4.5:1).
- Motion (the hero entrance and the scroll reveal) only runs when the visitor's system allows it (`prefers-reduced-motion`), and nothing stays hidden if JavaScript doesn't run.

**Performance**

- About 200 KB on the first visit to the English page, fonts included. Screenshots are WebP and load only when scrolled to, with their real size set so the page doesn't jump.
- The current section in the nav is worked out from section positions on scroll, at most once per frame.

## Scripts

Node 22 or later.

```bash
npm install
npm run dev          # development server
npm run build        # typecheck, then build to dist/
npm run preview      # serve the built site locally
npm run typecheck
npm run lint         # oxlint
npm run format       # prettier --write
npm run format:check
```

## Project structure

```
index.html              Language script, meta and link-preview tags
public/                 Favicon, link-preview image, CV (served as they are)
src/
  main.tsx              Fonts, global styles, providers
  App.tsx               Page layout and section order
  i18n/                 en.ts, ar.ts, LanguageProvider, useLanguage
  data/                 Contact links, skills, projects (text that isn't translated)
  hooks/                useActiveSection, useReveal
  components/           Header (with mobile menu), Section, TagList, Icon, Footer
  sections/             Hero, About, Skills, Projects (+ Architecture), Experience, Contact
  styles/               Design tokens and base styles, breakpoints, buttons
  assets/projects/      Project screenshots
```

## Deploying

Planned for GitHub Pages as a user site (`mahmoud-zaid94.github.io`), which serves from the root, so Vite's default `base: '/'` is right. The link-preview tags in `index.html` use that address; change them if the site is served elsewhere.
