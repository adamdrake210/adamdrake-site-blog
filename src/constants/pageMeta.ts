import {
  IS_PROJECTS_PAGE_PUBLIC,
  JOB_TITLE,
  SITE_DESCRIPTION,
} from './constants';
import {
  ABOUT_ROUTE,
  BLOG_ROUTE,
  BOOKS_ROUTE,
  CONTACT_ROUTE,
  HIRE_ME_ROUTE,
  MENTORSHIP_ROUTE,
  PROJECTS_ROUTE,
  RECRUITERS_ROUTE,
} from './routeConstants';

export type PageMetaEntry = {
  title: string;
  description: string;
  path: string;
  isProfilePage?: boolean;
};

export const PAGE_META = {
  home: {
    title: JOB_TITLE,
    description: SITE_DESCRIPTION,
    path: '/',
  },
  recruiters: {
    title: 'Recruiter fast lane',
    description:
      'Recruiter fast lane for Adam Drake: roles, location, right to work, availability, current role, core skills and CV on one page.',
    path: RECRUITERS_ROUTE,
    isProfilePage: true,
  },
  hireMe: {
    title: 'Work With Me',
    description:
      'Experience, toolkit and CV of Adam Drake, Senior AI Product Engineer: 10+ years across React, TypeScript, Python and PostgreSQL at Chemify and eBay.',
    path: HIRE_ME_ROUTE,
    isProfilePage: true,
  },
  contact: {
    title: 'Contact',
    description:
      'How to contact Adam Drake by email, LinkedIn or GitHub. Based in Prague, working remotely, open to senior AI product, full-stack, frontend and staff engineering roles.',
    path: CONTACT_ROUTE,
    isProfilePage: true,
  },
  about: {
    title: 'About',
    description:
      'About Adam Drake, a Senior AI Product Engineer based in Prague: background, experience and what he cares about building.',
    path: ABOUT_ROUTE,
    isProfilePage: true,
  },
  mentorship: {
    title: 'Mentorship',
    description:
      'Free mentorship from Adam Drake for students, bootcamp grads, career changers and junior developers: career direction, what to focus on, landing your first role and working in the age of AI.',
    path: MENTORSHIP_ROUTE,
  },
  blog: {
    title: 'Blog',
    description:
      'Articles by Adam Drake on software engineering, AI, React and TypeScript, and life as a developer.',
    path: BLOG_ROUTE,
  },
  projects: {
    title: 'Projects',
    description:
      'Products Adam Drake designs, builds and ships outside of the day job, from desktop apps to a full-stack web product.',
    path: PROJECTS_ROUTE,
  },
  books: {
    title: 'Books',
    description: 'The books Adam Drake is reading and has read.',
    path: BOOKS_ROUTE,
  },
} satisfies Record<string, PageMetaEntry>;

export const PUBLIC_PAGES: PageMetaEntry[] = Object.values(PAGE_META).filter(
  page => page.path !== PROJECTS_ROUTE || IS_PROJECTS_PAGE_PUBLIC,
);
