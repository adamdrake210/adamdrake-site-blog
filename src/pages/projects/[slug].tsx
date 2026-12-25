import React from 'react';
import { GetStaticPaths, GetStaticProps } from 'next';

import {
  IS_PROJECTS_PAGE_AVAILABLE,
  IS_PROJECTS_PAGE_PUBLIC,
  PROJECTS_REVALIDATE_SECONDS,
} from 'constants/constants';
import { PROJECTS_ROUTE } from 'constants/routeConstants';
import { PageMeta } from 'components/common/seo/PageMeta';
import PageContainer from 'layouts/PageContainer';
import { ProjectDetails } from 'components/projects/ProjectDetails';
import { getProject, getProjectSlugs } from 'services/sanityio/projects';
import { Project } from 'types/types';

type Props = {
  project: Project;
};

function ProjectPage({ project }: Props) {
  return (
    <>
      <PageMeta
        title={project.name}
        description={project.summary || project.tagline || project.name}
        path={`${PROJECTS_ROUTE}/${project.slug}`}
        noindex={!IS_PROJECTS_PAGE_PUBLIC}
      />
      <PageContainer maxWidth="760px">
        <ProjectDetails key={project.slug} project={project} />
      </PageContainer>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = IS_PROJECTS_PAGE_AVAILABLE ? await getProjectSlugs() : [];

  return {
    paths: slugs.map(slug => ({ params: { slug } })),
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  if (!IS_PROJECTS_PAGE_AVAILABLE) {
    return { notFound: true };
  }

  const project = await getProject(String(params?.slug));

  if (!project) {
    return { notFound: true, revalidate: PROJECTS_REVALIDATE_SECONDS };
  }

  return { props: { project }, revalidate: PROJECTS_REVALIDATE_SECONDS };
};

export default ProjectPage;
