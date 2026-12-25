export const CLOUDINARY_URL =
  'https://res.cloudinary.com/dmiizmobu/image/upload/';

export const SITE_NAME = 'Adam Drake';

export const SITE_DOMAIN = 'https://www.adamdrake.dev';

export const MEDIUM_SUBSCRIBE_URL =
  'https://adam-drake-frontend-developer.medium.com/subscribe';

export const BUY_ME_A_COFFEE_URL = 'https://www.buymeacoffee.com/adam.dev';

export const SUBSTACK_SUBSCRIBE_URL =
  'https://adamdrake.substack.com/subscribe';

export const SUBSTACK_URL = 'https://adamdrake.substack.com';

export const JOB_TITLE = 'Senior AI Product Engineer';

export const LOCATION = 'Prague, CZ';

export const HOMEPAGE_INTRO =
  'I design and build AI-powered products end to end, from desktop apps to full-stack web products. 10+ years in production across React, TypeScript, Python and PostgreSQL, from eBay’s static-pages platform to a fast-growing drug-discovery startup, with AI at the core of how I work.';

export const SITE_DESCRIPTION =
  'Adam Drake is a Senior AI Product Engineer in Prague, designing and building AI-powered products end to end with React, TypeScript, Python and PostgreSQL. CV, projects and writing.';

export const TWITTER_HANDLE = '@FrontEndDrake';

export const TWITTER_URL = 'https://twitter.com/FrontEndDrake';

export const MEDIUM_URL = 'https://adam-drake-frontend-developer.medium.com/';

export const ABOUT_ME_TEXT =
  "I work with React, Redux, JavaScript, Next.js, Nodejs, Vite, AWS, Docker and Jest on a daily basis. I love building React based applications, front end architecture, Backend APIs and coding in general. It's important to love the process. I am currently diving deep on Computer Science fundamentals to give me a solid, general overview.";

export const ABOUT_ME_TEXT_SHORT =
  'Adam Drake is a Senior AI Product Engineer who loves designing and building products end to end. He lives with his wife and three children in Prague in the Czech Republic.';

export const SELFIE_IMAGE =
  'https://res.cloudinary.com/dmiizmobu/image/upload/v1763233923/adam_drake_prof_1_aqbdbc.png';

// React Query Keys
export const RQ_BLOG_POST = 'blogPost';

export const LINKEDIN_URL =
  'https://www.linkedin.com/in/adam-drake-frontend-developer/';

export const GITHUB_URL = 'https://github.com/adamdrake210';

export const CONTACT_EMAIL = 'adamgedrake@gmail.com';

export const CV_DOWNLOAD_URL = '/adam_drake_resume.pdf';

export const BLOG_CONTENT_WIDTH = 760 - 16 * 4;

export const BLOG_HEADER_IMAGE_WIDTH = 760 - 16 * 2;

export const MEDRITER_URL = 'https://medriter.com/';

export const OPEN_TO_ROLES = [
  'Senior AI Product Engineer',
  'Senior Full-Stack Engineer',
  'Senior Frontend Engineer',
  'Staff / Lead Engineer',
];

export const formatRoleList = (roles: string[]) =>
  `${roles.slice(0, -1).join(', ')} and ${roles[roles.length - 1]}`;

export const CORE_SKILLS = [
  'React',
  'TypeScript',
  'Python',
  'FastAPI',
  'Pydantic',
  'PostgreSQL',
  'Node.js',
  'React Query',
  'Mantine',
  'Cypress',
  'Playwright',
  'GitLab CI/CD',
  'Terraform',
  'AWS',
];

export const IS_PROJECTS_PAGE_PUBLIC =
  process.env.SHOW_PROJECTS_PAGE === 'true';
export const IS_PROJECTS_PAGE_AVAILABLE =
  IS_PROJECTS_PAGE_PUBLIC || process.env.NODE_ENV !== 'production';
export const PROJECTS_REVALIDATE_SECONDS = 300;
