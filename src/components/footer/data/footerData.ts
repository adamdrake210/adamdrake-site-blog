import {
  CONTACT_EMAIL,
  CV_DOWNLOAD_URL,
  GITHUB_URL,
  IS_PROJECTS_PAGE_AVAILABLE,
  LINKEDIN_URL,
} from 'constants/constants';
import {
  ABOUT_ROUTE,
  BLOG_ROUTE,
  CONTACT_ROUTE,
  HIRE_ME_ROUTE,
  MENTORSHIP_ROUTE,
  PROJECTS_ROUTE,
  RECRUITERS_ROUTE,
} from 'constants/routeConstants';

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterLinkGroup = {
  title: string;
  links: FooterLink[];
};

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: 'Contact',
    links: [
      { label: 'Email', href: `mailto:${CONTACT_EMAIL}`, external: true },
      { label: 'LinkedIn', href: LINKEDIN_URL, external: true },
      { label: 'GitHub', href: GITHUB_URL, external: true },
    ],
  },
  {
    title: 'Hiring',
    links: [
      { label: 'Recruiter fast lane', href: RECRUITERS_ROUTE },
      { label: 'Work with me', href: HIRE_ME_ROUTE },
      { label: 'CV', href: CV_DOWNLOAD_URL, external: true },
    ],
  },
  {
    title: 'Site',
    links: [
      { label: 'Blog', href: BLOG_ROUTE },
      ...(IS_PROJECTS_PAGE_AVAILABLE
        ? [{ label: 'Projects', href: PROJECTS_ROUTE }]
        : []),
      { label: 'Mentorship', href: MENTORSHIP_ROUTE },
      { label: 'About', href: ABOUT_ROUTE },
      { label: 'Contact', href: CONTACT_ROUTE },
    ],
  },
];
