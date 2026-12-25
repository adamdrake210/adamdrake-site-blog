import {
  CONTACT_EMAIL,
  CV_DOWNLOAD_URL,
  GITHUB_URL,
  HOMEPAGE_INTRO,
  LINKEDIN_URL,
  MEDIUM_URL,
  SITE_DESCRIPTION,
  SITE_DOMAIN,
  SITE_NAME,
  SUBSTACK_URL,
  TWITTER_URL,
} from 'constants/constants';
import { PAGE_META, PUBLIC_PAGES, PageMetaEntry } from 'constants/pageMeta';
import { PROJECTS_ROUTE } from 'constants/routeConstants';
import { Project } from 'types/types';
import { experienceData } from 'components/hireMe/data/experienceData';
import {
  aiWorkflowData,
  toolkitData,
} from 'components/hireMe/data/toolkitData';
import { keyFacts } from 'components/recruiters/data/recruitersData';

export type LlmsPost = {
  title: string;
  slug: string;
  description?: string;
  intro?: string;
};

const absoluteUrl = (path: string) =>
  path === '/' ? SITE_DOMAIN : `${SITE_DOMAIN}${path}`;

const singleLine = (text: string) => text.replace(/\s+/g, ' ').trim();

const pageLink = ({ title, path, description }: PageMetaEntry) =>
  `- [${title}](${absoluteUrl(path)}): ${description}`;

const HIRING_PAGES: PageMetaEntry[] = [
  PAGE_META.recruiters,
  PAGE_META.hireMe,
  PAGE_META.contact,
];

const section = (heading: string, lines: string[]) =>
  [`## ${heading}`, '', ...lines].join('\n');

const projectLink = ({ name, slug, summary, tagline }: Project) => {
  const description = summary || tagline;
  const link = `- [${singleLine(name)}](${absoluteUrl(
    `${PROJECTS_ROUTE}/${slug}`,
  )})`;
  return description ? `${link}: ${singleLine(description)}` : link;
};

export const buildLlmsTxt = (posts: LlmsPost[], projects: Project[]) => {
  const sections = [
    `# ${SITE_NAME}`,
    `> ${SITE_DESCRIPTION}`,
    HOMEPAGE_INTRO,
    section('Key facts', [
      ...keyFacts.map(({ label, value }) => `- ${label}: ${value}`),
      `- Email: ${CONTACT_EMAIL}`,
    ]),
    section('Hiring', [
      ...HIRING_PAGES.map(pageLink),
      `- [CV (PDF)](${absoluteUrl(CV_DOWNLOAD_URL)}): One-page A4 CV.`,
    ]),
    section(
      'Experience',
      experienceData.flatMap(
        ({ title, company, location, period, bullets }) => [
          `### ${title}, ${company} (${location}), ${period}`,
          '',
          ...bullets.map(bullet => `- ${bullet}`),
          '',
        ],
      ),
    ).trimEnd(),
    ...(projects.length
      ? [section('Projects', projects.map(projectLink))]
      : []),
    section(
      'Toolkit',
      toolkitData.map(
        ({ category, items }) => `- ${category}: ${items.join(', ')}`,
      ),
    ),
    section(
      'How I work with AI',
      aiWorkflowData.map(({ title, text }) => `- ${title}: ${text}`),
    ),
    section('Profiles', [
      `- [LinkedIn](${LINKEDIN_URL})`,
      `- [GitHub](${GITHUB_URL})`,
      `- [Medium](${MEDIUM_URL})`,
      `- [Substack](${SUBSTACK_URL})`,
      `- [X / Twitter](${TWITTER_URL})`,
    ]),
    section(
      'Blog posts',
      posts.map(({ title, slug, description, intro }) => {
        const summary = description || intro;
        const link = `- [${singleLine(title)}](${absoluteUrl(
          `/blog/${slug}`,
        )})`;
        return summary ? `${link}: ${singleLine(summary)}` : link;
      }),
    ),
    section(
      'Optional',
      PUBLIC_PAGES.filter(page => !HIRING_PAGES.includes(page)).map(page =>
        pageLink(
          page === PAGE_META.home ? { ...page, title: 'Homepage' } : page,
        ),
      ),
    ),
  ];

  return `${sections.join('\n\n')}\n`;
};
