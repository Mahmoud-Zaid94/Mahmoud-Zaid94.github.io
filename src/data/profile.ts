/**
 * Public contact links. No phone number on the page itself. The downloadable CV
 * does include it: the owner chose to publish the CV as it is (2026-12-14).
 */
export const PROFILE = {
  email: 'mahmoudzaid.2994@gmail.com',
  github: 'https://github.com/Mahmoud-Zaid94',
  linkedin: 'https://www.linkedin.com/in/mahmoud-zaid-7b6961125',
  /** In public/, so it keeps its file name when downloaded. */
  cv: `${import.meta.env.BASE_URL}Mahmoud_Zaid_Full_Stack_Resume.pdf`,
} as const;

/** The page sections, in order. Their ids are the #links in the navigation. */
export const SECTION_IDS = [
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
] as const;
export type SectionId = (typeof SECTION_IDS)[number];
