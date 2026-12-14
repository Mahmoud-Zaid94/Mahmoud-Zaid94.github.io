/**
 * Every piece of text on the site, in English. ar.ts must have the same shape:
 * TypeScript reports a missing or extra key there as an error.
 */
export const en = {
  meta: {
    title: 'Mahmoud Ali Zaid – Senior Full Stack Engineer',
    description:
      'Senior Full Stack Engineer with 7+ years of React and TypeScript, building full stack apps with Node.js, PostgreSQL and AI features on the Claude API.',
  },
  skipLink: 'Skip to content',
  nav: {
    label: 'Main',
    menu: 'Menu',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
  },
  language: {
    /** Shown on the button: the language you can switch to. */
    switchTo: 'العربية',
    switchLabel: 'Switch to Arabic',
  },
  /** Said by screen readers after links that open in a new tab. */
  newTab: '(opens in a new tab)',
  hero: {
    status: 'Open to new full stack roles',
    greeting: "Hi, I'm",
    name: 'Mahmoud Ali Zaid',
    role: 'Senior Full Stack Engineer',
    /** Between the name and the role, read by screen readers only. */
    separator: ', ',
    tagline:
      'I build fast, accessible web apps with React and TypeScript, backed by Node.js and PostgreSQL, and lately, AI features people can trust.',
    location: 'Amman, Jordan · open to relocation',
    primaryCta: 'See my work',
    secondaryCta: 'Get in touch',
  },
  about: {
    title: 'About me',
    paragraphs: [
      'I’m a full stack engineer with 7+ years at Optimum Partners, a software consultancy in Amman, building web apps for international clients. Most of that work was on the frontend: React, Next.js, TypeScript and Angular, shared component libraries in Storybook, and interfaces built from Figma designs.',
      'Along the way I extended Node.js and Express services, and lately I’ve gone further down the stack: I built an Express API on PostgreSQL for TaskFlow, with my own session authentication and 50 integration tests.',
      'I also build AI features on the Claude API, from a search agent that calls tools in a loop to features that turn a plain note into tasks. I care about the parts users don’t see: checking what the model returns, rate limits, cost, and keeping keys on the server.',
    ],
    factsLabel: 'Quick facts',
    facts: [
      { label: 'Experience', value: '7+ years' },
      { label: 'Based in', value: 'Amman, Jordan' },
      { label: 'Open to', value: 'Relocation' },
      { label: 'Education', value: 'BSc Software Engineering, Philadelphia University' },
      { label: 'Languages', value: 'Arabic (native), English (professional)' },
    ],
  },
  skills: {
    title: 'Skills',
    intro: 'The tools I use day to day, grouped the way I use them.',
    groups: {
      frontend: 'Frontend',
      backend: 'Backend',
      databases: 'Databases',
      ai: 'AI and LLMs',
      testing: 'Testing',
      tools: 'Tools and practices',
    },
  },
  projects: {
    title: 'Projects',
    intro:
      'Two open-source apps I built recently. Both run their AI features on the server, so the API key never reaches the browser.',
    highlightsLabel: 'Highlights',
    stackLabel: 'Built with',
    code: 'Code on GitHub',
    items: {
      cinescope: {
        name: 'CineScope',
        tagline: 'AI-powered movie and TV discovery',
        description:
          'Browse, search and save movies and shows from TMDb, or describe what you feel like watching, in English or Arabic, and an AI agent finds it for you.',
        highlights: [
          'A search agent: Claude calls three TMDb tools in a loop, up to five rounds, while each search streams to the page as it happens.',
          'No invented titles: every pick is checked against what the tools really returned, and the answer must match a JSON schema.',
          'About $0.05 a search, with prompt caching, a limit per visitor and the API key kept on the server.',
        ],
        imageAlt:
          'CineScope’s AI search: a request for something like Inception but lighter, the three searches the agent ran, and six picks with a reason for each.',
      },
      taskflow: {
        name: 'TaskFlow',
        tagline: 'Full stack task manager with AI',
        description:
          'A task manager with accounts, built end to end: a Next.js frontend, an Express API on PostgreSQL, and AI that turns a messy note into dated tasks.',
        highlights: [
          'A REST API with Prisma: relational schema, versioned migrations, zod validation and one error format everywhere.',
          'Session authentication from scratch: Argon2id hashing, httpOnly cookies, only a hash of the token stored, and login rate limits.',
          '50 integration tests on a separate database, including tries to read or change another user’s tasks on every route.',
          'Three AI features (note to tasks, task to steps, plan my day), each checked against a schema and reviewed by you before it saves.',
        ],
        imageAlt:
          'TaskFlow’s dashboard: task totals, a 29% completion bar, and an AI plan for the day listing five tasks in order with a reason for each.',
      },
    },
    architecture: {
      title: 'How TaskFlow fits together',
      nodes: [
        { name: 'Browser', note: 'Session cookie' },
        { name: 'Next.js', note: 'Pages, proxy, AI routes' },
        { name: 'Express API', note: 'Auth, validation' },
        { name: 'PostgreSQL', note: 'Through Prisma' },
      ],
      ai: { name: 'Claude API', note: 'Called from Next.js, on the server' },
    },
  },
  experience: {
    title: 'Experience',
    intro: '7+ years of shipping web apps, most of them at one consultancy.',
    items: [
      {
        role: 'Full Stack & AI Developer',
        company: 'Independent projects',
        period: '2026 – Present',
        points: [
          'Building LLM features with the Claude API: tool use and agents, structured outputs, prompt caching, streaming and cost control.',
          'Built and open-sourced CineScope and TaskFlow, then extended TaskFlow into a full stack app with an Express API and PostgreSQL.',
          'Work with Claude Code as an AI pair programmer to plan, review and test changes.',
        ],
      },
      {
        role: 'Senior Full Stack Developer',
        company: 'Optimum Partners, Amman',
        period: '2022 – 2026',
        points: [
          'Delivered 10+ enterprise web apps for international clients, mostly in React and TypeScript.',
          'Designed shared React component libraries in Storybook and turned Figma designs into responsive interfaces.',
          'Integrated REST and GraphQL APIs and extended Node.js and Express services with new endpoints.',
          'Improved performance with memoization, lazy loading and code splitting, and worked on Next.js apps with server-side rendering.',
          'Trained new junior developers, ran code reviews and took part in technical interviews.',
        ],
      },
      {
        role: 'Full Stack Developer',
        company: 'Optimum Partners, Amman',
        period: '2019 – 2022',
        points: [
          'Built responsive web apps with React, JavaScript and TypeScript.',
          'Made reusable UI components and connected them to REST and GraphQL services.',
          'Added features to existing Node.js and Express services, and shipped fixes and performance work in Scrum teams.',
        ],
      },
    ],
  },
  contact: {
    title: 'Contact',
    heading: 'Let’s work together',
    intro:
      'I’m open to new full stack roles and happy to relocate. Email is the quickest way to reach me.',
    email: 'Email',
    copy: 'Copy',
    copyLabel: 'Copy the email address',
    copied: 'Copied',
    copiedAnnouncement: 'Email address copied',
    cv: 'Download CV',
    cvNote: 'PDF, 2 pages, in English',
  },
  footer: {
    builtWith: 'Built with React, TypeScript and Vite.',
    backToTop: 'Back to top',
  },
};

export type Messages = typeof en;
