import React from 'react';
import Head from 'next/head';

import { SITE_NAME } from 'constants/constants';
import PageContainer from 'layouts/PageContainer';
import { Recruiters } from 'components/recruiters/Recruiters';

function RecruitersIndex() {
  return (
    <>
      <Head>
        <title>{SITE_NAME} | Recruiter fast lane</title>
      </Head>
      <PageContainer maxWidth="1000px">
        <Recruiters />
      </PageContainer>
    </>
  );
}

export default RecruitersIndex;
