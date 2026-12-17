import React from 'react';
import Head from 'next/head';
import { GetStaticProps } from 'next';

import { SITE_NAME } from 'constants/constants';
import PageContainer from 'layouts/PageContainer';
import { Projects } from 'components/projects/Projects';

const isProjectsPagePublic = process.env.SHOW_PROJECTS_PAGE === 'true';
const isDevelopment = process.env.NODE_ENV !== 'production';

function ProjectsIndex() {
  return (
    <>
      <Head>
        <title>{`${SITE_NAME} | Projects`}</title>
        {!isProjectsPagePublic && (
          <meta name="robots" content="noindex, nofollow" />
        )}
      </Head>
      <PageContainer maxWidth="1000px">
        <Projects />
      </PageContainer>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  if (!isProjectsPagePublic && !isDevelopment) {
    return { notFound: true };
  }

  return { props: {} };
};

export default ProjectsIndex;
