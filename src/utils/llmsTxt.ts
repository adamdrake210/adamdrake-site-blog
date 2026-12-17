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
import { PAGE_META, PageMetaEntry } from 'constants/pageMeta';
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

const section = (heading: string, lines: string[]) =>
  [`## ${heading}`, '', ...lines].join('\n');

export const buildLlmsTxt = (posts: LlmsPost[]) => {
  const sections = [
    `# ${SITE_NAME}`,
    `> ${SITE_DESCRIPTION}`,
    HOMEPAGE_INTRO,
    section('Key facts', [
      ...keyFacts.map(({ label, value }) => `- ${label}: ${value}`),
      `- Email: ${CONTACT_EMAIL}`,
    ]),
    section('Hiring', [
      pageLink(PAGE_META.recruiters),
      pageLink(PAGE_META.hireMe),
      `- [CV (PDF)](${absoluteUrl(CV_DOWNLOAD_URL)}): One-page A4 CV.`,
      pageLink(PAGE_META.contact),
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
    section('Optional', [
      pageLink({ ...PAGE_META.home, title: 'Homepage' }),
      pageLink(PAGE_META.about),
      pageLink(PAGE_META.blog),
      pageLink(PAGE_META.books),
    ]),
  ];

  return `${sections.join('\n\n')}\n`;
};
