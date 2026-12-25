import { GetServerSideProps } from 'next';

import { client } from 'client';
import { IS_PROJECTS_PAGE_PUBLIC, SITE_DOMAIN } from 'constants/constants';
import { PUBLIC_PAGES } from 'constants/pageMeta';
import { PROJECTS_ROUTE } from 'constants/routeConstants';
import { getProjectSlugs } from 'services/sanityio/projects';
import { sendTextResponse } from 'utils/textRoute';

type SitemapPost = {
  slug: string;
  _updatedAt: string;
};

const toUrl = (path: string) =>
  path === '/' ? SITE_DOMAIN : `${SITE_DOMAIN}${path}`;

const urlEntry = (loc: string, lastmod?: string) =>
  `  <url>\n    <loc>${loc}</loc>${
    lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''
  }\n  </url>`;

const generateSiteMap = (posts: SitemapPost[], projectSlugs: string[]) => {
  const pagePaths = [
    ...PUBLIC_PAGES.map(page => page.path),
    ...projectSlugs.map(slug => `${PROJECTS_ROUTE}/${slug}`),
  ];

  const entries = [
    ...pagePaths.map(path => urlEntry(toUrl(path))),
    ...posts.map(({ slug, _updatedAt }) =>
      urlEntry(toUrl(`/blog/${slug}`), new Date(_updatedAt).toISOString()),
    ),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join(
    '\n',
  )}\n</urlset>\n`;
};

function SiteMap() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async context => {
  const posts: SitemapPost[] = await client.fetch(
    `*[_type == "post"] | order(_createdAt desc) { slug, _updatedAt }`,
  );

  const projectSlugs = IS_PROJECTS_PAGE_PUBLIC ? await getProjectSlugs() : [];

  return sendTextResponse(
    context,
    'application/xml; charset=utf-8',
    generateSiteMap(posts, projectSlugs),
  );
};

export default SiteMap;
