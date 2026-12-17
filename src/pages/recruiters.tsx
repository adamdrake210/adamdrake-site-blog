import React from 'react';

import PageContainer from 'layouts/PageContainer';
import { Recruiters } from 'components/recruiters/Recruiters';
import { PageMeta } from 'components/common/seo/PageMeta';
import { PAGE_META } from 'constants/pageMeta';

function RecruitersIndex() {
  return (
    <>
      <PageMeta {...PAGE_META.recruiters} />
      <PageContainer maxWidth="1000px">
        <Recruiters />
      </PageContainer>
    </>
  );
}

export default RecruitersIndex;
