import cinescopeImage from '../assets/projects/cinescope.webp';
import taskflowImage from '../assets/projects/taskflow.webp';
import type { Messages } from '../i18n/en';

export type ProjectId = keyof Messages['projects']['items'];

export interface Project {
  id: ProjectId;
  repo: string;
  /** Screenshot, with its real size so the page doesn't jump while it loads. */
  image: { src: string; width: number; height: number };
  stack: string[];
  /** TaskFlow shows a small diagram of how its parts connect. */
  hasArchitecture?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 'cinescope',
    repo: 'https://github.com/Mahmoud-Zaid94/cinescope',
    image: { src: cinescopeImage, width: 1440, height: 1300 },
    stack: ['Next.js', 'React', 'TypeScript', 'SCSS', 'Claude API', 'TMDb API', 'Docker'],
  },
  {
    id: 'taskflow',
    repo: 'https://github.com/Mahmoud-Zaid94/taskflow',
    image: { src: taskflowImage, width: 1440, height: 1060 },
    stack: [
      'Next.js',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Vitest',
      'Claude API',
    ],
    hasArchitecture: true,
  },
];
