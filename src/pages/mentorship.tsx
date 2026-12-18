import React from 'react';

import PageContainer from 'layouts/PageContainer';
import { Mentorship } from 'components/mentorship/Mentorship';
import { PageMeta } from 'components/common/seo/PageMeta';
import { PAGE_META } from 'constants/pageMeta';

function MentorshipIndex() {
  return (
    <>
      <PageMeta {...PAGE_META.mentorship} />
      <PageContainer maxWidth="1000px">
        <Mentorship />
      </PageContainer>
    </>
  );
}

export default MentorshipIndex;
