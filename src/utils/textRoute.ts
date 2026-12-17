import { GetServerSidePropsContext } from 'next';

export const TEXT_ROUTE_CACHE_CONTROL =
  'public, s-maxage=3600, stale-while-revalidate=86400';

export const sendTextResponse = (
  { res }: GetServerSidePropsContext,
  contentType: string,
  body: string,
) => {
  res.setHeader('Content-Type', contentType);
  res.setHeader('Cache-Control', TEXT_ROUTE_CACHE_CONTROL);
  res.write(body);
  res.end();
  return { props: {} };
};

export const isProjectsPagePublic = () =>
  process.env.SHOW_PROJECTS_PAGE === 'true';
