import React from 'react';

import PageContainer from 'layouts/PageContainer';
import { HireMe } from 'components/hireMe/HireMe';
import { PageMeta } from 'components/common/seo/PageMeta';
import { PAGE_META } from 'constants/pageMeta';

function HireMeIndex() {
  return (
    <>
      <PageMeta {...PAGE_META.hireMe} />
      <PageContainer maxWidth="1000px">
        <HireMe />
      </PageContainer>
    </>
  );
}

export default HireMeIndex;
