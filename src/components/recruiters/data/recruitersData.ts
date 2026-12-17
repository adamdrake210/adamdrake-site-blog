import {
  CONTACT_EMAIL,
  CV_DOWNLOAD_URL,
  LINKEDIN_URL,
  OPEN_TO_ROLES,
  formatRoleList,
} from 'constants/constants';
import {
  BLOG_ROUTE,
  CONTACT_ROUTE,
  HIRE_ME_ROUTE,
} from 'constants/routeConstants';
import { experienceData } from 'components/hireMe/data/experienceData';
import { languagesData } from 'components/hireMe/data/toolkitData';

export type RecruiterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type KeyFact = {
  label: string;
  value: string;
};

export type RoleFit = {
  role: string;
  description: string;
};

export type ProofLink = RecruiterLink & {
  description: string;
};

const currentRole = experienceData[0];
const currentRoleStart = currentRole.period.split(' — ')[0];

export const RECRUITER_INTRO =
  'Senior AI Product Engineer with 10+ years shipping production React, TypeScript and Python products, from eBay to a fast-growing drug-discovery startup. Based in Prague, working remotely.';

export const EMAIL_LINK: RecruiterLink = {
  label: 'Email me',
  href: `mailto:${CONTACT_EMAIL}`,
  external: true,
};

export const LINKEDIN_LINK: RecruiterLink = {
  label: 'Message me on LinkedIn',
  href: LINKEDIN_URL,
  external: true,
};

export const CV_LINK: RecruiterLink = {
  label: 'Download my CV',
  href: CV_DOWNLOAD_URL,
  external: true,
};

export const WORK_WITH_ME_LINK: RecruiterLink = {
  label: 'Work with me',
  href: HIRE_ME_ROUTE,
};

export const ALL_CONTACT_OPTIONS_LINK: RecruiterLink = {
  label: 'All contact options',
  href: CONTACT_ROUTE,
};

export const keyFacts: KeyFact[] = [
  { label: 'Roles', value: formatRoleList(OPEN_TO_ROLES) },
  { label: 'Location', value: 'Prague, Czech Republic' },
  { label: 'Work setup', value: 'Remote' },
  { label: 'Availability', value: 'Open to conversations now' },
  {
    label: 'Right to work',
    value:
      'Czech and UK citizen. Can work anywhere in the EU or the UK, no sponsorship needed.',
  },
  {
    label: 'Current role',
    value: `${currentRole.title}, ${currentRole.company}, since ${currentRoleStart}`,
  },
  {
    label: 'Core skills',
    value:
      'React, TypeScript, Python, FastAPI, Pydantic, PostgreSQL, Node.js, React Query, Mantine, Cypress, Playwright, GitLab CI/CD, Terraform, AWS',
  },
  {
    label: 'Languages',
    value: languagesData
      .map(({ language, level }) => `${language} (${level})`)
      .join(', '),
  },
];

export const roleFits: RoleFit[] = [
  {
    role: 'Senior AI Product Engineer',
    description:
      'I own features end to end, from requirements and mockups through user iteration to production, with AI at the core of how I work. Outside work I build AI-powered products, including a live language-learning app with AI speech and conversation practice.',
  },
  {
    role: 'Senior Full-Stack Engineer',
    description:
      'Production React and TypeScript on the front, Python and Pydantic APIs I designed from scratch on the back, PostgreSQL underneath, deployed with GitLab CI/CD, Terraform and AWS.',
  },
  {
    role: 'Senior Frontend Engineer',
    description:
      "10+ years of frontend. I lead frontend on flagship applications at Chemify and before that built and ran eBay's static-pages platform. React, TypeScript, React Query and Mantine, tested with Cypress and Vitest.",
  },
  {
    role: 'Staff / Lead Engineer',
    description:
      'Led a team of 5 at eBay and three major React projects. At Chemify I make and justify tech-stack decisions, scope and assign work, mentor junior engineers and act as Product Owner for a flagship app.',
  },
];

export const proofLinks: ProofLink[] = [
  {
    label: 'Czech Learner',
    href: 'https://czech-learner.com',
    external: true,
    description:
      'A live full-stack product I designed and built: AI speech and conversation practice, React, Laravel, PostgreSQL and Stripe subscriptions.',
  },
  {
    label: 'Work with me',
    href: HIRE_ME_ROUTE,
    description:
      'My experience, toolkit and how I work with AI, in more depth.',
  },
  {
    label: 'Blog',
    href: BLOG_ROUTE,
    description:
      'My writing on software engineering, from React and TypeScript to tooling and infrastructure.',
  },
];
