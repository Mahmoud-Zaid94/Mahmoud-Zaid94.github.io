import type { Messages } from '../i18n/en';

type SkillGroupId = keyof Messages['skills']['groups'];

/**
 * Tool names are the same in every language, so they live here; only the group
 * titles are translated. Same groups as the CV.
 */
export const SKILL_GROUPS: { id: SkillGroupId; items: string[] }[] = [
  {
    id: 'frontend',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Angular',
      'HTML5',
      'CSS3 / SCSS',
      'Styled Components',
      'Storybook',
    ],
  },
  {
    id: 'backend',
    items: [
      'Node.js',
      'Express',
      'REST APIs',
      'GraphQL',
      'Next.js API routes',
      'Session auth',
      'zod',
    ],
  },
  {
    id: 'databases',
    items: [
      'PostgreSQL',
      'Prisma ORM',
      'Schema design',
      'Indexes',
      'Migrations',
      'Transactions',
    ],
  },
  {
    id: 'ai',
    items: [
      'Claude API',
      'Tool use and agents',
      'Structured outputs',
      'Prompt engineering',
      'Prompt caching',
      'Streaming',
      'Claude Code',
      'GitHub Copilot',
    ],
  },
  {
    id: 'testing',
    items: ['Jest', 'React Testing Library', 'Vitest', 'Supertest'],
  },
  {
    id: 'tools',
    items: [
      'Git and GitHub',
      'Docker',
      'Docker Compose',
      'ESLint',
      'Prettier',
      'Scrum',
      'Code review',
    ],
  },
];
