import React from 'react';

import PageContainer from 'layouts/PageContainer';
import { About } from 'components/about/About';
import { PageMeta } from 'components/common/seo/PageMeta';
import { PAGE_META } from 'constants/pageMeta';

function AboutIndex() {
  return (
    <>
      <PageMeta {...PAGE_META.about} />
      <PageContainer maxWidth="1000px">
        <About />
      </PageContainer>
    </>
  );
}

export default AboutIndex;
