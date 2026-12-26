import PageContainer from 'layouts/PageContainer';
import HomepageContainer from 'components/homepage/HomepageContainer';
import { client } from 'client';
import { PageMeta } from 'components/common/seo/PageMeta';
import {
  IS_PROJECTS_PAGE_AVAILABLE,
  PROJECTS_REVALIDATE_SECONDS,
} from 'constants/constants';
import { PAGE_META } from 'constants/pageMeta';
import { getAllProjects } from 'services/sanityio/projects';
import { Project } from 'types/types';

const HOMEPAGE_PROJECT_COUNT = 3;

type Props = {
  projects: Project[];
};

export default function PageIndex({ projects }: Props) {
  return (
    <>
      <PageMeta {...PAGE_META.home} />

      <PageContainer maxWidth="1000px">
        <HomepageContainer projects={projects} />
      </PageContainer>
    </>
  );
}

export async function getStaticProps() {
  const posts = await client.fetch(
    `*[_type == "post"] | order(_createdAt desc) [0..8]`,
  );
  const projects = IS_PROJECTS_PAGE_AVAILABLE ? await getAllProjects() : [];

  return {
    props: {
      latestPosts: posts,
      projects: projects.slice(0, HOMEPAGE_PROJECT_COUNT),
    },
    revalidate: PROJECTS_REVALIDATE_SECONDS,
  };
}
