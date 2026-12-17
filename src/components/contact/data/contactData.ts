import {
  CONTACT_EMAIL,
  CV_DOWNLOAD_URL,
  GITHUB_URL,
  LINKEDIN_URL,
} from 'constants/constants';
import {
  ABOUT_ROUTE,
  BLOG_ROUTE,
  HIRE_ME_ROUTE,
} from 'constants/routeConstants';

export type ContactLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ContactChannel = {
  id: string;
  name: string;
  icon: 'email' | 'linkedin' | 'github' | 'recruiters';
  description: string;
  handle?: string;
  links: ContactLink[];
};

export type ContactLinkGroup = {
  title: string;
  links: ContactLink[];
};

export const OPEN_TO_ROLES = [
  'Senior AI Product Engineer',
  'Senior Full-Stack Engineer',
  'Senior Frontend Engineer',
  'Staff / Lead Engineer',
];

const EMAIL_LINK: ContactLink = {
  label: 'Send me an email',
  href: `mailto:${CONTACT_EMAIL}`,
  external: true,
};

const LINKEDIN_LINK: ContactLink = {
  label: 'Message me on LinkedIn',
  href: LINKEDIN_URL,
  external: true,
};

const GITHUB_LINK: ContactLink = {
  label: 'View my GitHub',
  href: GITHUB_URL,
  external: true,
};

const WORK_WITH_ME_LINK: ContactLink = {
  label: 'Work with me',
  href: HIRE_ME_ROUTE,
};

const CV_LINK: ContactLink = {
  label: 'Download my CV',
  href: CV_DOWNLOAD_URL,
  external: true,
};

export const contactChannels: ContactChannel[] = [
  {
    id: 'email',
    name: 'Email',
    icon: 'email',
    description:
      'The most direct way to reach me. Tell me the role, the team and how you work, and I will get back to you.',
    handle: CONTACT_EMAIL,
    links: [EMAIL_LINK],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: 'linkedin',
    description:
      'Good for roles, referrals and introductions. A short note with the role and the team helps.',
    handle: 'linkedin.com/in/adam-drake-frontend-developer',
    links: [LINKEDIN_LINK],
  },
  {
    id: 'github',
    name: 'GitHub',
    icon: 'github',
    description:
      'My code and side projects. Open an issue or a discussion on any public repository.',
    handle: 'github.com/adamdrake210',
    links: [GITHUB_LINK],
  },
  {
    id: 'recruiters',
    name: 'Recruiters',
    icon: 'recruiters',
    description:
      'Experience, skills, how I work with AI and my CV, all on one page.',
    links: [WORK_WITH_ME_LINK, CV_LINK],
  },
];

export const contactLinkGroups: ContactLinkGroup[] = [
  {
    title: 'Contact',
    links: [
      { ...EMAIL_LINK, label: 'Email' },
      { ...LINKEDIN_LINK, label: 'LinkedIn' },
      { ...GITHUB_LINK, label: 'GitHub' },
    ],
  },
  {
    title: 'Hiring',
    links: [WORK_WITH_ME_LINK, { ...CV_LINK, label: 'CV' }],
  },
  {
    title: 'Site',
    links: [
      { label: 'Blog', href: BLOG_ROUTE },
      { label: 'About', href: ABOUT_ROUTE },
    ],
  },
];
