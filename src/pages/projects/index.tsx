import React from 'react';
import { GetStaticProps } from 'next';

import {
  IS_PROJECTS_PAGE_AVAILABLE,
  IS_PROJECTS_PAGE_PUBLIC,
  PROJECTS_REVALIDATE_SECONDS,
} from 'constants/constants';
import { PAGE_META } from 'constants/pageMeta';
import { PageMeta } from 'components/common/seo/PageMeta';
import PageContainer from 'layouts/PageContainer';
import { Projects } from 'components/projects/Projects';
import { getAllProjects } from 'services/sanityio/projects';
import { Project } from 'types/types';

type Props = {
  projects: Project[];
};

function ProjectsIndex({ projects }: Props) {
  return (
    <>
      <PageMeta {...PAGE_META.projects} noindex={!IS_PROJECTS_PAGE_PUBLIC} />
      <PageContainer maxWidth="1000px">
        <Projects projects={projects} />
      </PageContainer>
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  if (!IS_PROJECTS_PAGE_AVAILABLE) {
    return { notFound: true };
  }

  return {
    props: { projects: await getAllProjects() },
    revalidate: PROJECTS_REVALIDATE_SECONDS,
  };
};

export default ProjectsIndex;
